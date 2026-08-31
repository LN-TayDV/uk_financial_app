"""FormulaConvention — documented global conventions for fn-func."""
from __future__ import annotations

from enum import Enum, auto


class FormulaConvention(Enum):
    """Documented global conventions (CFA, Ross, Basel III, IFRS 16, BSM)."""

    RETURN_SIMPLE_HPR = auto()
    RETURN_LOG = auto()
    VARIANCE_POPULATION = auto()
    VARIANCE_SAMPLE = auto()
    VAR_DOLLAR_LOSS = auto()
    VAR_RETURN_QUANTILE = auto()
    BOND_PER_PERIOD = auto()
    BOND_SEMIANNUAL_US = auto()
    BSM_CONTINUOUS_EUROPEAN = auto()
    PUT_CALL_DISCRETE = auto()
    OCF_ROSS_AFTER_TAX = auto()
    SORTINO_FULL_SAMPLE = auto()
    IFRS16_EFFECTIVE_INTEREST = auto()
    BASEL_LCR_INFLOW_CAP_75PCT = auto()
    DAY_COUNT_365 = auto()
    GORDON_RATE_GT_GROWTH = auto()
    IRR_NEWTON_ANALYTIC = auto()
    BINOMIAL_CRR = auto()
    FISHER_EXACT_AND_APPROX = auto()


FormulaConvention.CATALOG_SSOT = (  # type: ignore[attr-defined]
    "Each catalog number #N maps to exactly one public static method; see FormulaCatalog."
)
