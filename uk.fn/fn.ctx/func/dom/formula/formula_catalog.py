"""FormulaCatalog — SSOT for catalog formula numbers (#1–510)."""
from __future__ import annotations

from func.dom.formula.formula_errors import FormulaErrors


class FormulaCatalog:
    """Single source of truth for catalog formula numbers (#1-510)."""

    MIN = 1
    MAX = 521

    # Additive extension (Phase A, Financial Econometrics integration) — STATISTICAL_DIAGNOSTICS
    # category, #511-519. Does not alter any #1-510 boundary below.
    STATISTICAL_DIAGNOSTICS_START = 511
    STATISTICAL_DIAGNOSTICS_END = 519

    # Additive extension (CBM Excel valuation model study) — CBM_VALUATION_MODEL category,
    # #520-521. Learned from the CBM Excel build-up discount rate and cap-table dilution
    # algorithms; consumed by cbm/101/a's live pilot engine. Does not alter any #1-519 boundary.
    CBM_VALUATION_MODEL_START = 520
    CBM_VALUATION_MODEL_END = 521

    CAPITAL_STRUCTURE_ANALYSIS_START = 456
    CAPITAL_STRUCTURE_ANALYSIS_END = 490

    FINANCE_SCENARIO_ENGINE_START = 491
    APV_SCENARIO_END = 495
    PORTFOLIO_SCENARIO_START = 496
    PORTFOLIO_SCENARIO_END = 505
    FINANCE_SCENARIO_ENGINE_END = 510

    ACADEMIC_START = 406
    ACADEMIC_END = 430

    QUANT_ADVANCED_START = 431
    EFFICIENT_FRONTIER_END = 438
    APV_FULL_END = 444
    TRINOMIAL_END = 450
    QUANT_ADVANCED_END = 455

    STATEMENTS_END = 10
    RATIOS_END = 30
    TVM_END = 44
    BOND_END = 52
    STOCK_END = 61
    BUDGETING_END = 70
    RISK_CORE_END = 82
    COST_OF_CAPITAL_END = 90
    LEVERAGE_END = 96
    WORKING_END = 105
    OPTIONS_END = 112
    INTERNATIONAL_END = 116

    ADDITIONAL_CORE_START = 117
    ADDITIONAL_CORE_END = 164
    CASHFLOW_START = 165
    CASHFLOW_END = 185
    TAX_START = 186
    TAX_END = 205
    PORTFOLIO_START = 206
    PORTFOLIO_END = 225
    MODELS_START = 226
    MODELS_END = 245
    IFRS16_START = 246
    IFRS16_END = 255
    CREDIT_START = 256
    CREDIT_END = 265
    SIMULATION_START = 266
    SIMULATION_END = 275
    BANKING_START = 276
    BANKING_END = 285
    STRUCTURED_START = 286
    STRUCTURED_END = 295
    ESG_START = 296
    ESG_END = 305

    RISK_EXTENDED_START = 306
    RISK_EXTENDED_END = 338
    BOND_EXTENDED_START = 339
    BOND_EXTENDED_END = 343
    STOCK_EXTENDED_START = 344
    STOCK_EXTENDED_END = 349
    RATIO_EXTENDED_START = 350
    RATIO_EXTENDED_END = 358
    TVM_EXTENDED_START = 359
    TVM_EXTENDED_END = 363
    OPTIONS_EXTENDED_START = 364
    OPTIONS_EXTENDED_END = 375
    INTERNATIONAL_EXTENDED_START = 376
    INTERNATIONAL_EXTENDED_END = 384
    CORE_EXTENDED_START = 385
    CORE_EXTENDED_END = 393
    LEVERAGE_EXTENDED_START = 394
    LEVERAGE_EXTENDED_END = 405

    def __init__(self) -> None:
        raise TypeError("FormulaCatalog is a static utility class")

    @staticmethod
    def validateNumber(formulaNumber: int) -> None:
        if formulaNumber < FormulaCatalog.MIN or formulaNumber > FormulaCatalog.MAX:
            raise FormulaErrors.invalidFormulaNumber(
                formulaNumber, FormulaCatalog.MIN, FormulaCatalog.MAX
            )

    @staticmethod
    def moduleOf(formulaNumber: int):
        from func.dom.formula.formula_module import FormulaModule

        FormulaCatalog.validateNumber(formulaNumber)
        return FormulaModule.of(formulaNumber)
