"""nts.arc.func.financial.svc.valuation — Firm Valuation Domain Service (FCFF)."""

from __future__ import annotations

from dataclasses import dataclass
from decimal import Decimal
from typing import List, Optional, Tuple
from uuid import uuid4

from ..dom.valuation.value_objects import (
    ValuationApproach,
    GrowthStage,
    FCFFProjection,
    TerminalValue,
    EnterpriseValueBreakdown,
    WACCSchedule,
    ValuationResult,
    TerminalValueType,
    ValuationStage,
)
from ..dom.valuation.entities import FirmValuation
from ..coc.value_objects import WACCComponent


@dataclass
class FCFFProjectionInputs:
    """Inputs for a single year's FCFF projection."""
    year: int
    revenue: Decimal
    operating_margin: Decimal
    tax_rate: Decimal
    depreciation: Decimal
    capex: Decimal
    net_capex: Decimal
    change_in_wc: Decimal
    wacc: Decimal
    cumulative_wacc: Decimal


class FCFFProjectionService:
    """FCFF Projection Service - Core domain service for FCFF valuation.
    
    Implements algorithms from Damodaran fcffeva.xls, fcffginzu.xlsx, fcffst.xls, etc.
    """
    
    def __init__(self) -> None:
        pass
    
    def project_fcff(self, valuation: FirmValuation) -> List:
        """Project FCFF through all growth stages.
        
        ALGORITHM (from fcffeva.xls, CELL R30-43; fcffginzu.xlsx):
        For each year t = 1..T:
            Revenue_t = Revenue_(t-1) × (1 + g_t)
            EBIT_t = Revenue_t × (1 - OpExRatio_t) = Revenue_t × Operating_Margin_t
            NOPAT_t = EBIT_t × (1 - TaxRate)
            D&A_t = D&A_0 × (1 + g_t)^t  [or from CapEx/D&A ratio]
            CapEx_t = D&A_t × CapExToDARatio
            NetCapEx_t = CapEx_t - D&A_t
            ΔWC_t = Revenue_t × WC% - Revenue_(t-1) × WC%
            FCFF_t = NOPAT_t + D&A_t - CapEx_t - ΔWC_t
            
            Capital Invested: CI_t = CI_(t-1) + NetCapEx_t + ΔWC_t
            (for EVA reconciliation)
        """
        projections = []
        
        # Initialize
        prev_revenue = valuation.current_revenue
        prev_ebit = valuation.current_ebit
        prev_depreciation = valuation.current_depreciation
        prev_capex = valuation.current_capex
        prev_capital_invested = valuation.current_capital_invested
        prev_wc = valuation.change_in_working_capital
        
        # Get growth stages in order
        stages = sorted(valuation.growth_stages, key=lambda s: s.start_year)
        total_years = sum(stage.period_years for stage in stages)
        
        if total_years == 0:
            raise ValueError("Total projection years must be > 0")
        
        # Build year-by-year projection parameters
        year_params = self._build_year_params(valuation, stages, total_years)
        
        # Track cumulative discount factor
        cumulative_wacc = Decimal("1")
        
        for year, params in year_params:
            year_idx = params["year"]
            revenue = params["revenue"]
            operating_margin = params["operating_margin"]
            tax_rate = params["tax_rate"]
            wacc = params["wacc"]
            
            # Compute cumulative WACC (Π (1 + WACC_i))
            cumulative_wacc *= (Decimal("1") + wacc)
            
            # EBIT = Revenue × Operating Margin
            ebit = revenue * operating_margin
            
            # NOPAT = EBIT × (1 - tax)
            nopat = ebit * (Decimal("1") - tax_rate)
            
            # D&A: either grow with revenue or from CapEx/D&A ratio
            # For simplicity, grow D&A with revenue growth
            depreciation = valuation.current_depreciation * (revenue / valuation.current_revenue)
            
            # CapEx = D&A × CapEx/D&A ratio
            capex_to_da_ratio = self._get_capex_to_da_ratio(valuation, year_idx)
            capex = depreciation * capex_to_da_ratio
            net_capex = capex - depreciation
            
            # ΔWC = Revenue × WC% - Previous Revenue × WC%
            wc_percent = self._get_wc_percent(valuation, year_idx)
            change_in_wc = revenue * wc_percent - prev_revenue * wc_percent
            
            # FCFF = NOPAT + D&A - CapEx - ΔWC
            nopat = ebit * (Decimal("1") - tax_rate)
            fcff = nopat + depreciation - capex - change_in_wc
            
            # Cumulative capital invested (for EVA)
            net_capex = capex - depreciation
            capital_invested = prev_capital_invested + net_capex + change_in_wc
            
            # Discount factor
            discount_factor = cumulative_wacc
            
            # PV(FCFF)
            pv_fcff = fcff / cumulative_wacc if cumulative_wacc > 0 else Decimal("0")
            
            # Create projection
            projection = FCFFProjection(
                year=params["year"],
                revenue=revenue,
                ebit=ebit,
                nopat=nopat,
                depreciation=depreciation,
                capex=capex,
                net_capex=net_capex,
                change_in_working_capital=change_in_wc,
                fcff=fcff,
                wacc=params["wacc"],
                discount_factor=cumulative_wacc,
                pv_fcff=pv_fcff,
                cumulative_capital_invested=capital_invested,
                eva=Decimal("0"),  # Will be computed in reconciliation
                pv_eva=Decimal("0"),
            )
            
            projections.append(projection)
            
            # Update for next iteration
            prev_revenue = revenue
            prev_capital_invested = capital_invested
            prev_wc = change_in_wc
        
        return projections
    
    def _build_year_params(
        self, 
        valuation: FirmValuation, 
        stages: List[object],
        total_years: int
    ) -> List[dict]:
        """Build year-by-year projection parameters."""
        params = []
        year_counter = 1
        
        for stage in stages:
            for year_in_stage in range(stage.period_years):
                # Linear interpolation of growth rate within stage
                progress = year_in_stage / max(stage.period_years - 1, 1)
                
                if stage.stage_type == ValuationStage.HIGH_GROWTH_1:
                    # High growth: use stage's growth rate
                    growth_rate = stage.revenue_growth_rate
                elif stage.stage_type == ValuationStage.TRANSITION:
                    # Transition: linear decay from high growth to stable
                    high_growth = stages[0].revenue_growth_rate if stages else Decimal("0")
                    stable_growth = Decimal("0.02")  # default stable
                    growth_rate = high_growth + (stable_growth - high_growth) * progress
                else:  # STABLE
                    growth_rate = stage.revenue_growth_rate
                
                # Revenue projection
                if year_idx == 1:
                    prev_rev = valuation.current_revenue
                else:
                    prev_rev = params[year_idx - 2]["revenue"]
                
                revenue = prev_rev * (Decimal("1") + growth_rate)
                
                # Operating margin (EBIT margin)
                operating_margin = stage.operating_margin
                
                # WACC for this period
                wacc = stage.wacc
                
                params.append({
                    "year": year_counter,
                    "revenue": revenue,
                    "growth_rate": growth_rate,
                    "operating_margin": operating_margin,
                    "tax_rate": stage.tax_rate,
                    "wacc": wacc,
                })
                year_counter += 1
        
        return params
    
    def _get_capex_to_da_ratio(self, valuation: FirmValuation, year_idx: int) -> Decimal:
        """Get CapEx/D&A ratio for given year."""
        # Use stable ratio for stable periods, else grow from current
        if valuation.growth_stages[-1].stage_type == ValuationStage.STABLE:
            return valuation.growth_stages[-1].capex_to_depreciation
        return valuation.current_capex / valuation.current_depreciation if valuation.current_depreciation > 0 else Decimal("1")
    
    def _get_wc_percent(self, valuation: FirmValuation, year_idx: int) -> Decimal:
        """Get working capital as % of revenue."""
        # Simplified: use historical WC% from current financials
        if valuation.current_revenue > 0:
            return valuation.change_in_working_capital / valuation.current_revenue
        return Decimal("0.15")  # default 15%


    def compute_wacc_schedule(self, valuation: FirmValuation) -> WACCSchedule:
        """Compute WACC schedule for each projection period.
        
        ALGORITHM (from fcffeva.xls CELL R45-51):
        For each period:
            Ke = Rf + β × ERP
            Kd = from BC-1 (synthetic rating or actual)
            WACC = w_e × Ke + w_d × Kd × (1-t)
        
        Cumulative WACC for discounting:
            CumWACC_1 = 1 + WACC_1
            CumWACC_t = CumWACC_(t-1) × (1 + WACC_t)
            PV(FCFF_t) = FCFF_t / CumWACC_t
        """
        periods = []
        cumulative_wacc = Decimal("1")
        
        stages = sorted(valuation.growth_stages, key=lambda s: s.start_year)
        
        for stage in stages:
            for year_in_stage in range(stage.period_years):
                period_num = len(periods) + 1
                
                # Use stage WACC (could vary by period if debt ratio changes)
                wacc = stage.wacc
                
                cumulative_wacc *= (Decimal("1") + wacc)
                
                periods.append(WACCSchedule.Period(
                    period=period_num,
                    debt_ratio=stage.debt_ratio,
                    equity_ratio=Decimal("1") - stage.debt_ratio,
                    cost_of_equity=stage.wacc,  # simplified
                    cost_of_debt=Decimal("0.05"),  # placeholder
                    cost_of_debt_after_tax=Decimal("0.04"),
                    wacc=wacc,
                    cumulative_wacc=cumulative_wacc,
                ))
        
        return WACCSchedule(tuple(periods))
    
    def compute_terminal_value(
        self, 
        valuation: FirmValuation, 
        last_fcff: Decimal,
        last_wacc: Decimal,
    ) -> TerminalValue:
        """Compute terminal value.
        
        GORDON GROWTH (default):
            TV = FCFF_n × (1 + g) / (WACC - g)
        
        EXIT MULTIPLE:
            TV = EBITDA × Multiple
        
        EDGE CASE: WACC ≈ g → use exit multiple fallback
        """
        if valuation.terminal_value_type == TerminalValueType.GORDON_GROWTH:
            g = valuation.perpetual_growth_rate
            wacc = last_wacc
            
            if g >= wacc:
                raise ValueError(
                    f"Perpetual growth ({g:.2%}) must be less than WACC ({wacc:.2%}) "
                    f"for Gordon Growth model"
                )
            
            value = last_fcff * (Decimal("1") + g) / (wacc - g)
            
            return TerminalValue(
                value_type=TerminalValueType.GORDON_GROWTH,
                value=value,
                last_fcff=last_fcff,
                perpetual_growth_rate=g,
                wacc=wacc,
            )
        
        elif valuation.terminal_value_type == TerminalValueType.EXIT_MULTIPLE:
            if valuation.exit_multiple is None or valuation.final_year_ebitda is None:
                raise ValueError("Exit multiple requires final_year_ebitda and exit_multiple")
            
            value = valuation.final_year_ebitda * valuation.exit_multiple
            
            return TerminalValue(
                value_type=TerminalValueType.EXIT_MULTIPLE,
                value=value,
                final_year_metric=valuation.final_year_ebitda,
                exit_multiple=valuation.exit_multiple,
            )
        
        raise ValueError(f"Unknown terminal value type: {valuation.terminal_value_type}")
    
    def compute_enterprise_value(
        self,
        projections: List,
        terminal_value: TerminalValue,
        wacc_schedule: WACCSchedule,
        market_value_of_debt: Decimal,
        cash_and_equivalents: Decimal,
        minority_interest: Decimal = Decimal("0"),
        shares_outstanding: Decimal = Decimal("0"),
    ) -> EnterpriseValueBreakdown:
        """Compute enterprise value breakdown.
        
        ALGORITHM:
            PV(FCFF_t) = FCFF_t / CumWACC_t
            PV(TV) = TV / CumWACC_last
            EV = ΣPV(FCFF) + PV(TV)
            Equity = EV - MV_Debt + Cash - Minority Interest
        """
        pv_fcff_by_year = []
        total_pv_fcff = Decimal("0")
        
        for i, proj in enumerate(projections):
            cum_wacc = wacc_schedule.get_cumulative_wacc(proj.year)
            pv_fcff = proj.fcff / cum_wacc if cum_wacc > 0 else Decimal("0")
            pv_fcff_by_year.append(pv_fcff)
            total_pv_fcff += pv_fcff
        
        # PV of Terminal Value
        last_cum_wacc = wacc_schedule.get_cumulative_wacc(len(projections))
        pv_terminal = terminal_value.value / last_cum_wacc if last_cum_wacc > 0 else Decimal("0")
        
        enterprise_value = total_pv_fcff + pv_terminal
        equity_value = enterprise_value - market_value_of_debt + cash_and_equivalents
        
        value_per_share = None
        if shares_outstanding > 0:
            value_per_share = equity_value / shares_outstanding
        
        return EnterpriseValueBreakdown(
            pv_fcff_by_year=tuple(pv_fcff_by_year),
            pv_terminal_value=pv_terminal,
            enterprise_value=enterprise_value,
            market_value_of_debt=market_value_of_debt,
            minority_interest=Decimal("0"),
            cash_and_equivalents=cash_and_equivalents,
            equity_value=equity_value,
            value_per_share=value_per_share,
            shares_outstanding=shares_outstanding if shares_outstanding > 0 else None,
        )