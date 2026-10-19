"""nts.arc.func.financial.dom.valuation.entities — Entities for Firm Valuation (FCFF)."""

from __future__ import annotations

from dataclasses import dataclass, field
from datetime import datetime, timezone
from decimal import Decimal
from typing import Optional, List, Tuple
from uuid import UUID, uuid4

from nts.arc.layer.dom.aggregate_root import AggregateRoot

from .value_objects import (
    ValuationApproach,
    ValuationStage,
    GrowthStage,
    FCFFProjection,
    TerminalValue,
    EnterpriseValueBreakdown,
    WACCSchedule,
    ValuationResult,
    ReconciliationResult,
    ReconciliationDetail,
)


@dataclass(frozen=True, slots=True)
class FirmValuationId:
    """Value object for FirmValuation identity."""
    value: UUID
    
    @classmethod
    def generate(cls) -> "FirmValuationId":
        return cls(UUID(int=uuid4().int))
    
    def __str__(self) -> str:
        return str(self.value)


@dataclass
class FirmValuation:
    """Root aggregate for Firm Valuation (BC-3) - FCFF Valuation."""
    
    id: FirmValuationId
    company_name: str
    valuation_date: datetime
    valuation_method: ValuationApproach
    currency: str = "VND"
    status: str = "DRAFT"
    
    # Growth Stages Configuration
    growth_stages: List[GrowthStage] = field(default_factory=list)
    
    # Current Financials (t=0)
    current_revenue: Decimal = Decimal("0")
    current_ebit: Decimal = Decimal("0")
    current_depreciation: Decimal = Decimal("0")
    current_capex: Decimal = Decimal("0")
    change_in_working_capital: Decimal = Decimal("0")
    current_capital_invested: Decimal = Decimal("0")
    tax_rate: Decimal = Decimal("0.20")
    
    # Debt & Cash
    market_value_of_debt: Decimal = Decimal("0")
    cash_and_equivalents: Decimal = Decimal("0")
    shares_outstanding: Decimal = Decimal("0")
    
    # WACC Schedule (per period if debt ratio changes)
    wacc_schedule: Optional[WACCSchedule] = None
    
    # Terminal Value Config
    terminal_value_type: TerminalValueType = TerminalValueType.GORDON_GROWTH
    perpetual_growth_rate: Decimal = Decimal("0.02")
    exit_multiple: Optional[Decimal] = None
    final_year_ebitda: Optional[Decimal] = None
    
    # Output (computed)
    fcff_projections: List[FCFFProjection] = field(default_factory=list)
    terminal_value: Optional[TerminalValue] = None
    enterprise_value_breakdown: Optional[EnterpriseValueBreakdown] = None
    valuation_result: Optional[ValuationResult] = None
    
    # Reconciliation
    reconciliation_result: Optional[object] = None
    
    # Metadata
    created_at: datetime = field(default_factory=lambda: datetime.now(timezone.utc))
    computed_at: Optional[datetime] = None
    version: int = 0
    
    def __post_init__(self) -> None:
        if self.valuation_method == ValuationApproach.ONE_STAGE and len(self.growth_stages) != 1:
            raise ValueError("ONE_STAGE requires exactly 1 growth stage")
        if self.valuation_method == ValuationApproach.TWO_STAGE and len(self.growth_stages) != 2:
            raise ValueError("TWO_STAGE requires exactly 2 growth stages")
        if self.valuation_method == ValuationApproach.THREE_STAGE and len(self.growth_stages) != 3:
            raise ValueError("THREE_STAGE requires exactly 3 growth stages")
        if self.valuation_method == ValuationApproach.GINZU and len(self.growth_stages) < 2:
            raise ValueError("GINZU requires at least 2 growth stages")
    
    def add_growth_stage(self, stage: GrowthStage) -> None:
        """Add a growth stage to the valuation."""
        self.growth_stages.append(stage)
        self._sort_stages()
    
    def _sort_stages(self) -> None:
        self.growth_stages.sort(key=lambda s: s.start_year)
        # Renumber periods
        current_year = 1
        for stage in self.growth_stages:
            stage.start_year = current_year
            stage.end_year = current_year + stage.period_years - 1
            current_year = stage.end_year + 1
    
    def get_total_projection_years(self) -> int:
        """Get total number of explicit projection years."""
        return sum(stage.period_years for stage in self.growth_stages)
    
    def validate_invariants(self) -> None:
        """Validate domain invariants (INV-FCFF-001 through INV-FCFF-004)."""
        # INV-FCFF-001: Terminal growth < WACC (if Gordon Growth)
        if self.terminal_value_type == TerminalValueType.GORDON_GROWTH:
            if self.perpetual_growth_rate >= self._get_stable_wacc():
                raise ValueError(
                    f"Perpetual growth rate ({self.perpetual_growth_rate:.2%}) "
                    f"must be less than stable WACC ({self._get_stable_wacc():.2%})"
                )
        
        # INV-FCFF-002: Capital weights sum to 1.0 (delegated to WACC)
        
        # INV-FCFF-004: FCFF projection chain traceability
        # Validated during projection computation
        
        # Additional validations
        if self.current_revenue <= 0:
            raise ValueError("Current revenue must be positive")
        
        if self.shares_outstanding <= 0:
            raise ValueError("Shares outstanding must be positive")
        
        if self.perpetual_growth_rate < 0:
            raise ValueError("Perpetual growth rate cannot be negative")
        
        # Revenue growth sanity check
        for stage in self.growth_stages:
            if not (Decimal("-0.3") <= stage.revenue_growth_rate <= Decimal("0.5")):
                raise ValueError(
                    f"Revenue growth rate ({stage.revenue_growth_rate:.2%}) "
                    f"outside allowed range -30% to 50%"
                )
    
    def _get_stable_wacc(self) -> Decimal:
        """Get WACC for stable period."""
        if self.wacc_schedule and self.wacc_schedule.periods:
            return self.wacc_schedule.periods[-1].wacc
        # Fallback: use last growth stage WACC
        return self.growth_stages[-1].wacc if self.growth_stages else Decimal("0.10")
    
    def mark_computed(self, result: object) -> None:
        """Mark valuation as computed with results."""
        self.computed_at = datetime.now(timezone.utc)
        self.version = getattr(self, 'version', 0) + 1