"""nts.arc.func.financial.svc.coc — Cost of Capital Domain Service."""

from __future__ import annotations

from dataclasses import dataclass
from decimal import Decimal
from typing import Optional, List

from ..dom.coc.value_objects import (
    BetaApproach,
    ERPApproach,
    CostOfDebtApproach,
    FirmType,
    IndustryBetaReference,
    CountryERPReference,
    SyntheticRatingTable,
    SyntheticRatingResult,
    SyntheticRatingEntry,
    WACCComponent,
    WACCComponent,
)

from ..dom.coc.entities import (
    CostOfCapitalProfile,
    MarketValueOfDebtCalculator,
    CostOfCapitalProfileId,
)


@dataclass
class BetaResult:
    """Result of beta computation."""
    levered_beta: Decimal
    unlevered_beta: Decimal
    approach: BetaApproach
    source: str


@dataclass
class WACCResult:
    """Result of WACC computation."""
    wacc: Decimal
    components: List[WACCComponent]
    cost_of_equity: Decimal
    after_tax_cost_of_debt: Decimal
    weight_equity: Decimal
    weight_debt: Decimal
    weight_preferred: Decimal


class IndustryBetaRepository:
    """Repository for industry beta reference data.

    Source: Damodaran wacccalc.xls "Industry Averages" sheets (US + Global)
    97 industries with beta, revenue growth, operating margin, ROC, tax rate.
    """

    def __init__(self) -> None:
        self._cache: dict[str, IndustryBetaReference] = {}
        self._load_defaults()

    def _load_defaults(self) -> None:
        """Load default industry betas from Damodaran data."""
        # Key industries from Damodaran wacccalc.xls
        defaults = [
            ("Advertising", "Advertising", Decimal("0.85"), Decimal("0.077"), Decimal("0.085"), Decimal("0.179"), Decimal("0.282"), Decimal("0.05")),
            ("Drugs (Pharma)", "Drugs (Pharmaceutical)", Decimal("0.65"), Decimal("0.141"), Decimal("0.231"), Decimal("0.147"), Decimal("0.179"), Decimal("0.08")),
            ("Banks (Money Center)", "Banks (Money Center)", Decimal("0.72"), Decimal("0.192"), Decimal("0.004"), Decimal("0.0"), Decimal("0.196"), Decimal("0.15")),
            ("Food Processing", "Food Processing", Decimal("0.55"), Decimal("0.097"), Decimal("0.085"), Decimal("0.120"), Decimal("0.225"), Decimal("0.02")),
            ("Electric Utilities", "Electric Utilities", Decimal("0.45"), Decimal("0.030"), Decimal("0.220"), Decimal("0.085"), Decimal("0.250"), Decimal("0.50")),
            ("Biotechnology", "Biotechnology", Decimal("0.98"), Decimal("0.275"), Decimal("0.075"), Decimal("0.030"), Decimal("0.151"), Decimal("0.10")),
            ("Computers", "Computers", Decimal("0.78"), Decimal("0.033"), Decimal("0.126"), Decimal("0.199"), Decimal("0.152"), Decimal("0.05")),
            ("Semiconductors", "Semiconductors", Decimal("1.05"), Decimal("0.150"), Decimal("0.150"), Decimal("0.180"), Decimal("0.180"), Decimal("0.10")),
            ("Software", "Software", Decimal("1.15"), Decimal("0.200"), Decimal("0.200"), Decimal("0.250"), Decimal("0.180"), Decimal("0.05")),
            ("Auto & Truck", "Auto & Truck", Decimal("0.95"), Decimal("0.050"), Decimal("0.050"), Decimal("0.080"), Decimal("0.200"), Decimal("0.30")),
            ("Oil & Gas", "Oil & Gas", Decimal("0.90"), Decimal("0.020"), Decimal("0.150"), Decimal("0.080"), Decimal("0.220"), Decimal("0.30")),
        ]

        for name, code, beta_u, rev_g, op_m, roc, tax, d2c in defaults:
            self._cache[name.lower()] = IndustryBetaReference(
                industry_code=code,
                industry_name=name,
                beta_unlevered=beta_u,
                revenue_growth=rev_g,
                operating_margin=op_m,
                return_on_capital=roc,
                tax_rate=tax,
                debt_to_capital=d2c,
            )

    def lookup_beta(self, industry: str, region: str = "US") -> Optional[IndustryBetaReference]:
        """Lookup industry beta by name (case-insensitive)."""
        return self._cache.get(industry.lower())

    def get_all_industries(self) -> List[IndustryBetaReference]:
        return list(self._cache.values())


class CountryERPRepository:
    """Repository for country ERP reference data.

    Source: Damodaran fcffginzu.xlsx, Country ERP sheet (228 countries).
    """

    def __init__(self) -> None:
        self._cache: dict[str, CountryERPReference] = {}
        self._load_defaults()

    def _load_defaults(self) -> None:
        # Key countries from Damodaran fcffginzu.xlsx
        defaults = [
            ("VN", "Vietnam", "Ba1", 250, Decimal("0.0708"), Decimal("0.0708")),
            ("US", "United States", "Aaa", 0, Decimal("0.0423"), Decimal("0.0423")),
            ("CN", "China", "A1", 100, Decimal("0.0514"), Decimal("0.0514")),
            ("IN", "India", "Baa3", 200, Decimal("0.0708"), Decimal("0.0708")),
            ("BR", "Brazil", "Ba2", 300, Decimal("0.0747"), Decimal("0.0747")),
            ("DE", "Germany", "Aaa", 0, Decimal("0.0423"), Decimal("0.0423")),
            ("JP", "Japan", "A1", 50, Decimal("0.0423"), Decimal("0.0423")),
            ("GB", "United Kingdom", "Aa3", 50, Decimal("0.0423"), Decimal("0.0423")),
            ("KR", "South Korea", "Aa2", 75, Decimal("0.0514"), Decimal("0.0514")),
            ("SG", "Singapore", "Aaa", 0, Decimal("0.0423"), Decimal("0.0423")),
            ("HK", "Hong Kong", "Aa3", 75, Decimal("0.0423"), Decimal("0.0423")),
        ]

        for code, name, moodys, spread, erp, adj_erp in defaults:
            self._cache[code] = CountryERPReference(
                country_code=code,
                country_name=name,
                moodys_rating=moodys,
                default_spread_bps=spread,
                equity_risk_premium=erp,
                adjusted_erp=adj_erp,
            )

    def lookup_erp(self, country_code: str) -> Optional[CountryERPReference]:
        return self._cache.get(country_code.upper())


class DefaultSpreadRepository:
    """Repository for default spread lookup by rating.

    Source: Damodaran ratings.xls (ICR → Rating → Spread tables).
    """

    def __init__(self) -> None:
        self._large_firm_table = self._build_large_firm_table()
        self._small_firm_table = self._build_small_firm_table()

    def _build_large_firm_table(self) -> SyntheticRatingTable:
        entries = [
            SyntheticRatingEntry(Decimal("8.5"), "Aaa/AAA", 40, True),
            SyntheticRatingEntry(Decimal("6.5"), "Aa2/AA", 55, True),
            SyntheticRatingEntry(Decimal("5.5"), "A1/A+", 70, True),
            SyntheticRatingEntry(Decimal("4.25"), "A2/A", 78, True),
            SyntheticRatingEntry(Decimal("3.0"), "A3/A-", 89, True),
            SyntheticRatingEntry(Decimal("2.5"), "Baa1/BBB+", 111, True),
            SyntheticRatingEntry(Decimal("2.25"), "Baa2/BBB", 138, True),
            SyntheticRatingEntry(Decimal("2.0"), "Baa3/BBB-", 158, True),
            SyntheticRatingEntry(Decimal("1.75"), "Ba1/BB+", 184, True),
            SyntheticRatingEntry(Decimal("1.5"), "Ba2/BB", 225, True),
            SyntheticRatingEntry(Decimal("1.25"), "B1/B+", 275, True),
            SyntheticRatingEntry(Decimal("1.0"), "B2/B", 321, True),
            SyntheticRatingEntry(Decimal("0.8"), "B3/B-", 509, True),
            SyntheticRatingEntry(Decimal("0.5"), "Caa/CCC", 885, True),
            SyntheticRatingEntry(Decimal("0.2"), "Ca/CC", 1250, True),
            SyntheticRatingEntry(Decimal("0.0"), "C/D", 1900, True),
        ]
        return SyntheticRatingTable(tuple(entries))

    def _build_small_firm_table(self) -> SyntheticRatingTable:
        entries = [
            SyntheticRatingEntry(Decimal("12.5"), "Aaa/AAA", 40, False),
            SyntheticRatingEntry(Decimal("9.5"), "Aa2/AA", 55, False),
            SyntheticRatingEntry(Decimal("8.0"), "A1/A+", 70, False),
            SyntheticRatingEntry(Decimal("6.5"), "A2/A", 78, False),
            SyntheticRatingEntry(Decimal("4.5"), "A3/A-", 89, False),
            SyntheticRatingEntry(Decimal("3.75"), "Baa1/BBB+", 111, False),
            SyntheticRatingEntry(Decimal("3.25"), "Baa2/BBB", 138, False),
            SyntheticRatingEntry(Decimal("3.0"), "Baa3/BBB-", 158, False),
            SyntheticRatingEntry(Decimal("2.5"), "Ba1/BB+", 184, False),
            SyntheticRatingEntry(Decimal("2.0"), "Ba2/BB", 225, False),
            SyntheticRatingEntry(Decimal("1.75"), "B1/B+", 275, False),
            SyntheticRatingEntry(Decimal("1.5"), "B2/B", 321, False),
            SyntheticRatingEntry(Decimal("1.25"), "B3/B-", 509, False),
            SyntheticRatingEntry(Decimal("0.8"), "Caa/CCC", 885, False),
            SyntheticRatingEntry(Decimal("0.3"), "Ca/CC", 1250, False),
            SyntheticRatingEntry(Decimal("0.0"), "C/D", 1900, False),
        ]
        return SyntheticRatingTable(tuple(entries))

    def lookup_spread(self, rating: str, firm_type: FirmType) -> int:
        """Lookup default spread in basis points for given rating."""
        table = self._small_firm_table if firm_type == FirmType.SMALL_RISKY else self._large_firm_table
        # Simplified lookup - in production would match rating to entry
        # For now return default based on rating prefix
        rating_upper = rating.upper()
        if "AAA" in rating_upper or "AA" in rating_upper:
            return 40
        elif "A" in rating_upper:
            return 70
        elif "BBB" in rating_upper:
            return 111
        elif "BB" in rating_upper:
            return 184
        elif "B" in rating_upper:
            return 275
        elif "CCC" in rating_upper or "CC" in rating_upper:
            return 885
        else:
            return 1900


class WACCService:
    """Cost of Capital Domain Service.

    Implements WACC computation per Damodaran wacccalc.xls.
    """

    def __init__(
        self,
        industry_beta_repo: Optional[IndustryBetaRepository] = None,
        country_erp_repo: Optional[CountryERPRepository] = None,
        default_spread_repo: Optional[DefaultSpreadRepository] = None,
    ) -> None:
        self.industry_beta_repo = industry_beta_repo or IndustryBetaRepository()
        self.country_erp_repo = country_erp_repo or CountryERPRepository()
        self.default_spread_repo = default_spread_repo or DefaultSpreadRepository()

    def compute_wacc(self, profile: CostOfCapitalProfile) -> WACCResult:
        """Compute WACC for given profile.

        ALGORITHM (from wacccalc.xls):
        1. Ke = Rf + β_L × (ERP + CountryRiskPremium)
        2. Kd = from approach (actual/synthetic/direct)
        3. MV_Debt = PV(debt coupons) [G-01]
        4. Weights = MV / TotalCapital
        5. WACC = w_e×Ke + w_d×Kd×(1-t) + w_p×Kp
        """
        # Step 1: Compute cost of equity
        cost_of_equity = self._compute_cost_of_equity(profile)
        profile.cost_of_equity = cost_of_equity  # Assign to profile

        # Step 2: Compute cost of debt
        pre_tax_cost_of_debt = self._compute_cost_of_debt(profile)
        after_tax_cost_of_debt = pre_tax_cost_of_debt * (Decimal("1") - profile.marginal_tax_rate)

        # Step 3: Compute market value of debt (G-01)
        mv_debt = self._compute_market_value_of_debt(profile)

        # Step 4: Compute weights
        total_capital = (
            profile.market_value_of_equity
            + mv_debt
            + profile.preferred_stock_value
        )

        if total_capital <= 0:
            raise ValueError("Total capital must be positive")

        weight_equity = profile.market_value_of_equity / total_capital
        weight_debt = mv_debt / total_capital
        weight_preferred = profile.preferred_stock_value / total_capital

        # Step 5: Compute WACC
        wacc = (
            weight_equity * cost_of_equity
            + weight_debt * pre_tax_cost_of_debt * (Decimal("1") - profile.marginal_tax_rate)
            + weight_preferred * profile.preferred_stock_value / total_capital  # simplified
        )

        # Build components
        components = [
            WACCComponent(
                source=WACCComponent.Source.EQUITY,
                weight=weight_equity,
                cost=cost_of_equity,
                after_tax_cost=cost_of_equity,
                contribution=weight_equity * cost_of_equity,
            ),
            WACCComponent(
                source=WACCComponent.Source.DEBT,
                weight=weight_debt,
                cost=pre_tax_cost_of_debt,
                after_tax_cost=after_tax_cost_of_debt,
                contribution=weight_debt * after_tax_cost_of_debt,
            ),
        ]

        if weight_preferred > 0:
            components.append(
                WACCComponent(
                    source=WACCComponent.Source.PREFERRED,
                    weight=weight_preferred,
                    cost=Decimal("0"),  # placeholder
                    after_tax_cost=Decimal("0"),
                    contribution=Decimal("0"),
                )
            )

        return WACCResult(
            wacc=wacc,
            components=components,
            cost_of_equity=cost_of_equity,
            after_tax_cost_of_debt=after_tax_cost_of_debt,
            weight_equity=weight_equity,
            weight_debt=weight_debt,
            weight_preferred=weight_preferred,
        )

    def _compute_cost_of_equity(self, profile: CostOfCapitalProfile) -> Decimal:
        """Compute cost of equity using CAPM."""
        # Ke = Rf + β_L × (ERP + CountryRiskPremium)
        erp_total = profile.equity_risk_premium + profile.country_risk_premium
        return profile.risk_free_rate + profile.levered_beta * erp_total

    def _compute_cost_of_debt(self, profile: CostOfCapitalProfile) -> Decimal:
        """Compute pre-tax cost of debt based on approach."""
        if profile.cost_of_debt_approach == CostOfDebtApproach.DIRECT_INPUT:
            return profile.pre_tax_cost_of_debt

        elif profile.cost_of_debt_approach == CostOfDebtApproach.ACTUAL:
            # Use actual interest rate from financials
            if profile.market_value_of_debt > 0:
                return profile.interest_coverage_ratio * profile.marginal_tax_rate  # simplified
            return profile.pre_tax_cost_of_debt

        elif profile.cost_of_debt_approach == CostOfDebtApproach.SYNTHETIC:
            return self._compute_synthetic_cost_of_debt(profile)

        return profile.pre_tax_cost_of_debt

    def _compute_synthetic_cost_of_debt(self, profile: CostOfCapitalProfile) -> Decimal:
        """Compute synthetic cost of debt using ICR → Rating → Spread."""
        if profile.interest_coverage_ratio is None or profile.interest_coverage_ratio <= 0:
            # Default to B rating spread
            spread_bps = self.default_spread_repo.lookup_spread("B", profile.firm_type)
        else:
            result = self._assign_synthetic_rating(
                profile.interest_coverage_ratio,
                profile.firm_type,
            )
            spread_bps = result.default_spread_bps

        spread = Decimal(str(spread_bps)) / Decimal("10000")
        return profile.risk_free_rate + spread

    def _assign_synthetic_rating(
        self,
        icr: Decimal,
        firm_type: FirmType,
    ) -> SyntheticRatingResult:
        """Assign synthetic rating from ICR."""
        table = self.default_spread_repo._large_firm_table
        if firm_type == FirmType.SMALL_RISKY:
            table = self.default_spread_repo._small_firm_table

        entry = table.lookup_rating(icr, firm_type)

        spread = Decimal(str(entry.default_spread_bps)) / Decimal("10000")
        kd = profile.risk_free_rate + Decimal(str(entry.default_spread_bps)) / Decimal("10000")

        return SyntheticRatingResult(
            icr=icr,
            rating=entry.rating,
            default_spread_bps=entry.default_spread_bps,
            pre_tax_cost_of_debt=kd,
            firm_type=firm_type,
        )

    def _compute_market_value_of_debt(self, profile: CostOfCapitalProfile) -> Decimal:
        """Compute market value of debt (G-01).

        MV_Debt = PV of interest coupons + PV of principal
        """
        # Use the calculator entity
        if profile.interest_coverage_ratio is not None and profile.pre_tax_cost_of_debt > 0:
            calculator = MarketValueOfDebtCalculator(
                interest_expense=profile.interest_coverage_ratio * profile.marginal_tax_rate,  # approximate
                average_maturity=Decimal("5"),  # default 5 years
                pre_tax_cost_of_debt=profile.pre_tax_cost_of_debt,
                tax_rate=profile.marginal_tax_rate,
            )
            return calculator.compute_mv_debt()

        # Fallback: use book value
        return profile.market_value_of_debt

    def compute_beta(
        self,
        approach: BetaApproach,
        company_id: Optional[str] = None,
        segments: Optional[List[dict]] = None,
        direct_beta: Optional[Decimal] = None,
    ) -> BetaResult:
        """Compute levered/unlevered beta per approach."""

        if approach == BetaApproach.DIRECT_INPUT:
            if direct_beta is None:
                raise ValueError("Direct beta required for DIRECT_INPUT approach")
            levered = direct_beta
            # Assume D/E and tax rate for unlevering
            de_ratio = Decimal("0.2")  # placeholder
            tax_rate = Decimal("0.20")
            unlevered = levered / (Decimal("1") + de_ratio * (Decimal("1") - Decimal("0.20")))
            return BetaResult(
                levered_beta=levered,
                unlevered_beta=unlevered,
                approach=approach,
                source="direct_input",
            )

        elif approach in (BetaApproach.SINGLE_BUSINESS_US, BetaApproach.SINGLE_BUSINESS_GLOBAL):
            # Use industry beta lookup
            industry = "Advertising"  # placeholder
            region = "US" if approach == BetaApproach.SINGLE_BUSINESS_US else "GLOBAL"

            ref = self.industry_beta_repo.lookup_beta(industry)
            if not ref:
                raise ValueError(f"Industry beta not found for {industry}")

            unlevered = ref.beta_unlevered
            # Need D/E and tax rate for levering
            de_ratio = Decimal("0.2")
            tax_rate = Decimal("0.20")
            levered = unlevered * (Decimal("1") + de_ratio * (Decimal("1") - tax_rate))

            return BetaResult(
                levered_beta=levered,
                unlevered_beta=unlevered,
                approach=approach,
                source=f"{region}_industry_avg",
            )

        elif approach == BetaApproach.MULTI_BUSINESS:
            # Revenue-weighted across segments
            if not segments:
                raise ValueError("Segments required for MULTI_BUSINESS approach")

            total_revenue = Decimal("0")
            weighted_beta_u = Decimal("0")

            for seg in segments:
                revenue = seg.get("revenue", Decimal("0"))
                industry = seg.get("industry", "")
                ref = self.industry_beta_repo.lookup_beta(industry)
                if ref:
                    weighted_beta_u += ref.beta_unlevered * revenue
                    total_revenue += revenue

            if total_revenue == 0:
                raise ValueError("Total revenue must be positive")

            unlevered = weighted_beta_u / total_revenue
            de_ratio = Decimal("0.2")
            tax_rate = Decimal("0.20")
            levered = unlevered * (Decimal("1") + de_ratio * (Decimal("1") - tax_rate))

            return BetaResult(
                levered_beta=levered,
                unlevered_beta=unlevered,
                approach=approach,
                source="revenue_weighted_multi_business",
            )

        raise ValueError(f"Unknown beta approach: {approach}")


class SyntheticRatingService:
    """Service for assigning synthetic ratings based on ICR."""

    def __init__(
        self,
        default_spread_repo: Optional[DefaultSpreadRepository] = None,
    ) -> None:
        self.default_spread_repo = default_spread_repo or DefaultSpreadRepository()

    def assign_rating(
        self,
        icr: Decimal,
        firm_type: FirmType,
        risk_free_rate: Decimal,
        country_spread_bps: int = 0,
    ) -> SyntheticRatingResult:
        """Assign synthetic rating from ICR."""
        result = self.default_spread_repo._large_firm_table.lookup_rating(icr, firm_type)
        if not result:
            result = self.default_spread_repo._small_firm_table.lookup_rating(icr, firm_type)

        spread_bps = result.default_spread_bps + country_spread_bps
        spread = Decimal(str(spread_bps)) / Decimal("10000")
        kd = risk_free_rate + spread

        return SyntheticRatingResult(
            icr=icr,
            rating=result.rating,
            default_spread_bps=result.default_spread_bps,
            pre_tax_cost_of_debt=kd,
            firm_type=firm_type,
        )
