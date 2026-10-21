"""
func.dom.insight.period_compare — so sánh kỳ theo **grain** (pure domain, không I/O).

Vì sao cần
----------
Nhóm TSX hiển thị chuỗi kỳ hỗn hợp: `2026-Q2` (quý) · `2026-06` (tháng) · `2024-FY`
(năm tài chính) · `2024` (năm). Nếu so sánh "kỳ trước" / "cùng kỳ năm trước" mà không
biết grain thì:
- `2026-Q2` và `2026-05` bị coi là hai kỳ liên tiếp (sai — khác grain);
- `2024-FY` bị so với `2024-06` (sai — kỳ năm bao trùm cả năm);
- kỳ `YYYY-FY` bị xếp vào **đầu** năm theo so sánh chuỗi thuần → sai trục thời gian
  (vi phạm BR-TSX-044).

Vì vậy mọi phép so sánh trong TSX đều đi qua module này — **một** nơi quyết định:
- grain của một `periodId`;
- khoá sắp xếp theo trục thời gian;
- kỳ trước liền kề (cùng grain);
- cùng kỳ năm trước (cùng grain).

Quy ước `periodId`
------------------
| Dạng        | Grain | Khoá sắp xếp | Ghi chú                                   |
|-------------|-------|--------------|-------------------------------------------|
| `2024`      | `Y`   | `2024-12`    | năm dương lịch                            |
| `2024-FY`   | `Y`   | `2024-12`    | năm tài chính — **cuối năm** (BR-TSX-044) |
| `2024-Q3`   | `Q`   | `2024-07`    | quý — tháng đầu của quý                   |
| `2024-06`   | `M`   | `2024-06`    | tháng — giữ **đúng** tháng                |

> ⚠ `YYYY` và `YYYY-FY` cùng grain `Y` nhưng là **hai cách ghi khác nhau**; khi suy ra
> kỳ trước / cùng kỳ năm trước, hậu tố `FY` được giữ nguyên để không sinh ra
> `periodId` không tồn tại trong kho dữ liệu.
"""
from __future__ import annotations

import re

GRAIN_YEAR = "Y"
GRAIN_QUARTER = "Q"
GRAIN_MONTH = "M"
GRAIN_UNKNOWN = "UNKNOWN"

#: `YYYY` | `YYYY-FY` | `YYYY-Qn` | `YYYY-MM`
_PERIOD_RE = re.compile(r"^(?P<year>\d{4})(?:-(?P<grain>FY|Q[1-4]|M\d{2}|\d{2}))?$")

#: Tháng đầu của từng quý.
_QUARTER_START_MONTH = {"Q1": 1, "Q2": 4, "Q3": 7, "Q4": 10}


def parse_period(period_id: str | None) -> tuple[int, str] | None:
    """Tách `periodId` → `(năm, grain)`. `None` nếu không theo định dạng."""
    if not period_id:
        return None
    m = _PERIOD_RE.match(str(period_id).strip())
    if not m:
        return None
    year = int(m.group("year"))
    token = m.group("grain")
    if token is None:
        return year, GRAIN_YEAR
    if token == "FY":
        return year, GRAIN_YEAR
    if token.startswith("Q"):
        return year, GRAIN_QUARTER
    if token.startswith("M"):
        return year, GRAIN_MONTH
    return year, GRAIN_MONTH


def period_grain(period_id: str | None) -> str:
    """Grain của `periodId`: `Y` · `Q` · `M` · `UNKNOWN`."""
    parsed = parse_period(period_id)
    return parsed[1] if parsed else GRAIN_UNKNOWN


def period_sort_key(period_id: str | None) -> str:
    """Khoá sắp xếp theo trục thời gian (`YYYY-MM`) — khớp `tsxApi.periodSortKey`.

    `YYYY-FY` → **cuối năm** (BR-TSX-044) — không gộp mọi tháng trong năm về `01`.
    """
    parsed = parse_period(period_id)
    if parsed is None:
        return str(period_id or "")
    year, grain = parsed
    if grain == GRAIN_YEAR:
        return f"{year}-12"
    if grain == GRAIN_QUARTER:
        token = str(period_id).strip().split("-", 1)[1]
        return f"{year}-{_QUARTER_START_MONTH[token]:02d}"
    token = str(period_id).strip().split("-", 1)[1]
    if token.startswith("M"):
        token = token[1:]
    return f"{year}-{token}"


def same_grain(a: str | None, b: str | None) -> bool:
    """Hai kỳ có cùng grain không — điều kiện bắt buộc để so sánh."""
    ga, gb = period_grain(a), period_grain(b)
    return ga != GRAIN_UNKNOWN and ga == gb


def _suffix(period_id: str) -> str:
    """Hậu tố giữ nguyên khi sinh kỳ kế tiếp (`FY` / `Q3` / `06` / rỗng)."""
    return period_id.strip().split("-", 1)[1] if "-" in period_id else ""


def previous_period(period_id: str | None) -> str | None:
    """Kỳ liền kề **trước** cùng grain. `None` nếu không xác định được."""
    parsed = parse_period(period_id)
    if parsed is None or not period_id:
        return None
    year, grain = parsed
    suffix = _suffix(str(period_id))
    if grain == GRAIN_YEAR:
        prev_year = year - 1
        return f"{prev_year}-{suffix}" if suffix else str(prev_year)
    if grain == GRAIN_QUARTER:
        quarter = int(suffix[1])
        if quarter == 1:
            return f"{year - 1}-Q4"
        return f"{year}-Q{quarter - 1}"
    if grain == GRAIN_MONTH:
        month = int(suffix[1:]) if suffix.startswith("M") else int(suffix)
        # Giữ **đúng** dạng `periodId` của kỳ gốc: `YYYY-MM` hoặc `YYYY-MMM`.
        prefix = "M" if suffix.startswith("M") else ""
        if month == 1:
            return f"{year - 1}-{prefix}12"
        return f"{year}-{prefix}{month - 1:02d}"
    return None


def yoy_period(period_id: str | None) -> str | None:
    """Cùng kỳ năm trước, **cùng grain**."""
    parsed = parse_period(period_id)
    if parsed is None or not period_id:
        return None
    year, _grain = parsed
    suffix = _suffix(str(period_id))
    prev_year = year - 1
    return f"{prev_year}-{suffix}" if suffix else str(prev_year)


def delta_pct(current: float | None, previous: float | None) -> float | None:
    """Δ% = `(v_t − v_{t−1}) / |v_{t−1}| × 100`.

    Trả `None` khi mẫu số không hợp lệ (thiếu dữ liệu hoặc bằng 0) — **không** trả 0
    (BR-TSX-006 · BR-TSX-030).
    """
    if current is None or previous is None:
        return None
    if previous == 0:
        return None
    return ((current - previous) / abs(previous)) * 100.0


__all__ = [
    "GRAIN_YEAR",
    "GRAIN_QUARTER",
    "GRAIN_MONTH",
    "GRAIN_UNKNOWN",
    "delta_pct",
    "parse_period",
    "period_grain",
    "period_sort_key",
    "previous_period",
    "same_grain",
    "yoy_period",
]
