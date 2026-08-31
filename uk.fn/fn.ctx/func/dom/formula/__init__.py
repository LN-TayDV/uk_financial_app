"""func.dom.formula — corporate finance formula domain (Python-native stack)."""
from __future__ import annotations

from func.dom.formula.corporate_finance_formula_service import (
    CorporateFinanceFormulaService,
    catalog,
    getService,
)
from func.dom.formula.eval import mathlib
from func.dom.formula.finance_math import FinanceMath, D
from func.dom.formula.formula_catalog import FormulaCatalog
from func.dom.formula.formula_convention import FormulaConvention
from func.dom.formula.formula_errors import FormulaErrors
from func.dom.formula.formula_module import FormulaModule
from func.dom.formula.linear_algebra import LinearAlgebra
from func.dom.formula.textbook_source import TextbookSource

__all__ = [
    "CorporateFinanceFormulaService",
    "catalog",
    "getService",
    "mathlib",
    "D",
    "FinanceMath",
    "FormulaErrors",
    "FormulaConvention",
    "TextbookSource",
    "FormulaCatalog",
    "FormulaModule",
    "LinearAlgebra",
]
