"""nts.arc.func.financial.dom.valuation.value_objects — Value Objects for Firm Valuation (FCFF)."""

from __future__ import annotations

from dataclasses import dataclass
from decimal import Decimal
from enum import Enum
from typing import Optional, List
from typing import Tuple


class ValuationStage(str, Enum):
    HIGH_GROWTH_1 = "high_growth_1"
    TRANSITION = "transition"
    STABLE = "stable"
    GINZU = "ginzu"


class ValuationApproach(str, Enum):
    ONE_STAGE = "one_stage"
    TWO_STAGE = "two_stage"
    THREE_STAGE = "three_stage"
    GINZU = "ginzu"


class TerminalValueType(str, Enum):
    GORDON_GROWTH = "gordon_growth"
    EXIT_MULTIPLE = "exit_multiple"


class DiscountingMethod(str, Enum):
    SIMPLE_WACC = "simple_wacc"
    PERIODIC_WACC = "periodic_wacc"
    CUMULATIVE_WACC = "cumulative_wacc"


@dataclass(frozen=True, slots=True)
class GrowthStage:
    """A single growth stage in the valuation projection."""
    
    stage_type: ValuationStage
    period_years: int
    start_year: int
    end_year: int
    revenue_growth_rate: Decimal
    operating_margin: Decimal  # EBIT margin = 1 - OpEx%
    wacc: Decimal
    tax_rate: Decimal
    reinvestment_rate: Decimal
    capex_to_depreciation: Decimal = Decimal("1.0")
    debt_ratio: Decimal = Decimal("0.2")
    
    def __post_init__(self) -> None:
        if self.period_years <= 0:
            raise ValueError("Period years must be positive")
        if not (Decimal("0") <= self.revenue_growth_rate <= Decimal("0.5")):
            raise ValueError("Revenue growth rate must be between 0% and 50%")
        if not (Decimal("0") < self.operating_margin < Decimal("1")):
            raise ValueError("Operating margin must be between 0% and 100%")
        if self.wacc <= Decimal("0"):
            raise ValueError("WACC must be positive")
        if not (Decimal("0") <= self.tax_rate <= Decimal("0.5")):
            raise ValueError("Tax rate must be between 0 and 50%")


@dataclass(frozen=True, slots=True)
class FCFFProjection:
    """One year of FCFF projection (embedded value object)."""
    
    year: int  # 1-indexed
    revenue: Decimal
    ebit: Decimal
    nopat: Decimal
    depreciation: Decimal
    capex: Decimal
    net_capex: Decimal
    change_in_working_capital: Decimal
    fcff: Decimal
    wacc: Decimal
    discount_factor: Decimal  # cumulative discount factor
    pv_fcff: Decimal
    cumulative_capital_invested: Decimal  # for EVA reconciliation
    eva: Decimal
    pv_eva: Decimal
    
    def __post_init__(self) -> None:
        if self.year <= 0:
            raise ValueError("Year must be positive")
        if self.discount_factor <= 0:
            raise ValueError("Discount factor must be positive")


@dataclass(frozen=True, slots=True)
class TerminalValue:
    """Terminal value calculation."""
    
    value_type: TerminalValueType
    value: Decimal
    
    # Gordon Growth parameters
    last_fcff: Optional[Decimal] = None
    perpetual_growth_rate: Optional[Decimal] = None
    wacc: Optional[Decimal] = None
    
    # Exit Multiple parameters
    final_year_metric: Optional[Decimal] = None  # EBITDA or Revenue
    exit_multiple: Optional[Decimal] = None
    
    def __post_init__(self) -> None:
        if self.value_type == TerminalValueType.GORDON_GROWTH:
            if self.last_fcff is None or self.perpetual_growth_rate is None or self.wacc is None:
                raise ValueError("Gordon Growth requires last_fcff, perpetual_growth_rate, and wacc")
            if self.perpetual_growth_rate >= self.wacc:
                raise ValueError("Perpetual growth rate must be less than WACC for Gordon Growth")
        elif self.value_type == TerminalValueType.EXIT_MULTIPLE:
            if self.final_year_metric is None or self.exit_multiple is None:
                raise ValueError("Exit Multiple requires final_year_metric and exit_multiple")


@dataclass(frozen=True, slots=True)
class EnterpriseValueBreakdown:
    """Breakdown of enterprise value components."""
    
    pv_fcff_by_year: Tuple[Decimal, ...]
    pv_terminal_value: Decimal
    enterprise_value: Decimal
    market_value_of_debt: Decimal
    minority_interest: Decimal = Decimal("0")
    cash_and_equivalents: Decimal = Decimal("0")
    equity_value: Decimal = Decimal("0")
    value_per_share: Optional[Decimal] = None
    shares_outstanding: Optional[Decimal] = None
    
    def __post_init__(self) -> None:
        computed_equity = self.enterprise_value - self.market_value_of_debt - self.minority_interest + self.cash_and_equivalents
        if self.equity_value != Decimal("0") and abs(self.equity_value - computed_equity) > Decimal("0.01"):
            raise ValueError(f"Equity value mismatch: {self.equity_value} != {computed_equity}")


@dataclass(frozen=True, slots=True)
class WACCSchedule:
    """WACC schedule for each projection period."""
    
    @dataclass(frozen=True, slots=True)
    class Period:
        period: int
        debt_ratio: Decimal
        equity_ratio: Decimal
        cost_of_equity: Decimal
        cost_of_debt: Decimal
        cost_of_debt_after_tax: Decimal
        wacc: Decimal
        cumulative_wacc: Decimal  # Π (1 + WACC_i)
    
    periods: Tuple[Period, ...]
    
    def get_cumulative_wacc(self, period: int) -> Decimal:
        """Get cumulative WACC up to given period (1-indexed)."""
        if period <= 0 or period > len(self.periods):
            raise ValueError(f"Invalid period: {period}")
        return self.periods[period - 1].cumulative_wacc


@dataclass(frozen=True, slots=True)
class ValuationResult:
    """Complete valuation result with all components."""
    
    enterprise_value_breakdown: EnterpriseValueBreakdown
    fcff_projections: Tuple[FCFFProjection, ...]
    terminal_value: TerminalValue
    wacc_schedule: WACCSchedule
    reconciliation_result: Optional["ReconciliationResult"] = None
    
    def get_equity_value(self) -> Decimal:
        return self.enterprise_value_breakdown.equity_value
    
    def get_value_per_share(self) -> Optional[Decimal]:
        return self.enterprise_value_breakdown.value_per_share


@dataclass(frozen=True, slots=True)
class ReconciliationResult:
    """Result of FCFF↔EVA↔FCFE reconciliation."""
    
    valuation_id: str
    fcff_enterprise_value: Decimal
    eva_enterprise_value: Decimal
    fcfe_equity_value: Decimal
    fcff_eva_diff_pct: Decimal
    fcff_fcfe_diff_pct: Decimal
    is_reconciled: bool
    tolerance: Decimal = Decimal("0.01")  # 1%
    warnings: Tuple[str, ...] = ()
    details: Tuple["ReconciliationDetail", ...] = ()
    
    def __post_init__(self) -> None:
        self.fcff_eva_diff_pct = abs(self.fcff_enterprise_value - self.eva_enterprise_value) / self.fcff_enterprise_value
        self.fcff_fcfe_diff_pct = abs(
            self.fcff_enterprise_value - self.fcfe_equity_value
        ) / self.fcff_enterprise_value if self.fcff_enterprise_value > 0 else Decimal("0")
        
        self.is_reconciled = (
            self.fcff_eva_diff_pct <= self.tolerance 
            and self.fcff_fcfe_diff_pct <= self.tolerance
        )


@dataclass(frozen=True, slots=True)
class ReconciliationDetail:
    """Per-period reconciliation detail."""
    
    period: int
    fcff: Decimal
    eva: Decimal
    pv_fcff: Decimal
    pv_eva: Decimal
    capital_invested_start: Decimal
    capital_invested_end: Decimal
    wacc: Decimal


@dataclass(frozen=True, slots=True)
class ReconciliationWarnings:
    """Human-readable warnings from reconciliation."""
    warnings: Tuple[str, ...]
    
    @classmethod
    def from_result(cls, result: ReconciliationResult) -> "ReconciliationWarnings":
        warnings = []
        
        if not result.is_reconciled:
            warnings.append(
                f"FCFF và EVA chênh lệch {result.fcff_eva_diff_pct:.2%} "
                f"(ngưỡng: {result.tolerance:.0%}). "
                f"FCFF EV = {result.fcff_enterprise_value:,.0f}, "
                f"EVA EV = {result.eva_enterprise_value:,.0f}. "
                f"Kiểm tra WACC và giả định dòng tiền."
            )
        
        if result.fcff_fcfe_diff_pct > result.tolerance:
            warnings.append(
                f"FCFF và FCFE equity chênh lệch {result.fcff_fcfe_diff_pct:.2%}. "
                f"Kiểm tra lịch nợ và terminal value."
            )
        
        for detail in result.details:
            if detail.fcff < 0 and detail.period <= 3:
                warnings.append(
                    f"Năm {detail.period}: FCFF âm ({detail.fcff:,.0f}). "
                    f"Thường gặp ở công ty tăng trưởng cao."
                )
        
        return cls(tuple(warnings))