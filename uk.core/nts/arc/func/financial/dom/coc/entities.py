"""nts.arc.func.financial.dom.coc.entities — Entities for Cost of Capital."""

from __future__ import annotations

from dataclasses import dataclass, field
from datetime import datetime, timezone
from decimal import Decimal
from typing import Optional, List
from uuid import UUID, uuid4

from nts.arc.layer.dom.aggregate_root import AggregateRoot, Entity

from .value_objects import (
    BetaApproach,
    ERPApproach,
    CostOfDebtApproach,
    FirmType,
    SyntheticRatingResult,
    WACCComponent,
)


@dataclass(frozen=True, slots=True)
class CostOfCapitalProfileId:
    """Value object for CostOfCapitalProfile identity."""
    value: UUID
    
    @classmethod
    def generate(cls) -> "CostOfCapitalProfileId":
        return cls(UUID(int=uuid4().int))
    
    def __str__(self) -> str:
        return str(self.value)


@dataclass
class CostOfCapitalProfile(AggregateRoot[CostOfCapitalProfileId]):
    """Root aggregate for Cost of Capital (BC-1)."""
    
    id: CostOfCapitalProfileId
    company_name: str
    country: str
    industry: str
    as_of_date: datetime
    
    # Capital Structure
    market_value_of_equity: Decimal
    market_value_of_debt: Decimal
    cash_and_equivalents: Decimal = Decimal("0")
    preferred_stock_value: Decimal = Decimal("0")
    
    # Derived weights (computed)
    weight_equity: Decimal = Decimal("0")
    weight_debt: Decimal = Decimal("0")
    weight_preferred: Decimal = Decimal("0")
    total_capital: Decimal = Decimal("0")
    
    # Cost of Equity
    beta_approach: BetaApproach = BetaApproach.SINGLE_BUSINESS_US
    levered_beta: Decimal = Decimal("1.0")
    unlevered_beta: Optional[Decimal] = None
    beta_source: str = "INDUSTRY_LOOKUP"
    
    risk_free_rate: Decimal = Decimal("0.0418")  # 4.18% default
    erp_approach: ERPApproach = ERPApproach.COUNTRY
    equity_risk_premium: Decimal = Decimal("0.0423")  # 4.23% default
    country_risk_premium: Decimal = Decimal("0")
    cost_of_equity: Decimal = Decimal("0")
    
    # Cost of Debt
    cost_of_debt_approach: CostOfDebtApproach = CostOfDebtApproach.SYNTHETIC
    pre_tax_cost_of_debt: Decimal = Decimal("0.05")
    marginal_tax_rate: Decimal = Decimal("0.20")
    after_tax_cost_of_debt: Decimal = Decimal("0")
    
    # Synthetic Rating
    synthetic_rating: Optional[str] = None
    synthetic_spread_bps: Optional[int] = None
    interest_coverage_ratio: Optional[Decimal] = None
    firm_type: FirmType = FirmType.LARGE_MED
    
    # WACC Result
    wacc: Decimal = Decimal("0")
    wacc_components: List[WACCComponent] = field(default_factory=list)
    
    # Metadata
    created_at: datetime = field(default_factory=lambda: datetime.now(timezone.utc))
    computed_at: Optional[datetime] = None
    version: int = 0
    
    def __post_init__(self) -> None:
        # Initialize base AggregateRoot
        if not hasattr(self, 'version'):
            self.version = 0
        if not hasattr(self, '_pending_events'):
            object.__setattr__(self, '_pending_events', [])
    
    @property
    def total_capital_computed(self) -> Decimal:
        return self.market_value_of_equity + self.market_value_of_debt + self.preferred_stock_value
    
    def compute_weights(self) -> None:
        """Compute capital weights from market values."""
        total = self.total_capital_computed
        if total <= 0:
            raise ValueError("Total capital must be positive")
        
        self.weight_equity = self.market_value_of_equity / total
        self.weight_debt = self.market_value_of_debt / total
        self.weight_preferred = self.preferred_stock_value / total
        self.total_capital = total
    
    def validate_invariants(self) -> None:
        """Validate domain invariants."""
        # INV-CoC-001: WACC lies between Kd*(1-t) and Ke
        if self.wacc > 0 and self.cost_of_equity > 0 and self.after_tax_cost_of_debt > 0:
            if not (self.after_tax_cost_of_debt <= self.wacc <= self.cost_of_equity):
                raise ValueError(f"WACC invariant violated: {self.after_tax_cost_of_debt} ≤ {self.wacc} ≤ {self.cost_of_equity}")
        
        # INV-CoC-002: Capital weights sum to 1.0
        weight_sum = self.weight_equity + self.weight_debt + self.weight_preferred
        if abs(weight_sum - Decimal("1.0")) > Decimal("0.0001"):
            raise ValueError(f"Capital weights must sum to 1.0, got {weight_sum}")
        
        # INV-CoC-003: Beta lever/unlever consistency
        if self.levered_beta > 0 and self.unlevered_beta is not None:
            de_ratio = self.market_value_of_debt / self.market_value_of_equity if self.market_value_of_equity > 0 else Decimal("0")
            tax_factor = Decimal("1") - self.marginal_tax_rate
            expected_unlevered = self.levered_beta / (Decimal("1") + de_ratio * (Decimal("1") - self.marginal_tax_rate))
            if abs(expected_unlevered - self.unlevered_beta) > Decimal("0.001"):
                raise ValueError(f"Beta lever/unlever inconsistency: expected βU={expected_unlevered}, got {self.unlevered_beta}")
    
    def mark_computed(self) -> None:
        """Mark profile as computed."""
        self.computed_at = datetime.now(timezone.utc)
        self.version += 1


@dataclass
class MarketValueOfDebtCalculator:
    """Calculator for market value of debt (G-01 Gap fix)."""
    
    interest_expense: Decimal
    average_maturity: Decimal  # years
    pre_tax_cost_of_debt: Decimal
    tax_rate: Decimal
    face_value: Optional[Decimal] = None
    is_zero_coupon: bool = False
    is_perpetual: bool = False
    
    def compute_mv_debt(self) -> Decimal:
        """Compute market value of debt as PV of coupons + principal."""
        if self.is_perpetual:
            return self.interest_expense / self.pre_tax_cost_of_debt
        
        if self.is_zero_coupon and self.face_value:
            return self.face_value / ((Decimal("1") + self.pre_tax_cost_of_debt) ** self.average_maturity)
        
        # Standard coupon bond
        # PV of interest coupons
        r = self.pre_tax_cost_of_debt
        n = int(self.average_maturity)
        c = self.interest_expense
        
        if n <= 0:
            raise ValueError("Maturity must be positive")
        
        # PV of annuity (coupons)
        pv_coupons = c * (Decimal("1") - (Decimal("1") + r) ** (-n)) / r
        
        # PV of principal
        face = self.face_value or (c / r if r > 0 else Decimal("0"))
        pv_principal = face * (Decimal("1") + r) ** (-n)
        
        return pv_coupons + pv_principal
    
    def compute_implied_kd(self, market_value_of_debt: Decimal) -> Decimal:
        """Compute implied pre-tax cost of debt given market value."""
        if self.is_perpetual:
            return self.interest_expense / market_value_of_debt
        
        # For standard bonds, solve using approximation
        # Kd ≈ Interest / MV_Debt (approximation)
        return self.interest_expense / market_value_of_debt
    
    def validate_invariants(self) -> None:
        """Validate calculator invariants."""
        if self.average_maturity <= 0:
            raise ValueError("Average maturity must be positive")
        if self.pre_tax_cost_of_debt < 0:
            raise ValueError("Pre-tax cost of debt cannot be negative")
        if not (Decimal("0") <= self.tax_rate <= Decimal("0.5")):
            raise ValueError("Tax rate must be between 0 and 50%")