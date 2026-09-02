"""func.ws.sbiz.SbizWebService — Ninja routers (WS owns routes), same shape as func.ws.insight."""
from __future__ import annotations

from ninja import Router, Schema

from func.app.sbiz import getSbiz

router = Router(tags=["sbiz"])
compat_router = Router(tags=["sbiz-compat"])


class BusinessBody(Schema):
    name: str | None = None
    type: str | None = None
    currency: str | None = None
    openedDate: str | None = None


class MaterialBody(Schema):
    id: str | None = None
    name: str | None = None
    unitCode: str | None = None
    unitCost: float | None = None
    supplier: str | None = None
    active: bool | None = None


class UnitBody(Schema):
    id: str | None = None
    code: str | None = None
    label: str | None = None
    category: str | None = None
    factorToBase: float | None = None


class IdBody(Schema):
    id: str


def _mount(r: Router) -> None:
    @r.get("/business")
    def getBusiness(request):
        return getSbiz().getBusiness()

    @r.post("/business")
    def saveBusiness(request, body: BusinessBody):
        return getSbiz().saveBusiness(body.dict(exclude_none=True))

    @r.get("/materials")
    def listMaterials(request):
        return getSbiz().listMaterials()

    @r.post("/materials")
    def saveMaterial(request, body: MaterialBody):
        return getSbiz().saveMaterial(body.dict(exclude_none=True))

    @r.post("/materials/delete")
    def deleteMaterial(request, body: IdBody):
        return {"deleted": getSbiz().deleteMaterial(body.id)}

    @r.get("/units")
    def listUnits(request):
        return getSbiz().listUnits()

    @r.post("/units")
    def saveUnit(request, body: UnitBody):
        return getSbiz().saveUnit(body.dict(exclude_none=True))

    @r.post("/units/delete")
    def deleteUnit(request, body: IdBody):
        return {"deleted": getSbiz().deleteUnit(body.id)}

    @r.get("/store/status")
    def storeStatus(request):
        return getSbiz().storeStatus()


_mount(router)
_mount(compat_router)
