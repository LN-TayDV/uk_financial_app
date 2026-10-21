"""func.dom.insight — domain model của nhóm TSX (pure, không I/O).

Bố cục
------
- `period`        — entity kỳ (`PeriodFact`): số liệu + trạng thái chứng thực + **provenance**.
- `metric_result` — `MetricValue` / `MetricStatus`: chỉ tiêu có **trạng thái**, không chỉ có số.
- `calculators`   — phép tính DuPont · ROIC/EVA · Altman Z · thanh khoản (có provenance).
- `model_provenance` — SSOT hệ số / ngưỡng / nguồn / giới hạn của từng **phiên bản mô hình**.
- `statement_map` — bản đồ nhãn nguồn ngoài (SEC XBRL …) → internal code TT99.
- `source_fact`   — dòng số liệu **gốc** (raw fact) + đơn vị + quy đổi + filing.
- `metric_definitions` — SSOT định nghĩa chỉ tiêu (mã → pack · khoá · đơn vị · input · bước tính).
- `period_compare` — so sánh kỳ theo **grain** (kỳ trước · cùng kỳ năm trước).
- `metric_detail` — contract "Chi tiết chỉ tiêu" dùng chung cho 8 màn TSX.

⚠ `PeriodFacts` (dataclass aggregate cũ) đã **bị thay** bằng `PeriodFact` — model duy nhất
của một kỳ, có thêm `source` (provenance) và `data_status` (real / fixture / partial / empty).
"""

from func.dom.insight.calculators import (
    Code,
    DupontCalculator,
    LiquidityCalculator,
    RoicCalculator,
    ZScoreCalculator,
)
from func.dom.insight.metric_definitions import (
    METRIC_DEFINITIONS,
    MetricDefinition,
    get_metric_definition,
)
from func.dom.insight.metric_detail import MetricDetail
from func.dom.insight.metric_result import MetricStatus, MetricUnit, MetricValue
from func.dom.insight.model_provenance import (
    DEFAULT_ALTMAN_MODEL,
    DEFAULT_DUPONT_MODEL,
    DEFAULT_LIQUIDITY_MODEL,
    DEFAULT_ROIC_MODEL,
)
from func.dom.insight.period import (
    DATA_STATUS_EMPTY,
    DATA_STATUS_FIXTURE,
    DATA_STATUS_PARTIAL,
    DATA_STATUS_REAL,
    FIXTURE_SOURCE_ID,
    PROVENANCE_STATUS_NONE,
    PROVENANCE_STATUS_PARTIAL,
    PROVENANCE_STATUS_VERIFIED,
    CertStatus,
    PeriodFact,
    StatementCodes,
)
from func.dom.insight.period_compare import (
    delta_pct,
    period_grain,
    period_sort_key,
    previous_period,
    yoy_period,
)
from func.dom.insight.source_fact import SourceFact
from func.dom.insight.statement_map import SEC_EDGAR_XBRL, SourceSchema, get_schema

__all__ = [
    "CertStatus",
    "StatementCodes",
    "PeriodFact",
    "SourceFact",
    "Code",
    "DupontCalculator",
    "ZScoreCalculator",
    "RoicCalculator",
    "LiquidityCalculator",
    "MetricValue",
    "MetricStatus",
    "MetricUnit",
    "MetricDefinition",
    "MetricDetail",
    "METRIC_DEFINITIONS",
    "get_metric_definition",
    "DEFAULT_ALTMAN_MODEL",
    "DEFAULT_DUPONT_MODEL",
    "DEFAULT_LIQUIDITY_MODEL",
    "DEFAULT_ROIC_MODEL",
    "SEC_EDGAR_XBRL",
    "SourceSchema",
    "get_schema",
    "FIXTURE_SOURCE_ID",
    "DATA_STATUS_REAL",
    "DATA_STATUS_FIXTURE",
    "DATA_STATUS_PARTIAL",
    "DATA_STATUS_EMPTY",
    "PROVENANCE_STATUS_VERIFIED",
    "PROVENANCE_STATUS_PARTIAL",
    "PROVENANCE_STATUS_NONE",
    "period_grain",
    "period_sort_key",
    "previous_period",
    "yoy_period",
    "delta_pct",
]
