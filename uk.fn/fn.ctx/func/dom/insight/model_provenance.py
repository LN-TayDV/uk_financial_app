"""
func.dom.insight.model_provenance — SSOT provenance cho mô hình tài chính dùng ở nhóm TSX.

Vì sao tồn tại
---------------
Nhóm TSX hiển thị chỉ tiêu DuPont · ROIC · Z-score · thanh khoản. Mỗi mô hình có **nhiều phiên bản**
với hệ số và ngưỡng **khác nhau**. Nếu không công bố phiên bản thì hai màn có thể âm thầm dùng
hai công thức khác nhau và người đọc không biết con số nào mang ý nghĩa gì.

Quy tắc
-------
1. Mỗi mô hình được đăng ký **một lần** ở đây kèm: tên phiên bản, nguồn, phạm vi áp dụng,
   công thức, điều kiện và giới hạn diễn giải.
2. Nghiệp vụ **không** được tự đặt hệ số/ngưỡng ở nơi khác — mọi nơi phải tra `MODELS`.
3. Không được ghi "chuẩn quốc tế" / "đúng IFRS" / "đúng US GAAP" nếu chưa có nguồn + phạm vi.

Nguồn
-----
- Altman E.I. (1995), *Z-Score for Manufacturers, Non-Manufacturer Industrials; Developed and
  Emerging Market Credits* — bản tổng hợp của tác giả: E. Altman & E. Hotchkiss,
  "50 Years of Altman Z-Score", NYU Stern / Systemic Risk Centre (LSE), 2019;
  và E. Altman, "The Evolution of the Altman Z-Score Models", STOXX, 2017-03-30.
  Phạm vi: mô hình phá sản doanh nghiệp **phi sản xuất** và **thị trường mới nổi** (1995).
  Lưu ý: mô hình gốc 1968 (5 biến, hệ số 1.2/1.4/3.3/0.6/1.0, ngưỡng 2.99/1.81) chỉ dành cho
  doanh nghiệp sản xuất niêm yết tại Mỹ và **không** dùng vốn chủ sở hữu sổ sách cho X4.
- Damodaran A. (2007), *Return on Capital (ROC), Return on Invested Capital (ROIC) and Return on
  Equity (ROE): Measurement and Implications*, NYU Stern School of Business, tháng 7/2007.
  Phạm vi: số liệu kế toán báo cáo, số dư sổ sách, thuế **giả định** theo tỷ lệ thuế hiệu dụng
  hoặc thuế biên; vốn đầu tư = sổ sách nợ + sổ sách vốn chủ − tiền & chứng khoán thị trường.
- Đòn bẩy 3 bước (ROE = Biên LN ròng × Vòng quay tài sản × Đòn bẩy tài chính): phổ biến trong giáo
  trình *Financial Statement Analysis* (Subramanyam, *Financial Statement Analysis*, 11e) và
  *Analysis of Financial Statements* (Robinson, Henry, Pirie, 3e) — **không** phải chuẩn kế toán.
"""
from __future__ import annotations

from dataclasses import dataclass, field

# ══════════════════════════════════════════════════════════════════════
# Altman Z-score — các phiên bản
# ══════════════════════════════════════════════════════════════════════

#: Altman Z (1968) — doanh nghiệp SẢN XUẤT niêm yết Mỹ. 5 biến.
#: X4 = **giá trị thị trường** của vốn chủ / tổng nợ phải trả.
ALTMAN_Z_1968 = "ALTMAN_Z_1968"

#: Altman Z' (1983) — doanh nghiệp tư nhân. 5 biến. X4 = sổ sách.
ALTMAN_Z_PRIME_1983 = "ALTMAN_Z_PRIME_1983"

#: Altman Z'' (1995) — doanh nghiệp PHI SẢN XUẤT và thị trường mới nổi. 4 biến, có hằng số 3.25.
#: X4 = **sổ sách** vốn chủ / tổng nợ phải trả.
ALTMAN_Z_DOUBLE_PRIME_1995 = "ALTMAN_Z_DOUBLE_PRIME_1995"

#: Altman EM Score (1995) — mô hình chấm điểm doanh nghiệp thị trường mới nổi.
#: 4 biến, **không** hằng số, hệ số 3.25/0.66/6.72/1.05.
ALTMAN_EM_SCORE_1995 = "ALTMAN_EM_SCORE_1995"


@dataclass(frozen=True)
class AltmanModel:
    """Một phiên bản mô hình Altman."""

    model_id: str
    label: str
    variables: int
    has_constant: bool
    constant: float
    coefficients: tuple[float, ...]
    safe_above: float
    distress_below: float
    equity_measure: str
    scope: str
    source: str
    limitations: str

    def zone(self, z: float | None) -> str:
        """Phân vùng theo ngưỡng **của đúng phiên bản này**.

        Trả về mã vùng ổn định để frontend dịch, không trả về chuỗi tiếng Việt hard-code.
        """
        if z is None:
            return "UNDEFINED"
        if z > self.safe_above:
            return "SAFE"
        if z < self.distress_below:
            return "DISTRESS"
        return "GREY"

    def coefficients_map(self) -> dict[str, float]:
        """Trả về hệ số theo tên biến X1..X4/X5 (kèm hằng số nếu có)."""
        names = [f"X{i + 1}" for i in range(self.variables)]
        out = dict(zip(names, self.coefficients))
        if self.has_constant:
            out["CONST"] = self.constant
        return out


ALT_MAN_MODELS: dict[str, AltmanModel] = {
    ALTMAN_Z_1968: AltmanModel(
        model_id=ALTMAN_Z_1968,
        label="Altman Z (1968) — doanh nghiệp sản xuất niêm yết Mỹ",
        variables=5,
        has_constant=False,
        constant=0.0,
        coefficients=(1.2, 1.4, 3.3, 0.6, 1.0),
        safe_above=2.99,
        distress_below=1.81,
        equity_measure="market",
        scope=(
            "Mẫu 66 doanh nghiệp sản xuất Mỹ niêm yết (1968). Cần **giá trị thị trường** của vốn chủ. "
            "Không áp dụng cho doanh nghiệp phi sản xuất hoặc doanh nghiệp chưa niêm yết."
        ),
        source=(
            "Altman E.I. (1968), 'Financial Ratios, Discriminant Analysis and the Prediction of "
            "Financial Distress', Journal of Finance; tổng hợp tại E. Altman & E. Hotchkiss, "
            "'50 Years of Altman Z-Score', NYU Stern / LSE Systemic Risk Centre, 2019."
        ),
        limitations=(
            "Hệ số ước lượng trên mẫu Mỹ thập niên 1960 — không phải xác suất phá sản cho doanh "
            "nghiệp khác ngành/khác thị trường/khác cấu trúc báo cáo."
        ),
    ),
    ALTMAN_Z_PRIME_1983: AltmanModel(
        model_id=ALTMAN_Z_PRIME_1983,
        label="Altman Z' (1983) — doanh nghiệp tư nhân",
        variables=5,
        has_constant=False,
        constant=0.0,
        coefficients=(0.717, 0.847, 3.107, 0.420, 0.998),
        safe_above=2.9,
        distress_below=1.23,
        equity_measure="book",
        scope="Mô hình cho doanh nghiệp tư nhân (mẫu 195 gold mining, 1970–1980).",
        source=(
            "Altman E.I. (1983), 'Corporate Financial Health and the Cost of Capital'; tổng hợp tại "
            "E. Altman & E. Hotchkiss (2019) và E. Altman, 'The Evolution of the Altman Z-Score "
            "Models', STOXX, 2017-03-30."
        ),
        limitations="Ước lượng trên mẫu ngành khai khoáng Mỹ thập niên 1970 — giới hạn khi chuyển ngành.",
    ),
    ALTMAN_Z_DOUBLE_PRIME_1995: AltmanModel(
        model_id=ALTMAN_Z_DOUBLE_PRIME_1995,
        label="Altman Z″ (1995) — doanh nghiệp phi sản xuất & thị trường mới nổi",
        variables=4,
        has_constant=True,
        constant=3.25,
        coefficients=(6.56, 3.26, 6.72, 1.05),
        safe_above=2.6,
        distress_below=1.1,
        equity_measure="book",
        scope=(
            "Mô hình 4 biến cho doanh nghiệp **phi sản xuất** và **thị trường mới nổi** (1995): "
            "bỏ X5 (doanh thu/tổng tài sản) để khử ảnh hưởng ngành. X4 = **sổ sách** vốn chủ / tổng nợ."
        ),
        source=(
            "E. Altman & J. Hartzell, 'Emerging Market Corporate Bonds — A Scoring System', "
            "Salomon Brothers Corporate Bond Research, 1995-05-15; tổng hợp tại E. Altman & "
            "E. Hotchkiss (2019) và E. Altman, 'The Evolution of the Altman Z-Score Models', "
            "STOXX, 2017-03-30 (hộp 'Z″ Score Model … Developed and Emerging Market Credits (1995)')."
        ),
        limitations=(
            "Vùng phân đoạn: >2.6 an toàn · 1.1–2.6 vùng xám · <1.1 suy thoái. Vùng xám **không** "
            "phải xác suất phá sản. Mô hình ước lượng cho thị trường mới nổi; áp dụng cho doanh "
            "nghiệp ở thị trường phát triển là **ngoài phạm vi ước lượng gốc** — phải công bố rõ."
        ),
    ),
    ALTMAN_EM_SCORE_1995: AltmanModel(
        model_id=ALTMAN_EM_SCORE_1995,
        label="Altman EM Score (1995) — mô hình chấm điểm thị trường mới nổi",
        variables=4,
        has_constant=False,
        constant=0.0,
        coefficients=(3.25, 0.66, 6.72, 1.05),
        safe_above=2.6,
        distress_below=1.1,
        equity_measure="book",
        scope=(
            "Mô hình chấm điểm doanh nghiệp thị trường mới nổi (1995) — 4 biến, **không** hằng số, "
            "X4 = sổ sách vốn chủ / tổng nợ."
        ),
        source=(
            "E. Altman & J. Hartzell, 'Emerging Market Corporate Bonds — A Scoring System', "
            "Salomon Brothers Corporate Bond Research, 1995-05-15 (tổng hợp tại E. Altman & "
            "E. Hotchkiss, 2019)."
        ),
        limitations="Khác Z″ ở hệ số X1/X2 và không có hằng số — **không** được trộn hai mô hình.",
    ),
}

#: Mô hình Z mặc định của Finora.
#:
#: Lý do chọn Z″: dữ liệu TSX đến từ BCTC **sổ sách** (không có giá trị thị trường vốn chủ trong
#: contract hiện tại) → Z (1968) bắt buộc cần X4 thị trường nên không tính được; Z' (1983) ước
#: lượng cho doanh nghiệp tư nhân ngành khai khoáng. Z″ dùng sổ sách nên khớp contract dữ liệu.
#: Mọi màn hiển thị **phải** kèm `modelId` + `scope` để người đọc biết đang ở mô hình nào.
DEFAULT_ALTMAN_MODEL = ALTMAN_Z_DOUBLE_PRIME_1995


# ══════════════════════════════════════════════════════════════════════
# DuPont
# ══════════════════════════════════════════════════════════════════════

DUPONT_3STEP = "DUPONT_3STEP"
DUPONT_5STEP = "DUPONT_5STEP"


@dataclass(frozen=True)
class DupontModel:
    model_id: str
    label: str
    steps: int
    formula: str
    scope: str
    source: str
    limitations: str


DUPONT_MODELS: dict[str, DupontModel] = {
    DUPONT_3STEP: DupontModel(
        model_id=DUPONT_3STEP,
        label="DuPont 3 bước",
        steps=3,
        formula="ROE = Biên LN ròng × Vòng quay tài sản × Đòn bẩy tài chính",
        scope=(
            "Bản phân rã 3 bước phổ biến nhất. Finora dùng **số dư cuối kỳ** cho vốn quay và đòn bẩy "
            "(không bình quân đầu/cuối kỳ) — phải công bố khi so sánh với nguồn dùng số dư bình quân."
        ),
        source=(
            "Subramanyam K.R., 'Financial Statement Analysis', 11th ed. (cấu trúc 3 bước); "
            "Robinson C., Henry A., Pirie R., 'Analysis of Financial Statements', 3rd ed. "
            "Đây là **cấu trúc phân tích**, không phải chuẩn kế toán."
        ),
        limitations=(
            "Không phân rã được phần đóng góp của lãi vay và thuế (khác bản 5 bước); "
            "ROE có nghĩa với vốn chủ dương, với vốn chủ âm hoặc bằng 0 thì **không áp dụng**."
        ),
    ),
    DUPONT_5STEP: DupontModel(
        model_id=DUPONT_5STEP,
        label="DuPont 5 bước",
        steps=5,
        formula="ROE = Gánh nặng thuế × Gánh nặng lãi vay × Biên LN ròng × Vòng quay tài sản × Đòn bẩy tài chính",
        scope=(
            "Bản mở rộng 5 bước (thêm gánh nặng thuế và gánh nặng lãi vay). "
            "**Chưa** được Finora triển khai — giữ để tránh trộn hai biến thể trong cùng phép phân tích."
        ),
        source="Subramanyam K.R., 'Financial Statement Analysis', 11th ed.",
        limitations="Cần thêm dữ liệu thuế và lãi vay theo kỳ — chưa nằm trong pack Dupont hiện tại.",
    ),
}

DEFAULT_DUPONT_MODEL = DUPONT_3STEP


# ══════════════════════════════════════════════════════════════════════
# ROIC / EVA
# ══════════════════════════════════════════════════════════════════════

ROIC_DAMODARAN_2007 = "ROIC_DAMODARAN_2007"


@dataclass(frozen=True)
class RoicModel:
    model_id: str
    label: str
    formula: str
    invested_capital_rule: str
    tax_rule: str
    scope: str
    source: str
    limitations: str


ROIC_MODELS: dict[str, RoicModel] = {
    ROIC_DAMODARAN_2007: RoicModel(
        model_id=ROIC_DAMODARAN_2007,
        label="ROIC (Damodaran 2007) — NOPAT / vốn đầu tư sổ sách",
        formula="ROIC = EBIT × (1 − t) / IC ; EVA = NOPAT − WACC × IC ; Spread = ROIC − WACC",
        invested_capital_rule=(
            "IC = sổ sách nợ có trả lãi + sổ sách vốn chủ − tiền & chứng khoán thị trường. "
            "Finora dùng **số dư cuối kỳ** (Damodaran dùng đầu kỳ t−1) — ghi rõ khi so sánh."
        ),
        tax_rule=(
            "Thuế **giả định**: ưu tiên tỷ lệ thuế hiệu dụng suy ra từ dữ liệu kỳ "
            "(Thuế phí ÷ Lợi nhuận trước thuế); nếu không có thì dùng tỷ lệ thuế cấu hình của tổ chức."
        ),
        scope=(
            "Đo lợi suất sau thuế trên vốn đầu tư; dùng số liệu kế toán báo cáo, số dư sổ sách, "
            "vốn chủ **không tính lợi ích cổ đông không kiểm soát** (trừ khi tách riêng)."
        ),
        source=(
            "A. Damodaran, 'Return on Capital (ROC), Return on Invested Capital (ROIC) and Return on "
            "Equity (ROE): Measurement and Implications', NYU Stern School of Business, 2007-07; "
            "A. Damodaran, 'Financial Measures & Ratios' (NYU Stern, definitions page)."
        ),
        limitations=(
            "Không tự điều chỉnh goodwill, R&D vốn hóa, thuê tài chính hoặc lợi ích cổ đông không "
            "kiểm soát — đây là các điều chỉnh mà Damodaran khuyến nghị khi dữ liệu cho phép. "
            "WACC là **tham số cấu hình**, không tự suy ra từ báo cáo tài chính."
        ),
    ),
}

DEFAULT_ROIC_MODEL = ROIC_DAMODARAN_2007


# ══════════════════════════════════════════════════════════════════════
# Thanh khoản
# ══════════════════════════════════════════════════════════════════════

LIQUIDITY_STANDARD = "LIQUIDITY_STANDARD"


@dataclass(frozen=True)
class LiquidityModel:
    model_id: str
    label: str
    formula: str
    scope: str
    source: str
    limitations: str


LIQUIDITY_MODELS: dict[str, LiquidityModel] = {
    LIQUIDITY_STANDARD: LiquidityModel(
        model_id=LIQUIDITY_STANDARD,
        label="Hệ số thanh khoản (Current / Quick / Cash)",
        formula=(
            "Current = TSNH / NONH ; Quick = (TSNH − Hàng tồn kho) / NONH ; "
            "Cash = Tiền / NONH"
        ),
        scope=(
            "Định nghĩa chuẩn trong giáo trình phân tích báo cáo tài chính. "
            "Nếu không có dữ liệu hàng tồn kho thì Quick dùng biến thể (Tiền + Phải thu) / NONH — "
            "phải **ghi rõ biến thể** trong kết quả."
        ),
        source=(
            "Subramanyam K.R., 'Financial Statement Analysis', 11th ed. (định nghĩa current ratio, "
            "quick ratio, cash ratio); Finora catalog #11 (current) và #12 (quick)."
        ),
        limitations=(
            "Không phản ánh khả năng thu hồi của từng khoản phải thu; không thay thế phân tích dòng tiền."
        ),
    ),
}

DEFAULT_LIQUIDITY_MODEL = LIQUIDITY_STANDARD


# ══════════════════════════════════════════════════════════════════════
# Registry tổng hợp — dùng để render provenance ra API/UI
# ══════════════════════════════════════════════════════════════════════


@dataclass(frozen=True)
class ModelProvenance:
    model_id: str
    label: str
    formula: str
    scope: str
    source: str
    limitations: str
    extra: dict = field(default_factory=dict)


def altman_provenance(model_id: str | None = None) -> ModelProvenance:
    m = ALT_MAN_MODELS[model_id or DEFAULT_ALTMAN_MODEL]
    parts = [f"{c:g}·X{i + 1}" for i, c in enumerate(m.coefficients)]
    if m.has_constant:
        parts.insert(0, f"{m.constant:g}")
    return ModelProvenance(
        model_id=m.model_id,
        label=m.label,
        formula="Z = " + " + ".join(parts),
        scope=m.scope,
        source=m.source,
        limitations=m.limitations,
        extra={
            "variables": m.variables,
            "coefficients": m.coefficients_map(),
            "safeAbove": m.safe_above,
            "distressBelow": m.distress_below,
            "equityMeasure": m.equity_measure,
        },
    )


def dupont_provenance(model_id: str | None = None) -> ModelProvenance:
    m = DUPONT_MODELS[model_id or DEFAULT_DUPONT_MODEL]
    return ModelProvenance(
        model_id=m.model_id,
        label=m.label,
        formula=m.formula,
        scope=m.scope,
        source=m.source,
        limitations=m.limitations,
        extra={"steps": m.steps},
    )


def roic_provenance(model_id: str | None = None) -> ModelProvenance:
    m = ROIC_MODELS[model_id or DEFAULT_ROIC_MODEL]
    return ModelProvenance(
        model_id=m.model_id,
        label=m.label,
        formula=m.formula,
        scope=m.scope,
        source=m.source,
        limitations=m.limitations,
        extra={
            "investedCapitalRule": m.invested_capital_rule,
            "taxRule": m.tax_rule,
        },
    )


def liquidity_provenance(model_id: str | None = None) -> ModelProvenance:
    m = LIQUIDITY_MODELS[model_id or DEFAULT_LIQUIDITY_MODEL]
    return ModelProvenance(
        model_id=m.model_id,
        label=m.label,
        formula=m.formula,
        scope=m.scope,
        source=m.source,
        limitations=m.limitations,
    )


__all__ = [
    "ALTMAN_Z_1968",
    "ALTMAN_Z_PRIME_1983",
    "ALTMAN_Z_DOUBLE_PRIME_1995",
    "ALTMAN_EM_SCORE_1995",
    "ALT_MAN_MODELS",
    "AltmanModel",
    "DEFAULT_ALTMAN_MODEL",
    "DUPONT_3STEP",
    "DUPONT_5STEP",
    "DUPONT_MODELS",
    "DupontModel",
    "DEFAULT_DUPONT_MODEL",
    "ROIC_DAMODARAN_2007",
    "ROIC_MODELS",
    "RoicModel",
    "DEFAULT_ROIC_MODEL",
    "LIQUIDITY_STANDARD",
    "LIQUIDITY_MODELS",
    "LiquidityModel",
    "DEFAULT_LIQUIDITY_MODEL",
    "ModelProvenance",
    "altman_provenance",
    "dupont_provenance",
    "roic_provenance",
    "liquidity_provenance",
]
