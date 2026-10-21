"""
func.ws.insight.InsightWebService — Ninja routers (WS owns routes).

Hợp đồng nguồn dữ liệu
----------------------
`POST /bctc/import` nhận **hai** dạng payload:

1. **Payload kỳ** (cũ): ``{"periods": [{periodId, statements, source?}]}`` — dữ liệu do
   frontend/ETL gửi lên.
2. **Payload nguồn** (mới): ``{"source": {"sourceId": "SEC_EDGAR_XBRL", "cik": "…"}}`` —
   server tự tải dữ liệu thật từ nguồn ngoài, chuẩn hoá về internal code rồi import
   qua **đúng** đường ``importBulk``. Không tạo API riêng cho từng nhà cung cấp.

Cả hai đều trả về ``dataStatus`` + ``sources`` để UI biết dữ liệu đang phục vụ là
**thật** (``real``) hay **demo** (``fixture``).
"""
from __future__ import annotations

from typing import Any

from ninja import Field, Router, Schema
from ninja.errors import HttpError

from func.app.insight import getInsight
from func.app.insight.insight_app_service import MetricDetailError
from func.app.insight.sources.registry import (
    SourceFetchError,
    build_source_payload,
    list_sources,
)

router = Router(tags=["insight"])
compat_router = Router(tags=["insight-compat"])


class OrgBody(Schema):
    orgTaxId: str | None = None


class RangeBody(Schema):
    orgTaxId: str | None = None
    from_period: str | None = Field(None, alias="from")
    to: str | None = None


class ImportBody(Schema):
    orgTaxId: str | None = None
    schemaVersion: str | None = None
    overwriteDraft: bool | None = True
    periods: list[dict[str, Any]] = []
    #: Khối mô tả nguồn dữ liệu ngoài (vd ``SEC_EDGAR_XBRL``). Khi có — server tự tải
    #: và chuẩn hoá dữ liệu thật trước khi import.
    source: dict[str, Any] | None = None


class CertifyBody(Schema):
    orgTaxId: str | None = None
    periodIds: list[str] = []
    actor: str | None = "user"


class ReopenBody(Schema):
    orgTaxId: str | None = None
    periodId: str
    actor: str | None = "user"
    note: str | None = None


class CfLockBody(Schema):
    orgTaxId: str | None = None
    locked: bool = False


class ExplainBody(Schema):
    orgTaxId: str | None = None
    formulaCode: str | None = "30"
    periodId: str | None = None


class MetricDetailBody(Schema):
    orgTaxId: str | None = None
    #: Mã chỉ tiêu theo registry (`#30` · `#234` · `#233` · `#141` · `#257` · `#30.1` …).
    metricCode: str | None = "30"
    #: Kỳ đang xem — bỏ trống ⇒ kỳ mới nhất theo trục thời gian.
    periodId: str | None = None


def _mount(r: Router) -> None:
    @r.post("/bctc/import")
    def bctcImport(request, body: ImportBody):
        payload = body.dict()
        source = payload.get("source")
        if not source:
            return getInsight().importBulk(payload)

        # ── Payload nguồn: tải dữ liệu thật → chuẩn hoá → import ────────
        try:
            fetched = build_source_payload(source)
        except SourceFetchError as ex:
            raise HttpError(400, {"code": ex.code, "message": str(ex)}) from ex
        except Exception as ex:  # noqa: BLE001 — lỗi mạng/upstream không dự đoán được
            raise HttpError(
                502, {"code": "SOURCE_UPSTREAM_ERROR", "message": str(ex)}
            ) from ex

        periods = fetched.periods
        if not periods:
            raise HttpError(
                422,
                {
                    "code": "SOURCE_NO_DATA",
                    "message": f"Nguồn {fetched.source_id} không trả về kỳ nào dùng được",
                    "warnings": fetched.warnings,
                },
            )

        result = getInsight().importBulk(
            {
                "orgTaxId": payload.get("orgTaxId"),
                "overwriteDraft": payload.get("overwriteDraft", True),
                "periods": periods,
            }
        )
        result["source"] = fetched.source_meta
        result["entityName"] = fetched.entity_name
        result["entityRef"] = fetched.entity_ref
        result["warnings"] = fetched.warnings
        result["unmappedCodes"] = fetched.unmapped_codes
        return result

    @r.get("/sources")
    def sources(request):
        """Danh mục nguồn dữ liệu ngoài mà backend hỗ trợ (kèm provenance + tham số)."""
        return list_sources()

    @r.post("/bctc/import-demo")
    def bctcImportDemo(request, body: OrgBody = OrgBody()):  # noqa: B008
        return getInsight().importDemoPack(body.orgTaxId)

    @r.post("/periods")
    def periods(request, body: OrgBody = OrgBody()):  # noqa: B008
        return getInsight().listPeriods(body.orgTaxId)

    @r.post("/certify")
    def certify(request, body: CertifyBody):
        return getInsight().certify(body.dict())

    @r.post("/reopen")
    def reopen(request, body: ReopenBody):
        return getInsight().reopen(body.dict())

    @r.post("/dupont")
    def dupont(request, body: RangeBody = RangeBody()):  # noqa: B008
        return getInsight().dupontRange(body.orgTaxId, body.from_period, body.to)

    @r.post("/home-pulse")
    def homePulse(request, body: OrgBody = OrgBody()):  # noqa: B008
        return getInsight().homePulse(body.orgTaxId)

    @r.post("/cf/forecast")
    def cfForecast(request, body: OrgBody = OrgBody()):  # noqa: B008
        return getInsight().cfForecast(body.orgTaxId)

    @r.post("/cf/lock")
    def cfLock(request, body: CfLockBody):
        return getInsight().cfLock(body.dict())

    @r.post("/apar/aging")
    def aparAging(request, body: OrgBody = OrgBody()):  # noqa: B008
        return getInsight().aparAging(body.orgTaxId)

    @r.post("/zscore")
    def zscore(request, body: RangeBody = RangeBody()):  # noqa: B008
        return getInsight().zscoreRange(body.orgTaxId, body.from_period, body.to)

    @r.post("/covenant")
    def covenant(request, body: OrgBody = OrgBody()):  # noqa: B008
        return getInsight().covenant(body.orgTaxId)

    @r.post("/liquidity")
    def liquidity(request, body: OrgBody = OrgBody()):  # noqa: B008
        return getInsight().liquidity(body.orgTaxId)

    @r.post("/roic")
    def roic(request, body: RangeBody = RangeBody()):  # noqa: B008
        return getInsight().roicRange(body.orgTaxId, body.from_period, body.to)

    @r.post("/explain")
    def explain(request, body: ExplainBody = ExplainBody()):  # noqa: B008
        return getInsight().explain(body.orgTaxId, body.formulaCode, body.periodId)

    @r.get("/metrics")
    def metrics(request):
        """Danh mục chỉ tiêu mà *Chi tiết chỉ tiêu* hỗ trợ (read-only)."""
        return getInsight().listMetricDefinitions()

    @r.post("/metric-detail")
    def metricDetail(request, body: MetricDetailBody = MetricDetailBody()):  # noqa: B008
        """Hợp đồng **một** cho màn *Chi tiết chỉ tiêu* (dùng chung 8 màn TSX).

        Trả về: giá trị + lịch sử + so sánh + dòng đầu vào + bước tính + dữ liệu nguồn
        + ma trận + phụ thuộc + kiểm chứng phép tính + provenance mô hình.
        """
        try:
            return getInsight().metricDetail(
                body.orgTaxId, body.metricCode, body.periodId
            )
        except MetricDetailError as ex:
            raise HttpError(ex.status, {"code": ex.code, "message": str(ex)}) from ex

    @r.post("/store/status")
    def storeStatus(request, body: dict = None):  # type: ignore[assignment]
        return getInsight().storeStatus()

    @r.post("/store/reset")
    def storeReset(request, body: dict = None):  # type: ignore[assignment]
        return getInsight().resetStore()


_mount(router)
_mount(compat_router)
