"""ffr.ws.apar — Ninja routers."""
from __future__ import annotations

from ninja import Router

from application.web.fixtures import fixtureData, putFixtureData
from func.app.insight import getInsight

router = Router(tags=["apar"])


@router.get("/aging")
def aging(request):
    return getInsight().aparAging(None)


@router.get("/credit-limits/baselines")
def creditBaselines(request):
    return fixtureData("apar-credit-limits-baselines") or {"items": []}


@router.put("/credit-limits/{limit_id}")
def putCreditLimit(request, limit_id: str, payload: dict):
    sample = fixtureData("apar-credit-limits-put") or {}
    merged = {**(sample if isinstance(sample, dict) else {}), **payload, "id": limit_id}
    putFixtureData(f"apar-credit-limits-{limit_id}", merged)
    return merged
