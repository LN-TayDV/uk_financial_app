"""
func.dom.insight.calculators — phép tính chỉ tiêu (pure domain, không I/O).

Đây là **SSOT duy nhất** cho DuPont · ROIC/EVA · Z-score · thanh khoản của nhóm TSX.
Không được đặt lại hệ số/ngưỡng ở nơi khác — mọi hệ số nằm ở `model_provenance.py`.

Nguyên tắc
----------
1. Thiếu dữ liệu / mẫu số bằng 0 → **không** trả 0. Trả `MetricValue` với `status` + `reason`.
2. Mỗi kết quả kèm `provenance` (mô hình nào, công thức, nguồn, giới hạn).
3. Chỉ dùng **số dư cuối kỳ**; quy ước này được công bố trong provenance (Damodaran dùng đầu kỳ).
4. Tôn trọng quy tắc "đầu vào thiếu ⇒ ô đó không có giá trị", không suy diễn.
"""
from __future__ import annotations

from dataclasses import dataclass, field

from func.dom.insight.metric_result import (
    REASON_MISSING_EBIT,
    REASON_MISSING_INPUT,
    REASON_MISSING_TAX_BASE,
    REASON_NEGATIVE_EQUITY,
    REASON_NEGATIVE_INVESTED_CAPITAL,
    REASON_NON_POSITIVE_ASSETS,
    REASON_NON_POSITIVE_REVENUE,
    REASON_NOT_COMPARABLE,
    REASON_NO_TAX_RATE,
    REASON_NO_WACC,
    REASON_PACK_INCOMPLETE,
    REASON_ZERO_DENOMINATOR,
    REASON_ZERO_EQUITY,
    MetricStatus,
    MetricUnit,
    MetricValue,
    missing,
    na,
    ok,
    zero_denominator,
)
from func.dom.insight.model_provenance import (
    DEFAULT_ALTMAN_MODEL,
    DEFAULT_DUPONT_MODEL,
    DEFAULT_LIQUIDITY_MODEL,
    DEFAULT_ROIC_MODEL,
    altman_provenance,
    dupont_provenance,
    liquidity_provenance,
    roic_provenance,
)

# ══════════════════════════════════════════════════════════════════════
# Statement codes (SSOT — khớp `data-field-maps.json` / TT99)
# ══════════════════════════════════════════════════════════════════════


class Code:
    """Mã dòng số liệu nội bộ (internal code) của Finora."""

    DT = "DT"                    # Doanh thu thuần
    LNST = "LNST"                # Lợi nhuận sau thuế
    TS = "TS"                    # Tổng tài sản
    VCSH = "VCSH"                # Vốn chủ sở hữu
    WC = "WC"                    # Vốn công tác (current assets − current liabilities)
    LN_GIU_LAI = "LN_GIU_LAI"    # Lợi nhuận giữ lại
    EBIT = "EBIT"                # Lợi nhuận thuần trước lãi vay & thuế
    NO = "NO"                    # Nợ phải trả
    TS_NHANH = "TS_NHANH"        # Tổng tài sản ngắn hạn
    NO_NHANH = "NO_NHANH"        # Nợ ngắn hạn
    TIEN = "TIEN"                # Tiền & tương đương tiền
    AR = "AR"                    # Phải thu
    AP = "AP"                    # Phải trả
    HANG_TON = "HANG_TON"        # Hàng tồn kho
    PBT = "PBT"                  # Lợi nhuận trước thuế
    THUE = "THUE"                # Chi phí thuế
    NO_DAI_HAN = "NO_DAI_HAN"    # Nợ vay & nợ dài hạn (không tính lãi)
    NO_DAI_HAN_NH = "NO_DAI_HAN_NH"
    LEASE_NH = "LEASE_NH"
    LEASE_DAI_HAN = "LEASE_DAI_HAN"
    IC = "IC"                    # Vốn đầu tư — chỉ dùng khi nguồn cung cấp trực tiếp


DUPONT_PACK: tuple[str, ...] = (Code.DT, Code.LNST, Code.TS, Code.VCSH)
ZSCORE_PACK: tuple[str, ...] = (Code.WC, Code.LN_GIU_LAI, Code.EBIT, Code.VCSH, Code.NO, Code.TS)


# ══════════════════════════════════════════════════════════════════════
# Helpers
# ══════════════════════════════════════════════════════════════════════


def _get(facts: dict, code: str) -> float | None:
    v = facts.get(code)
    if v is None:
        return None
    try:
        f = float(v)
    except (TypeError, ValueError):
        return None
    return f


def _has_all(facts: dict, codes: tuple[str, ...]) -> bool:
    return all(_get(facts, c) is not None for c in codes)


def _safe_div(
    num: float | None,
    den: float | None,
    *,
    num_unit: MetricUnit = MetricUnit.RATIO,
    scale: float = 1.0,
    method: str | None = None,
    zero_reason: str = REASON_ZERO_DENOMINATOR,
    negative_denominator_reason: str | None = None,
) -> MetricValue:
    """Chia có kiểm soát — **không** bao giờ trả 0 khi không chia được."""
    if num is None or den is None:
        return missing(REASON_MISSING_INPUT, num_unit, scale=scale, method=method)
    if den == 0:
        return zero_denominator(zero_reason, num_unit, scale=scale, method=method)
    if den < 0 and negative_denominator_reason:
        return na(negative_denominator_reason, num_unit, scale=scale, method=method)
    return ok(num / den, num_unit, scale=scale, method=method)


# ══════════════════════════════════════════════════════════════════════
# DuPont
# ══════════════════════════════════════════════════════════════════════


@dataclass(frozen=True)
class DupontResult:
    period_id: str
    missing: bool
    profit_margin: MetricValue
    asset_turnover: MetricValue
    equity_multiplier: MetricValue
    roe: MetricValue
    cert_status: str
    provenance: dict = field(default_factory=dict)

    def as_dict(self) -> dict:
        return {
            "periodId": self.period_id,
            "missing": self.missing,
            "profitMargin": self.profit_margin.as_dict(),
            "assetTurnover": self.asset_turnover.as_dict(),
            "equityMultiplier": self.equity_multiplier.as_dict(),
            "roe": self.roe.as_dict(),
            "certStatus": self.cert_status,
            "provenance": self.provenance,
        }


class DupontCalculator:
    """DuPont 3 bước — ROE = Biên LN ròng × Vòng quay tài sản × Đòn bẩy tài chính.

    Quy ước: **số dư cuối kỳ**. Vốn chủ ≤ 0 ⇒ đòn bẩy & ROE **không áp dụng**
    (ROE trên vốn chủ âm không có nghĩa kinh tế — Damodaran 2007 cũng nêu điều này
    khi so sánh ROE với ROIC).
    """

    def __init__(self, model_id: str = DEFAULT_DUPONT_MODEL):
        self.model_id = model_id

    def compute(self, period_id: str, facts: dict, cert_status: str = "DRAFT") -> DupontResult:
        prov = dupont_provenance(self.model_id).extra
        provenance = {
            "modelId": self.model_id,
            "label": dupont_provenance(self.model_id).label,
            "formula": dupont_provenance(self.model_id).formula,
            "source": dupont_provenance(self.model_id).source,
            "scope": dupont_provenance(self.model_id).scope,
            "limitations": dupont_provenance(self.model_id).limitations,
            "balanceConvention": "ending",
            "steps": prov.get("steps"),
        }
        if not _has_all(facts, DUPONT_PACK):
            return DupontResult(
                period_id=period_id,
                missing=True,
                profit_margin=missing(REASON_PACK_INCOMPLETE, MetricUnit.RATIO, scale=100.0),
                asset_turnover=missing(REASON_PACK_INCOMPLETE, MetricUnit.RATIO),
                equity_multiplier=missing(REASON_PACK_INCOMPLETE, MetricUnit.RATIO),
                roe=missing(REASON_PACK_INCOMPLETE, MetricUnit.RATIO, scale=100.0),
                cert_status=cert_status,
                provenance=provenance,
            )

        revenue = _get(facts, Code.DT)
        net_income = _get(facts, Code.LNST)
        assets = _get(facts, Code.TS)
        equity = _get(facts, Code.VCSH)

        # Biên lợi nhuận ròng = LNST / Doanh thu
        #   doanh thu = 0  → phép chia không xác định (ZERO_DENOMINATOR)
        #   doanh thu < 0  → công thức không áp dụng (NOT_APPLICABLE)
        # Quy ước contract: `profitMargin` là **phân số** (0.2261) → `scale=100` khi hiển thị.
        if revenue == 0:
            pm = zero_denominator(REASON_ZERO_DENOMINATOR, MetricUnit.RATIO, scale=100.0)
        elif revenue is not None and revenue < 0:
            pm = na(REASON_NON_POSITIVE_REVENUE, MetricUnit.RATIO, scale=100.0)
        else:
            pm = _safe_div(net_income, revenue, num_unit=MetricUnit.RATIO, scale=100.0)

        # Vòng quay tài sản = Doanh thu / Tổng tài sản
        if assets == 0:
            at = zero_denominator(REASON_ZERO_DENOMINATOR, MetricUnit.RATIO)
        elif assets is not None and assets < 0:
            at = na(REASON_NON_POSITIVE_ASSETS, MetricUnit.RATIO)
        else:
            at = _safe_div(revenue, assets, num_unit=MetricUnit.RATIO)

        # Đòn bẩy tài chính = Tổng tài sản / Vốn chủ sở hữu
        if equity is not None and equity < 0:
            em = na(REASON_NEGATIVE_EQUITY, MetricUnit.RATIO)
        elif equity is not None and equity == 0:
            em = zero_denominator(REASON_ZERO_EQUITY, MetricUnit.RATIO)
        else:
            em = _safe_div(assets, equity, num_unit=MetricUnit.RATIO)

        if pm.ok and at.ok and em.ok:
            # `roe` là **phân số** theo contract (0.185) → `scale=100` khi hiển thị.
            roe = ok(pm.value * at.value * em.value, MetricUnit.RATIO, scale=100.0)
        elif any(x.status is MetricStatus.NOT_APPLICABLE for x in (pm, at, em)):
            roe = na(REASON_NOT_COMPARABLE, MetricUnit.RATIO, scale=100.0)
        elif any(x.status is MetricStatus.ZERO_DENOMINATOR for x in (pm, at, em)):
            roe = zero_denominator(REASON_ZERO_DENOMINATOR, MetricUnit.RATIO, scale=100.0)
        else:
            roe = missing(REASON_MISSING_INPUT, MetricUnit.RATIO, scale=100.0)

        return DupontResult(
            period_id=period_id,
            missing=False,
            profit_margin=pm,
            asset_turnover=at,
            equity_multiplier=em,
            roe=roe,
            cert_status=cert_status,
            provenance=provenance,
        )


# ══════════════════════════════════════════════════════════════════════
# ROIC / EVA / Spread
# ══════════════════════════════════════════════════════════════════════

IC_METHOD_DAMODARAN = "damodaran-book-debt"
IC_METHOD_LEGACY_TOTAL_LIABILITIES = "legacy-total-liabilities"


@dataclass(frozen=True)
class RoicResult:
    period_id: str
    missing: bool
    nopat: MetricValue
    invested_capital: MetricValue
    roic: MetricValue
    spread: MetricValue
    eva: MetricValue
    wacc: MetricValue
    cert_status: str
    provenance: dict = field(default_factory=dict)

    def as_dict(self) -> dict:
        return {
            "periodId": self.period_id,
            "missing": self.missing,
            "nopat": self.nopat.as_dict(),
            "investedCapital": self.invested_capital.as_dict(),
            "roicPct": self.roic.as_dict(),
            "spreadPct": self.spread.as_dict(),
            "eva": self.eva.as_dict(),
            "waccPct": self.wacc.as_dict(),
            "certStatus": self.cert_status,
            "provenance": self.provenance,
        }


class RoicCalculator:
    """ROIC theo Damodaran (2007).

    IC  = sổ sách nợ có trả lãi + sổ sách vốn chủ − tiền   (ưu tiên)
        = sổ sách vốn chủ + **tổng nợ phải trả** − tiền     (fallback legacy, gắn cờ)
    NOPAT = EBIT × (1 − t),  t = thuế hiệu dụng nếu suy ra được, nếu không thì tỷ lệ cấu hình.
    ROIC  = NOPAT / IC ; EVA = NOPAT − WACC × IC ; Spread = ROIC − WACC.

    Quy ước contract: `roicPct`/`spreadPct`/`waccPct` là **phần trăm** (8.0 = 8%)
    → `value` đã nhân sẵn 100, `scale = 1`. (Khác với `dupont.roe` là phân số.)
    """

    def __init__(self, model_id: str = DEFAULT_ROIC_MODEL, default_tax_rate: float = 0.20):
        self.model_id = model_id
        self.default_tax_rate = default_tax_rate

    # -- vốn đầu tư ---------------------------------------------------
    def resolve_invested_capital(self, facts: dict) -> tuple[MetricValue, str]:
        explicit = _get(facts, Code.IC)
        if explicit is not None and explicit > 0:
            return ok(explicit, MetricUnit.MONEY, method="source-provided"), "source-provided"

        equity = _get(facts, Code.VCSH)
        cash = _get(facts, Code.TIEN)
        debt_parts = [
            _get(facts, Code.NO_DAI_HAN),
            _get(facts, Code.NO_DAI_HAN_NH),
        ]
        debt_parts = [d for d in debt_parts if d is not None]
        total_liabilities = _get(facts, Code.NO)

        if equity is None:
            return missing(REASON_MISSING_INPUT, MetricUnit.MONEY), IC_METHOD_DAMODARAN

        if debt_parts:
            debt = sum(debt_parts)
            ic = equity + debt - (cash or 0.0)
            if ic <= 0:
                return (
                    na(REASON_NEGATIVE_INVESTED_CAPITAL, MetricUnit.MONEY),
                    IC_METHOD_DAMODARAN,
                )
            return ok(ic, MetricUnit.MONEY, method=IC_METHOD_DAMODARAN), IC_METHOD_DAMODARAN

        if total_liabilities is not None:
            ic = equity + total_liabilities - (cash or 0.0)
            if ic <= 0:
                return (
                    na(REASON_NEGATIVE_INVESTED_CAPITAL, MetricUnit.MONEY),
                    IC_METHOD_LEGACY_TOTAL_LIABILITIES,
                )
            return (
                ok(ic, MetricUnit.MONEY, method=IC_METHOD_LEGACY_TOTAL_LIABILITIES),
                IC_METHOD_LEGACY_TOTAL_LIABILITIES,
            )

        return missing(REASON_MISSING_INPUT, MetricUnit.MONEY), IC_METHOD_DAMODARAN

    # -- thuế ---------------------------------------------------------
    def resolve_tax_rate(self, facts: dict) -> tuple[float | None, str]:
        """Ưu tiên thuế hiệu dụng suy ra từ dữ liệu kỳ; fallback tỷ lệ cấu hình."""
        tax_expense = _get(facts, Code.THUE)
        pretax = _get(facts, Code.PBT)
        if tax_expense is not None and pretax is not None and pretax != 0:
            rate = tax_expense / pretax
            # thuế hiệu dụng hợp lý trong khoảng 0..1 (có thể âm do lợi nhuận thuế)
            if 0.0 <= rate <= 1.0:
                return rate, "effective-from-period"
        if self.default_tax_rate is not None:
            return self.default_tax_rate, "configured-default"
        return None, "unavailable"

    def compute(
        self,
        period_id: str,
        facts: dict,
        wacc: float | None,
        cert_status: str = "DRAFT",
    ) -> RoicResult:
        p = roic_provenance(self.model_id)
        ic, ic_method = self.resolve_invested_capital(facts)
        tax_rate, tax_source = self.resolve_tax_rate(facts)
        ebit = _get(facts, Code.EBIT)

        provenance = {
            "modelId": self.model_id,
            "label": p.label,
            "formula": p.formula,
            "source": p.source,
            "scope": p.scope,
            "limitations": p.limitations,
            "investedCapitalRule": p.extra.get("investedCapitalRule"),
            "taxRule": p.extra.get("taxRule"),
            "investedCapitalMethod": ic_method,
            "taxRateSource": tax_source,
            "effectiveTaxRate": tax_rate,
            "balanceConvention": "ending",
            "waccSource": "configured-parameter" if wacc is not None else "unavailable",
        }

        def _na_pack() -> RoicResult:
            return RoicResult(
                period_id=period_id,
                missing=True,
                nopat=missing(REASON_MISSING_EBIT, MetricUnit.MONEY),
                invested_capital=ic,
                roic=missing(REASON_MISSING_EBIT, MetricUnit.PERCENT, scale=1.0),
                spread=missing(REASON_MISSING_EBIT, MetricUnit.PERCENT, scale=1.0),
                eva=missing(REASON_MISSING_EBIT, MetricUnit.MONEY),
                wacc=(
                    ok(wacc * 100.0, MetricUnit.PERCENT, scale=1.0)
                    if wacc is not None
                    else missing(REASON_NO_WACC, MetricUnit.PERCENT, scale=1.0)
                ),
                cert_status=cert_status,
                provenance=provenance,
            )

        if ebit is None:
            return _na_pack()
        if tax_rate is None:
            return _na_pack()
        if not ic.ok:
            return _na_pack()

        nopat_value = ebit * (1.0 - tax_rate)
        nopat = ok(nopat_value, MetricUnit.MONEY, method=tax_source)
        roic_value = nopat_value / ic.value
        roic = ok(roic_value * 100.0, MetricUnit.PERCENT, scale=1.0)

        if wacc is None:
            wacc_metric = missing(REASON_NO_WACC, MetricUnit.PERCENT, scale=1.0)
            spread = missing(REASON_NO_WACC, MetricUnit.PERCENT, scale=1.0)
            eva = missing(REASON_NO_WACC, MetricUnit.MONEY)
        else:
            # Quy ước: `value` của chỉ tiêu PERCENT ở pack ROIC là **phần trăm** (8.0 = 8%),
            # `scale = 1` → không nhân 2 lần khi hiển thị.
            wacc_metric = ok(wacc * 100.0, MetricUnit.PERCENT, scale=1.0)
            spread = ok((roic_value - wacc) * 100.0, MetricUnit.PERCENT, scale=1.0)
            eva = ok(nopat_value - wacc * ic.value, MetricUnit.MONEY)

        return RoicResult(
            period_id=period_id,
            missing=False,
            nopat=nopat,
            invested_capital=ic,
            roic=roic,
            spread=spread,
            eva=eva,
            wacc=wacc_metric,
            cert_status=cert_status,
            provenance=provenance,
        )


# ══════════════════════════════════════════════════════════════════════
# Altman Z-score
# ══════════════════════════════════════════════════════════════════════


@dataclass(frozen=True)
class ZScoreResult:
    period_id: str
    missing: bool
    x1: MetricValue
    x2: MetricValue
    x3: MetricValue
    x4: MetricValue
    x5: MetricValue
    z: MetricValue
    zone: str
    cert_status: str
    provenance: dict = field(default_factory=dict)

    def as_dict(self) -> dict:
        return {
            "periodId": self.period_id,
            "missing": self.missing,
            "x1": self.x1.as_dict(),
            "x2": self.x2.as_dict(),
            "x3": self.x3.as_dict(),
            "x4": self.x4.as_dict(),
            "x5": self.x5.as_dict(),
            "z": self.z.as_dict(),
            "zone": self.zone,
            "certStatus": self.cert_status,
            "provenance": self.provenance,
        }


class ZScoreCalculator:
    """Altman Z-score theo **phiên bản đã đăng ký** (mặc định Z″ 1995).

    - X1 = (TSNH − NONH) / TS          (vốn công tác / tổng tài sản)
    - X2 = LN_GIU_LAI / TS              (lợi nhuận giữ lại / tổng tài sản)
    - X3 = EBIT / TS                   (EBIT / tổng tài sản)
    - X4 = VCSH / NO                   (sổ sách vốn chủ / tổng nợ phải trả)
    - X5 = DT / TS                     (chỉ dùng với mô hình 5 biến)

    Vùng phân đoạn lấy theo **đúng phiên bản** (Z″: >2.6 an toàn · 1.1–2.6 xám · <1.1 suy thoái).
    """

    def __init__(self, model_id: str = DEFAULT_ALTMAN_MODEL):
        self.model_id = model_id

    def compute(self, period_id: str, facts: dict, cert_status: str = "DRAFT") -> ZScoreResult:
        model = altman_provenance(self.model_id)
        model_meta = _altman_model(self.model_id)
        provenance = {
            "modelId": self.model_id,
            "label": model.label,
            "formula": model.formula,
            "source": model.source,
            "scope": model.scope,
            "limitations": model.limitations,
            "coefficients": model.extra.get("coefficients"),
            "safeAbove": model.extra.get("safeAbove"),
            "distressBelow": model.extra.get("distressBelow"),
            "equityMeasure": model.extra.get("equityMeasure"),
            "zoneSemantics": "discriminant_zone_not_probability",
        }

        if not _has_all(facts, ZSCORE_PACK):
            return ZScoreResult(
                period_id=period_id,
                missing=True,
                x1=missing(REASON_PACK_INCOMPLETE),
                x2=missing(REASON_PACK_INCOMPLETE),
                x3=missing(REASON_PACK_INCOMPLETE),
                x4=missing(REASON_PACK_INCOMPLETE),
                x5=missing(REASON_PACK_INCOMPLETE),
                z=missing(REASON_PACK_INCOMPLETE, MetricUnit.SCORE),
                zone="UNDEFINED",
                cert_status=cert_status,
                provenance=provenance,
            )

        assets = _get(facts, Code.TS)
        current_assets = _get(facts, Code.TS_NHANH)
        current_liabilities = _get(facts, Code.NO_NHANH)
        working_capital = _get(facts, Code.WC)
        if working_capital is None and current_assets is not None and current_liabilities is not None:
            working_capital = current_assets - current_liabilities

        liabilities = _get(facts, Code.NO)
        equity = _get(facts, Code.VCSH)

        x1 = _safe_div(working_capital, assets, num_unit=MetricUnit.RATIO)
        x2 = _safe_div(_get(facts, Code.LN_GIU_LAI), assets, num_unit=MetricUnit.RATIO)
        x3 = _safe_div(_get(facts, Code.EBIT), assets, num_unit=MetricUnit.RATIO)
        x4 = _safe_div(equity, liabilities, num_unit=MetricUnit.RATIO)
        x5 = _safe_div(_get(facts, Code.DT), assets, num_unit=MetricUnit.RATIO)

        inputs = [x1, x2, x3, x4]
        if model_meta.variables == 5:
            inputs.append(x5)

        if not all(x.ok for x in inputs):
            return ZScoreResult(
                period_id=period_id,
                missing=False,
                x1=x1,
                x2=x2,
                x3=x3,
                x4=x4,
                x5=x5,
                z=missing(REASON_MISSING_INPUT, MetricUnit.SCORE),
                zone="UNDEFINED",
                cert_status=cert_status,
                provenance=provenance,
            )

        z = model_meta.constant + sum(
            c * v.value for c, v in zip(model_meta.coefficients, inputs)
        )
        zone = model_meta.zone(z)
        return ZScoreResult(
            period_id=period_id,
            missing=False,
            x1=x1,
            x2=x2,
            x3=x3,
            x4=x4,
            x5=x5,
            z=ok(z, MetricUnit.SCORE),
            zone=zone,
            cert_status=cert_status,
            provenance=provenance,
        )


def _altman_model(model_id: str):
    from func.dom.insight.model_provenance import ALT_MAN_MODELS

    return ALT_MAN_MODELS.get(model_id) or ALT_MAN_MODELS[DEFAULT_ALTMAN_MODEL]


# ══════════════════════════════════════════════════════════════════════
# Thanh khoản
# ══════════════════════════════════════════════════════════════════════

QUICK_METHOD_STANDARD = "quick-standard"
QUICK_METHOD_CASH_AR = "quick-cash-plus-ar"


@dataclass(frozen=True)
class LiquidityResult:
    period_id: str
    missing: bool
    current_ratio: MetricValue
    quick_ratio: MetricValue
    cash_ratio: MetricValue
    cert_status: str
    provenance: dict = field(default_factory=dict)

    def as_dict(self) -> dict:
        return {
            "periodId": self.period_id,
            "missing": self.missing,
            "currentRatio": self.current_ratio.as_dict(),
            "quickRatio": self.quick_ratio.as_dict(),
            "cashRatio": self.cash_ratio.as_dict(),
            "certStatus": self.cert_status,
            "provenance": self.provenance,
        }


class LiquidityCalculator:
    """Current / Quick / Cash ratio.

    Quick ratio chuẩn = (TSNH − Hàng tồn kho) / NONH.
    Nếu thiếu dữ liệu hàng tồn kho → biến thể (Tiền + Phải thu) / NONH, **gắn cờ method**.
    Không dùng hệ số nhân cố định để "đoán" quick ratio.
    """

    def __init__(self, model_id: str = DEFAULT_LIQUIDITY_MODEL):
        self.model_id = model_id

    def compute(self, period_id: str, facts: dict, cert_status: str = "DRAFT") -> LiquidityResult:
        p = liquidity_provenance(self.model_id)
        provenance = {
            "modelId": self.model_id,
            "label": p.label,
            "formula": p.formula,
            "source": p.source,
            "scope": p.scope,
            "limitations": p.limitations,
        }
        current_assets = _get(facts, Code.TS_NHANH)
        current_liabilities = _get(facts, Code.NO_NHANH)
        cash = _get(facts, Code.TIEN)
        receivables = _get(facts, Code.AR)
        inventory = _get(facts, Code.HANG_TON)

        current = _safe_div(current_assets, current_liabilities, num_unit=MetricUnit.RATIO)

        quick: MetricValue
        if inventory is not None and current_assets is not None:
            quick = _safe_div(
                current_assets - inventory,
                current_liabilities,
                num_unit=MetricUnit.RATIO,
                method=QUICK_METHOD_STANDARD,
            )
        elif cash is not None and receivables is not None:
            quick = _safe_div(
                cash + receivables,
                current_liabilities,
                num_unit=MetricUnit.RATIO,
                method=QUICK_METHOD_CASH_AR,
            )
        else:
            quick = missing(REASON_MISSING_INPUT, MetricUnit.RATIO)

        cash_ratio = _safe_div(cash, current_liabilities, num_unit=MetricUnit.RATIO)

        return LiquidityResult(
            period_id=period_id,
            missing=not current.ok,
            current_ratio=current,
            quick_ratio=quick,
            cash_ratio=cash_ratio,
            cert_status=cert_status,
            provenance=provenance,
        )


__all__ = [
    "Code",
    "DUPONT_PACK",
    "ZSCORE_PACK",
    "DupontResult",
    "DupontCalculator",
    "RoicResult",
    "RoicCalculator",
    "ZScoreResult",
    "ZScoreCalculator",
    "LiquidityResult",
    "LiquidityCalculator",
    "IC_METHOD_DAMODARAN",
    "IC_METHOD_LEGACY_TOTAL_LIABILITIES",
    "QUICK_METHOD_STANDARD",
    "QUICK_METHOD_CASH_AR",
]
