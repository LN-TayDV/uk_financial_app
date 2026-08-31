"""FormulaDataSourceKind — Java enum port."""
from __future__ import annotations

from enum import Enum


class FormulaDataSourceKind(Enum):
    OUTPUT = ("OUT", "Kết quả công thức")
    CHAIN = ("CHAIN", "Chuỗi lộ trình")
    CALCULATE = ("CALC", "Tính từ công thức khác")
    BCTC = ("BCTC", "BCTC / sổ sách")
    MARKET = ("TT", "Thị trường")
    STATISTICAL = ("TK", "Xác suất / thống kê")
    ASSUMPTION = ("GD", "Giả định / dự báo")
    REFERENCE = ("TC", "Tham chiếu ngoài")
    FLOW_ARRAY = ("FLOW", "Dòng / vector (CF*)")

    def __init__(self, shortLabel: str, label: str) -> None:
        self._shortLabel = shortLabel
        self._label = label

    def shortLabel(self) -> str:
        return self._shortLabel

    def label(self) -> str:
        return self._label
