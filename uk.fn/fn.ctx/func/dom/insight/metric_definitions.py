"""
func.dom.insight.metric_definitions — **SSOT định nghĩa chỉ tiêu** của nhóm TSX.

Vì sao cần registry riêng
---------------------------
`/api/v1/formulas/catalog` chỉ biết **mã** chỉ tiêu (`#30`, `#234`…) và trạng thái
catalog — nó **không** biết chỉ tiêu đó tính bằng công thức nào, cần dòng số liệu
đầu vào nào, dùng mô hình nào, và giá trị nằm ở khoá phẳng nào của pack.

Màn "Chi tiết chỉ tiêu" (Metric Detail Workspace) cần **đúng** những thông tin đó để
hiển thị tab *Công thức* và tab *Bảng đầu vào* một cách trung thực — không được
đoán trong UI.

Vì vậy registry này là nơi **duy nhất** ghi:
- mã chỉ tiêu → pack (`dupont` · `roic` · `zscore`) + khoá phẳng (`roe`, `roicPct`…),
- đơn vị + hệ số hiển thị (`scale`) — quy ước thang đo (BR-TSX-043),
- mô hình (`modelId`) dùng để tính,
- **các dòng số liệu đầu vào** (internal code + vai trò) để dựng bảng đầu vào,
- **các bước phép tính** để hiển thị phép tính tái lập được.

> ⚠ Mọi hệ số/ngưỡng vẫn nằm ở `model_provenance.py` + `calculators.py`.
> File này **không** định nghĩa lại công thức — chỉ mô tả *cấu trúc* của phép tính
> để UI dựng được bước tính từ các dòng đầu vào.
"""
from __future__ import annotations

from dataclasses import dataclass, field

from func.dom.insight.calculators import Code
from func.dom.insight.model_provenance import (
    DEFAULT_ALTMAN_MODEL,
    DEFAULT_DUPONT_MODEL,
    DEFAULT_ROIC_MODEL,
)


@dataclass(frozen=True)
class MetricInput:
    """Một dòng số liệu đầu vào của chỉ tiêu."""

    #: Internal code (`DT`, `LNST` …) — SSOT: `func.dom.insight.calculators.Code`.
    code: str
    #: Nhãn tiếng Việt hiển thị trên UI.
    label: str
    #: Vai trò: `numerator` | `denominator` | `operand` | `result`.
    role: str
    #: Đơn vị của giá trị gốc: `money` | `ratio` | `percent` | `score`.
    unit: str = "money"


@dataclass(frozen=True)
class ComputationStep:
    """Một bước của phép tính — đủ để người đọc tái lập bằng tay."""

    #: Biểu thức (ký hiệu dùng internal code) — vd `LNST / DT`.
    expression: str
    #: Kết quả của bước (đã tính bởi calculator — UI **không** tự tính lại).
    result_field: str
    #: Diễn giải bước (tiếng Việt).
    note: str = ""


@dataclass(frozen=True)
class MetricDefinition:
    """Định nghĩa 1 chỉ tiêu của nhóm TSX."""

    code: str
    label: str
    #: Pack chứa chỉ tiêu: `dupont` | `roic` | `zscore`.
    pack: str
    #: Khoá phẳng trong pack (`roe`, `roicPct`, `z` …).
    field: str
    #: Đơn vị của **giá trị gốc**: `ratio` | `percent` | `money` | `score`.
    unit: str
    #: Hệ số nhân khi hiển thị (BR-TSX-043).
    scale: float
    #: Mã mô hình (SSOT: `model_provenance.py`).
    model_id: str
    #: Mô tả ngắn — dùng cho tooltip/tooltip giải thích.
    description: str
    #: Các dòng số liệu đầu vào (thứ tự hiển thị).
    inputs: tuple[MetricInput, ...] = ()
    #: Các bước phép tính (thứ tự hiển thị).
    steps: tuple[ComputationStep, ...] = ()
    #: Đơn vị hiển thị gợi ý cho UI: `%` | `x` | `money` | `score`.
    display_unit: str = "%"
    #: Các chỉ tiêu **trong registry** mà chỉ tiêu này tiêu thụ (đồ thị phụ thuộc).
    #:
    #: > ⚠ Đồ thị phải **không có chu trình**. `#233` (Spread) và `#141` (EVA) dùng ROIC
    #: > (`#234`) làm đầu vào ⇒ `#234` **không** khai báo ngược lại `#233`/`#141`.
    #: > Nhờ vậy "ma trận dẫn xuất" của `#30` là `#30.1/#30.2/#30.3`, của `#233` là `#234` …
    #: > Chiều ngược (`dependents`) vẫn tra được: `dependent_codes("#234")` = `["#233", "#141"]`.
    depends_on: tuple[str, ...] = ()
    #: Chỉ tiêu có bản đồ "ma trận" riêng (dùng để dựng tab Ma trận).
    extra: dict = field(default_factory=dict)


MONEY = "money"
RATIO = "ratio"
PERCENT = "percent"
SCORE = "score"

METRIC_DEFINITIONS: dict[str, MetricDefinition] = {
    "#30.1": MetricDefinition(
        code="#30.1",
        label="Biên lợi nhuận ròng",
        pack="dupont",
        field="profitMargin",
        unit=RATIO,
        scale=100.0,
        model_id=DEFAULT_DUPONT_MODEL,
        description="Lợi nhuận sau thuế chia cho doanh thu thuần (phân số · hiển thị ×100).",
        inputs=(
            MetricInput(Code.LNST, "Lợi nhuận sau thuế", "numerator", MONEY),
            MetricInput(Code.DT, "Doanh thu thuần", "denominator", MONEY),
        ),
        steps=(
            ComputationStep("LNST / DT", "profitMargin", "Biên lợi nhuận ròng"),
        ),
        display_unit="%",
    ),
    "#30.2": MetricDefinition(
        code="#30.2",
        label="Vòng quay tài sản",
        pack="dupont",
        field="assetTurnover",
        unit=RATIO,
        scale=1.0,
        model_id=DEFAULT_DUPONT_MODEL,
        description="Doanh thu thuần chia cho tổng tài sản (số dư cuối kỳ).",
        inputs=(
            MetricInput(Code.DT, "Doanh thu thuần", "numerator", MONEY),
            MetricInput(Code.TS, "Tổng tài sản", "denominator", MONEY),
        ),
        steps=(
            ComputationStep("DT / TS", "assetTurnover", "Vòng quay tài sản"),
        ),
        display_unit="x",
    ),
    "#30.3": MetricDefinition(
        code="#30.3",
        label="Đòn bẩy tài chính",
        pack="dupont",
        field="equityMultiplier",
        unit=RATIO,
        scale=1.0,
        model_id=DEFAULT_DUPONT_MODEL,
        description="Tổng tài sản chia cho vốn chủ sở hữu (số dư cuối kỳ).",
        inputs=(
            MetricInput(Code.TS, "Tổng tài sản", "numerator", MONEY),
            MetricInput(Code.VCSH, "Vốn chủ sở hữu", "denominator", MONEY),
        ),
        steps=(
            ComputationStep("TS / VCSH", "equityMultiplier", "Đòn bẩy tài chính"),
        ),
        display_unit="x",
    ),
    "#30": MetricDefinition(
        code="#30",
        label="ROE",
        pack="dupont",
        field="roe",
        unit=RATIO,
        scale=100.0,
        model_id=DEFAULT_DUPONT_MODEL,
        description="Lợi nhuận trên vốn chủ sở hữu — phân rã 3 bước (phân số · hiển thị ×100).",
        inputs=(
            MetricInput(Code.LNST, "Lợi nhuận sau thuế", "operand", MONEY),
            MetricInput(Code.DT, "Doanh thu thuần", "operand", MONEY),
            MetricInput(Code.TS, "Tổng tài sản", "operand", MONEY),
            MetricInput(Code.VCSH, "Vốn chủ sở hữu", "operand", MONEY),
        ),
        steps=(
            ComputationStep("LNST / DT", "profitMargin", "Bước 1 — Biên lợi nhuận ròng"),
            ComputationStep("DT / TS", "assetTurnover", "Bước 2 — Vòng quay tài sản"),
            ComputationStep("TS / VCSH", "equityMultiplier", "Bước 3 — Đòn bẩy tài chính"),
            ComputationStep("profitMargin × assetTurnover × equityMultiplier", "roe", "Kết quả — ROE"),
        ),
        display_unit="%",
        depends_on=("#30.1", "#30.2", "#30.3"),
    ),
    "#234": MetricDefinition(
        code="#234",
        label="ROIC",
        pack="roic",
        field="roicPct",
        unit=PERCENT,
        scale=1.0,
        model_id=DEFAULT_ROIC_MODEL,
        description="NOPAT chia cho vốn đầu tư sổ sách (đã tính theo phần trăm).",
        inputs=(
            MetricInput(Code.EBIT, "Lợi nhuận trước lãi vay & thuế", "operand", MONEY),
            MetricInput(Code.THUE, "Chi phí thuế", "operand", MONEY),
            MetricInput(Code.PBT, "Lợi nhuận trước thuế", "operand", MONEY),
            MetricInput(Code.VCSH, "Vốn chủ sở hữu", "operand", MONEY),
            MetricInput(Code.NO_DAI_HAN, "Nợ vay & nợ dài hạn", "operand", MONEY),
            MetricInput(Code.NO_DAI_HAN_NH, "Nợ vay ngắn hạn", "operand", MONEY),
            MetricInput(Code.TIEN, "Tiền & tương đương tiền", "operand", MONEY),
        ),
        steps=(
            ComputationStep("EBIT × (1 − t)", "nopat", "NOPAT — t là thuế hiệu dụng nếu suy ra được"),
            ComputationStep("IC = VCSH + nợ có trả lãi − TIEN", "investedCapital", "Vốn đầu tư (Damodaran)"),
            ComputationStep("NOPAT / IC", "roicPct", "ROIC"),
        ),
        display_unit="%",
    ),
    "#233": MetricDefinition(
        code="#233",
        label="Spread ROIC−WACC",
        pack="roic",
        field="spreadPct",
        unit=PERCENT,
        scale=1.0,
        model_id=DEFAULT_ROIC_MODEL,
        description="Chênh lệch giữa ROIC và WACC (đã tính theo phần trăm).",
        inputs=(
            MetricInput(Code.EBIT, "Lợi nhuận trước lãi vay & thuế", "operand", MONEY),
            MetricInput(Code.VCSH, "Vốn chủ sở hữu", "operand", MONEY),
            MetricInput(Code.NO_DAI_HAN, "Nợ vay & nợ dài hạn", "operand", MONEY),
            MetricInput(Code.TIEN, "Tiền & tương đương tiền", "operand", MONEY),
        ),
        steps=(
            ComputationStep("NOPAT / IC", "roicPct", "ROIC"),
            ComputationStep("roicPct − waccPct", "spreadPct", "Spread"),
        ),
        display_unit="%",
        depends_on=("#234",),
    ),
    "#141": MetricDefinition(
        code="#141",
        label="EVA",
        pack="roic",
        field="eva",
        unit=MONEY,
        scale=1.0,
        model_id=DEFAULT_ROIC_MODEL,
        description="Giá trị kinh tế tạo ra — NOPAT trừ chi phí vốn (VND tuyệt đối).",
        inputs=(
            MetricInput(Code.EBIT, "Lợi nhuận trước lãi vay & thuế", "operand", MONEY),
            MetricInput(Code.VCSH, "Vốn chủ sở hữu", "operand", MONEY),
            MetricInput(Code.NO_DAI_HAN, "Nợ vay & nợ dài hạn", "operand", MONEY),
            MetricInput(Code.TIEN, "Tiền & tương đương tiền", "operand", MONEY),
        ),
        steps=(
            ComputationStep("EBIT × (1 − t)", "nopat", "NOPAT"),
            ComputationStep("IC = VCSH + nợ có trả lãi − TIEN", "investedCapital", "Vốn đầu tư (Damodaran)"),
            ComputationStep("NOPAT − WACC × IC", "eva", "EVA"),
        ),
        display_unit="money",
        depends_on=("#234",),
    ),
    "#257": MetricDefinition(
        code="#257",
        label="Altman Z″",
        pack="zscore",
        field="z",
        unit=SCORE,
        scale=1.0,
        model_id=DEFAULT_ALTMAN_MODEL,
        description="Điểm phân đoạn phá sản Altman Z″ (1995) — 4 biến, X4 dùng sổ sách.",
        inputs=(
            MetricInput(Code.WC, "Vốn công tác", "operand", MONEY),
            MetricInput(Code.LN_GIU_LAI, "Lợi nhuận giữ lại", "operand", MONEY),
            MetricInput(Code.EBIT, "Lợi nhuận trước lãi vay & thuế", "operand", MONEY),
            MetricInput(Code.VCSH, "Vốn chủ sở hữu", "operand", MONEY),
            MetricInput(Code.NO, "Tổng nợ phải trả", "operand", MONEY),
            MetricInput(Code.TS, "Tổng tài sản", "operand", MONEY),
        ),
        steps=(
            ComputationStep("(TS_NHANH − NO_NHANH) / TS", "x1", "X1 — Vốn công tác / Tổng tài sản"),
            ComputationStep("LN_GIU_LAI / TS", "x2", "X2 — Lợi nhuận giữ lại / Tổng tài sản"),
            ComputationStep("EBIT / TS", "x3", "X3 — EBIT / Tổng tài sản"),
            ComputationStep("VCSH / NO", "x4", "X4 — Vốn chủ sổ sách / Tổng nợ"),
            ComputationStep("3.25 + 6.56·X1 + 3.26·X2 + 6.72·X3 + 1.05·X4", "z", "Z″"),
        ),
        display_unit="score",
    ),
}


def normalize_code(code: str | None) -> str:
    """Chuẩn hoá mã chỉ tiêu: `#30` → `#30` · `30` → `#30` · `#30.1` → `#30.1`."""
    if not code:
        return ""
    text = str(code).strip()
    if not text:
        return ""
    if not text.startswith("#"):
        text = f"#{text}"
    return text


def get_metric_definition(code: str | None) -> MetricDefinition | None:
    """Tra registry — `None` nếu mã không được hỗ trợ (UI phải báo lỗi, không đoán)."""
    return METRIC_DEFINITIONS.get(normalize_code(code))


def supported_metric_codes() -> list[str]:
    return list(METRIC_DEFINITIONS.keys())


def dependent_codes(code: str | None) -> list[str]:
    """Các chỉ tiêu trong registry **tiêu thụ** `code` (chiều ngược của `depends_on`).

    Dùng để tab "Phụ thuộc" của *Chi tiết chỉ tiêu* biết chỉ tiêu đang xem có ảnh
    hưởng tới những chỉ tiêu nào khác.
    """
    key = normalize_code(code)
    if not key:
        return []
    return [c for c, d in METRIC_DEFINITIONS.items() if key in d.depends_on]


def dependency_graph() -> dict[str, list[str]]:
    """Đồ thị phụ thuộc đầy đủ (`code → depends_on`) — dùng để kiểm tra không có chu trình."""
    return {c: list(d.depends_on) for c, d in METRIC_DEFINITIONS.items()}


def has_dependency_cycle() -> bool:
    """`True` nếu đồ thị `depends_on` có chu trình (phải là `False`)."""
    graph = dependency_graph()
    visiting: set[str] = set()
    done: set[str] = set()

    def _visit(node: str) -> bool:
        if node in visiting:
            return True
        if node in done:
            return False
        visiting.add(node)
        for nxt in graph.get(node, []):
            if _visit(nxt):
                return True
        visiting.discard(node)
        done.add(node)
        return False

    return any(_visit(node) for node in graph)


__all__ = [
    "MetricInput",
    "ComputationStep",
    "MetricDefinition",
    "METRIC_DEFINITIONS",
    "normalize_code",
    "get_metric_definition",
    "supported_metric_codes",
    "dependent_codes",
    "dependency_graph",
    "has_dependency_cycle",
]
