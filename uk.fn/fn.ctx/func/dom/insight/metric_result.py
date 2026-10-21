"""
func.dom.insight.metric_result — kết quả chỉ tiêu có **trạng thái**, không chỉ có số.

Vấn đề gốc
----------
Các calculator cũ dùng `_div()` trả `0.0` khi mất dữ liệu hoặc mẫu số bằng 0. Kết quả: một doanh
nghiệp không có dữ liệu bị hiển thị như doanh nghiệp có ROE = 0% — **sai về nghiệp vụ** và
không thể phân biệt "0 hợp lệ" với "không tính được".

Quy ước mới
-----------
Mỗi chỉ tiêu trả về `MetricValue`:
  - `value`      — số (None khi không có giá trị) — **bằng đúng** giá trị của khoá phẳng
                   trong contract (`roe`, `roicPct` …) để UI dùng được cả hai.
  - `status`     — OK | NOT_APPLICABLE | MISSING_INPUT | ZERO_DENOMINATOR
  - `reason`     — mã lý do ổn định (để UI dịch), không nhúng văn bản tiếng Việt
  - `unit`       — đơn vị của **giá trị gốc**: ratio | percent | money | score
  - `scale`      — hệ số nhân khi **hiển thị** (1 mặc định; 100 khi giá trị gốc là
                   phân số nhưng quy ước hiển thị là phần trăm)

> ⚠ Contract hiện hành dùng **hai quy ước khác nhau** giữa các pack (xem `tsxFixtures.ts`):
> `dupont.roe` là **phân số** (0.185) còn `roic.roicPct` là **phần trăm** (8.0).
> Vì vậy `value` luôn bám theo khoá phẳng, `scale` mới là nơi duy nhất ghi "nhân 100 khi
> hiển thị" — UI không được tự đoán.
"""
from __future__ import annotations

from dataclasses import dataclass
from enum import Enum


class MetricStatus(str, Enum):
    """Trạng thái tính được của một chỉ tiêu."""

    OK = "OK"
    #: Công thức có ý nghĩa về lý thuyết nhưng điều kiện áp dụng không thỏa
    #: (ví dụ equity âm → đòn bẩy không có nghĩa).
    NOT_APPLICABLE = "NOT_APPLICABLE"
    #: Thiếu một/more đầu vào bắt buộc trong dữ liệu kỳ.
    MISSING_INPUT = "MISSING_INPUT"
    #: Mẫu số bằng 0 → phép chia không xác định.
    ZERO_DENOMINATOR = "ZERO_DENOMINATOR"


class MetricUnit(str, Enum):
    RATIO = "ratio"
    PERCENT = "percent"
    MONEY = "money"
    SCORE = "score"


#: Mã lý do ổn định — UI dịch theo mã, không theo chuỗi.
REASON_MISSING_INPUT = "MISSING_INPUT"
REASON_ZERO_DENOMINATOR = "ZERO_DENOMINATOR"
REASON_NEGATIVE_EQUITY = "NEGATIVE_EQUITY"
REASON_ZERO_EQUITY = "ZERO_EQUITY"
REASON_NON_POSITIVE_ASSETS = "NON_POSITIVE_ASSETS"
REASON_NON_POSITIVE_REVENUE = "NON_POSITIVE_REVENUE"
REASON_NEGATIVE_INVESTED_CAPITAL = "NEGATIVE_INVESTED_CAPITAL"
REASON_MISSING_EBIT = "MISSING_EBIT"
REASON_MISSING_TAX_BASE = "MISSING_TAX_BASE"
REASON_NO_TAX_RATE = "NO_TAX_RATE"
REASON_NO_WACC = "NO_WACC"
REASON_PACK_INCOMPLETE = "PACK_INCOMPLETE"
REASON_NOT_COMPARABLE = "NOT_COMPARABLE"


@dataclass(frozen=True)
class MetricValue:
    """Một chỉ tiêu đã tính (hoặc lý do không tính được)."""

    value: float | None
    status: MetricStatus
    reason: str | None = None
    unit: MetricUnit = MetricUnit.RATIO
    #: Hệ số nhân khi hiển thị: 100 cho phần trăm, 1 cho hệ số / điểm.
    scale: float = 1.0
    #: Ghi chú công khai về phương pháp (ví dụ biến thể quick ratio, nguồn thuế).
    method: str | None = None

    @property
    def ok(self) -> bool:
        return self.status is MetricStatus.OK

    @property
    def is_not_applicable(self) -> bool:
        return self.status is MetricStatus.NOT_APPLICABLE

    def as_dict(self) -> dict:
        return {
            "value": self.value,
            "status": self.status.value,
            "reason": self.reason,
            "unit": self.unit.value,
            "scale": self.scale,
            "method": self.method,
        }


def ok(value: float, unit: MetricUnit = MetricUnit.RATIO, *, scale: float = 1.0,
       method: str | None = None) -> MetricValue:
    return MetricValue(value=value, status=MetricStatus.OK, unit=unit, scale=scale, method=method)


def na(reason: str, unit: MetricUnit = MetricUnit.RATIO, *, scale: float = 1.0,
       method: str | None = None) -> MetricValue:
    """Công thức không áp dụng cho kỳ này (có lý do kinh tế, không phải lỗi dữ liệu)."""
    return MetricValue(
        value=None,
        status=MetricStatus.NOT_APPLICABLE,
        reason=reason,
        unit=unit,
        scale=scale,
        method=method,
    )


def missing(reason: str = REASON_MISSING_INPUT, unit: MetricUnit = MetricUnit.RATIO, *,
            scale: float = 1.0, method: str | None = None) -> MetricValue:
    """Thiếu dữ liệu đầu vào."""
    return MetricValue(
        value=None,
        status=MetricStatus.MISSING_INPUT,
        reason=reason,
        unit=unit,
        scale=scale,
        method=method,
    )


def zero_denominator(reason: str = REASON_ZERO_DENOMINATOR, unit: MetricUnit = MetricUnit.RATIO, *,
                     scale: float = 1.0, method: str | None = None) -> MetricValue:
    return MetricValue(
        value=None,
        status=MetricStatus.ZERO_DENOMINATOR,
        reason=reason,
        unit=unit,
        scale=scale,
        method=method,
    )


__all__ = [
    "MetricStatus",
    "MetricUnit",
    "MetricValue",
    "REASON_MISSING_INPUT",
    "REASON_ZERO_DENOMINATOR",
    "REASON_NEGATIVE_EQUITY",
    "REASON_ZERO_EQUITY",
    "REASON_NON_POSITIVE_ASSETS",
    "REASON_NON_POSITIVE_REVENUE",
    "REASON_NEGATIVE_INVESTED_CAPITAL",
    "REASON_MISSING_EBIT",
    "REASON_MISSING_TAX_BASE",
    "REASON_NO_TAX_RATE",
    "REASON_NO_WACC",
    "REASON_PACK_INCOMPLETE",
    "REASON_NOT_COMPARABLE",
    "ok",
    "na",
    "missing",
    "zero_denominator",
]
