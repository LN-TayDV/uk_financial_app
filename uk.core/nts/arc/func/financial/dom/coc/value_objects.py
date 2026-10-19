"""nts.arc.func.financial.dom.coc.value_objects — Value Objects for Cost of Capital."""

from __future__ import annotations

from dataclasses import dataclass
from decimal import Decimal
from enum import Enum
from typing import Optional


class BetaApproach(str, Enum):
    SINGLE_BUSINESS_US = "single_us"
    SINGLE_BUSINESS_GLOBAL = "single_global"
    MULTI_BUSINESS = "multi_business"
    DIRECT_INPUT = "direct"


class ERPApproach(str, Enum):
    COUNTRY = "country"
    OPERATING_REGIONS = "regions"
    DIRECT_INPUT = "direct"


class CostOfDebtApproach(str, Enum):
    ACTUAL = "actual"
    ACTUAL_RATING = "actual_rating"
    SYNTHETIC = "synthetic"
    DIRECT_INPUT = "direct"


class FirmType(str, Enum):
    LARGE_MED = "large_med"
    SMALL_RISKY = "small_risky"


class RatingAction(str, Enum):
    """Synthetic rating actions."""
    LOOKUP = "lookup"
    ASSIGNED = "assigned"


@dataclass(frozen=True, slots=True)
class IndustryBetaReference:
    """Reference data for industry beta from Damodaran wacccalc.xls."""
    
    industry_code: str
    industry_name: str
    beta_unlevered: Decimal
    revenue_growth: Decimal
    operating_margin: Decimal
    return_on_capital: Decimal
    tax_rate: Decimal
    debt_to_capital: Decimal
    
    # Source metadata
    source_file: str = "wacccalc.xls"
    source_sheet: str = "Industry Averages"
    as_of_date: str = "2026-01"
    
    def __post_init__(self) -> None:
        if self.beta_unlevered <= 0:
            raise ValueError("Unlevered beta must be positive")
        if not (0 <= self.revenue_growth <= 1):
            raise ValueError("Revenue growth must be between 0 and 1")
        if not (0 <= self.operating_margin <= 1):
            raise ValueError("Operating margin must be between 0 and 1")
        if not (0 <= self.tax_rate <= 0.5):
            raise ValueError("Tax rate must be between 0 and 0.5")


@dataclass(frozen=True, slots=True)
class CountryERPReference:
    """Country Equity Risk Premium reference from Damodaran fcffginzu.xlsx."""
    
    country_code: str  # ISO 3166-1 alpha-2
    country_name: str
    moodys_rating: str
    default_spread_bps: int  # basis points over US
    equity_risk_premium: Decimal  # decimal (e.g., 0.0423 for 4.23%)
    adjusted_erp: Decimal  # ERP + country spread × lambda
    
    # Source metadata
    source_file: str = "fcffginzu.xlsx"
    source_sheet: str = "Country ERP"
    as_of_date: str = "2026-01"
    
    def __post_init__(self) -> None:
        if self.default_spread_bps < 0:
            raise ValueError("Default spread cannot be negative")
        if self.equity_risk_premium < 0:
            raise ValueError("ERP cannot be negative")
        if len(self.country_code) != 2:
            raise ValueError("Country code must be ISO 3166-1 alpha-2")


@dataclass(frozen=True, slots=True)
class SyntheticRatingEntry:
    """Single entry in synthetic rating table (from ratings.xls)."""
    
    icr_threshold: Decimal
    rating: str
    default_spread_bps: int
    large_firm: bool = True
    
    def __post_init__(self) -> None:
        if self.icr_threshold < -1:
            raise ValueError("ICR threshold cannot be less than -1")
        if self.default_spread_bps < 0:
            raise ValueError("Default spread cannot be negative")


@dataclass(frozen=True, slots=True)
class SyntheticRatingTable:
    """Synthetic rating table from ratings.xls - two tables (large/small firms)."""
    
    entries: tuple[SyntheticRatingEntry, ...]
    
    def lookup_rating(self, icr: Decimal, firm_type: FirmType) -> Optional[SyntheticRatingEntry]:
        """Lookup rating for given ICR and firm type.
        
        Small/Risky firms: ICR thresholds multiplied by 1.5
        """
        threshold_multiplier = Decimal("1.5") if firm_type == FirmType.SMALL_RISKY else Decimal("1")
        
        for entry in self.entries:
            if large_firm_only := entry.large_firm:
                if firm_type == FirmType.SMALL_RISKY:
                    continue
            
            threshold = entry.icr_threshold * threshold_multiplier
            if icr >= threshold:
                return entry
        
        # Default to lowest rating
        return min(self.entries, key=lambda e: e.icr_threshold)


@dataclass(frozen=True, slots=True)
class SyntheticRatingResult:
    """Result of synthetic rating assignment."""
    
    icr: Decimal
    rating: str
    default_spread_bps: int
    pre_tax_cost_of_debt: Decimal
    firm_type: FirmType


@dataclass(frozen=True, slots=True)
class WACCComponent:
    """Single component of WACC calculation."""
    
    class Source(str, Enum):
        EQUITY = "equity"
        DEBT = "debt"
        PREFERRED = "preferred"
    
    source: Source
    weight: Decimal
    cost: Decimal
    after_tax_cost: Decimal
    contribution: Decimal  # weight × after_tax_cost
    
    def __post_init__(self) -> None:
        if self.weight < 0:
            raise ValueError("Weight cannot be negative")
        if self.cost < 0:
            raise ValueError("Cost cannot be negative")
        if self.after_tax_cost < 0:
            raise ValueError("After-tax cost cannot be negative")


@dataclass(frozen=True, slots=True)
class IndustryBetaReference:
    """Industry beta reference from Damodaran Industry Averages."""
    
    industry_code: str
    industry_name: str
    beta_unlevered: Decimal
    revenue_growth: Decimal
    operating_margin: Decimal
    return_on_capital: Decimal
    tax_rate: Decimal
    debt_to_capital: Decimal
    
    source_file: str = "wacccalc.xls"
    source_sheet: str = "Industry Averages"
    as_of_date: str = "2026-01"


@dataclass(frozen=True, slots=True)
class CountryERPReference:
    """Country ERP reference from Damodaran."""
    
    country_code: str
    country_name: str
    moodys_rating: str
    default_spread_bps: int
    equity_risk_premium: Decimal
    adjusted_erp: Decimal
    
    source_file: str = "fcffginzu.xlsx"
    source_sheet: str = "Country ERP"
    as_of_date: str = "2026-01"


@dataclass(frozen=True, slots=True)
class SyntheticRatingEntry:
    """Synthetic rating table entry."""
    
    icr_threshold: Decimal
    rating: str
    default_spread_bps: int
    large_firm: bool = True


@dataclass(frozen=True, slots=True)
class SyntheticRatingTable:
    entries: tuple[SyntheticRatingEntry, ...]
    
    def lookup_rating(self, icr: Decimal, firm_type: FirmType) -> Optional[SyntheticRatingEntry]:
        threshold_multiplier = Decimal("1.5") if firm_type == FirmType.SMALL_RISKY else Decimal("1")
        
        for entry in self.entries:
            if entry.large_firm and firm_type == FirmType.SMALL_RISKY:
                continue
            threshold = entry.icr_threshold * threshold_multiplier
            if icr >= threshold:
                return entry
        return min(self.entries, key=lambda e: e.icr_threshold)


@dataclass(frozen=True, slots=True)
class SyntheticRatingResult:
    icr: Decimal
    rating: str
    default_spread_bps: int
    pre_tax_cost_of_debt: Decimal
    firm_type: FirmType