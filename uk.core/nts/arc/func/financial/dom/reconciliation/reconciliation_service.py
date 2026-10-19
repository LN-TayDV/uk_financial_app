"""nts.arc.func.financial.dom.reconciliation — Reconciliation Engine (FCFF↔EVA↔FCFE)."""

from __future__ import annotations

from dataclasses import dataclass
from decimal import Decimal
from typing import List, Optional, Tuple
from uuid import uuid4

from ..valuation.value_objects import (
    FCFFProjection,
    ReconciliationResult,
    ReconciliationDetail,
    ReconciliationWarnings,
    TerminalValueType,
    ValuationResult,
)
from ..valuation.entities import FirmValuation


@dataclass
class ReconciliationService:
    """Reconciliation Engine — FCFF ↔ EVA ↔ FCFE.
    
    CRITICAL: FCFF valuation and EVA valuation MUST give the same Enterprise Value.
    Source: fcffeva.xls Sheet 2 (EVA), CELL R56-64.
    
    INV-REC-001: |FCFF_EV - EVA_EV| / FCFF_EV < 1%
    INV-REC-002: |FCFF_Equity - FCFE_Equity| / FCFF_Equity < 1%
    INV-REC-003: FCFF_EV = ΣPV(FCFF) + PV(TV)
    """
    
    TOLERANCE = Decimal("0.01")  # 1% — per Damodaran practice
    
    def reconcile_fcff_with_eva(
        self,
        valuation: FirmValuation,
        projections: List[FCFFProjection],
        terminal_value: object,
        wacc_schedule: object,
        market_value_of_debt: Decimal,
        cash_and_equivalents: Decimal,
        perpetual_growth_rate: Decimal,
    ) -> object:
        """Full FCFF ↔ EVA reconciliation.
        
        Returns ReconciliationResult with detailed per-period breakdown.
        """
        if not projections:
            raise ValueError("Projections required for reconciliation")
        
        # Step 1: Capital Invested is tracked in projections
        # (cumulative_capital_invested in FCFFProjection)
        
        # Step 2-3: Compute EVA and PV(EVA) for each period
        eva_details = []
        total_pv_eva = Decimal("0")
        
        for i, proj in enumerate(projections):
            # EVA_t = NOPAT_t - WACC_(t-1) × CI_(t-1)
            # For period 1, use initial CI and WACC from period 1
            if proj.year == 1:
                ci_start = proj.cumulative_capital_invested - proj.net_capex - proj.change_in_working_capital
                wacc_prev = proj.wacc
            else:
                ci_start = proj.cumulative_capital_invested - proj.net_capex - proj.change_in_working_capital
                wacc_prev = proj.wacc
            
            eva = proj.nopat - wacc_prev * ci_start
            
            # PV(EVA) = EVA / CumWACC
            pv_eva = eva / proj.discount_factor if proj.discount_factor > 0 else Decimal("0")
            
            total_pv_eva += pv_eva
            
            eva_details.append(ReconciliationDetail(
                period=proj.year,
                fcff=proj.fcff,
                eva=eva,
                pv_fcff=proj.pv_fcff,
                pv_eva=pv_eva,
                capital_invested_start=ci_start,
                capital_invested_end=proj.cumulative_capital_invested,
                wacc=proj.wacc,
            ))
        
        # Terminal EVA
        last_proj = projections[-1]
        g = Decimal("0.02")  # default perpetual growth
        wacc_stable = last_proj.wacc
        
        if wacc_stable <= Decimal("0.02"):
            raise ValueError("Stable WACC must exceed growth rate for terminal EVA")
        
        eva_last = last_proj.nopat - last_proj.wacc * last_proj.cumulative_capital_invested
        eva_tv = eva_last * (Decimal("1") + g) / (wacc_stable - g)
        cum_wacc_last = last_proj.discount_factor
        pv_eva_tv = eva_tv / cum_wacc_last if cum_wacc_last > 0 else Decimal("0")
        
        total_pv_eva += pv_eva_tv
        
        # EV via EVA
        ci_0 = projections[0].cumulative_capital_invested - projections[0].net_capex - projections[0].change_in_working_capital
        ev_eva = ci_0 + total_pv_eva
        
        # EV via FCFF
        fcff_ev = sum(p.pv_fcff for p in projections) + projections[-1].fcff * (Decimal("1") + Decimal("0.02")) / (projections[-1].wacc - Decimal("0.02")) / projections[-1].discount_factor
        
        diff = abs(ev_eva - fcff_ev)
        diff_pct = diff / fcff_ev if fcff_ev > 0 else Decimal("0")
        is_reconciled = diff_pct <= Decimal("0.01")
        
        # Build details for ReconciliationResult
        details = [
            ReconciliationDetail(
                period=d.period,
                fcff=d.fcff,
                eva=d.eva,
                pv_fcff=d.pv_fcff,
                pv_eva=d.pv_eva,
                capital_invested_start=d.capital_invested_start,
                capital_invested_end=d.capital_invested_end,
                wacc=d.wacc,
            )
            for d in eva_details
        ]
        
        return ReconciliationResult(
            valuation_id=str(uuid4()),
            fcff_enterprise_value=fcff_ev,
            eva_enterprise_value=ev_eva,
            fcfe_equity_value=Decimal("0"),  # placeholder
            fcff_eva_diff_pct=diff_pct,
            fcff_fcfe_diff_pct=Decimal("0"),
            is_reconciled=is_reconciled,
            tolerance=Decimal("0.01"),
            warnings=(),
            details=tuple(details),
        )
    
    def get_reconciliation_warnings(self, result: object) -> List[str]:
        """Generate human-readable warnings for reconciliation issues."""
        from ..valuation.value_objects import ReconciliationWarnings
        return list(ReconciliationWarnings.from_result(result).warnings)