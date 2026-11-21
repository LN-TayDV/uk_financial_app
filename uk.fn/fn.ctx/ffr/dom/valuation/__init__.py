"""ffr.dom.valuation — DG-03 Corporate Valuation (Core bounded context).

Design source: KB_DOMAIN_REDESIGN.md §2.3 (Benninga Ch 1-5, Mayes Ch 7-11,
Elton Ch 18-24, CFI Excel-eBook). Status: DOMAIN_GAP → implemented 2026-11-14.

Knowledge Sources:
  - Benninga Ch.1-5, 8-10 (TVM, NPV/IRR, WACC, DCF, pro forma)
  - Benninga 5th Ch.1-5 (updated DCF, CAPM, Gordon TV, CAGR, IRR)
  - Mayes Ch.7, 11-12 (TVM, capital budgeting, sensitivity/scenario/Monte Carlo)
  - Elton Ch.16, 18-24 (CAPM, valuation process, bonds, options)
  - Ross et al. Ch.4-5, 18-19 (NPV/IRR rules, capital structure)
"""

from .valuation_model import ValuationModel
from .valuation_run import ValuationRun
from .wacc_model import WACCModel
from .dcf_model import DCFModel
from .model_status import ModelStatus
from .run_status import RunStatus
from .valuation_method import ValuationMethod

__all__ = [
    "ValuationModel",
    "ValuationRun",
    "WACCModel",
    "DCFModel",
    "ModelStatus",
    "RunStatus",
    "ValuationMethod",
]