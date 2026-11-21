"""ffr.dom.instrument — DG-02 Security/Instrument Master (Core bounded context).

Design source: KB_DOMAIN_REDESIGN.md §2.2 (Elton Ch 2-3, Tsay Ch 1, Harris Ch 3-7,
CFI Excel-eBook). Status: DOMAIN_GAP → implemented 2026-11-14.

Knowledge Sources:
  - Elton Ch.2-3 (financial securities, markets)
  - Benninga Ch.15-23 (options, bonds, derivatives)
  - Harris Ch.3-7, 14, 19-22 (market structure, bid-ask, liquidity)
  - Tsay Ch.1-3, 7 (asset returns, GARCH, VaR)
  - López de Prado Ch.2, 17-19 (data structures, microstructural features)
"""

from .security import Security
from .security_price import SecurityPrice
from .security_status import SecurityStatus
from .asset_class import AssetClass
from .quote import Quote

__all__ = [
    "Security",
    "SecurityPrice",
    "SecurityStatus",
    "AssetClass",
    "Quote",
]