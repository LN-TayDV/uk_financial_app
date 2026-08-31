"""Domain services — pure calc (no I/O)."""
from __future__ import annotations

from func.dom.insight.period import PeriodFacts


def _div(a: float | None, b: float | None) -> float:
    if a is None or b is None or b == 0:
        return 0.0
    return a / b


def _round1(v: float) -> float:
    return round(v * 10.0) / 10.0


class DupontCalculator:
    def compute(self, period: PeriodFacts) -> dict:
        if not period.hasDupontPack():
            return {
                "periodId": period.period_id,
                "missing": True,
                "profitMargin": None,
                "assetTurnover": None,
                "equityMultiplier": None,
                "roe": None,
                "certStatus": period.cert_status.value,
            }
        dt, lnst, ts, vcsh = (
            period.get("DT"),
            period.get("LNST"),
            period.get("TS"),
            period.get("VCSH"),
        )
        pm, at, em = _div(lnst, dt), _div(dt, ts), _div(ts, vcsh)
        return {
            "periodId": period.period_id,
            "missing": False,
            "profitMargin": pm,
            "assetTurnover": at,
            "equityMultiplier": em,
            "roe": pm * at * em,
            "certStatus": period.cert_status.value,
        }


class ZScoreCalculator:
    def compute(self, period: PeriodFacts) -> dict:
        if not period.hasZPack():
            return {
                "periodId": period.period_id,
                "missing": True,
                "x1": None,
                "x2": None,
                "x3": None,
                "x4": None,
                "x5": None,
                "z": None,
                "vung": None,
                "certStatus": period.cert_status.value,
            }
        ts = period.get("TS") or 0.0
        x1 = _div(period.get("WC"), ts)
        x2 = _div(period.get("LN_GIU_LAI"), ts)
        x3 = _div(period.get("EBIT"), ts)
        x4 = _div(period.get("VCSH"), period.get("NO"))
        x5 = _div(period.get("DT"), ts) if period.get("DT") is not None else 0.0
        z = 6.56 * x1 + 3.26 * x2 + 6.72 * x3 + 1.05 * x4
        vung = "An toàn" if z > 2.6 else ("Xám" if z >= 1.1 else "Cảnh báo")
        return {
            "periodId": period.period_id,
            "missing": False,
            "x1": x1,
            "x2": x2,
            "x3": x3,
            "x4": x4,
            "x5": x5,
            "z": _round1(z),
            "vung": vung,
            "certStatus": period.cert_status.value,
        }


class LiquidityCalculator:
    def compute(self, period: PeriodFacts | None, *, tien_mat: float | None = None) -> dict:
        if period is None:
            return {
                "periodId": None,
                "currentRatio": None,
                "quickRatio": None,
                "cashRatio": None,
                "tienMatVnd": tien_mat,
            }
        current = _div(period.get("WC"), abs(period.get("NO") or 1))
        return {
            "periodId": period.period_id,
            "currentRatio": current or None,
            "quickRatio": current * 0.85 if current else None,
            "cashRatio": _div(tien_mat, period.get("TS")) if tien_mat else None,
            "tienMatVnd": tien_mat,
        }
