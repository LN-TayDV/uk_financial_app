"""InsightStore — chuỗi chỉ tiêu theo kỳ (app layer).

Nguyên tắc sau đợt đại tu (2026-10-20)
------------------------------------
1. **Phép tính** nằm ở `func.dom.insight.calculators` (pure, có provenance) — service này chỉ
   lấy dữ liệu, gọi calculator, đóng gói kết quả. Không đặt lại hệ số/ngưỡng ở đây.
2. **Thiếu dữ liệu không được trả 0.** Mọi chỉ tiêu có `status` + `reason`.
3. **Mọi kỳ mang provenance** (nguồn, ngày công bố, chuẩn kế toán, đơn vị) và `dataStatus`:
   `real` (nguồn ngoài đã xác minh) · `fixture` (dữ liệu demo nội bộ) · `partial` · `empty`.
4. `stubApp` **không** hard-code — nó phản ánh đúng trạng thái dữ liệu đang phục vụ.
"""
from __future__ import annotations

import json
import threading
from copy import deepcopy
from datetime import date, datetime, timedelta, timezone
from pathlib import Path
from typing import Any, Mapping

from django.conf import settings

from func.dom.insight.calculators import (
    DUPONT_PACK,
    Code,
    DupontCalculator,
    LiquidityCalculator,
    RoicCalculator,
    ZSCORE_PACK,
    ZScoreCalculator,
)
from func.dom.insight.metric_definitions import (
    METRIC_DEFINITIONS,
    MetricDefinition,
    get_metric_definition,
    normalize_code,
)
from func.dom.insight.metric_detail import (
    MATRIX_ROW_KIND_METRIC,
    MatrixCell,
    MetricComparison,
    MetricDetail,
    MetricPoint,
    build_comparisons,
    build_consistency,
    build_dependencies,
    build_history,
    build_inputs,
    build_matrix,
    build_steps,
    identity_of,
    make_consistency_check,
)
from func.dom.insight.metric_result import (
    REASON_MISSING_INPUT,
    MetricUnit,
    MetricValue,
    missing,
)
from func.dom.insight.period import (
    DATA_STATUS_EMPTY,
    DATA_STATUS_FIXTURE,
    DATA_STATUS_PARTIAL,
    DATA_STATUS_REAL,
    FIXTURE_SOURCE_ID,
    PROVENANCE_STATUS_NONE,
    PeriodFact,
)
from func.dom.insight.period_compare import period_grain, period_sort_key
from func.dom.insight.source_fact import facts_from_payload
from func.dom.insight.statement_map import mapping_rules

DEFAULT_ORG = "0123456789"
TAX_RATE = 0.20
WACC_STUB = 0.1115
APAR_AS_OF = "2026-06-30"
VN_TZ = timezone(timedelta(hours=7))

#: `FIXTURE_SOURCE_ID` + các hằng `DATA_STATUS_*` được import trực tiếp từ
#: `func.dom.insight.period` (SSOT của model kỳ) — không định nghĩa lại ở đây.

#: Nhãn tiếng Việt của vùng Altman — giữ tương thích contract cũ (`vung`).
#: Mã ổn định (`zone`) nằm ở `func.dom.insight.model_provenance`.
ZONE_LABEL_VI: dict[str, str] = {
    "SAFE": "An toàn",
    "GREY": "Cảnh báo",
    "DISTRESS": "Nguy hiểm",
}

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


def _mv(value: MetricValue) -> float | None:
    """Giá trị hiển thị dạng số (None khi không tính được)."""
    return value.value


def _labelCert(status: str) -> str:
    return {"CERTIFIED": "Đã chốt", "REOPENED": "Mở lại", "DRAFT": "Nháp"}.get(status, "Nháp")


def _flat(mv: MetricValue) -> float | None:
    """Giá trị dạng số cho contract (null thay vì 0 khi không tính được).

    ⚠ Quy ước đơn vị của contract (xem `tsxFixtures.ts`):
      - `dupont.roe` / `profitMargin` → **phân số** (0.185 = 18,5%) → `scale=100` khi hiển thị.
      - `roic.roicPct` / `spreadPct` / `waccPct` → **phần trăm** (8.0 = 8%) → `scale=1`.

    Nhờ vậy `MetricValue.value` **bằng đúng** giá trị của khoá phẳng → UI dùng được
    cả khoá phẳng lẫn `metrics[...]` mà không phải đoán.
    """
    return None if mv is None else mv.value


class MetricDetailError(RuntimeError):
    """Lỗi nghiệp vụ khi dựng "chi tiết chỉ tiêu" — mang mã ổn định cho UI."""

    def __init__(self, message: str, *, code: str, status: int = 404):
        super().__init__(message)
        self.code = code
        self.status = status


#: Số internal code tối thiểu cần có để tính lại pack từ raw fact.
#: Dùng cho **kiểm chứng** (recompute) — thiếu thì báo `INCOMPLETE_RAW_FACTS`, không đoán.
PACK_REQUIRED_CODES: dict[str, tuple[str, ...]] = {
    "dupont": DUPONT_PACK,
    "roic": (Code.EBIT, Code.VCSH, Code.NO_DAI_HAN),
    "zscore": ZSCORE_PACK,
}


class InsightService:
    def __init__(self, persist_enabled: bool = False, persist_path: str = ""):
        self.persist_enabled = persist_enabled and bool(persist_path)
        self.persist_path = Path(persist_path) if persist_path else None
        self.by_org: dict[str, dict[str, PeriodFact]] = {}
        self.cf_by_org: dict[str, dict[str, Any]] = {}
        self.apar_by_org: dict[str, dict[str, Any]] = {}
        self.covenant_by_org: dict[str, dict[str, Any]] = {}
        self.dupont_calc = DupontCalculator()
        self.roic_calc = RoicCalculator(default_tax_rate=TAX_RATE)
        self.zscore_calc = ZScoreCalculator()
        self.liquidity_calc = LiquidityCalculator()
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
        default_source = req.get("source") if isinstance(req.get("source"), dict) else None
        m = self.orgMap(org)
        imported = 0
        skipped = 0
        gaps: list[str] = []
        imported_sources: list[dict[str, Any]] = []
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
            src = p.get("source") if isinstance(p.get("source"), dict) else default_source
            raw_facts = facts_from_payload(p.get("facts"))
            fact = PeriodFact(pid, stmts, src, raw_facts)
            if not fact.hasDupontPack():
                gaps.append(pid)
            m[pid] = fact
            imported += 1
            if src and src not in imported_sources:
                imported_sources.append(src)
        self._persist()
        return {
            "imported": imported,
            "skippedCertified": skipped,
            "gaps": gaps,
            "dataStatus": self._orgDataStatus(org),
            "sources": imported_sources,
        }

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
                "missing": True,
                "currentRatio": None,
                "quickRatio": None,
                "cashRatio": None,
                "tienMatVnd": None,
                "dataStatus": DATA_STATUS_EMPTY,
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
                "dataStatus": self._orgDataStatus(org),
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
            "sourceNote": self._sourceNote(current),
            "dataScreenId": "DATA006_A",
            "govScreenId": "GOV001_A",
            "cfoScreenId": "CFO001_A",
            "cfLockStatus": "UNLOCKED" if cf is None else cf["lockStatus"],
            "cfDayThapNhatTy": None if cf is None else cf["dayThapNhatTy"],
            "aparPctQuaHan": None if apar is None else apar["pctQuaHan"],
            "zScore": None if z["missing"] or z["z"] is None else z["z"],
            "zVung": None if z["missing"] else z["zone"],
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
            "dataStatus": self._orgDataStatus(org),
            "stubApp": self._orgDataStatus(org) != DATA_STATUS_REAL,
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

    # ── Chi tiết chỉ tiêu (Metric Detail Workspace) ──────────────────────
    def listMetricDefinitions(self) -> list[dict[str, Any]]:
        """Danh mục chỉ tiêu mà *Chi tiết chỉ tiêu* hỗ trợ (read-only).

        Nguồn: `func.dom.insight.metric_definitions.METRIC_DEFINITIONS` (SSOT) — không
        viết lại danh sách ở tầng app.
        """
        out: list[dict[str, Any]] = []
        for code, d in METRIC_DEFINITIONS.items():
            out.append(
                {
                    "code": d.code,
                    "label": d.label,
                    "pack": d.pack,
                    "field": d.field,
                    "unit": d.unit,
                    "scale": d.scale,
                    "displayUnit": d.display_unit,
                    "modelId": d.model_id,
                    "description": d.description,
                    "inputs": [
                        {"code": i.code, "label": i.label, "role": i.role, "unit": i.unit}
                        for i in d.inputs
                    ],
                    "steps": [
                        {
                            "expression": s.expression,
                            "resultField": s.result_field,
                            "note": s.note,
                        }
                        for s in d.steps
                    ],
                    "dependsOn": list(d.depends_on),
                }
            )
        return out

    def metricDetail(
        self,
        org_tax_id: str | None,
        metric_code: str | None,
        period_id: str | None = None,
    ) -> dict[str, Any]:
        """Dựng **một** hợp đồng đầy đủ cho màn *Chi tiết chỉ tiêu*.

        Trả về: giá trị + lịch sử + so sánh (kỳ trước / cùng kỳ năm trước) + dòng đầu
        vào + bước tính + dữ liệu nguồn (raw fact) + ma trận + đồ thị phụ thuộc +
        kiểm chứng phép tính + provenance mô hình.

        Nguyên tắc: **không** tự tính lại ở tầng này — mọi phép tính do
        `func.dom.insight.calculators` thực hiện, mọi so sánh do
        `func.dom.insight.period_compare` quyết định, mọi cấu trúc do
        `func.dom.insight.metric_detail` định nghĩa.
        """
        org = self.orgKey(org_tax_id)
        definition = get_metric_definition(metric_code)
        if definition is None:
            raise MetricDetailError(
                f"Chỉ tiêu {metric_code!r} không có định nghĩa trong registry",
                code="METRIC_NOT_SUPPORTED",
                status=404,
            )

        periods = self.orgMap(org)
        if not periods:
            raise MetricDetailError(
                "Chưa có dữ liệu cho đơn vị này",
                code="NO_DATA",
                status=404,
            )

        current = self._resolveDetailPeriod(periods, period_id)
        pack_values = self._packValues(current)
        value = self._metricValueFor(definition, pack_values)
        current_point = self._pointFor(definition, current, pack_values)

        # ── lịch sử (toàn bộ kỳ của đơn vị, sắp xếp theo trục thời gian) ──
        history: list[MetricPoint] = []
        points_by_period: dict[str, MetricPoint] = {}
        for f in sorted(periods.values(), key=lambda x: period_sort_key(x.period_id)):
            pv = self._packValues(f)
            point = self._pointFor(definition, f, pv)
            history.append(point)
            points_by_period[point.period_id] = point

        comparisons = build_comparisons(current_point, points_by_period)

        # ── dòng đầu vào + dữ liệu nguồn của kỳ đang xem ────────────────
        facts_by_code = {fact.internal_code: fact for fact in current.facts}
        inputs = build_inputs(definition, current.statements, facts_by_code)
        source_facts = tuple(
            fact.as_dict() for fact in sorted(current.facts, key=lambda x: x.internal_code)
        )

        # ── bước tính (giá trị do Domain tính sẵn) ──────────────────────
        steps = build_steps(definition, pack_values[definition.pack])

        # ── ma trận (dẫn xuất + nguồn) ──────────────────────────────────
        columns = [p.period_id for p in history]
        cell_lookup = self._matrixCells(definition, periods, columns)
        matrix = build_matrix(definition, columns, cell_lookup)

        # ── kiểm chứng phép tính ────────────────────────────────────────
        consistency = list(
            build_consistency(definition.pack, pack_values[definition.pack])
        )
        recompute = self._recomputeCheck(definition, current, value)
        consistency.append(recompute)

        warnings = self._detailWarnings(current, source_facts)

        detail = MetricDetail(
            identity=identity_of(definition),
            period_id=current.period_id,
            value=value,
            data_status=current.data_status,
            provenance_status=current.provenance_status,
            cert_status=_labelCert(current.cert_status),
            source=dict(current.source),
            history=build_history(history),
            comparisons=comparisons,
            inputs=inputs,
            steps=steps,
            source_facts=source_facts,
            matrix=matrix,
            dependencies=build_dependencies(definition),
            consistency=tuple(consistency),
            model=self._modelProvenance(definition, pack_values),
            warnings=tuple(warnings),
        )
        return detail.as_dict()

    # ── helpers cho metric detail ───────────────────────────────────────
    @staticmethod
    def _resolveDetailPeriod(
        periods: dict[str, PeriodFact], period_id: str | None
    ) -> PeriodFact:
        """Chọn kỳ đang xem — mặc định là kỳ **mới nhất theo trục thời gian** có số liệu."""
        if period_id:
            f = periods.get(period_id)
            if f is None:
                raise MetricDetailError(
                    f"Không có kỳ {period_id!r}",
                    code="PERIOD_NOT_FOUND",
                    status=404,
                )
            return f
        with_data = [f for f in periods.values() if f.statements]
        if not with_data:
            raise MetricDetailError(
                "Chưa có số liệu ở bất kỳ kỳ nào",
                code="NO_DATA",
                status=404,
            )
        return max(with_data, key=lambda x: period_sort_key(x.period_id))

    def _packValues(self, f: PeriodFact) -> dict[str, dict[str, MetricValue]]:
        """Giá trị trung gian của **cả 3 pack** cho 1 kỳ (để dựng ma trận + bước tính)."""
        cert = _labelCert(f.cert_status)
        d = self.dupont_calc.compute(f.period_id, f.statements, cert)
        r = self.roic_calc.compute(f.period_id, f.statements, _waccInput(), cert)
        z = self.zscore_calc.compute(f.period_id, f.statements, cert)
        return {
            "dupont": {
                "profitMargin": d.profit_margin,
                "assetTurnover": d.asset_turnover,
                "equityMultiplier": d.equity_multiplier,
                "roe": d.roe,
            },
            "roic": {
                "nopat": r.nopat,
                "investedCapital": r.invested_capital,
                "roicPct": r.roic,
                "spreadPct": r.spread,
                "eva": r.eva,
                "waccPct": r.wacc,
            },
            "zscore": {
                "x1": z.x1,
                "x2": z.x2,
                "x3": z.x3,
                "x4": z.x4,
                "x5": z.x5,
                "z": z.z,
            },
        }

    @staticmethod
    def _metricValueFor(
        definition: MetricDefinition, pack_values: dict[str, dict[str, MetricValue]]
    ) -> MetricValue:
        """Giá trị của **một** chỉ tiêu registry tại 1 kỳ (theo pack + khoá phẳng)."""
        mv = pack_values.get(definition.pack, {}).get(definition.field)
        if mv is None:
            return missing(REASON_MISSING_INPUT, MetricUnit.RATIO, scale=definition.scale)
        return mv

    def _pointFor(
        self,
        definition: MetricDefinition,
        f: PeriodFact,
        pack_values: dict[str, dict[str, MetricValue]],
    ) -> MetricPoint:
        """Một điểm lịch sử của chỉ tiêu tại 1 kỳ."""
        mv = self._metricValueFor(definition, pack_values)
        return MetricPoint(
            period_id=f.period_id,
            value=mv.value,
            status=mv.status.value,
            reason=mv.reason,
            unit=mv.unit.value,
            scale=mv.scale,
            data_status=f.data_status,
            provenance_status=f.provenance_status,
            source_id=(f.source or {}).get("sourceId"),
            cert_status=_labelCert(f.cert_status),
            grain=period_grain(f.period_id),
        )

    def _matrixCells(
        self,
        definition: MetricDefinition,
        periods: dict[str, PeriodFact],
        columns: list[str],
    ) -> dict[tuple[str, str], MatrixCell]:
        """Ô ma trận (dòng × kỳ): dòng chỉ tiêu lấy từ pack, dòng nguồn lấy từ statements."""
        derived_codes = (definition.code,) + tuple(definition.depends_on)
        source_codes = {spec.code: spec for spec in definition.inputs}
        lookup: dict[tuple[str, str], MatrixCell] = {}
        for column in columns:
            f = periods.get(column)
            pack_values = self._packValues(f) if f is not None else {}
            for code in derived_codes:
                dep = METRIC_DEFINITIONS.get(code)
                if dep is None:
                    continue
                mv = pack_values.get(dep.pack, {}).get(dep.field)
                lookup[(code, column)] = MatrixCell(
                    row_code=code,
                    column_id=column,
                    value=mv.value if mv is not None else None,
                    status=mv.status.value if mv is not None else "MISSING_INPUT",
                    reason=mv.reason if mv is not None else REASON_MISSING_INPUT,
                    data_status=f.data_status if f is not None else DATA_STATUS_EMPTY,
                    unit=dep.unit,
                    scale=dep.scale,
                    source_id=(f.source or {}).get("sourceId") if f is not None else None,
                )
            for code, spec in source_codes.items():
                raw = f.get(code) if f is not None else None
                lookup[(code, column)] = MatrixCell(
                    row_code=code,
                    column_id=column,
                    value=raw,
                    status="OK" if raw is not None else "MISSING_INPUT",
                    reason=None if raw is not None else REASON_MISSING_INPUT,
                    data_status=f.data_status if f is not None else DATA_STATUS_EMPTY,
                    unit=spec.unit,
                    scale=1.0,
                    source_id=(f.source or {}).get("sourceId") if f is not None else None,
                )
        return lookup

    def _recomputeCheck(
        self,
        definition: MetricDefinition,
        f: PeriodFact,
        value: MetricValue,
    ) -> Any:
        """Tái tính chỉ tiêu từ **raw fact** và so với giá trị đang phục vụ.

        Đây là bằng chứng mạnh nhất: nếu giá trị đã chuẩn hoá bị sửa sai ở tầng nào đó,
        tái tính từ dòng gốc sẽ lệch ⇒ `FAIL`.
        """
        if not f.facts:
            return make_consistency_check(
                "recompute-from-raw-facts",
                "Tái tính từ dòng số liệu gốc",
                None,
                value.value,
                "Kỳ không giữ dòng số liệu gốc — không kiểm chứng được.",
            )
        required = {spec.code for spec in definition.inputs}
        rebuilt: dict[str, float] = {}
        for fact in f.facts:
            if fact.internal_code not in required:
                continue
            val = fact.effective_value
            if val is not None:
                rebuilt[fact.internal_code] = val
        if not rebuilt or not required.issubset(set(rebuilt)):
            return make_consistency_check(
                "recompute-from-raw-facts",
                "Tái tính từ dòng số liệu gốc",
                None,
                value.value,
                "Kỳ không giữ đủ dòng nguồn gốc để tái tính — không kiểm chứng được.",
            )
        pack_values = self._packValues(PeriodFact(f.period_id, rebuilt, f.source))
        recomputed = self._metricValueFor(definition, pack_values)
        return make_consistency_check(
            "recompute-from-raw-facts",
            "Tái tính từ dòng số liệu gốc",
            recomputed.value,
            value.value,
            "Tái tính độc lập từ raw fact của chính kỳ đó rồi so với giá trị đang phục vụ.",
        )

    def _modelProvenance(
        self,
        definition: MetricDefinition,
        pack_values: dict[str, dict[str, MetricValue]],
    ) -> dict[str, Any]:
        """Provenance mô hình — lấy từ chính calculator (SSOT), không viết lại ở đây."""
        pack = definition.pack
        if pack == "dupont":
            prov = self.dupont_calc.compute("t", {}).provenance
        elif pack == "roic":
            prov = self.roic_calc.compute("t", {}, _waccInput()).provenance
        else:
            prov = self.zscore_calc.compute("t", {}).provenance
        out = {
            "modelId": prov.get("modelId"),
            "label": prov.get("label"),
            "formula": prov.get("formula"),
            "scope": prov.get("scope"),
            "source": prov.get("source"),
            "limitations": prov.get("limitations"),
        }
        for key in (
            "balanceConvention",
            "investedCapitalRule",
            "taxRule",
            "investedCapitalMethod",
            "taxRateSource",
            "effectiveTaxRate",
            "waccSource",
            "coefficients",
            "safeAbove",
            "distressBelow",
            "equityMeasure",
            "zoneSemantics",
            "steps",
        ):
            if key in prov:
                out[key] = prov[key]
        return out

    @staticmethod
    def _detailWarnings(
        f: PeriodFact, source_facts: tuple[Mapping[str, Any], ...]
    ) -> list[str]:
        """Cảnh báo trung thực — chỉ nêu điều **thực sự** thiếu."""
        warnings: list[str] = []
        source = f.source or {}
        source_id = source.get("sourceId")
        if f.provenance_status == PROVENANCE_STATUS_NONE:
            warnings.append(
                "Kỳ này chỉ còn giá trị đã chuẩn hoá — không giữ dòng số liệu gốc để truy vết."
            )
        if source_id and source_id != FIXTURE_SOURCE_ID and not f.has_filing_evidence:
            warnings.append(
                "Nguồn ngoài chưa kèm số báo cáo/ngày công bố ⇒ chưa xác minh được nguồn gốc."
            )
        if f.data_status == DATA_STATUS_PARTIAL and source_id == FIXTURE_SOURCE_ID:
            warnings.append("Kỳ thiếu pack chỉ tiêu bắt buộc — giá trị chỉ mang tính bộ phận.")
        if f.data_status == DATA_STATUS_FIXTURE:
            warnings.append("Dữ liệu demo/mô phỏng — không dùng để kết luận nghiệp vụ.")
        if not source_facts and f.statements:
            warnings.append("Chưa có dòng nguồn gốc cho kỳ này.")
        return warnings

    # ── math helpers (delegate tới domain calculators) ───────────────────
    def _toDupont(self, f: PeriodFact, statements: dict[str, float] | None = None) -> dict[str, Any]:
        res = self.dupont_calc.compute(
            f.period_id,
            statements if statements is not None else f.statements,
            _labelCert(f.cert_status),
        )
        out = {
            "periodId": res.period_id,
            "missing": res.missing,
            "profitMargin": _flat(res.profit_margin),
            "assetTurnover": _flat(res.asset_turnover),
            "equityMultiplier": _flat(res.equity_multiplier),
            "roe": _flat(res.roe),
            "certStatus": res.cert_status,
            "metrics": {
                "profitMargin": res.profit_margin.as_dict(),
                "assetTurnover": res.asset_turnover.as_dict(),
                "equityMultiplier": res.equity_multiplier.as_dict(),
                "roe": res.roe.as_dict(),
            },
            "provenance": res.provenance,
            "dataStatus": f.data_status,
            "source": f.source,
        }
        return out

    def _toZscore(self, f: PeriodFact, statements: dict[str, float] | None = None) -> dict[str, Any]:
        res = self.zscore_calc.compute(
            f.period_id,
            statements if statements is not None else f.statements,
            _labelCert(f.cert_status),
        )
        return {
            "periodId": res.period_id,
            "missing": res.missing,
            "x1": _flat(res.x1),
            "x2": _flat(res.x2),
            "x3": _flat(res.x3),
            "x4": _flat(res.x4),
            "x5": _flat(res.x5),
            "z": _flat(res.z),
            # `zone` = mã ổn định để frontend dịch; `vung` = nhãn tiếng Việt (contract cũ).
            "vung": ZONE_LABEL_VI.get(res.zone),
            "zone": res.zone,
            "certStatus": res.cert_status,
            "metrics": {
                "x1": res.x1.as_dict(),
                "x2": res.x2.as_dict(),
                "x3": res.x3.as_dict(),
                "x4": res.x4.as_dict(),
                "x5": res.x5.as_dict(),
                "z": res.z.as_dict(),
            },
            "provenance": res.provenance,
            "dataStatus": f.data_status,
            "source": f.source,
        }

    def _resolveIc(self, f: PeriodFact) -> float | None:
        """Tương thích ngược — trả về vốn đầu tư theo quy tắc Damodaran (ưu tiên nợ có trả lãi)."""
        mv, _method = self.roic_calc.resolve_invested_capital(f.statements)
        return mv.value

    def _toRoic(self, f: PeriodFact, statements: dict[str, float] | None = None) -> dict[str, Any]:
        wacc = _waccInput()
        res = self.roic_calc.compute(
            f.period_id,
            statements if statements is not None else f.statements,
            wacc,
            _labelCert(f.cert_status),
        )
        return {
            "periodId": res.period_id,
            "missing": res.missing,
            "nopat": _flat(res.nopat),
            "investedCapital": _flat(res.invested_capital),
            "roicPct": _flat(res.roic),
            "spreadPct": _flat(res.spread),
            "eva": _flat(res.eva),
            "waccPct": _flat(res.wacc),
            "certStatus": res.cert_status,
            "metrics": {
                "nopat": res.nopat.as_dict(),
                "investedCapital": res.invested_capital.as_dict(),
                "roicPct": res.roic.as_dict(),
                "spreadPct": res.spread.as_dict(),
                "eva": res.eva.as_dict(),
                "waccPct": res.wacc.as_dict(),
            },
            "provenance": res.provenance,
            "dataStatus": f.data_status,
            "source": f.source,
        }

    def _toLiquidity(self, f: PeriodFact) -> dict[str, Any]:
        res = self.liquidity_calc.compute(f.period_id, f.statements, _labelCert(f.cert_status))
        cash = f.get("TIEN")
        return {
            "periodId": res.period_id,
            "missing": res.missing,
            "currentRatio": _flat(res.current_ratio),
            "quickRatio": _flat(res.quick_ratio),
            "cashRatio": _flat(res.cash_ratio),
            "tienMatVnd": cash,
            "certStatus": res.cert_status,
            "metrics": {
                "currentRatio": res.current_ratio.as_dict(),
                "quickRatio": res.quick_ratio.as_dict(),
                "cashRatio": res.cash_ratio.as_dict(),
            },
            "provenance": res.provenance,
            "dataStatus": f.data_status,
            "stubApp": f.data_status != DATA_STATUS_REAL,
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
            "dataStatus": f.data_status,
            "source": f.source,
        }

    def _orgDataStatus(self, org: str) -> str:
        facts = list(self.orgMap(org).values())
        if not facts or all(not f.statements for f in facts):
            return DATA_STATUS_EMPTY
        if all(f.data_status == DATA_STATUS_REAL for f in facts if f.statements):
            return DATA_STATUS_REAL
        if any(f.data_status == DATA_STATUS_REAL for f in facts):
            return DATA_STATUS_PARTIAL
        return DATA_STATUS_FIXTURE

    def _sourceNote(self, f: PeriodFact) -> str:
        src = f.source or {}
        if src.get("sourceId") and src["sourceId"] != FIXTURE_SOURCE_ID:
            parts = [src.get("sourceLabel") or src.get("sourceId")]
            if src.get("filedAt"):
                parts.append(f"công bố {src['filedAt']}")
            if src.get("accountingStandard"):
                parts.append(src["accountingStandard"])
            return " · ".join(str(p) for p in parts if p)
        return "ROE từ InsightStore stub app (cùng nguồn CFO-01)"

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

    # ── explain cards ─────────────────────────────────────────────────────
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
            "provenance": d["provenance"],
            "dataStatus": f.data_status,
            "source": f.source,
            "stubApp": f.data_status != DATA_STATUS_REAL,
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
            "formula": "ROIC = NOPAT / IC · NOPAT = EBIT×(1−t), t = thuế hiệu dụng nếu có",
            "inputs": [
                {"code": "NOPAT", "label": "NOPAT", "value": r["nopat"]},
                {"code": "IC", "label": "Vốn đầu tư", "value": r["investedCapital"]},
                {"code": "ROIC", "label": "ROIC %", "value": r["roicPct"]},
            ],
            "note": "Quyết định: ROIC có vượt WACC không? Xem #233.",
            "provenance": r["provenance"],
            "dataStatus": r["dataStatus"],
            "source": r["source"],
            "stubApp": r["dataStatus"] != DATA_STATUS_REAL,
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
            "provenance": r["provenance"],
            "dataStatus": r["dataStatus"],
            "source": r["source"],
            "stubApp": r["dataStatus"] != DATA_STATUS_REAL,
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
            "note": "Số tiền tuyệt đối sau khi trừ chi phí vốn (WACC là tham số cấu hình).",
            "provenance": r["provenance"],
            "dataStatus": r["dataStatus"],
            "source": r["source"],
            "stubApp": r["dataStatus"] != DATA_STATUS_REAL,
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
                "provenance": liq["provenance"],
                "dataStatus": liq["dataStatus"],
                "stubApp": liq["stubApp"],
            }
        quick_method = (liq.get("metrics", {}).get("quickRatio", {}) or {}).get("method")
        return {
            "formulaCode": "#12",
            "title": "Quick ratio",
            "decisionLine": f"Thanh khoản nhanh — {f.period_id}",
            "formula": (
                "Quick = (TS_NHANH − Hàng tồn kho) / NO_NHANH"
                if quick_method == "quick-standard"
                else "Quick = (Tiền + Phải thu) / NO_NHANH"
            ),
            "inputs": [
                {"code": "TIEN", "label": "Tiền", "value": f.get("TIEN")},
                {"code": "AR", "label": "Phải thu", "value": f.get("AR")},
                {"code": "NO_NHANH", "label": "Nợ NH", "value": f.get("NO_NHANH")},
                {"code": "Quick", "label": "lần", "value": liq["quickRatio"]},
            ],
            "note": (
                "Biến thể: (Tiền + Phải thu) / Nợ NH — dùng khi thiếu dữ liệu hàng tồn kho."
                if quick_method == "quick-cash-plus-ar"
                else "Không gắn nhầm với Current #11."
            ),
            "provenance": liq["provenance"],
            "dataStatus": liq["dataStatus"],
            "stubApp": liq["stubApp"],
        }

    # ── seeds ────────────────────────────────────────────────────────────
    def seedDemo(self, org: str) -> None:
        m = self.orgMap(org)
        m["2024-Q3"] = PeriodFact("2024-Q3", {}, self._fixtureSource())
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
            self._fixtureSource(),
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
    def _fixtureSource() -> dict[str, Any]:
        return {
            "sourceId": FIXTURE_SOURCE_ID,
            "sourceLabel": "InsightStore demo seed (dữ liệu mô phỏng — KHÔNG phải dữ liệu thật)",
            "accountingStandard": "TT99 (giả lập)",
            "currency": "VND",
            "periodGrain": "Q",
            "valueBasis": "seed",
        }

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
            InsightService._fixtureSource(),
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
                {"invoiceId": "INV-AP-2026-165", "partner": "NCC Bao bì ABC", "dueDate": "2026-04-14",
                 "amountVnd": 9e9, "daysPastDue": 77, "bucketCode": "PD61_90"},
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
                fact = PeriodFact(
                    pid,
                    {k: float(v) for k, v in (ps.get("statements") or {}).items()},
                    ps.get("source") or {},
                    facts_from_payload(ps.get("facts")),
                )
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
                    "source": deepcopy(f.source),
                    # ⚠ Dòng số liệu gốc **phải** được giữ lại — nếu không, provenance
                    # (tag XBRL, accession, ngày công bố) mất sau mỗi lần restart
                    # ⇒ tab "Dữ liệu nguồn" sẽ báo sai là không có dòng gốc.
                    "facts": [fact.as_dict() for fact in f.facts],
                }
            if org in self.cf_by_org:
                org_snap["cf"] = deepcopy(self.cf_by_org[org])
            if org in self.covenant_by_org:
                org_snap["covenant"] = deepcopy(self.covenant_by_org[org])
            if org in self.apar_by_org:
                org_snap["apar"] = deepcopy(self.apar_by_org[org])
            snap["orgs"][org] = org_snap
        return snap


def _round1(v: float) -> float:
    return round(v * 10.0) / 10.0
