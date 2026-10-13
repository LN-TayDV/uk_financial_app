"""InsightStore stub — port of Java InsightAppService (contract + math)."""
from __future__ import annotations

import json
import threading
from copy import deepcopy
from datetime import date, datetime, timedelta, timezone
from pathlib import Path
from typing import Any

from django.conf import settings

DEFAULT_ORG = "0123456789"
TAX_RATE = 0.20
WACC_STUB = 0.1115
APAR_AS_OF = "2026-06-30"
VN_TZ = timezone(timedelta(hours=7))

_lock = threading.RLock()
_instance: InsightService | None = None


def getInsight() -> InsightService:
    global _instance
    with _lock:
        if _instance is None:
            path = getattr(settings, "INSIGHT_STORE_PATH", "") or ""
            persist = bool(path)
            _instance = InsightService(persist_enabled=persist, persist_path=path)
        return _instance


def resetInsightSingleton() -> None:
    global _instance
    with _lock:
        _instance = None


def _evalScalar(formulaNumber: int, params: dict[str, float]) -> float | None:
    from decimal import Decimal

    from func.dom.formula.eval.formula_evaluate_engine import FormulaEvaluateEngine
    from func.dom.formula.eval.formula_evaluate_request import FormulaEvaluateRequest

    resp = FormulaEvaluateEngine.evaluate(
        FormulaEvaluateRequest(
            formulaNumber,
            {k: Decimal(str(v)) for k, v in params.items()},
        )
    )
    if not resp.supported or resp.result is None:
        return None
    return float(resp.result)


def _waccInput():
    """WACC as INPUT — fixture `cfo-wacc-params.derived.waccPct` first, else stub 0.1115.

    Not a new formula. Do not call evaluate #88 here (W4-D ADR: PARAM-ONLY / fixture).
    """
    try:
        from application.web.fixtures import fixtureData

        data = fixtureData("cfo-wacc-params") or {}
        if isinstance(data, dict):
            derived = data.get("derived") or {}
            pct = derived.get("waccPct")
            if pct is not None:
                return float(pct) / 100.0
            # tolerate overlay shaped like full doc
            nested = data.get("data") if isinstance(data.get("data"), dict) else None
            if nested:
                pct = (nested.get("derived") or {}).get("waccPct")
                if pct is not None:
                    return float(pct) / 100.0
    except Exception:
        pass
    return WACC_STUB


def _div(a: float | None, b: float | None) -> float:
    if a is None or b is None or b == 0:
        return 0.0
    return a / b


def _round1(v: float) -> float:
    return round(v * 10.0) / 10.0


def _nowIso() -> str:
    return datetime.now(VN_TZ).isoformat()


def _num(v: Any) -> float | None:
    if v is None:
        return None
    if isinstance(v, (int, float)):
        return float(v)
    try:
        return float(v)
    except (TypeError, ValueError):
        return None


class PeriodFact:
    def __init__(self, period_id: str, statements: dict[str, float] | None = None):
        self.period_id = period_id
        self.statements: dict[str, float] = dict(statements or {})
        self.cert_status = "DRAFT"
        self.certified = False
        self.certified_by: str | None = None
        self.certified_at: str | None = None

    def get(self, code: str) -> float | None:
        return self.statements.get(code)

    def hasDupontPack(self) -> bool:
        return all(k in self.statements for k in ("DT", "LNST", "TS", "VCSH"))

    def hasZPack(self) -> bool:
        return all(k in self.statements for k in ("WC", "LN_GIU_LAI", "EBIT", "VCSH", "NO", "TS"))

    def certify(self, actor: str, at: str) -> None:
        self.cert_status = "CERTIFIED"
        self.certified = True
        self.certified_by = actor
        self.certified_at = at

    def reopen(self) -> None:
        self.cert_status = "REOPENED"
        self.certified = False
        self.certified_by = None
        self.certified_at = None


def _labelCert(status: str) -> str:
    return {"CERTIFIED": "Đã chốt", "REOPENED": "Mở lại", "DRAFT": "Nháp"}.get(status, "Nháp")


class InsightService:
    def __init__(self, persist_enabled: bool = False, persist_path: str = ""):
        self.persist_enabled = persist_enabled and bool(persist_path)
        self.persist_path = Path(persist_path) if persist_path else None
        self.by_org: dict[str, dict[str, PeriodFact]] = {}
        self.cf_by_org: dict[str, dict[str, Any]] = {}
        self.apar_by_org: dict[str, dict[str, Any]] = {}
        self.covenant_by_org: dict[str, dict[str, Any]] = {}
        loaded = False
        if self.persist_enabled and self.persist_path and self.persist_path.exists():
            try:
                loaded = self._loadFromDisk()
            except Exception:
                loaded = False
        if not loaded:
            self.seedDemo(DEFAULT_ORG)
            self.seedCf(DEFAULT_ORG)
            self.seedApar(DEFAULT_ORG)
            self.seedCovenant(DEFAULT_ORG)
            self._persist()

    def orgKey(self, org_tax_id: str | None) -> str:
        return org_tax_id.strip() if org_tax_id and org_tax_id.strip() else DEFAULT_ORG

    def orgMap(self, org: str) -> dict[str, PeriodFact]:
        return self.by_org.setdefault(org, {})

    # ── store ────────────────────────────────────────────────────────────
    def storeStatus(self) -> dict[str, Any]:
        if not self.persist_enabled or self.persist_path is None:
            return {"persistEnabled": False, "path": None, "fileExists": False, "mode": "memory-only"}
        return {
            "persistEnabled": True,
            "path": str(self.persist_path),
            "fileExists": self.persist_path.exists(),
            "mode": "file-json",
        }

    def resetStore(self) -> dict[str, Any]:
        self.by_org.clear()
        self.cf_by_org.clear()
        self.apar_by_org.clear()
        self.covenant_by_org.clear()
        self.seedDemo(DEFAULT_ORG)
        self.seedCf(DEFAULT_ORG)
        self.seedApar(DEFAULT_ORG)
        self.seedCovenant(DEFAULT_ORG)
        self._persist()
        return self.storeStatus()

    # ── BCTC ─────────────────────────────────────────────────────────────
    def importBulk(self, req: dict[str, Any]) -> dict[str, Any]:
        org = self.orgKey(req.get("orgTaxId"))
        overwrite = req.get("overwriteDraft")
        if overwrite is None:
            overwrite = True
        periods = req.get("periods") or []
        m = self.orgMap(org)
        imported = 0
        skipped = 0
        gaps: list[str] = []
        for p in periods:
            if not p or not p.get("periodId"):
                continue
            pid = p["periodId"]
            existing = m.get(pid)
            if existing and existing.certified:
                skipped += 1
                continue
            if existing and not overwrite and existing.cert_status == "DRAFT":
                skipped += 1
                continue
            stmts = {k: float(v) for k, v in (p.get("statements") or {}).items() if v is not None}
            fact = PeriodFact(pid, stmts)
            if not fact.hasDupontPack():
                gaps.append(pid)
            m[pid] = fact
            imported += 1
        self._persist()
        return {"imported": imported, "skippedCertified": skipped, "gaps": gaps}

    def importDemoPack(self, org_tax_id: str | None = None) -> dict[str, Any]:
        return self.importBulk(
            {
                "orgTaxId": self.orgKey(org_tax_id),
                "schemaVersion": "1.1",
                "overwriteDraft": True,
                "periods": self._demoPeriods(),
            }
        )

    def listPeriods(self, org_tax_id: str | None = None) -> list[dict[str, Any]]:
        return [self._toStatus(f) for f in
                sorted(self.orgMap(self.orgKey(org_tax_id)).values(), key=lambda x: x.period_id)]

    def certify(self, req: dict[str, Any]) -> dict[str, Any]:
        org = self.orgKey(req.get("orgTaxId"))
        actor = req.get("actor") or "user"
        at = _nowIso()
        ok: list[str] = []
        failed: list[dict[str, str]] = []
        m = self.orgMap(org)
        for pid in req.get("periodIds") or []:
            f = m.get(pid)
            if f is None:
                failed.append({"periodId": pid, "reason": "Không có dữ liệu kỳ"})
                continue
            if not f.hasDupontPack():
                failed.append({"periodId": pid, "reason": "Thiếu pack Dupont (DT/LNST/TS/VCSH)"})
                continue
            f.certify(actor, at)
            ok.append(pid)
        self._persist()
        return {"succeeded": ok, "failed": failed}

    def reopen(self, req: dict[str, Any]) -> dict[str, bool]:
        f = self.orgMap(self.orgKey(req.get("orgTaxId"))).get(req.get("periodId"))
        if f is None:
            return {"ok": False}
        f.reopen()
        self._persist()
        return {"ok": True}

    def dupontRange(self, org_tax_id: str | None, frm: str | None, to: str | None) -> list[dict[str, Any]]:
        return [
            self._toDupont(f)
            for f in sorted(self.orgMap(self.orgKey(org_tax_id)).values(), key=lambda x: x.period_id)
            if self._inRange(f.period_id, frm, to)
        ]

    def zscoreRange(self, org_tax_id: str | None, frm: str | None, to: str | None) -> list[dict[str, Any]]:
        return [
            self._toZscore(f)
            for f in sorted(self.orgMap(self.orgKey(org_tax_id)).values(), key=lambda x: x.period_id)
            if self._inRange(f.period_id, frm, to)
        ]

    def roicRange(self, org_tax_id: str | None, frm: str | None, to: str | None) -> list[dict[str, Any]]:
        return [
            self._toRoic(f)
            for f in sorted(self.orgMap(self.orgKey(org_tax_id)).values(), key=lambda x: x.period_id)
            if self._inRange(f.period_id, frm, to)
        ]

    def liquidity(self, org_tax_id: str | None = None) -> dict[str, Any]:
        facts = sorted(
            [f for f in self.orgMap(self.orgKey(org_tax_id)).values() if f.hasDupontPack()],
            key=lambda x: x.period_id,
            reverse=True,
        )
        if not facts:
            return {
                "periodId": None,
                "currentRatio": None,
                "quickRatio": None,
                "cashRatio": None,
                "tienMatVnd": None,
                "stubApp": True,
            }
        return self._toLiquidity(facts[0])

    def covenant(self, org_tax_id: str | None = None) -> dict[str, Any]:
        org = self.orgKey(org_tax_id)
        c = self.covenant_by_org.setdefault(org, self._newCovenant())
        return {
            "icr": c["icr"],
            "icrMin": c["icrMin"],
            "debtEbitda": c["debtEbitda"],
            "debtEbitdaMax": c["debtEbitdaMax"],
            "dscr": c["dscr"],
            "dscrMin": c["dscrMin"],
            "dscrHeadroomPct": self._dscrHeadroom(c),
            "lgdPct": c["lgdPct"],
            "stubApp": True,
        }

    def cfForecast(self, org_tax_id: str | None = None) -> dict[str, Any]:
        org = self.orgKey(org_tax_id)
        s = self.cf_by_org.setdefault(org, self._newCf())
        return {
            "lockStatus": s["lockStatus"],
            "dayThapNhatTy": s["dayThapNhatTy"],
            "nguongAnToanTy": s["nguongAnToanTy"],
            "soDuCuoiKyTy": s["soDuCuoiKyTy"],
            "tuanChamNguong": s["tuanChamNguong"],
            "weeks": s["weeks"],
            "stubApp": True,
        }

    def cfLock(self, req: dict[str, Any]) -> dict[str, Any]:
        org = self.orgKey(req.get("orgTaxId"))
        s = self.cf_by_org.setdefault(org, self._newCf())
        s["lockStatus"] = "LOCKED" if req.get("locked") else "UNLOCKED"
        self._persist()
        return self.cfForecast(org)

    def aparAging(self, org_tax_id: str | None = None) -> dict[str, Any]:
        org = self.orgKey(org_tax_id)
        s = self.apar_by_org.setdefault(org, self._newApar())
        return {
            "asOfPeriod": s["asOfPeriod"],
            "dso": s["dso"],
            "dpo": s["dpo"],
            "pctQuaHan": s["pctQuaHan"],
            "bucketsAr": s["bucketsAr"],
            "bucketsAp": s["bucketsAp"],
            "openItems": s["openItems"],
            "stubApp": True,
        }

    def homePulse(self, org_tax_id: str | None = None) -> dict[str, Any]:
        org = self.orgKey(org_tax_id)
        all_facts = sorted(self.orgMap(org).values(), key=lambda x: x.period_id, reverse=True)
        current = next((f for f in all_facts if f.hasDupontPack()), None)
        cf = self.cf_by_org.get(org)
        apar = self.apar_by_org.get(org)
        cov = self.covenant_by_org.setdefault(org, self._newCovenant())

        if current is None:
            alert = self._cfLiquidityAlert(cf)
            pd = self._primaryDecision(alert, self._dscrHeadroom(cov), "Nháp", False)
            return {
                "currentPeriod": None,
                "certStatus": "Nháp",
                "roe": None,
                "tone": "neutral",
                "sourceNote": "Chưa có kỳ đủ pack Dupont — mở DATA-06",
                "dataScreenId": "DATA006_A",
                "govScreenId": "GOV001_A",
                "cfoScreenId": "CFO001_A",
                "cfLockStatus": None if cf is None else cf["lockStatus"],
                "cfDayThapNhatTy": None if cf is None else cf["dayThapNhatTy"],
                "aparPctQuaHan": None if apar is None else apar["pctQuaHan"],
                "zScore": None,
                "zVung": None,
                "dscr": cov["dscr"],
                "dscrHeadroomPct": None if cov["dscrMin"] <= 0 else self._dscrHeadroom(cov),
                "primaryDecision": pd,
                "cfLiquidityAlert": alert,
                "currentRatio": None,
                "quickRatio": None,
                "cashRatio": None,
                "tienMatVnd": None,
                "cfNguongAnToanTy": None if cf is None else cf["nguongAnToanTy"],
                "aparOverdueVnd": None if apar is None else self._aparOverdue(apar),
                "ap7DaysVnd": None if apar is None else self._ap7Days(apar),
                "hasGapPeriod": self._hasGap(org),
                "dataStale": False,
                "stubApp": True,
            }

        row = self._toDupont(current)
        z = self._toZscore(current)
        liq = self._toLiquidity(current)
        roe_pct = 0.0 if row["roe"] is None else row["roe"] * 100.0
        tone = "up" if roe_pct >= 15 else ("warn" if roe_pct >= 8 else "down")
        headroom = self._dscrHeadroom(cov)
        alert = self._cfLiquidityAlert(cf)
        cert_label = _labelCert(current.cert_status)
        pd = self._primaryDecision(alert, headroom, cert_label, True)
        return {
            "currentPeriod": current.period_id,
            "certStatus": cert_label,
            "roe": row["roe"],
            "tone": tone,
            "sourceNote": "ROE từ InsightStore stub app (cùng nguồn CFO-01)",
            "dataScreenId": "DATA006_A",
            "govScreenId": "GOV001_A",
            "cfoScreenId": "CFO001_A",
            "cfLockStatus": "UNLOCKED" if cf is None else cf["lockStatus"],
            "cfDayThapNhatTy": None if cf is None else cf["dayThapNhatTy"],
            "aparPctQuaHan": None if apar is None else apar["pctQuaHan"],
            "zScore": None if z["missing"] or z["z"] is None else z["z"],
            "zVung": None if z["missing"] else z["vung"],
            "dscr": cov["dscr"],
            "dscrHeadroomPct": headroom,
            "primaryDecision": pd,
            "cfLiquidityAlert": alert,
            "currentRatio": liq["currentRatio"],
            "quickRatio": liq["quickRatio"],
            "cashRatio": liq["cashRatio"],
            "tienMatVnd": liq["tienMatVnd"],
            "cfNguongAnToanTy": None if cf is None else cf["nguongAnToanTy"],
            "aparOverdueVnd": None if apar is None else self._aparOverdue(apar),
            "ap7DaysVnd": None if apar is None else self._ap7Days(apar),
            "hasGapPeriod": self._hasGap(org),
            "dataStale": False,
            "stubApp": True,
        }

    def explain(self, org_tax_id: str | None, formula_code: str | None, period_id: str | None) -> dict[str, Any]:
        code = (formula_code or "30").replace("#", "")
        org = self.orgKey(org_tax_id)
        f = self.orgMap(org).get(period_id) if period_id else None
        if f is None:
            facts = sorted(
                [x for x in self.orgMap(org).values() if x.hasDupontPack()],
                key=lambda x: x.period_id,
                reverse=True,
            )
            f = facts[0] if facts else None
        if code in ("234", "ROIC"):
            return self._explainRoic(f)
        if code in ("233", "SPREAD"):
            return self._explainSpread(f)
        if code in ("141", "EVA"):
            return self._explainEva(f)
        if code in ("11", "CURRENT"):
            return self._explainLiq(f, True)
        if code in ("12", "QUICK"):
            return self._explainLiq(f, False)
        if code in ("30", "ROE"):
            return self._explainRoe(f)
        return {
            "formulaCode": f"#{code}",
            "title": "Chưa có thẻ Explain",
            "decisionLine": "Chỉ số này chưa có thẻ giải thích trong InsightStore",
            "formula": "—",
            "inputs": [],
            "note": "Xem nguồn ghi trên thẻ KPI; thẻ Explain bổ sung theo Decision Pack.",
            "stubApp": True,
        }

    # ── math helpers ─────────────────────────────────────────────────────
    def _toDupont(self, f: PeriodFact) -> dict[str, Any]:
        if not f.hasDupontPack():
            return {
                "periodId": f.period_id,
                "missing": True,
                "profitMargin": None,
                "assetTurnover": None,
                "equityMultiplier": None,
                "roe": None,
                "certStatus": _labelCert(f.cert_status),
            }
        dt, lnst, ts, vcsh = f.get("DT"), f.get("LNST"), f.get("TS"), f.get("VCSH")
        profit_margin = _div(lnst, dt)
        asset_turnover = _div(dt, ts)
        equity_multiplier = _div(ts, vcsh)
        roe = _evalScalar(
            30,
            {
                "profitMargin": profit_margin,
                "assetTurnover": asset_turnover,
                "equityMultiplier": equity_multiplier,
            },
        )
        return {
            "periodId": f.period_id,
            "missing": False,
            "profitMargin": profit_margin,
            "assetTurnover": asset_turnover,
            "equityMultiplier": equity_multiplier,
            "roe": roe,
            "certStatus": _labelCert(f.cert_status),
        }

    def _toZscore(self, f: PeriodFact) -> dict[str, Any]:
        if not f.hasZPack():
            return {
                "periodId": f.period_id,
                "missing": True,
                "x1": None,
                "x2": None,
                "x3": None,
                "x4": None,
                "x5": None,
                "z": None,
                "vung": None,
                "certStatus": _labelCert(f.cert_status),
            }
        ts, no = f.get("TS"), f.get("NO")
        x1 = _div(f.get("WC"), ts)
        x2 = _div(f.get("LN_GIU_LAI"), ts)
        x3 = _div(f.get("EBIT"), ts)
        x4 = _div(f.get("VCSH"), no)
        x5 = None if f.get("DT") is None else _div(f.get("DT"), ts)
        # BA Z″ 4-var (6.56/3.26/…) ≠ catalog #257 (3.25/0.66). Keep BA; W3/catalog reconcile.
        z = 6.56 * x1 + 3.26 * x2 + 6.72 * x3 + 1.05 * x4
        return {
            "periodId": f.period_id,
            "missing": False,
            "x1": x1,
            "x2": x2,
            "x3": x3,
            "x4": x4,
            "x5": x5,
            "z": z,
            "vung": "An toàn" if z >= 2.9 else ("Cảnh báo" if z >= 1.1 else "Nguy hiểm"),
            "certStatus": _labelCert(f.cert_status),
        }

    def _resolveIc(self, f: PeriodFact) -> float | None:
        if f.get("IC") is not None:
            return f.get("IC")
        vcsh, no = f.get("VCSH"), f.get("NO")
        if vcsh is None or no is None:
            return None
        ic = vcsh + no
        tien = f.get("TIEN")
        if tien is not None:
            ic -= tien
        return ic if ic > 0 else None

    def _toRoic(self, f: PeriodFact) -> dict[str, Any]:
        ebit = f.get("EBIT")
        ic = self._resolveIc(f)
        wacc = _waccInput()
        if ebit is None or ic is None or ic == 0:
            return {
                "periodId": f.period_id,
                "missing": True,
                "nopat": None,
                "investedCapital": None,
                "roicPct": None,
                "spreadPct": None,
                "eva": None,
                "waccPct": wacc * 100,
                "certStatus": _labelCert(f.cert_status),
            }
        nopat = _evalScalar(122, {"ebit": ebit, "taxRate": TAX_RATE})
        roic = (
            None
            if nopat is None
            else _evalScalar(234, {"nopat": nopat, "investedCapital": ic})
        )
        capital_charge = _evalScalar(142, {"wacc": wacc, "investedCapital": ic})
        eva = (
            None
            if nopat is None or capital_charge is None
            else _evalScalar(141, {"nopat": nopat, "capitalCharge": capital_charge})
        )
        if nopat is None or roic is None or eva is None:
            return {
                "periodId": f.period_id,
                "missing": True,
                "nopat": None,
                "investedCapital": None,
                "roicPct": None,
                "spreadPct": None,
                "eva": None,
                "waccPct": wacc * 100,
                "certStatus": _labelCert(f.cert_status),
            }
        spread = roic - wacc
        return {
            "periodId": f.period_id,
            "missing": False,
            "nopat": nopat,
            "investedCapital": ic,
            "roicPct": roic * 100,
            "spreadPct": spread * 100,
            "eva": eva,
            "waccPct": wacc * 100,
            "certStatus": _labelCert(f.cert_status),
        }

    def _toLiquidity(self, f: PeriodFact) -> dict[str, Any]:
        ts_n, no_n, tien, ar = f.get("TS_NHANH"), f.get("NO_NHANH"), f.get("TIEN"), f.get("AR")
        current = quick = cash = None
        if ts_n is not None and no_n and no_n != 0:
            current = ts_n / no_n
        if no_n and no_n != 0:
            if tien is not None and ar is not None:
                quick = (tien + ar) / no_n
            if tien is not None:
                cash = tien / no_n
        return {
            "periodId": f.period_id,
            "currentRatio": current,
            "quickRatio": quick,
            "cashRatio": cash,
            "tienMatVnd": None if tien is None else tien,
            "stubApp": True,
        }

    def _toStatus(self, f: PeriodFact) -> dict[str, Any]:
        readiness = "Trống" if not f.statements else ("Đủ" if f.hasDupontPack() else "Thiếu")
        return {
            "periodId": f.period_id,
            "readiness": readiness,
            "certStatus": _labelCert(f.cert_status),
            "dupontReady": f.hasDupontPack(),
            "certifiedBy": f.certified_by,
            "certifiedAt": f.certified_at,
        }

    def _dscrHeadroom(self, c: dict[str, Any]) -> float:
        if c["dscrMin"] <= 0:
            return 0.0
        return ((c["dscr"] - c["dscrMin"]) / c["dscrMin"]) * 100.0

    def _cfLiquidityAlert(self, cf: dict[str, Any] | None) -> dict[str, Any] | None:
        if cf is None or cf.get("lockStatus") != "LOCKED":
            return None
        if cf["dayThapNhatTy"] >= cf["nguongAnToanTy"]:
            return None
        return {
            "firstBreachWeek": cf["tuanChamNguong"],
            "maxShortfallTy": _round1(cf["nguongAnToanTy"] - cf["dayThapNhatTy"]),
            "scenarioVersionId": "CF-DEMO-v1",
            "feedFromApAr": True,
        }

    def _primaryDecision(
        self, alert: dict | None, dscr_headroom: float, cert_label: str, has_dupont: bool
    ) -> dict[str, str]:
        if alert is not None:
            return {
                "label": "Xử lý thiếu hụt tiền",
                "reason": f"Chạm ngưỡng {alert['firstBreachWeek']} — thiếu ~{alert['maxShortfallTy']} tỷ (CF đã khóa)",
                "screenId": "CF002_A",
                "severity": "critical",
            }
        if dscr_headroom <= 25.0:
            return {
                "label": "Kiểm tra covenant",
                "reason": f"DSCR headroom ~{_round1(dscr_headroom)}% ≤ ngưỡng WARN 25%",
                "screenId": "CFO002_A",
                "severity": "high",
            }
        if not has_dupont:
            return {"label": "Nạp / sửa nguồn", "reason": "Thiếu pack BCTC", "screenId": "DATA006_A",
                    "severity": "high"}
        if cert_label in ("Nháp", "Mở lại"):
            return {
                "label": "Chốt số kỳ",
                "reason": "Kỳ còn Nháp / Mở lại — chốt trên GOV-01",
                "screenId": "GOV001_A",
                "severity": "general-info",
            }
        return {
            "label": "Xem phân tích Dupont",
            "reason": "ROE / driver kỳ hiện tại",
            "screenId": "CFO001_A",
            "severity": "general-info",
        }

    def _aparOverdue(self, apar: dict[str, Any]) -> float | None:
        items = apar.get("openItems")
        if items is None:
            return None
        return sum(it["amountVnd"] for it in items if it.get("bucketCode") != "CURRENT")

    def _ap7Days(self, apar: dict[str, Any]) -> float | None:
        as_of = date.fromisoformat(APAR_AS_OF)
        items_ap = apar.get("openItemsAp") or []
        if items_ap:
            end = as_of + timedelta(days=7)
            total = 0.0
            hit = False
            for it in items_ap:
                due = date.fromisoformat(it["dueDate"])
                if as_of <= due <= end:
                    total += it["amountVnd"]
                    hit = True
            if hit:
                return total
        for b in apar.get("bucketsAp") or []:
            if b.get("code") == "CURRENT":
                return b["amountVnd"] * 0.35
        return None

    def _hasGap(self, org: str) -> bool:
        return any(not f.statements for f in self.orgMap(org).values())

    @staticmethod
    def _inRange(period_id: str, frm: str | None, to: str | None) -> bool:
        if frm and period_id < frm:
            return False
        if to and period_id > to:
            return False
        return True

    def _explainRoe(self, f: PeriodFact | None) -> dict[str, Any]:
        if f is None or not f.hasDupontPack():
            return {
                "formulaCode": "#30",
                "title": "ROE",
                "decisionLine": "Chưa đủ pack Dupont",
                "formula": "ROE = LNST / VCSH = biên × vòng quay × đòn bẩy",
                "inputs": [],
                "note": "Nạp BCTC đủ DT/LNST/TS/VCSH rồi CERT.",
                "stubApp": True,
            }
        d = self._toDupont(f)
        return {
            "formulaCode": "#30",
            "title": "ROE",
            "decisionLine": f"Lợi nhuận trên vốn chủ — kỳ {f.period_id}",
            "formula": "ROE = Biên LN ròng × Vòng quay TS × Đòn bẩy",
            "inputs": [
                {"code": "DT", "label": "Doanh thu", "value": f.get("DT")},
                {"code": "LNST", "label": "LN sau thuế", "value": f.get("LNST")},
                {"code": "TS", "label": "Tổng tài sản", "value": f.get("TS")},
                {"code": "VCSH", "label": "Vốn CSH", "value": f.get("VCSH")},
                {"code": "ROE", "label": "ROE", "value": d["roe"]},
            ],
            "note": f"Lineage: BCTC → pack Dupont → #30. CERT: {_labelCert(f.cert_status)}",
            "stubApp": True,
        }

    def _explainRoic(self, f: PeriodFact | None) -> dict[str, Any]:
        r = self._toRoic(f) if f else None
        if r is None or r["missing"]:
            return {
                "formulaCode": "#234",
                "title": "ROIC",
                "decisionLine": "Thiếu EBIT hoặc vốn đầu tư",
                "formula": "ROIC = NOPAT / Invested Capital; NOPAT = EBIT×(1−Tc)",
                "inputs": [],
                "note": "Cần EBIT + (IC hoặc VCSH+NO).",
                "stubApp": True,
            }
        return {
            "formulaCode": "#234",
            "title": "ROIC",
            "decisionLine": f"Tỷ suất sinh lời trên vốn đầu tư — {r['periodId']}",
            "formula": "ROIC = NOPAT / IC · Tc stub 20% · WACC stub 11,15%",
            "inputs": [
                {"code": "NOPAT", "label": "NOPAT", "value": r["nopat"]},
                {"code": "IC", "label": "Vốn đầu tư", "value": r["investedCapital"]},
                {"code": "ROIC", "label": "ROIC %", "value": r["roicPct"]},
            ],
            "note": "Quyết định: ROIC có vượt WACC không? Xem #233.",
            "stubApp": True,
        }

    def _explainSpread(self, f: PeriodFact | None) -> dict[str, Any]:
        r = self._toRoic(f) if f else None
        if r is None or r["missing"]:
            return {
                "formulaCode": "#233",
                "title": "Spread ROIC−WACC",
                "decisionLine": "Thiếu ROIC",
                "formula": "Spread = ROIC − WACC",
                "inputs": [],
                "note": "—",
                "stubApp": True,
            }
        note = (
            "Đang tạo giá trị kinh tế (spread ≥ 0)."
            if r["spreadPct"] is not None and r["spreadPct"] >= 0
            else "Phá hủy giá trị so với chi phí vốn — xem EVA #141."
        )
        return {
            "formulaCode": "#233",
            "title": "Spread ROIC−WACC",
            "decisionLine": f"Chênh kinh tế — {r['periodId']}",
            "formula": "Spread = ROIC% − WACC%",
            "inputs": [
                {"code": "ROIC", "label": "ROIC %", "value": r["roicPct"]},
                {"code": "WACC", "label": "WACC %", "value": r["waccPct"]},
                {"code": "Spread", "label": "điểm %", "value": r["spreadPct"]},
            ],
            "note": note,
            "stubApp": True,
        }

    def _explainEva(self, f: PeriodFact | None) -> dict[str, Any]:
        r = self._toRoic(f) if f else None
        if r is None or r["missing"]:
            return {
                "formulaCode": "#141",
                "title": "EVA",
                "decisionLine": "Thiếu input",
                "formula": "EVA = NOPAT − WACC×IC",
                "inputs": [],
                "note": "—",
                "stubApp": True,
            }
        wacc_cost = None if r["nopat"] is None or r["eva"] is None else r["nopat"] - r["eva"]
        return {
            "formulaCode": "#141",
            "title": "EVA",
            "decisionLine": f"Lợi nhuận kinh tế — {r['periodId']}",
            "formula": "EVA = NOPAT − WACC × Invested Capital",
            "inputs": [
                {"code": "NOPAT", "label": "NOPAT", "value": r["nopat"]},
                {"code": "WACC×IC", "label": "Chi phí vốn", "value": wacc_cost},
                {"code": "EVA", "label": "EVA", "value": r["eva"]},
            ],
            "note": "Số tiền tuyệt đối sau khi trừ chi phí vốn stub.",
            "stubApp": True,
        }

    def _explainLiq(self, f: PeriodFact | None, current: bool) -> dict[str, Any]:
        if f is None:
            return {
                "formulaCode": "#11" if current else "#12",
                "title": "Current" if current else "Quick",
                "decisionLine": "Chưa có kỳ",
                "formula": "—",
                "inputs": [],
                "note": "—",
                "stubApp": True,
            }
        liq = self._toLiquidity(f)
        if current:
            return {
                "formulaCode": "#11",
                "title": "Current ratio",
                "decisionLine": f"Thanh khoản ngắn hạn — {f.period_id}",
                "formula": "Current = TS_NHANH / NO_NHANH",
                "inputs": [
                    {"code": "TS_NHANH", "label": "TS ngắn hạn", "value": f.get("TS_NHANH")},
                    {"code": "NO_NHANH", "label": "Nợ ngắn hạn", "value": f.get("NO_NHANH")},
                    {"code": "Current", "label": "lần", "value": liq["currentRatio"]},
                ],
                "note": "Ngưỡng HOME: ≥1,5 OK · 1,0–1,5 WARN · <1,0 DANGER",
                "stubApp": True,
            }
        return {
            "formulaCode": "#12",
            "title": "Quick ratio",
            "decisionLine": f"Thanh khoản nhanh — {f.period_id}",
            "formula": "Quick stub = (TIEN + AR) / NO_NHANH",
            "inputs": [
                {"code": "TIEN", "label": "Tiền", "value": f.get("TIEN")},
                {"code": "AR", "label": "Phải thu", "value": f.get("AR")},
                {"code": "NO_NHANH", "label": "Nợ NH", "value": f.get("NO_NHANH")},
                {"code": "Quick", "label": "lần", "value": liq["quickRatio"]},
            ],
            "note": "Không gắn nhầm với Current #11.",
            "stubApp": True,
        }

    # ── seeds ────────────────────────────────────────────────────────────
    def seedDemo(self, org: str) -> None:
        m = self.orgMap(org)
        m["2024-Q3"] = PeriodFact("2024-Q3", {})
        self._putFull(m, "2024-Q4", 140e9, 14e9, 440e9, 185e9, 70e9, 55e9, 22e9, 255e9)
        self._putFull(m, "2025-Q1", 150e9, 16e9, 450e9, 190e9, 68e9, 58e9, 24e9, 260e9)
        self._putFull(m, "2025-Q2", 158e9, 17.2e9, 460e9, 195e9, 65e9, 60e9, 25e9, 265e9)
        self._putFull(m, "2025-Q3", 165e9, 18e9, 470e9, 200e9, 62e9, 62e9, 26e9, 270e9)
        self._putFull(m, "2025-Q4", 175e9, 19.5e9, 485e9, 210e9, 60e9, 65e9, 27e9, 275e9)
        m["2026-Q1"] = PeriodFact(
            "2026-Q1",
            {
                "DT": 170e9,
                "TS": 490e9,
                "VCSH": 215e9,
                "WC": 58e9,
                "LN_GIU_LAI": 68e9,
                "EBIT": 26e9,
                "NO": 275e9,
            },
        )
        self._putFull(m, "2026-Q2", 180e9, 40.7e9, 500e9, 220e9, 55e9, 70e9, 24.5e9, 280e9)
        q2 = m["2026-Q2"]
        q2.statements.update(
            {
                "TS_NHANH": 150e9,
                "NO_NHANH": 95e9,
                "TIEN": 154.23e9,
                "AR": 45e9,
                "AP": 28e9,
                "LN_GIU_LAI": 80e9,
                "IC": 137.37e9,
            }
        )
        m["2024-Q4"].certify("seed", "2026-01-15T10:00:00+07:00")

    @staticmethod
    def _putFull(
        org: dict[str, PeriodFact],
        period_id: str,
        dt: float,
        lnst: float,
        ts: float,
        vcsh: float,
        wc: float,
        re: float,
        ebit: float,
        no: float,
    ) -> None:
        org[period_id] = PeriodFact(
            period_id,
            {
                "DT": dt,
                "LNST": lnst,
                "TS": ts,
                "VCSH": vcsh,
                "WC": wc,
                "LN_GIU_LAI": re,
                "EBIT": ebit,
                "NO": no,
                "TS_NHANH": ts * 0.35,
                "NO_NHANH": max(ts * 0.22, 1),
                "TIEN": ts * 0.08,
                "AR": ts * 0.09,
                "AP": ts * 0.055,
            },
        )

    @staticmethod
    def _demoPeriods() -> list[dict[str, Any]]:
        def p(
            period_id: str,
            dt: float,
            lnst: float,
            ebit: float,
            ts: float,
            vcsh: float,
            no: float,
            ts_n: float,
            no_n: float,
            ar: float,
            ap: float,
            tien: float,
            re: float,
            wc: float,
            ic: float | None = None,
        ) -> dict[str, Any]:
            stmts = {
                "DT": dt,
                "LNST": lnst,
                "EBIT": ebit,
                "TS": ts,
                "VCSH": vcsh,
                "NO": no,
                "TS_NHANH": ts_n,
                "NO_NHANH": no_n,
                "AR": ar,
                "AP": ap,
                "TIEN": tien,
                "LN_GIU_LAI": re,
                "WC": wc,
            }
            if ic is not None:
                stmts["IC"] = ic
            return {"periodId": period_id, "statements": stmts}

        return [
            p("2025-Q1", 150e9, 16e9, 22e9, 450e9, 190e9, 260e9, 155e9, 105e9, 40e9, 25e9, 38e9, 65e9, 50e9),
            p("2025-Q2", 158e9, 17.2e9, 23.5e9, 460e9, 195e9, 265e9, 160e9, 108e9, 42e9, 26e9, 40e9, 69e9, 52e9),
            p("2025-Q3", 165e9, 18e9, 24.5e9, 470e9, 200e9, 270e9, 165e9, 110e9, 43e9, 26.5e9, 41e9, 72e9, 55e9),
            p("2025-Q4", 175e9, 19.5e9, 25.5e9, 485e9, 210e9, 275e9, 170e9, 115e9, 44e9, 27e9, 43e9, 76e9, 55e9),
            p("2026-Q1", 170e9, 19e9, 26e9, 490e9, 215e9, 275e9, 175e9, 118e9, 44.5e9, 27.5e9, 42e9, 78e9, 57e9),
            p(
                "2026-Q2",
                180e9,
                40.7e9,
                24.5e9,
                500e9,
                220e9,
                280e9,
                150e9,
                95e9,
                45e9,
                28e9,
                154.23e9,
                80e9,
                55e9,
                137.37e9,
            ),
        ]

    def seedCovenant(self, org: str) -> dict[str, Any]:
        c = self._newCovenant()
        self.covenant_by_org[org] = c
        return c

    @staticmethod
    def _newCovenant() -> dict[str, Any]:
        return {
            "icr": 3.4,
            "icrMin": 3.0,
            "debtEbitda": 2.8,
            "debtEbitdaMax": 3.5,
            "dscr": 1.42,
            "dscrMin": 1.25,
            "lgdPct": 35,
        }

    def seedCf(self, org: str) -> dict[str, Any]:
        s = self._newCf()
        self.cf_by_org[org] = s
        return s

    @staticmethod
    def _newCf() -> dict[str, Any]:
        weeks = []
        bal = 15.4
        for w in range(1, 14):
            thu = 4.2
            chi = 9.5 if w == 6 else 3.8
            bal = bal + thu - chi
            weeks.append({"label": f"Tuần {w}", "thuTy": _round1(thu), "chiTy": _round1(chi), "soDuTy": _round1(bal)})
        return {
            "lockStatus": "UNLOCKED",
            "dayThapNhatTy": 6.0,
            "nguongAnToanTy": 8.0,
            "soDuCuoiKyTy": 8.1,
            "tuanChamNguong": "Tuần 6",
            "weeks": weeks,
        }

    def seedApar(self, org: str) -> dict[str, Any]:
        s = self._newApar()
        self.apar_by_org[org] = s
        return s

    @staticmethod
    def _newApar() -> dict[str, Any]:
        open_items = [
            {"invoiceId": "INV-AR-2026-101", "partner": "Cty CP ABC", "dueDate": "2026-06-14", "amountVnd": 20e9,
             "daysPastDue": 16, "bucketCode": "PD1_30"},
            {"invoiceId": "INV-AR-2026-102", "partner": "Cty TNHH XYZ", "dueDate": "2026-07-01", "amountVnd": 15e9,
             "daysPastDue": 0, "bucketCode": "CURRENT"},
            {"invoiceId": "INV-AR-2026-088", "partner": "Cty CP Đại Nam", "dueDate": "2026-04-19", "amountVnd": 8e9,
             "daysPastDue": 72, "bucketCode": "PD61_90"},
            {"invoiceId": "INV-AR-2026-075", "partner": "Cty TNHH Miền Đông", "dueDate": "2026-03-11", "amountVnd": 5e9,
             "daysPastDue": 111, "bucketCode": "PD90P"},
            {"invoiceId": "INV-AR-2026-110", "partner": "Cty CP Sao Mai", "dueDate": "2026-06-25", "amountVnd": 2e9,
             "daysPastDue": 5, "bucketCode": "PD1_30"},
        ]
        total = sum(i["amountVnd"] for i in open_items)
        overdue = sum(i["amountVnd"] for i in open_items if i["bucketCode"] != "CURRENT")
        bucket_sum = {b: 0.0 for b in ("CURRENT", "PD1_30", "PD31_60", "PD61_90", "PD90P")}
        for it in open_items:
            bucket_sum[it["bucketCode"]] += it["amountVnd"]
        return {
            "asOfPeriod": "2026-Q2",
            "dso": 52,
            "dpo": 38,
            "pctQuaHan": 0 if total <= 0 else _round1(overdue / total * 100.0),
            "bucketsAr": [{"code": k, "amountVnd": v} for k, v in bucket_sum.items()],
            "bucketsAp": [
                {"code": "CURRENT", "amountVnd": 60e9},
                {"code": "PD1_30", "amountVnd": 15e9},
                {"code": "PD31_60", "amountVnd": 8e9},
                {"code": "PD61_90", "amountVnd": 5e9},
                {"code": "PD90P", "amountVnd": 4e9},
            ],
            "openItems": open_items,
            "openItemsAp": [
                {"invoiceId": "INV-AP-2026-201", "partner": "NCC Vật tư Miền Bắc", "dueDate": "2026-07-05",
                 "amountVnd": 18e9, "daysPastDue": 0, "bucketCode": "CURRENT"},
                {"invoiceId": "INV-AP-2026-188", "partner": "NCC Thép Miền Trung", "dueDate": "2026-05-31",
                 "amountVnd": 12e9, "daysPastDue": 30, "bucketCode": "PD1_30"},
                {"invoiceId": "INV-AP-2026-165", "partner": "NCC Bao bì ABC", "dueDate": "2026-04-14", "amountVnd": 9e9,
                 "daysPastDue": 77, "bucketCode": "PD61_90"},
                {"invoiceId": "INV-AP-2026-140", "partner": "NCC Vận tải Miền Nam", "dueDate": "2026-03-02",
                 "amountVnd": 6e9, "daysPastDue": 120, "bucketCode": "PD90P"},
            ],
        }

    # ── persist ──────────────────────────────────────────────────────────
    def _persist(self) -> None:
        if not self.persist_enabled or self.persist_path is None:
            return
        try:
            self.persist_path.parent.mkdir(parents=True, exist_ok=True)
            with self.persist_path.open("w", encoding="utf-8") as f:
                json.dump(self._toSnapshot(), f, ensure_ascii=False, indent=2)
        except OSError:
            pass

    def _loadFromDisk(self) -> bool:
        assert self.persist_path is not None
        with self.persist_path.open(encoding="utf-8") as f:
            snap = json.load(f)
        orgs = snap.get("orgs") or {}
        if not orgs:
            return False
        self.by_org.clear()
        self.cf_by_org.clear()
        self.apar_by_org.clear()
        self.covenant_by_org.clear()
        for org, o in orgs.items():
            m = self.orgMap(org)
            for pid, ps in (o.get("periods") or {}).items():
                fact = PeriodFact(pid, {k: float(v) for k, v in (ps.get("statements") or {}).items()})
                fact.cert_status = ps.get("certStatus") or "DRAFT"
                fact.certified = bool(ps.get("certified"))
                fact.certified_by = ps.get("certifiedBy")
                fact.certified_at = ps.get("certifiedAt")
                m[pid] = fact
            if o.get("cf"):
                self.cf_by_org[org] = o["cf"]
            else:
                self.seedCf(org)
            if o.get("covenant"):
                self.covenant_by_org[org] = o["covenant"]
            else:
                self.seedCovenant(org)
            if o.get("apar"):
                self.apar_by_org[org] = o["apar"]
            else:
                self.seedApar(org)
        return True

    def _toSnapshot(self) -> dict[str, Any]:
        snap: dict[str, Any] = {"orgs": {}}
        for org, periods in self.by_org.items():
            org_snap: dict[str, Any] = {"periods": {}}
            for pid, f in periods.items():
                org_snap["periods"][pid] = {
                    "periodId": f.period_id,
                    "statements": deepcopy(f.statements),
                    "certStatus": f.cert_status,
                    "certified": f.certified,
                    "certifiedBy": f.certified_by,
                    "certifiedAt": f.certified_at,
                }
            if org in self.cf_by_org:
                org_snap["cf"] = deepcopy(self.cf_by_org[org])
            if org in self.covenant_by_org:
                org_snap["covenant"] = deepcopy(self.covenant_by_org[org])
            if org in self.apar_by_org:
                org_snap["apar"] = deepcopy(self.apar_by_org[org])
            snap["orgs"][org] = org_snap
        return snap
