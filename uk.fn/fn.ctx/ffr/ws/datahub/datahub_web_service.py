"""ffr.ws.datahub — Ninja routers."""
from __future__ import annotations

from typing import Any

from ninja import Router

from application.web.fixtures import fixtureData
from func.app.insight import getInsight

router = Router(tags=["datahub"])


@router.get("/readiness")
def readiness(request):
    periods = getInsight().listPeriods(None)
    return {
        "asOf": "2026-06-30",
        "matrix": [
            {
                "periodId": p["periodId"],
                "bctc": p["readiness"],
                "bank": "Đủ" if p["dupontReady"] else "Thiếu",
                "arap": "Đủ",
                "drivers": "Nháp",
                "certStatus": p["certStatus"],
            }
            for p in periods
        ],
    }


@router.get("/sources")
def sources(request):
    return fixtureData("data-sources-connections") or {"sources": []}


@router.get("/field-maps")
def fieldMaps(request):
    return fixtureData("data-field-maps") or {"maps": []}


@router.get("/quality-thresholds")
def quality(request):
    return fixtureData("data-quality-thresholds") or {}


@router.get("/bank/recon-queue")
def reconQueue(request):
    return fixtureData("data-bank-recon-queue") or {"items": []}


def _importOk(kind: str, payload: dict | None) -> dict[str, Any]:
    n = 0
    if payload:
        n = len(payload.get("rows") or payload.get("periods") or payload.get("items") or [1])
    return {"ok": True, "kind": kind, "imported": n, "errors": []}


@router.post("/bctc/import")
def bctcImport(request, payload: dict = None):  # type: ignore[assignment]
    if payload and payload.get("periods"):
        return getInsight().importBulk(payload)
    return _importOk("bctc", payload)


@router.post("/bank/import")
def bankImport(request, payload: dict = None):  # type: ignore[assignment]
    return _importOk("bank", payload)


@router.post("/arap/import")
def arapImport(request, payload: dict = None):  # type: ignore[assignment]
    return _importOk("arap", payload)


@router.post("/drivers/import")
def driversImport(request, payload: dict = None):  # type: ignore[assignment]
    return _importOk("drivers", payload)


@router.post("/bulk/preview")
def bulkPreview(request, payload: dict = None):  # type: ignore[assignment]
    return {"ok": True, "preview": True, "rows": (payload or {}).get("rows", []), "warnings": []}


@router.post("/bulk/publish")
def bulkPublish(request, payload: dict = None):  # type: ignore[assignment]
    return {"ok": True, "published": True, "jobId": None}
