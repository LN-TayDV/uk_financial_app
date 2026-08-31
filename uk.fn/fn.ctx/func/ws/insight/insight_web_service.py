"""
func.ws.insight.InsightWebService — Ninja routers (WS owns routes).
"""
from __future__ import annotations

from typing import Any

from ninja import Field, Router, Schema

from func.app.insight import getInsight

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


def _mount(r: Router) -> None:
    @r.post("/bctc/import")
    def bctcImport(request, body: ImportBody):
        return getInsight().importBulk(body.dict())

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

    @r.post("/store/status")
    def storeStatus(request, body: dict = None):  # type: ignore[assignment]
        return getInsight().storeStatus()

    @r.post("/store/reset")
    def storeReset(request, body: dict = None):  # type: ignore[assignment]
        return getInsight().resetStore()


_mount(router)
_mount(compat_router)
