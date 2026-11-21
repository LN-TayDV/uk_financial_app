"""fml.dom.formula — corporate finance formula domain (Python-native stack)."""
from __future__ import annotations

from fml.dom.formula.corporate_finance_formula_service import (
    CorporateFinanceFormulaService,
    catalog,
    getService,
)
from fml.dom.formula.eval import mathlib
from fml.dom.formula.finance_math import FinanceMath, D
from fml.dom.formula.formula_catalog import FormulaCatalog
from fml.dom.formula.formula_convention import FormulaConvention
from fml.dom.formula.formula_errors import FormulaErrors
from fml.dom.formula.formula_module import FormulaModule
from fml.dom.formula.linear_algebra import LinearAlgebra
from fml.dom.formula.textbook_source import TextbookSource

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
