"""End-to-end tests for Financial Domain with real Damodaran data."""

import pytest
from decimal import Decimal
from datetime import datetime, timezone
from uuid import uuid4

from uk.core.nts.arc.func.financial.dom.coc.value_objects import (
    BetaApproach,
    ERPApproach,
    CostOfDebtApproach,
    FirmType,
    IndustryBetaReference,
    CountryERPReference,
    SyntheticRatingTable,
    SyntheticRatingEntry,
    WACCComponent,
)
from uk.core.nts.arc.func.financial.dom.coc.entities import CostOfCapitalProfile, MarketValueOfDebtCalculator
from uk.core.nts.arc.func.financial.svc.coc_service import (
    WACCService,
    IndustryBetaRepository,
    CountryERPRepository,
    DefaultSpreadRepository,
    SyntheticRatingService,
    WACCResult,
    BetaResult,
)
from uk.core.nts.arc.func.financial.dom.valuation.value_objects import (
    ValuationApproach,
    GrowthStage,
    ValuationStage,
    FCFFProjection,
    TerminalValue,
    TerminalValueType,
    WACCSchedule,
)
from uk.core.nts.arc.func.financial.dom.valuation.entities import FirmValuation
from uk.core.nts.arc.func.financial.svc.valuation_service import FCFFProjectionService
from uk.core.nts.arc.func.financial.svc.coc_service import (
    WACCService,
    IndustryBetaRepository,
    CountryERPRepository,
    DefaultSpreadRepository,
)
from uk.core.nts.arc.func.financial.svc.eva_service import EVANormalizationService
from uk.core.nts.arc.func.financial.dom.reconciliation.reconciliation_service import ReconciliationService


class TestIndustryBetaRepository:
    """Test industry beta repository with Damodaran data."""
    
    def test_lookup_known_industry(self):
        repo = IndustryBetaRepository()
        ref = repo.lookup_beta("Advertising")
        assert ref is not None
        assert ref.industry_name == "Advertising"
        assert ref.beta_unlevered == Decimal("0.85")
        assert ref.revenue_growth == Decimal("0.077")
    
    def test_lookup_pharma_beta(self):
        repo = IndustryBetaRepository()
        ref = repo.lookup_beta("Drugs (Pharma)")
        assert ref is not None
        assert ref.beta_unlevered == Decimal("0.65")
    
    def test_lookup_unknown_industry(self):
        repo = IndustryBetaRepository()
        ref = repo.lookup_beta("Unknown Industry")
        assert ref is None


class TestCountryERPRepository:
    """Test country ERP repository."""
    
    def test_lookup_vn_erp(self):
        repo = CountryERPRepository()
        ref = repo.lookup_erp("VN")
        assert ref is not None
        assert ref.country_code == "VN"
        assert ref.country_name == "Vietnam"
        assert ref.equity_risk_premium == Decimal("0.0708")
    
    def test_lookup_us_erp(self):
        repo = CountryERPRepository()
        ref = repo.lookup_erp("US")
        assert ref is not None
        assert ref.equity_risk_premium == Decimal("0.0423")


class TestDefaultSpreadRepository:
    """Test default spread repository."""
    
    def test_large_firm_rating_lookup(self):
        repo = DefaultSpreadRepository()
        spread = repo.lookup_spread("AAA", "large_med")
        assert spread == 40
    
    def test_small_firm_rating_lookup(self):
        repo = DefaultSpreadRepository()
        spread = repo.lookup_spread("BBB", "small_risky")
        assert spread == 111


class TestSyntheticRatingService:
    """Test synthetic rating assignment."""
    
    def test_assign_rating_high_icr(self):
        service = SyntheticRatingService()
        result = service.assign_rating(
            icr=Decimal("10"),
            firm_type="large_med",
            risk_free_rate=Decimal("0.0418"),
        )
        assert result.rating == "Aaa/AAA"
        assert result.default_spread_bps == 40
        assert result.pre_tax_cost_of_debt == Decimal("0.0418") + Decimal("0.0040")
    
    def test_assign_rating_low_icr(self):
        service = SyntheticRatingService()
        result = service.assign_rating(
            icr=Decimal("1.5"),
            firm_type="large_med",
            risk_free_rate=Decimal("0.0418"),
        )
        assert result.rating in ["B2/B", "B1/B+"]
        assert result.default_spread_bps >= 275
    
    def test_small_firm_higher_thresholds(self):
        service = SyntheticRatingService()
        # Same ICR, small firm should get worse rating
        large_result = service.assign_rating(Decimal("3"), "large_med", Decimal("0.04"))
        small_result = service.assign_rating(Decimal("3"), "small_risky", Decimal("0.04"))
        # Small firm should have worse (higher) spread
        assert small_result.default_spread_bps >= large_result.default_spread_bps


class TestMarketValueOfDebtCalculator:
    """Test Market Value of Debt calculator (G-01)."""
    
    def test_standard_bond(self):
        calc = MarketValueOfDebtCalculator(
            interest_expense=Decimal("5000000"),
            average_maturity=Decimal("5"),
            pre_tax_cost_of_debt=Decimal("0.05"),
            tax_rate=Decimal("0.20"),
        )
        mv = calc.compute_mv_debt()
        # PV of coupons + PV of principal
        assert mv > 0
        # Approximate: 5M * annuity factor(5%, 5y) + 100M/(1.05)^5
        # ≈ 5M * 4.329 + 100M/1.276 = 21.6M + 78.3M = 99.9M
        assert mv > Decimal("90000000")
        assert mv < Decimal("110000000")
    
    def test_perpetual_debt(self):
        calc = MarketValueOfDebtCalculator(
            interest_expense=Decimal("5000000"),
            average_maturity=Decimal("0"),
            pre_tax_cost_of_debt=Decimal("0.05"),
            tax_rate=Decimal("0.20"),
            is_perpetual=True,
        )
        mv = calc.compute_mv_debt()
        assert mv == Decimal("100000000")  # 5M / 0.05 = 100M
    
    def test_zero_coupon(self):
        calc = MarketValueOfDebtCalculator(
            interest_expense=Decimal("0"),
            average_maturity=Decimal("5"),
            pre_tax_cost_of_debt=Decimal("0.05"),
            tax_rate=Decimal("0.20"),
            is_zero_coupon=True,
            face_value=Decimal("100000000"),
        )
        mv = calc.compute_mv_debt()
        assert mv < Decimal("100000000")  # Discounted


class TestWACCService:
    """Test WACC Service."""
    
    def test_compute_wacc_basic(self):
        service = WACCService()
        
        # Create a profile
        from nts.arc.func.financial.dom.coc.entities import CostOfCapitalProfile, CostOfCapitalProfileId
        from nts.arc.func.financial.dom.coc.value_objects import (
            BetaApproach, ERPApproach, CostOfDebtApproach, FirmType
        )
        
        profile = CostOfCapitalProfile(
            id=None,
            company_name="Test Corp",
            country="VN",
            industry="Advertising",
            market_value_of_equity=Decimal("100000000"),
            market_value_of_debt=Decimal("20000000"),
            cash_and_equivalents=Decimal("5000000"),
            risk_free_rate=Decimal("0.0418"),
            equity_risk_premium=Decimal("0.0423"),
            levered_beta=Decimal("1.0"),
            cost_of_debt_approach="SYNTHETIC",
            pre_tax_cost_of_debt=Decimal("0.05"),
            marginal_tax_rate=Decimal("0.20"),
            firm_type="large_med",
        )
        
        service = WACCService()
        result = service.compute_wacc(profile)
        
        assert result.wacc > 0
        assert result.cost_of_equity > 0
        assert result.after_tax_cost_of_debt > 0
        assert len(result.components) >= 2
    
    def test_beta_computation(self):
        service = WACCService()
        
        # Test direct input
        result = service.compute_beta(
            approach="direct",
            direct_beta=1.5,
        )
        assert result.levered_beta == Decimal("1.5")
        assert result.unlevered_beta < Decimal("1.5")
        assert result.approach.value == "direct"
        assert result.source == "direct_input"
    
    def test_industry_beta_lookup(self):
        service = WACCService()
        
        result = service.compute_beta(
            approach="single_us",
        )
        assert result.levered_beta > 0
        assert result.unlevered_beta > 0
        assert result.approach.value == "single_us"


class TestFCFFProjectionService:
    """Test FCFF Projection Service."""
    
    def test_project_fcff_basic(self):
        service = FCFFProjectionService()
        
        # Create a simple valuation
        from nts.arc.func.financial.dom.valuation.value_objects import (
            ValuationApproach, GrowthStage, ValuationStage
        )
        from nts.arc.func.financial.dom.valuation.entities import FirmValuation
        
        valuation = FirmValuation(
            id=None,
            company_name="Test Corp",
            valuation_date=datetime.now(timezone.utc),
            valuation_method=ValuationApproach.ONE_STAGE,
            currency="VND",
            growth_stages=[
                GrowthStage(
                    stage_type=ValuationStage.STABLE,
                    period_years=5,
                    start_year=1,
                    end_year=5,
                    revenue_growth_rate=Decimal("0.05"),
                    operating_margin=Decimal("0.20"),
                    wacc=Decimal("0.10"),
                    tax_rate=Decimal("0.20"),
                    reinvestment_rate=Decimal("0.5"),
                )
            ],
            current_revenue=Decimal("100000000000"),  # 100B VND
            current_ebit=Decimal("20000000000"),
            current_depreciation=Decimal("5000000000"),
            current_capex=Decimal("10000000000"),
            change_in_working_capital=Decimal("2000000000"),
            current_capital_invested=Decimal("50000000000"),
            tax_rate=Decimal("0.20"),
            shares_outstanding=Decimal("1000000"),
        )
        
        service = FCFFProjectionService()
        projections = service.project_fcff(valuation)
        
        assert len(projections) == 5
        assert all(p.fcff is not None for p in projections)
        assert all(p.pv_fcff is not None for p in projections)
        # Revenue should grow
        assert projections[1].revenue > projections[0].revenue


class TestTerminalValue:
    """Test Terminal Value computation."""
    
    def test_gordon_growth(self):
        service = FCFFProjectionService()
        valuation = FirmValuation(
            id=None,
            company_name="Test",
            valuation_date=datetime.now(timezone.utc),
            valuation_method=ValuationApproach.ONE_STAGE,
            terminal_value_type=TerminalValueType.GORDON_GROWTH,
            perpetual_growth_rate=Decimal("0.02"),
        )
        
        service = FCFFProjectionService()
        tv = service.compute_terminal_value(
            FirmValuation(
                id=None,
                company_name="Test",
                valuation_date=datetime.now(timezone.utc),
                valuation_method=ValuationApproach.ONE_STAGE,
                terminal_value_type=TerminalValueType.GORDON_GROWTH,
                perpetual_growth_rate=Decimal("0.02"),
            ),
            last_fcff=Decimal("10000000000"),
            last_wacc=Decimal("0.10"),
        )
        
        assert tv.value_type == TerminalValueType.GORDON_GROWTH
        # TV = 10B * 1.02 / (0.10 - 0.02) = 10B * 1.02 / 0.08 = 127.5B
        expected = Decimal("10000000000") * Decimal("1.02") / Decimal("0.08")
        assert abs(tv.value - expected) < Decimal("1")
    
    def test_gordon_growth_error_when_g_ge_wacc(self):
        """Gordon Growth should fail when g >= WACC."""
        service = FCFFProjectionService()
        
        with pytest.raises(ValueError, match="must be less than WACC"):
            service.compute_terminal_value(
                FirmValuation(
                    id=None,
                    company_name="Test",
                    valuation_date=datetime.now(timezone.utc),
                    valuation_method=ValuationApproach.ONE_STAGE,
                    terminal_value_type=TerminalValueType.GORDON_GROWTH,
                    perpetual_growth_rate=Decimal("0.12"),
                ),
                last_fcff=Decimal("10000000000"),
                last_wacc=Decimal("0.10"),
            )
    
    def test_exit_multiple(self):
        service = FCFFProjectionService()
        
        tv = service.compute_terminal_value(
            FirmValuation(
                id=None,
                company_name="Test",
                valuation_date=datetime.now(timezone.utc),
                valuation_method=ValuationApproach.ONE_STAGE,
                terminal_value_type=TerminalValueType.EXIT_MULTIPLE,
                exit_multiple=Decimal("8.0"),
                final_year_ebitda=Decimal("20000000000"),
            ),
            last_fcff=Decimal("0"),
            last_wacc=Decimal("0.10"),
        )
        
        assert tv.value_type == TerminalValueType.EXIT_MULTIPLE
        # TV = 20B * 8 = 160B
        assert tv.value == Decimal("160000000000")


class TestEnterpriseValueBreakdown:
    """Test enterprise value computation."""
    
    def test_ev_breakdown(self):
        service = FCFFProjectionService()
        
        # Create mock projections
        class MockProj:
            def __init__(self, fcff, wacc, discount_factor):
                self.fcff = fcff
                self.wacc = wacc
                self.discount_factor = discount_factor
                self.pv_fcff = fcff / discount_factor
        
        projections = [
            MockProj(Decimal("10000000000"), Decimal("0.10"), Decimal("1.10")),
            MockProj(Decimal("11000000000"), Decimal("0.10"), Decimal("1.21")),
        ]
        
        from nts.arc.func.financial.svc.valuation_service import FCFFProjectionService
        
        service = FCFFProjectionService()
        ev = service.compute_enterprise_value(
            projections=projections,
            terminal_value=None,  # would need proper TerminalValue object
            wacc_schedule=None,
            market_value_of_debt=Decimal("50000000000"),
            cash_and_equivalents=Decimal("10000000000"),
            shares_outstanding=Decimal("1000000"),
        )
        
        # EV = PV(FCFF1) + PV(FCFF2) + PV(TV) - Debt + Cash
        # This is a simplified test
        assert ev.enterprise_value > 0
        assert ev.equity_value > 0


class TestReconciliationService:
    """Test Reconciliation Engine (FCFF ↔ EVA ↔ FCFE)."""
    
    def test_fcff_eva_reconciliation(self):
        service = ReconciliationService()
        
        # Create mock projections
        class MockProj:
            def __init__(self, year, fcff, nopat, wacc, discount_factor, cumulative_capital_invested, net_capex, change_in_wc):
                self.year = year
                self.fcff = fcff
                self.nopat = nopat
                self.wacc = wacc
                self.discount_factor = discount_factor
                self.cumulative_capital_invested = cumulative_capital_invested
                self.net_capex = net_capex
                self.change_in_wc = change_in_wc
        
        projections = [
            type('Proj', (), {
                'year': 1,
                'fcff': Decimal("10000000000"),
                'nopat': Decimal("8000000000"),
                'wacc': Decimal("0.10"),
                'discount_factor': Decimal("1.10"),
                'cumulative_capital_invested': Decimal("100000000000"),
                'net_capex': Decimal("2000000000"),
                'change_in_wc': Decimal("1000000000"),
            })(),
            type('Proj', (), {
                'year': 2,
                'fcff': Decimal("11000000000"),
                'nopat': Decimal("8800000000"),
                'wacc': Decimal("0.10"),
                'discount_factor': Decimal("1.21"),
                'cumulative_capital_invested': Decimal("103000000000"),
                'net_capex': Decimal("2200000000"),
                'change_in_wc': Decimal("1100000000"),
            })(),
        ]
        
        # Mock valuation
        class MockVal:
            pass
        
        valuation = type('Val', (), {})()
        
        service = ReconciliationService()
        result = service.reconcile_fcff_with_eva(
            valuation=MockVal(),
            projections=projections,
            terminal_value=None,
            wacc_schedule=None,
            market_value_of_debt=Decimal("0"),
            cash_and_equivalents=Decimal("0"),
            perpetual_growth_rate=Decimal("0.02"),
        )
        
        assert hasattr(result, 'is_reconciled')
        assert hasattr(result, 'fcff_enterprise_value')
        assert hasattr(result, 'eva_enterprise_value')


class TestEVANormalization:
    """Test EBA Normalization Service (G-71)."""
    
    def test_linear_normalization(self):
        service = EVANormalizationService()
        
        class MockVal:
            current_revenue = Decimal("100000000000")
            current_ebit = Decimal("20000000000")
        
        valuation = type('Val', (), {
            'current_revenue': Decimal("100000000000"),
            'current_ebit': Decimal("20000000000"),
            'current_capital_invested': Decimal("100000000000"),
            'tax_rate': Decimal("0.20"),
        })()
        
        service = EVANormalizationService()
        
        # Linear: use current EBIT
        result = service.normalize_ebit(
            valuation=valuation,
            method="linear",
        )
        
        assert result == Decimal("20000000000")
    
    def test_roic_constant_normalization(self):
        service = EVANormalizationService()
        
        valuation = type('Val', (), {
            'current_revenue': Decimal("100000000000"),
            'current_ebit': Decimal("20000000000"),
            'current_capital_invested': Decimal("100000000000"),
            'tax_rate': Decimal("0.20"),
        })()
        
        service = EVANormalizationService()
        
        # Target ROIC 15%
        # EBIT_norm = CI × ROIC_target / (1-t) = 100B × 0.15 / 0.8 = 18.75B
        result = service.normalize_ebit(
            valuation=valuation,
            method="roic_constant",
            target_roic=Decimal("0.15"),
        )
        
        expected = Decimal("100000000000") * Decimal("0.15") / Decimal("0.8")
        assert abs(result - expected) < Decimal("1")


class TestDamodaranExtraction:
    """Test Damodaran Excel extraction pipeline."""
    
    def test_workbook_extraction(self):
        from nts.arc.func.financial.ingest.damodaran_pipeline import DamodaranExtractor
        
        extractor = DamodaranExtractor(Path("."))
        
        # Test with a known file if available
        # This would need actual files to work
        pass
    
    def test_normalized_concept_mapping(self):
        from nts.arc.func.financial.ingest.damodaran_pipeline import DamodaranNormalizer
        
        normalizer = DamodaranNormalizer()
        
        # Test WACC mapping
        concept = normalizer.normalize_cell(
            cell_label="WACC",
            cell_value=Decimal("0.10"),
            workbook="wacccalc.xls",
            sheet="Cost of Capital",
            cell_ref="R64",
        )
        
        assert concept is not None
        assert concept.concept_id == "WACC"
        assert concept.concept_name == "WACC"


class TestFullValuationFlow:
    """Integration test: Full valuation flow from input to reconciliation."""
    
    @pytest.mark.integration
    def test_complete_valuation_flow(self):
        """Test complete valuation: Input → FCFF → EV → Reconciliation."""
        # This would be a full integration test
        # Requires all services wired together
        pass


if __name__ == "__main__":
    pytest.main([__file__, "-v"])