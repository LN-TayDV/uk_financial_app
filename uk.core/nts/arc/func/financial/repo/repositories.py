"""nts.arc.func.financial.repo — Repository Layer for Financial Domain."""

from __future__ import annotations

from abc import ABC, abstractmethod
from dataclasses import dataclass
from decimal import Decimal
from datetime import datetime
from typing import Optional, List, Generic, TypeVar
from uuid import UUID

from ..dom.coc.entities import CostOfCapitalProfile, CostOfCapitalProfileId
from ..dom.valuation.entities import FirmValuation, FirmValuationId
from ..dom.valuation.value_objects import ValuationApproach, ValuationResult


T = TypeVar("T")
IdT = TypeVar("IdT")


class Repository(ABC, Generic[T, IdT]):
    """Base repository interface."""
    
    @abstractmethod
    async def find_by_id(self, id: IdT) -> Optional[T]:
        pass
    
    @abstractmethod
    async def save(self, entity: T) -> T:
        pass
    
    @abstractmethod
    async def delete(self, id: IdT) -> bool:
        pass
    
    @abstractmethod
    async def find_all(self, limit: int = 100, offset: int = 0) -> List[T]:
        pass


@dataclass
class CostOfCapitalProfileRepository(Repository[CostOfCapitalProfile, CostOfCapitalProfileId]):
    """Repository for Cost of Capital profiles."""
    
    async def find_by_id(self, id: CostOfCapitalProfileId) -> Optional[CostOfCapitalProfile]:
        # Implementation would query database
        return None
    
    async def save(self, entity: CostOfCapitalProfile) -> CostOfCapitalProfile:
        # Implementation would persist to database
        return entity
    
    async def delete(self, id: CostOfCapitalProfileId) -> bool:
        return True
    
    async def find_all(self, limit: int = 100, offset: int = 0) -> List[CostOfCapitalProfile]:
        return []
    
    async def find_by_company(self, company_name: str) -> List[CostOfCapitalProfile]:
        return []
    
    async def find_latest_by_company(self, company_name: str) -> Optional[CostOfCapitalProfile]:
        return None


@dataclass
class FirmValuationRepository(Repository[FirmValuation, FirmValuationId]):
    """Repository for Firm Valuation (FCFF)."""
    
    async def find_by_id(self, id: FirmValuationId) -> Optional[FirmValuation]:
        return None
    
    async def save(self, entity: FirmValuation) -> FirmValuation:
        return entity
    
    async def delete(self, id: FirmValuationId) -> bool:
        return True
    
    async def find_all(self, limit: int = 100, offset: int = 0) -> List[FirmValuation]:
        return []
    
    async def find_by_company(self, company_name: str) -> List[FirmValuation]:
        return []
    
    async def find_by_method(self, method: str) -> List[FirmValuation]:
        return []
    
    async def find_latest_by_company(self, company_name: str) -> Optional[FirmValuation]:
        return None


@dataclass
class ValuationResultRepository:
    """Repository for valuation results and projections."""
    
    async def save_result(self, result: object) -> object:
        return None
    
    async def find_by_valuation_id(self, valuation_id: str) -> Optional[object]:
        return None
    
    async def find_by_company(self, company_name: str) -> List[object]:
        return []


@dataclass
class ReconciliationRepository:
    """Repository for reconciliation results."""
    
    async def save_result(self, result: object) -> object:
        return None
    
    async def find_by_valuation_id(self, valuation_id: str) -> List[object]:
        return []


@dataclass
class SourceDataRepository:
    """Repository for source data (Excel imports, raw data)."""
    
    async def save_workbook_evidence(self, evidence: object) -> object:
        return None
    
    async def find_by_file_name(self, file_name: str) -> Optional[object]:
        return None
    
    async def find_all(self, limit: int = 100) -> List[object]:
        return []


@dataclass
class NormalizedConceptRepository:
    """Repository for normalized financial concepts."""
    
    async def save_concept(self, concept: object) -> object:
        return None
    
    async def find_by_id(self, concept_id: str) -> Optional[object]:
        return None
    
    async def find_by_category(self, category: str) -> List[object]:
        return []
    
    async def search(self, query: str) -> List[object]:
        return []


class UnitOfWork:
    """Unit of Work for managing transactions across repositories."""
    
    def __init__(
        self,
        coc_repo: CostOfCapitalProfileRepository,
        valuation_repo: FirmValuationRepository,
        result_repo: ValuationResultRepository,
        reconciliation_repo: ReconciliationRepository,
        source_repo: SourceDataRepository,
        concept_repo: NormalizedConceptRepository,
    ) -> None:
        self.coc_repo = coc_repo
        self.valuation_repo = valuation_repo
        self.result_repo = result_repo
        self.reconciliation_repo = reconciliation_repo
        self.source_repo = source_repo
        self.concept_repo = concept_repo
        self._committed = False
    
    async def commit(self) -> None:
        self._committed = True
    
    async def rollback(self) -> None:
        pass
    
    async def __aenter__(self) -> "UnitOfWork":
        return self
    
    async def __aexit__(self, exc_type, exc_val, exc_tb) -> None:
        if exc_type is None:
            await self.commit()
        else:
            await self.rollback()


# Database Schema Definition (for reference)
DATABASE_SCHEMA = """
-- Cost of Capital Profiles
CREATE TABLE cost_of_capital_profiles (
    id UUID PRIMARY KEY,
    company_name VARCHAR(255) NOT NULL,
    country VARCHAR(2) NOT NULL,
    industry VARCHAR(255),
    as_of_date DATE NOT NULL,
    
    -- Capital Structure
    market_value_of_equity DECIMAL(20,4) NOT NULL,
    market_value_of_debt DECIMAL(20,4) NOT NULL,
    cash_and_equivalents DECIMAL(20,4) DEFAULT 0,
    preferred_stock_value DECIMAL(20,4) DEFAULT 0,
    
    weight_equity DECIMAL(10,6),
    weight_debt DECIMAL(10,6),
    weight_preferred DECIMAL(10,6),
    total_capital DECIMAL(20,4),
    
    -- Cost of Equity
    beta_approach VARCHAR(50) DEFAULT 'SINGLE_BUSINESS_US',
    levered_beta DECIMAL(10,6) DEFAULT 1.0,
    unlevered_beta DECIMAL(10,6),
    beta_source VARCHAR(50) DEFAULT 'INDUSTRY_LOOKUP',
    risk_free_rate DECIMAL(10,6) DEFAULT 0.0418,
    erp_approach VARCHAR(50) DEFAULT 'COUNTRY',
    equity_risk_premium DECIMAL(10,6) DEFAULT 0.0423,
    country_risk_premium DECIMAL(10,6) DEFAULT 0,
    cost_of_equity DECIMAL(10,6) DEFAULT 0,
    
    -- Cost of Debt
    cost_of_debt_approach VARCHAR(50) DEFAULT 'SYNTHETIC',
    pre_tax_cost_of_debt DECIMAL(10,6) DEFAULT 0.05,
    marginal_tax_rate DECIMAL(5,4) DEFAULT 0.20,
    after_tax_cost_of_debt DECIMAL(10,6) DEFAULT 0,
    
    -- Synthetic Rating
    synthetic_rating VARCHAR(10),
    synthetic_spread_bps INTEGER,
    interest_coverage_ratio DECIMAL(10,4),
    firm_type VARCHAR(20) DEFAULT 'LARGE_MED',
    
    -- WACC Result
    wacc DECIMAL(10,6) DEFAULT 0,
    wacc_components JSONB,
    
    -- Metadata
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    computed_at TIMESTAMP WITH TIME ZONE,
    version INTEGER DEFAULT 0,
    
    UNIQUE(company_name, as_of_date)
);

-- Firm Valuations
CREATE TABLE firm_valuations (
    id UUID PRIMARY KEY,
    company_name VARCHAR(255) NOT NULL,
    valuation_date DATE NOT NULL,
    valuation_method VARCHAR(50) NOT NULL,
    currency VARCHAR(3) DEFAULT 'VND',
    status VARCHAR(20) DEFAULT 'DRAFT',
    
    -- Growth Stages (JSON)
    growth_stages JSONB NOT NULL,
    
    -- Current Financials
    current_revenue DECIMAL(20,4) NOT NULL,
    current_ebit DECIMAL(20,4) NOT NULL,
    current_depreciation DECIMAL(20,4),
    current_capex DECIMAL(20,4),
    change_in_wc DECIMAL(20,4),
    current_capital_invested DECIMAL(20,4),
    tax_rate DECIMAL(5,4) DEFAULT 0.20,
    
    -- Debt & Cash
    market_value_of_debt DECIMAL(20,4),
    cash_and_equivalents DECIMAL(20,4),
    shares_outstanding DECIMAL(20,4),
    
    -- WACC Schedule
    wacc_schedule JSONB,
    
    -- Terminal Value
    terminal_value_type VARCHAR(50) DEFAULT 'GORDON_GROWTH',
    perpetual_growth_rate DECIMAL(10,6) DEFAULT 0.02,
    exit_multiple DECIMAL(10,4),
    final_year_ebitda DECIMAL(20,4),
    
    -- Output (computed)
    fcff_projections JSONB,
    terminal_value JSONB,
    enterprise_value_breakdown JSONB,
    valuation_result JSONB,
    reconciliation_result JSONB,
    
    -- Metadata
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    computed_at TIMESTAMP WITH TIME ZONE,
    version INTEGER DEFAULT 0,
    
    PRIMARY KEY (id)
);

-- FCFF Projections
CREATE TABLE fcff_projections (
    id UUID PRIMARY KEY,
    valuation_id UUID REFERENCES firm_valuations(id) ON DELETE CASCADE,
    year INTEGER NOT NULL,
    revenue DECIMAL(20,4),
    ebit DECIMAL(20,4),
    nopat DECIMAL(20,4),
    depreciation DECIMAL(20,4),
    capex DECIMAL(20,4),
    net_capex DECIMAL(20,4),
    change_in_wc DECIMAL(20,4),
    fcff DECIMAL(20,4),
    wacc DECIMAL(10,6),
    discount_factor DECIMAL(20,10),
    pv_fcff DECIMAL(20,4),
    cumulative_capital_invested DECIMAL(20,4),
    eva DECIMAL(20,4),
    pv_eva DECIMAL(20,4),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    UNIQUE(valuation_id, year)
);

-- Reconciliation Results
CREATE TABLE reconciliation_results (
    id UUID PRIMARY KEY,
    valuation_id UUID REFERENCES firm_valuations(id) ON DELETE CASCADE,
    fcff_enterprise_value DECIMAL(20,4) NOT NULL,
    eva_enterprise_value DECIMAL(20,4) NOT NULL,
    fcfe_equity_value DECIMAL(20,4),
    fcff_eva_diff_pct DECIMAL(10,6) NOT NULL,
    fcff_fcfe_diff_pct DECIMAL(10,6) NOT NULL,
    is_reconciled BOOLEAN NOT NULL,
    tolerance DECIMAL(5,4) DEFAULT 0.01,
    warnings JSONB,
    details JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Source Data / Excel Evidence
CREATE TABLE workbook_evidence (
    id UUID PRIMARY KEY,
    file_name VARCHAR(255) NOT NULL,
    file_path TEXT NOT NULL,
    file_size BIGINT,
    sheets JSONB,
    extracted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Normalized Concepts
CREATE TABLE normalized_concepts (
    id UUID PRIMARY KEY,
    concept_id VARCHAR(100) NOT NULL UNIQUE,
    concept_name VARCHAR(255) NOT NULL,
    definition TEXT,
    formula TEXT,
    inputs JSONB,
    outputs JSONB,
    unit VARCHAR(50),
    scale VARCHAR(50),
    source_files JSONB,
    source_cells JSONB,
    damodaran_chapter VARCHAR(100),
    damodaran_section VARCHAR(100),
    validation_rules JSONB,
    business_rules JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_coc_company ON cost_of_capital_profiles(company_name);
CREATE INDEX idx_fv_company ON firm_valuations(company_name);
CREATE INDEX idx_fv_date ON firm_valuations(valuation_date);
CREATE INDEX idx_projections_valuation ON fcff_projections(valuation_id);
CREATE INDEX idx_recon_valuation ON reconciliation_results(valuation_id);
CREATE INDEX idx_concept_name ON normalized_concepts(concept_name);
"""