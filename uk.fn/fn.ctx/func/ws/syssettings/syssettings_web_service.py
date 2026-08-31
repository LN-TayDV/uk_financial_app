"""func.ws.syssettings — Ninja routers."""
from __future__ import annotations

import json
from typing import Any

from ninja import Router

from application.web.fixtures import fixtureData, putFixtureData

router = Router(tags=["sys"])


def _load(name: str) -> Any:
    return fixtureData(name) or {}


def _save(name: str, payload: dict[str, Any]) -> Any:
    doc = putFixtureData(name, payload)
    if isinstance(doc, dict) and "data" in doc:
        return doc["data"]
    return payload


def _jsonBody(request) -> dict[str, Any]:
    raw = request.body or b"{}"
    if not raw:
        return {}
    data = json.loads(raw.decode("utf-8"))
    return data if isinstance(data, dict) else {"value": data}


@router.get("/enterprise")
def getEnterprise(request):
    return _load("sys-enterprise-profile")


@router.put("/enterprise")
def putEnterprise(request):
    return _save("sys-enterprise-profile", _jsonBody(request))


@router.get("/tax")
def getTax(request):
    return _load("sys-tax-params")


@router.put("/tax")
def putTax(request):
    return _save("sys-tax-params", _jsonBody(request))


@router.get("/coa-defaults")
def getCoa(request):
    return _load("sys-coa-defaults")


@router.put("/coa-defaults")
def putCoa(request):
    return _save("sys-coa-defaults", _jsonBody(request))


@router.get("/rbac")
def getRbac(request):
    return _load("sys-rbac")


@router.put("/rbac")
def putRbac(request):
    return _save("sys-rbac", _jsonBody(request))


@router.get("/period")
def getPeriod(request):
    return _load("sys-period")


@router.put("/period")
def putPeriod(request):
    return _save("sys-period", _jsonBody(request))


@router.get("/locale")
def getLocale(request):
    return _load("sys-locale")


@router.put("/locale")
def putLocale(request):
    return _save("sys-locale", _jsonBody(request))
