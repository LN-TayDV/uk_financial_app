"""Database schema for Financial Domain."""

# PostgreSQL Schema for Financial Domain

# ============================================
-- Extensions
-- ============================================
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

# ============================================
-- Cost of Capital
-- ============================================

CREATE TABLE cost_of_capital_profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_name VARCHAR(255) NOT NULL,
    country CHAR(2) NOT NULL,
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

CREATE INDEX idx_coc_company ON cost_of_capital_profiles(company_name);
CREATE INDEX idx_coc_date ON cost_of_capital_profiles(as_of_date);

# ============================================
-- Firm Valuation (FCFF)
# ============================================

CREATE TABLE firm_valuations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_name VARCHAR(255) NOT NULL,
    valuation_date DATE NOT NULL,
    valuation_method VARCHAR(50) NOT NULL,
    currency CHAR(3) DEFAULT 'VND',
    status VARCHAR(20) DEFAULT 'DRAFT',
    
    -- Growth Stages
    growth_stages JSONB NOT NULL,
    
    -- Current Financials (t=0)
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

CREATE INDEX idx_fv_company ON firm_valuations(company_name);
CREATE INDEX idx_fv_date ON firm_valuations(valuation_date);

# ============================================
-- FCFF Projections (normalized for querying)
-- ============================================

CREATE TABLE fcff_projections (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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

CREATE INDEX idx_fcff_valuation ON fcff_projections(valuation_id);

# ============================================
-- Reconciliation Results
-- ============================================

CREATE TABLE reconciliation_results (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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

CREATE INDEX idx_recon_valuation ON reconciliation_results(valuation_id);

# ============================================
-- Source Data / Excel Evidence
-- ============================================

CREATE TABLE workbook_evidence (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    file_name VARCHAR(255) NOT NULL,
    file_path TEXT NOT NULL,
    file_size BIGINT,
    sheets JSONB,
    extracted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

# ============================================
-- Normalized Concepts
-- ============================================

CREATE TABLE normalized_concepts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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

CREATE INDEX idx_concept_name ON normalized_concepts(concept_name);
CREATE INDEX idx_concept_id ON normalized_concepts(concept_id);

# ============================================
-- Industry Beta Reference
-- ============================================

CREATE TABLE industry_beta_references (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    industry_code VARCHAR(50) NOT NULL,
    industry_name VARCHAR(255) NOT NULL,
    beta_unlevered DECIMAL(10,6) NOT NULL,
    revenue_growth DECIMAL(10,6),
    operating_margin DECIMAL(10,6),
    return_on_capital DECIMAL(10,6),
    tax_rate DECIMAL(5,4),
    debt_to_capital DECIMAL(10,6),
    source_file VARCHAR(100) DEFAULT 'wacccalc.xls',
    source_sheet VARCHAR(100) DEFAULT 'Industry Averages',
    as_of_date VARCHAR(20) DEFAULT '2026-01',
    UNIQUE(industry_code)
);

# ============================================
-- Country ERP References
-- ============================================

CREATE TABLE country_erp_references (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    country_code CHAR(2) NOT NULL UNIQUE,
    country_name VARCHAR(255) NOT NULL,
    moodys_rating VARCHAR(20),
    default_spread_bps INTEGER,
    equity_risk_premium DECIMAL(10,6) NOT NULL,
    adjusted_erp DECIMAL(10,6) NOT NULL,
    source_file VARCHAR(100) DEFAULT 'fcffginzu.xlsx',
    source_sheet VARCHAR(100) DEFAULT 'Country ERP',
    as_of_date VARCHAR(20) DEFAULT '2026-01'
);

# ============================================
-- Synthetic Rating Tables
-- ============================================

CREATE TABLE synthetic_rating_entries (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    firm_type VARCHAR(20) NOT NULL,  -- 'large_med' or 'small_risky'
    icr_threshold DECIMAL(10,4) NOT NULL,
    rating VARCHAR(20) NOT NULL,
    default_spread_bps INTEGER NOT NULL,
    UNIQUE(firm_type, icr_threshold)
);

# ============================================
-- Views for Common Queries
-- ============================================

CREATE VIEW latest_valuations AS
SELECT DISTINCT ON (company_name) 
    id, company_name, valuation_date, valuation_method, 
    wacc, equity_value, value_per_share, computed_at
FROM firm_valuations
WHERE status = 'COMPUTED'
ORDER BY company_name, valuation_date DESC;

CREATE VIEW latest_coc_profiles AS
SELECT DISTINCT ON (company_name)
    id, company_name, country, industry, wacc, cost_of_equity, 
    after_tax_cost_of_debt, computed_at
FROM cost_of_capital_profiles
ORDER BY company_name, as_of_date DESC;

CREATE VIEW reconciliation_summary AS
SELECT 
    r.valuation_id,
    v.company_name,
    r.fcff_enterprise_value,
    r.eva_enterprise_value,
    r.fcff_eva_diff_pct,
    r.is_reconciled,
    r.created_at
FROM reconciliation_results r
JOIN firm_valuations v ON r.valuation_id = v.id
ORDER BY r.created_at DESC;

# ============================================
-- Functions & Triggers
-- ============================================

CREATE OR REPLACE FUNCTION update_computed_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.computed_at = NOW();
    NEW.version = OLD.version + 1;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_valuation_computed
    BEFORE UPDATE ON firm_valuations
    FOR EACH ROW
    WHEN (OLD.computed_at IS DISTINCT FROM NEW.computed_at)
    EXECUTE FUNCTION update_computed_at();

-- Function to compute WACC from profile
CREATE OR REPLACE FUNCTION compute_wacc_from_profile(profile_id UUID)
RETURNS DECIMAL AS $$
DECLARE
    rec RECORD;
    wacc DECIMAL;
BEGIN
    SELECT * INTO rec FROM cost_of_capital_profiles WHERE id = profile_id;
    IF NOT FOUND THEN
        RAISE EXCEPTION 'Profile not found: %', profile_id;
    END IF;
    
    -- Simplified WACC computation
    wacc := rec.weight_equity * rec.cost_of_equity 
         + rec.weight_debt * rec.pre_tax_cost_of_debt * (1 - rec.marginal_tax_rate)
         + rec.weight_preferred * 0; -- preferred cost placeholder
    
    RETURN wacc;
END;
$$ LANGUAGE plpgsql;
"""