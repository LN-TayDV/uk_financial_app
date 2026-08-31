"""func.ws.cfo — Ninja routers."""
from __future__ import annotations

from ninja import Router

from application.web.fixtures import fixtureData, putFixtureData
from func.app.insight import getInsight
from func.dom.formula.corporate_finance_formula_service import getService

router = Router(tags=["cfo"])

# Mock CF only when body omits cashFlows (GET / analytics smoke).
_MOCK_NPV_CASH_FLOWS = [-100.0, 40.0, 50.0, 60.0]


def _load(name: str):
    return fixtureData(name) or {}


def _save(name: str, payload: dict):
    doc = putFixtureData(name, payload)
    return doc.get("data", payload) if isinstance(doc, dict) else payload


@router.get("/wacc-params")
def getWacc(request):
    return _load("cfo-wacc-params")


@router.put("/wacc-params")
def putWacc(request, payload: dict):
    return _save("cfo-wacc-params", payload)


@router.get("/covenant-floors")
def getCov(request):
    return _load("cfo-covenant-floors")


@router.put("/covenant-floors")
def putCov(request, payload: dict):
    return _save("cfo-covenant-floors", payload)


@router.get("/facility-book")
def getFac(request):
    return _load("cfo-facility-book")


@router.put("/facility-book")
def putFac(request, payload: dict):
    return _save("cfo-facility-book", payload)


@router.get("/vb15-params")
def getVb15(request):
    return _load("cfo-vb15-params")


@router.put("/vb15-params")
def putVb15(request, payload: dict):
    return _save("cfo-vb15-params", payload)


@router.get("/analytics/dupont")
@router.post("/analytics/dupont")
def analyticsDupont(request, payload: dict = None):  # type: ignore[assignment]
    body = payload or {}
    return getInsight().dupontRange(body.get("orgTaxId"), body.get("from"), body.get("to"))


@router.get("/analytics/zscore")
@router.post("/analytics/zscore")
def analyticsZscore(request, payload: dict = None):  # type: ignore[assignment]
    body = payload or {}
    return getInsight().zscoreRange(body.get("orgTaxId"), body.get("from"), body.get("to"))


@router.get("/analytics/npv")
@router.post("/analytics/npv")
def analyticsNpv(request, payload: dict = None):  # type: ignore[assignment]
    body = payload or {}
    rate = body.get("rate", 0.1)
    raw = body.get("cashFlows")
    mock = raw is None or raw == []
    cfs = list(raw) if not mock else list(_MOCK_NPV_CASH_FLOWS)
    out = getService().evaluate(
        {
            "formulaNumber": 62,
            "params": {"rate": rate},
            "cashFlows": cfs,
        }
    )
    resp = {
        "value": out.get("value", out.get("result")),
        "rate": float(rate),
        "cashFlows": cfs,
        "formulaNumber": 62,
    }
    if mock:
        resp["mockCashFlows"] = True
    return resp


@router.get("/analytics/credit-room")
@router.post("/analytics/credit-room")
def analyticsCreditRoom(request, payload: dict = None):  # type: ignore[assignment]
    cov = getInsight().covenant(None)
    facility = _load("cfo-facility-book")
    limit = 500e9
    if isinstance(facility, dict):
        limit = float(facility.get("totalLimitVnd") or facility.get("limitVnd") or limit)
    used = limit * 0.62
    return {
        "limitVnd": limit,
        "usedVnd": used,
        "availableVnd": limit - used,
        "utilizationPct": 62.0,
        "dscr": cov["dscr"],
        "dscrHeadroomPct": cov["dscrHeadroomPct"],
    }


@router.get("/analytics/liquidity")
@router.post("/analytics/liquidity")
def analyticsLiquidity(request, payload: dict = None):  # type: ignore[assignment]
    return getInsight().liquidity((payload or {}).get("orgTaxId"))


@router.get("/analytics/covenant")
@router.post("/analytics/covenant")
def analyticsCovenant(request, payload: dict = None):  # type: ignore[assignment]
    return getInsight().covenant((payload or {}).get("orgTaxId"))


@router.get("/analytics/roic")
@router.post("/analytics/roic")
def analyticsRoic(request, payload: dict = None):  # type: ignore[assignment]
    body = payload or {}
    return getInsight().roicRange(body.get("orgTaxId"), body.get("from"), body.get("to"))
