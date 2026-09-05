"""FormulaModule — corporate finance formula catalog (#1–510)."""
from __future__ import annotations

from enum import Enum, auto

from func.dom.formula.formula_catalog import FormulaCatalog


class FormulaModule(Enum):
    """Corporate finance formula catalog — unique SSOT numbering."""

    FINANCIAL_STATEMENTS = auto()
    FINANCIAL_RATIOS = auto()
    TIME_VALUE_OF_MONEY = auto()
    BOND_VALUATION = auto()
    STOCK_VALUATION = auto()
    CAPITAL_BUDGETING = auto()
    RISK_RETURN = auto()
    COST_OF_CAPITAL = auto()
    CAPITAL_STRUCTURE = auto()
    WORKING_CAPITAL = auto()
    OPTIONS = auto()
    INTERNATIONAL = auto()
    ADDITIONAL_CORE = auto()
    CASH_FLOW_MANAGEMENT = auto()
    CORPORATE_TAX = auto()
    PORTFOLIO_MANAGEMENT = auto()
    VALUATION_MODELS = auto()
    IFRS16_LEASE = auto()
    CREDIT_RISK = auto()
    MONTE_CARLO_SIMULATION = auto()
    BANKING_METRICS = auto()
    STRUCTURED_PRODUCTS = auto()
    ESG_CARBON = auto()
    ACADEMIC_FINANCE = auto()
    STATISTICAL_DIAGNOSTICS = auto()  # additive, Phase A — #511-519
    CBM_VALUATION_MODEL = auto()  # additive, CBM Excel study — #520-521

    @staticmethod
    def of(formulaNumber: int) -> FormulaModule:
        FormulaCatalog.validateNumber(formulaNumber)
        if formulaNumber >= FormulaCatalog.CBM_VALUATION_MODEL_START:
            return FormulaModule.CBM_VALUATION_MODEL
        if formulaNumber >= FormulaCatalog.STATISTICAL_DIAGNOSTICS_START:
            return FormulaModule.STATISTICAL_DIAGNOSTICS
        if formulaNumber >= FormulaCatalog.FINANCE_SCENARIO_ENGINE_START:
            if formulaNumber >= FormulaCatalog.PORTFOLIO_SCENARIO_START:
                return FormulaModule.PORTFOLIO_MANAGEMENT
            return FormulaModule.CAPITAL_STRUCTURE
        if (
            FormulaCatalog.CAPITAL_STRUCTURE_ANALYSIS_START
            <= formulaNumber
            <= FormulaCatalog.CAPITAL_STRUCTURE_ANALYSIS_END
        ):
            return FormulaModule.CAPITAL_STRUCTURE
        if (
            FormulaCatalog.QUANT_ADVANCED_START
            <= formulaNumber
            <= FormulaCatalog.QUANT_ADVANCED_END
        ):
            if formulaNumber > FormulaCatalog.TRINOMIAL_END:
                return FormulaModule.RISK_RETURN
            if formulaNumber > FormulaCatalog.APV_FULL_END:
                return FormulaModule.OPTIONS
            if formulaNumber > FormulaCatalog.EFFICIENT_FRONTIER_END:
                return FormulaModule.VALUATION_MODELS
            return FormulaModule.PORTFOLIO_MANAGEMENT
        if formulaNumber >= FormulaCatalog.ACADEMIC_START:
            return FormulaModule.ACADEMIC_FINANCE
        if formulaNumber >= FormulaCatalog.LEVERAGE_EXTENDED_START:
            return FormulaModule.CAPITAL_STRUCTURE
        if formulaNumber >= FormulaCatalog.CORE_EXTENDED_START:
            return FormulaModule.ADDITIONAL_CORE
        if formulaNumber >= FormulaCatalog.INTERNATIONAL_EXTENDED_START:
            return FormulaModule.INTERNATIONAL
        if formulaNumber >= FormulaCatalog.OPTIONS_EXTENDED_START:
            return FormulaModule.OPTIONS
        if formulaNumber >= FormulaCatalog.TVM_EXTENDED_START:
            return FormulaModule.TIME_VALUE_OF_MONEY
        if formulaNumber >= FormulaCatalog.RATIO_EXTENDED_START:
            return FormulaModule.FINANCIAL_RATIOS
        if formulaNumber >= FormulaCatalog.STOCK_EXTENDED_START:
            return FormulaModule.STOCK_VALUATION
        if formulaNumber >= FormulaCatalog.BOND_EXTENDED_START:
            return FormulaModule.BOND_VALUATION
        if formulaNumber >= FormulaCatalog.RISK_EXTENDED_START:
            return FormulaModule.RISK_RETURN
        if formulaNumber >= FormulaCatalog.ESG_START:
            return FormulaModule.ESG_CARBON
        if formulaNumber >= FormulaCatalog.STRUCTURED_START:
            return FormulaModule.STRUCTURED_PRODUCTS
        if formulaNumber >= FormulaCatalog.BANKING_START:
            return FormulaModule.BANKING_METRICS
        if formulaNumber >= FormulaCatalog.SIMULATION_START:
            return FormulaModule.MONTE_CARLO_SIMULATION
        if formulaNumber >= FormulaCatalog.CREDIT_START:
            return FormulaModule.CREDIT_RISK
        if formulaNumber >= FormulaCatalog.IFRS16_START:
            return FormulaModule.IFRS16_LEASE
        if formulaNumber >= FormulaCatalog.MODELS_START:
            return FormulaModule.VALUATION_MODELS
        if formulaNumber >= FormulaCatalog.PORTFOLIO_START:
            return FormulaModule.PORTFOLIO_MANAGEMENT
        if formulaNumber >= FormulaCatalog.TAX_START:
            return FormulaModule.CORPORATE_TAX
        if formulaNumber >= FormulaCatalog.CASHFLOW_START:
            return FormulaModule.CASH_FLOW_MANAGEMENT
        if formulaNumber >= FormulaCatalog.ADDITIONAL_CORE_START:
            return FormulaModule.ADDITIONAL_CORE
        if formulaNumber >= 113:
            return FormulaModule.INTERNATIONAL
        if formulaNumber >= 106:
            return FormulaModule.OPTIONS
        if formulaNumber >= 97:
            return FormulaModule.WORKING_CAPITAL
        if formulaNumber >= 91:
            return FormulaModule.CAPITAL_STRUCTURE
        if formulaNumber >= 83:
            return FormulaModule.COST_OF_CAPITAL
        if formulaNumber >= 71:
            return FormulaModule.RISK_RETURN
        if formulaNumber >= 62:
            return FormulaModule.CAPITAL_BUDGETING
        if formulaNumber >= 53:
            return FormulaModule.STOCK_VALUATION
        if formulaNumber >= 45:
            return FormulaModule.BOND_VALUATION
        if formulaNumber >= 31:
            return FormulaModule.TIME_VALUE_OF_MONEY
        if formulaNumber >= 11:
            return FormulaModule.FINANCIAL_RATIOS
        return FormulaModule.FINANCIAL_STATEMENTS
