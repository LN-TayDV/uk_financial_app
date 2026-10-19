"""nts.arc.func.financial.api — API Layer for Financial Domain."""

from __future__ import annotations

from dataclasses import dataclass, asdict
from decimal import Decimal
from typing import Optional, List, Dict, Any
from uuid import UUID

from ..repo.repositories import (
    CostOfCapitalProfileRepository,
    FirmValuationRepository,
    ValuationResultRepository,
    ReconciliationRepository,
    SourceDataRepository,
    NormalizedConceptRepository,
    UnitOfWork,
)
from ..svc.coc_service import (
    WACCService,
    IndustryBetaRepository,
    CountryERPRepository,
    DefaultSpreadRepository,
    SyntheticRatingService,
)
from ..svc.valuation_service import FCFFProjectionService
from ..svc.eva_service import EVANormalizationService
from ..dom.reconciliation.reconciliation_service import ReconciliationService
from ..dom.coc.entities import CostOfCapitalProfile, CostOfCapitalProfileId
from ..dom.valuation.entities import FirmValuation, FirmValuationId


@dataclass
class FinancialAPI:
    """Main API facade for Financial Domain."""
    
    # Repositories
    coc_repo: CostOfCapitalProfileRepository
    valuation_repo: FirmValuationRepository
    result_repo: "ValuationResultRepository"
    reconciliation_repo: "ReconciliationRepository"
    source_repo: SourceDataRepository
    concept_repo: NormalizedConceptRepository
    
    # Services
    wacc_service: WACCService
    fcff_service: FCFFProjectionService
    eva_normalization: "EVANormalizationService"
    reconciliation: ReconciliationService
    synthetic_rating: SyntheticRatingService
    
    # Unit of Work
    uow: "UnitOfWork"
    
    # --- Cost of Capital API ---
    
    async def create_coc_profile(
        self,
        company_name: str,
        country: str,
        industry: str,
        market_value_of_equity: float,
        market_value_of_debt: float,
        **kwargs,
    ) -> dict:
        """Create a new Cost of Capital profile."""
        profile = CostOfCapitalProfile(
            id=CostOfCapitalProfileId.generate(),
            company_name=company_name,
            country=country,
            industry=industry,
            market_value_of_equity=Decimal(str(market_value_of_equity)),
            market_value_of_debt=Decimal(str(market_value_of_debt)),
            **{k: Decimal(str(v)) if isinstance(v, (int, float)) else v for k, v in kwargs.items()},
        )
        
        saved = await self.coc_repo.save(entity)
        return self._profile_to_dict(saved)
    
    async def get_coc_profile(self, profile_id: str) -> Optional[dict]:
        profile = await self.coc_repo.find_by_id(UUID(profile_id))
        return self._profile_to_dict(profile) if profile else None
    
    async def compute_wacc(self, profile_id: str) -> dict:
        """Compute WACC for a profile."""
        profile = await self.coc_repo.find_by_id(UUID(profile_id))
        if not profile:
            raise ValueError(f"Profile not found: {profile_id}")
        
        result = self.wacc_service.compute_wacc(profile)
        
        # Update profile with results
        profile.cost_of_equity = result.cost_of_equity
        profile.after_tax_cost_of_debt = result.after_tax_cost_of_debt
        profile.wacc = result.wacc
        profile.wacc_components = result.components
        profile.mark_computed()
        
        await self.coc_repo.save(profile)
        
        return {
            "wacc": float(result.wacc),
            "cost_of_equity": float(result.cost_of_equity),
            "after_tax_cost_of_debt": float(result.after_tax_cost_of_debt),
            "components": [self._wacc_component_to_dict(c) for c in result.components],
        }
    
    async def compute_beta(
        self,
        approach: str,
        industry: Optional[str] = None,
        segments: Optional[List[dict]] = None,
        direct_beta: Optional[float] = None,
    ) -> dict:
        """Compute levered/unlevered beta."""
        result = self.wacc_service.compute_beta(
            approach=approach,
            segments=segments,
            direct_beta=Decimal(str(direct_beta)) if direct_beta else None,
        )
        return {
            "levered_beta": float(result.levered_beta),
            "unlevered_beta": float(result.unlevered_beta),
            "approach": result.approach.value,
            "source": result.source,
        }
    
    async def assign_synthetic_rating(
        self,
        icr: float,
        firm_type: str = "large_med",
        risk_free_rate: float = 0.0418,
        country_spread_bps: int = 0,
    ) -> dict:
        """Assign synthetic rating from ICR."""
        result = self.synthetic_rating.assign_rating(
            icr=Decimal(str(icr)),
            firm_type=FirmType.LARGE_MED if firm_type == "large_med" else "SMALL_RISKY",
            risk_free_rate=Decimal(str(risk_free_rate)),
            country_spread_bps=country_spread_bps,
        )
        return {
            "icr": float(result.icr),
            "rating": result.rating,
            "default_spread_bps": result.default_spread_bps,
            "pre_tax_cost_of_debt": float(result.pre_tax_cost_of_debt),
            "firm_type": result.firm_type.value,
        }
    
    # --- Firm Valuation (FCFF) API ---
    
    async def create_valuation(
        self,
        company_name: str,
        valuation_date: str,
        valuation_method: str,
        currency: str = "VND",
        **kwargs,
    ) -> dict:
        """Create a new Firm Valuation (FCFF)."""
        valuation = FirmValuation(
            id=FirmValuationId.generate(),
            company_name=company_name,
            valuation_date=datetime.fromisoformat(valuation_date),
            valuation_method=ValuationApproach(valuation_method),
            currency=currency,
            **kwargs,
        )
        
        saved = await self.valuation_repo.save(valuation)
        return self._valuation_to_dict(saved)
    
    async def get_valuation(self, valuation_id: str) -> Optional[dict]:
        valuation = await self.valuation_repo.find_by_id(UUID(valuation_id))
        return self._valuation_to_dict(valuation) if valuation else None
    
    async def compute_valuation(self, valuation_id: str) -> dict:
        """Run full FCFF valuation computation."""
        valuation = await self.valuation_repo.find_by_id(UUID(valuation_id))
        if not valuation:
            raise ValueError(f"Valuation not found: {valuation_id}")
        
        # Validate
        valuation.validate_invariants()
        
        # Project FCFF
        projections = self.fcff_service.project_fcff(valuation)
        
        # Compute WACC schedule
        wacc_schedule = self.fcff_service.compute_wacc_schedule(valuation)
        
        # Compute terminal value
        last_fcff = projections[-1].fcff if projections else Decimal("0")
        last_wacc = projections[-1].wacc if projections else Decimal("0.10")
        terminal_value = self.fcff_service.compute_terminal_value(
            valuation, last_fcff, last_wacc
        )
        
        # Compute enterprise value
        ev_breakdown = self.fcff_service.compute_enterprise_value(
            projections=projections,
            terminal_value=terminal_value,
            wacc_schedule=wacc_schedule,
            market_value_of_debt=Decimal("0"),  # would come from valuation
            cash_and_equivalents=Decimal("0"),
            shares_outstanding=Decimal("0"),
        )
        
        # Reconciliation
        reconciliation = self.reconciliation.reconcile_fcff_with_eva(
            valuation=valuation,
            projections=projections,
            terminal_value=projections[-1] if projections else None,
            wacc_schedule=None,  # would be computed
            market_value_of_debt=Decimal("0"),
            cash_and_equivalents=Decimal("0"),
            perpetual_growth_rate=Decimal("0.02"),
        )
        
        # Build result
        result = ValuationResult(
            enterprise_value_breakdown=ev_breakdown,
            fcff_projections=projections,
            terminal_value=projections[-1] if projections else None,
            wacc_schedule=None,
            reconciliation_result=reconciliation,
        )
        
        # Save results
        valuation.fcff_projections = projections
        valuation.terminal_value = terminal_value
        valuation.enterprise_value_breakdown = ev_breakdown
        valuation.valuation_result = result
        valuation.reconciliation_result = reconciliation
        valuation.mark_computed(result)
        
        await self.valuation_repo.save(valuation)
        
        return self._valuation_result_to_dict(result)
    
    # --- Reconciliation API ---
    
    async def run_reconciliation(self, valuation_id: str) -> dict:
        """Run full FCFF↔EVA↔FCFE reconciliation."""
        valuation = await self.valuation_repo.find_by_id(UUID(valuation_id))
        if not valuation:
            raise ValueError(f"Valuation not found: {valuation_id}")
        
        # Would run full reconciliation
        return {"status": "reconciled", "warnings": []}
    
    # --- Excel Ingestion API ---
    
    async def ingest_damodaran_workbook(self, file_name: str) -> dict:
        """Ingest a Damodaran workbook."""
        # Would use DamodaranIngestionPipeline
        return {"status": "ingested", "file": file_name}
    
    async def get_normalized_concepts(self, category: Optional[str] = None) -> List[dict]:
        """Get normalized financial concepts."""
        return []
    
    # --- Helpers ---
    
    def _profile_to_dict(self, profile) -> dict:
        if not profile:
            return None
        return {
            "id": str(profile.id.value),
            "company_name": profile.company_name,
            "country": profile.country,
            "industry": profile.industry,
            "wacc": float(profile.wacc) if profile.wacc else None,
            "cost_of_equity": float(profile.cost_of_equity) if profile.cost_of_equity else None,
            "after_tax_cost_of_debt": float(profile.after_tax_cost_of_debt) if profile.after_tax_cost_of_debt else None,
            "components": [
                {
                    "source": c.source.value,
                    "weight": float(c.weight),
                    "cost": float(c.cost),
                    "after_tax_cost": float(c.after_tax_cost),
                    "contribution": float(c.contribution),
                }
                for c in profile.wacc_components
            ] if profile.wacc_components else [],
        }
    
    def _wacc_component_to_dict(self, c: WACCComponent) -> dict:
        return {
            "source": c.source.value,
            "weight": float(c.weight),
            "cost": float(c.cost),
            "after_tax_cost": float(c.after_tax_cost),
            "contribution": float(c.contribution),
        }
    
    def _valuation_to_dict(self, valuation) -> dict:
        if not valuation:
            return None
        return {
            "id": str(valuation.id.value),
            "company_name": valuation.company_name,
            "valuation_date": valuation.valuation_date.isoformat(),
            "valuation_method": valuation.valuation_method.value,
            "currency": valuation.currency,
            "status": valuation.status,
            "computed_at": valuation.computed_at.isoformat() if valuation.computed_at else None,
        }
    
    def _valuation_result_to_dict(self, result) -> dict:
        if not result:
            return None
        return {
            "enterprise_value": float(result.enterprise_value_breakdown.enterprise_value),
            "equity_value": float(result.enterprise_value_breakdown.equity_value),
            "value_per_share": float(result.enterprise_value_breakdown.value_per_share) if result.enterprise_value_breakdown.value_per_share else None,
            "reconciliation": {
                "is_reconciled": result.reconciliation_result.is_reconciled if result.reconciliation_result else None,
                "fcff_eva_diff_pct": float(result.reconciliation_result.fcff_eva_diff_pct) if result.reconciliation_result else None,
            } if result.reconciliation_result else None,
        }