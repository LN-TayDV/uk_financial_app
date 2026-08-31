"""nts.arc.util.Range — dedicated module (package `util.range` shadows this on import).

Prefer: `from nts.arc.util.range_type import Range` or `from nts.arc.util import Range`.
This file exists for Java→Python path parity (`Range.java` → `range.py`).
"""
from __future__ import annotations

from nts.arc.util.range_type import Range

__all__ = ["Range"]
