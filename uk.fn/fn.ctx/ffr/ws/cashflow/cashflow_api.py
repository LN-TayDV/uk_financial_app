"""ffr.ws.cashflow — Ninja routers (owned by WS layer)."""
from __future__ import annotations

import json
from typing import Any

from ninja import Router

from application.web.fixtures import fixtureData, putFixtureData
from ffr.ws.account.account_web_service import AccountWebService
from ffr.ws.cashflow.cashflow_web_service import (
    actualDtoFromPayload,
    forecastDtoFromPayload,
    getCashflowWebService,
    seriesRequestFromPayload,
    settingDtoFromPayload,
)
from fml.app.insight import getInsight


def _jsonBody(request) -> dict[str, Any]:
    raw = request.body or b"{}"
    if not raw.strip():
        return {}
    data = json.loads(raw.decode("utf-8"))
    return data if isinstance(data, dict) else {}


router = Router(tags=["cashflow"])
compat_router = Router(tags=["cashflow-compat"])

_POSITIONS: list[dict[str, Any]] = [
    {"bankCode": "VCB", "accountNo": "***1234", "currency": "VND", "balanceTy": 8.2, "asOf": "2026-06-30"},
    {"bankCode": "TCB", "accountNo": "***5678", "currency": "VND", "balanceTy": 4.1, "asOf": "2026-06-30"},
    {"bankCode": "VCB", "accountNo": "***9012", "currency": "USD", "balanceTy": 1.5, "asOf": "2026-06-30"},
]
_FORECAST_WEEKS: list[dict[str, Any]] = []
_SCENARIOS: list[dict[str, Any]] = []


def _ensureWeeks() -> list[dict[str, Any]]:
    global _FORECAST_WEEKS
    if not _FORECAST_WEEKS:
        cf = getInsight().cfForecast(None)
        _FORECAST_WEEKS = list(cf.get("weeks") or [])
    return _FORECAST_WEEKS


@router.get("/bank-links")
def getBankLinks(request):
    return fixtureData("cf-bank-links") or {}


@router.put("/bank-links")
def putBankLinks(request, payload: dict):
    doc = putFixtureData("cf-bank-links", payload)
    return doc.get("data", payload) if isinstance(doc, dict) else payload


@router.get("/fx-policy")
def getFx(request):
    return fixtureData("cf-fx-policy") or {}


@router.put("/fx-policy")
def putFx(request, payload: dict):
    doc = putFixtureData("cf-fx-policy", payload)
    return doc.get("data", payload) if isinstance(doc, dict) else payload


@router.get("/baselines/min-cash")
def getMinCash(request):
    return fixtureData("cf-baselines-min-cash") or {}


@router.post("/scenarios")
def postScenarios(request, payload: dict = None):  # type: ignore[assignment]
    sample = fixtureData("cf-scenarios-post") or {"id": "SCN-1", "name": "Base"}
    entry = payload or sample
    _SCENARIOS.append(entry)
    return entry


@router.get("/positions")
def getPositions(request):
    return {"asOf": "2026-06-30", "positions": _POSITIONS, "totalTy": sum(p["balanceTy"] for p in _POSITIONS)}


@router.post("/positions")
def postPositions(request, payload: dict):
    _POSITIONS.clear()
    _POSITIONS.extend(payload.get("positions") or [])
    return {"ok": True, "count": len(_POSITIONS)}


@router.get("/forecast/weeks")
def getForecastWeeks(request):
    return {"weeks": _ensureWeeks(), "lockStatus": getInsight().cfForecast(None)["lockStatus"]}


@router.get("/statement")
def getStatement(request):
    """ACC-001: GET /api/v1/cf/statement?period=2026-Q3&accountId=ABC-COMPANY.

    Trả về cash flow statement (KPI, movements, cumulative balance, breach date).
    """
    period = request.GET.get("period", "2026-Q3")
    account_id = request.GET.get("accountId", "ABC-COMPANY")
    return getCashflowWebService().findStatement(period, account_id)


@compat_router.post("/statement")
def compatGetStatement(request):
    """ACC-001 compat: POST /webapi/ctx/ffr/cashflow/statement.

    Body: {"period": "2026-Q3", "accountId": "ABC-COMPANY"}
    Trả về cash flow statement (KPI, movements, cumulative balance, breach date).
    """
    data = _jsonBody(request)
    period = str(data.get("period") or "2026-Q3")
    account_id = str(data.get("accountId") or "ABC-COMPANY")
    return getCashflowWebService().findStatement(period, account_id)


@router.post("/forecast/weeks")
def postForecastWeeks(request, payload: dict):
    global _FORECAST_WEEKS
    _FORECAST_WEEKS = list(payload.get("weeks") or [])
    return {"ok": True, "count": len(_FORECAST_WEEKS)}


@compat_router.post("/actual")
def compatActualFind(request):
    data = _jsonBody(request)
    period = str(data.get("period") or request.GET.get("period") or "2026/06")
    return getCashflowWebService().findActual(period).toWire()


@compat_router.post("/actual/save")
def compatActualSave(request):
    dto = actualDtoFromPayload(_jsonBody(request))
    getCashflowWebService().saveActual(dto)
    return getCashflowWebService().findActual(dto.period).toWire()


@compat_router.post("/forecast")
def compatForecastFind(request):
    data = _jsonBody(request)
    period = str(data.get("period") or request.GET.get("period") or "2026/06")
    mode = str(data.get("mode") or request.GET.get("mode") or "WEEKLY_13")
    return getCashflowWebService().findForecast(period, mode).toWire()


@compat_router.post("/forecast/save")
def compatForecastSave(request):
    dto = forecastDtoFromPayload(_jsonBody(request))
    getCashflowWebService().saveForecast(dto)
    return getCashflowWebService().findForecast(dto.period, dto.mode).toWire()


@compat_router.post("/setting")
def compatSettingFind(request):
    return getCashflowWebService().findSetting().toWire()


@compat_router.post("/setting/save")
def compatSettingSave(request):
    dto = settingDtoFromPayload(_jsonBody(request))
    getCashflowWebService().saveSetting(dto)
    return getCashflowWebService().findSetting().toWire()


@compat_router.post("/series")
def compatSeries(request):
    req = seriesRequestFromPayload(_jsonBody(request))
    return getCashflowWebService().findSeries(req).toWire()


# ============ Account endpoints (ACC-002) ============
_account_service = AccountWebService()


@router.get("/accounts/{account_id}")
def getAccount(request, account_id: str):
    """ACC-002: GET /api/v1/cf/accounts/{account_id}.

    Trả về account summary (balance card data).
    """
    return _account_service.findById(account_id)


@compat_router.post("/accounts/{account_id}")
def compatGetAccount(request, account_id: str):
    """ACC-002 compat: POST /webapi/ctx/ffr/cashflow/accounts/{account_id}.

    Trả về account summary (balance card data).
    """
    return _account_service.findById(account_id)


@router.get("/accounts/{account_id}/transactions")
def getAccountTransactions(request, account_id: str):
    """ACC-002: GET /api/v1/cf/accounts/{account_id}/transactions.

    Trả về danh sách giao dịch của account.
    Query params: tab (ALL/DEPOSIT/WITHDRAW/HISTORY), page, pageSize, sortBy, sortOrder.
    """
    tab = request.GET.get("tab", "ALL")
    return _account_service.findTransactions(account_id, tab)


@compat_router.post("/accounts/{account_id}/transactions")
def compatGetAccountTransactions(request, account_id: str):
    """ACC-002 compat: POST /webapi/ctx/ffr/cashflow/accounts/{account_id}/transactions.

    Body: {"tab": "ALL"}
    Trả về danh sách giao dịch của account.
    """
    data = _jsonBody(request)
    tab = str(data.get("tab") or "ALL")
    return _account_service.findTransactions(account_id, tab)
