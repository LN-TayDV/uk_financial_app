"""func.ws.sbiz.SbizWebService — Ninja routers (WS owns routes), same shape as func.ws.insight.

All routes are POST-only, one path per action (no path shared between a read and a write) — the
FE's ajax() helper always sends POST regardless of the operation's semantics (see
insight_web_service.py precedent), so a GET/POST pair on the same path is unreachable from the FE.
Read endpoints take no required body (Ninja default-instance Pydantic param, or no body param at
all) so a bare POST with an empty/absent JSON body still resolves.
"""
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


class CategoryBody(Schema):
    id: str | None = None
    code: str | None = None
    label: str | None = None


class SupplierBody(Schema):
    id: str | None = None
    name: str | None = None
    paymentTerms: str | None = None
    leadTimeDays: float | None = None


class ChannelBody(Schema):
    id: str | None = None
    name: str | None = None
    type: str | None = None


class IdBody(Schema):
    id: str


def _mount(r: Router) -> None:
    @r.post("/business")
    def getBusiness(request):
        return getSbiz().getBusiness()

    @r.post("/business/save")
    def saveBusiness(request, body: BusinessBody = BusinessBody()):  # noqa: B008
        return getSbiz().saveBusiness(body.dict(exclude_none=True))

    @r.post("/materials")
    def listMaterials(request):
        return getSbiz().listMaterials()

    @r.post("/materials/save")
    def saveMaterial(request, body: MaterialBody = MaterialBody()):  # noqa: B008
        return getSbiz().saveMaterial(body.dict(exclude_none=True))

    @r.post("/materials/delete")
    def deleteMaterial(request, body: IdBody):
        return {"deleted": getSbiz().deleteMaterial(body.id)}

    @r.post("/units")
    def listUnits(request):
        return getSbiz().listUnits()

    @r.post("/units/save")
    def saveUnit(request, body: UnitBody = UnitBody()):  # noqa: B008
        return getSbiz().saveUnit(body.dict(exclude_none=True))

    @r.post("/units/delete")
    def deleteUnit(request, body: IdBody):
        return {"deleted": getSbiz().deleteUnit(body.id)}

    @r.post("/categories")
    def listCategories(request):
        return getSbiz().listCategories()

    @r.post("/categories/save")
    def saveCategory(request, body: CategoryBody = CategoryBody()):  # noqa: B008
        return getSbiz().saveCategory(body.dict(exclude_none=True))

    @r.post("/categories/delete")
    def deleteCategory(request, body: IdBody):
        return {"deleted": getSbiz().deleteCategory(body.id)}

    @r.post("/suppliers")
    def listSuppliers(request):
        return getSbiz().listSuppliers()

    @r.post("/suppliers/save")
    def saveSupplier(request, body: SupplierBody = SupplierBody()):  # noqa: B008
        return getSbiz().saveSupplier(body.dict(exclude_none=True))

    @r.post("/suppliers/delete")
    def deleteSupplier(request, body: IdBody):
        return {"deleted": getSbiz().deleteSupplier(body.id)}

    @r.post("/channels")
    def listChannels(request):
        return getSbiz().listChannels()

    @r.post("/channels/save")
    def saveChannel(request, body: ChannelBody = ChannelBody()):  # noqa: B008
        return getSbiz().saveChannel(body.dict(exclude_none=True))

    @r.post("/channels/delete")
    def deleteChannel(request, body: IdBody):
        return {"deleted": getSbiz().deleteChannel(body.id)}

    @r.post("/store/status")
    def storeStatus(request):
        return getSbiz().storeStatus()


_mount(router)
_mount(compat_router)
