"""func.ws.invoice.InvoiceWebService — Ninja routers for the canonical Invoice store (T-020).

Same POST-only, one-path-per-action convention as func.ws.sbiz (the FE's ajax() helper always sends
POST regardless of read/write semantics, so a GET/POST pair on one path is unreachable from the FE).

Scope: persistence CRUD only. No transaction-capture UI, no AR Aging wiring, no alert/notification
changes — those are T-021/T-022/T-023, explicitly out of scope for this router.
"""
from __future__ import annotations

from ninja import Router, Schema
from ninja.errors import HttpError

from func.app.invoice import InvoiceValidationError, getInvoiceStore

router = Router(tags=["invoice"])
compat_router = Router(tags=["invoice-compat"])


class InvoiceCreateBody(Schema):
    customerName: str | None = None
    issueDate: str | None = None
    dueDate: str | None = None
    amount: float | None = None
    currency: str | None = None
    status: str | None = None


class InvoiceUpdateBody(Schema):
    id: str
    customerName: str | None = None
    issueDate: str | None = None
    dueDate: str | None = None
    amount: float | None = None
    currency: str | None = None
    status: str | None = None


class IdBody(Schema):
    id: str


def _mount(r: Router) -> None:
    @r.post("/list")
    def listInvoices(request):
        return getInvoiceStore().listInvoices()

    @r.post("/get")
    def getInvoice(request, body: IdBody):
        row = getInvoiceStore().getInvoice(body.id)
        if row is None:
            raise HttpError(404, {"code": "INVOICE_NOT_FOUND", "message": f"invoice not found: {body.id}"})
        return row

    @r.post("/save")
    def createInvoice(request, body: InvoiceCreateBody = InvoiceCreateBody()):  # noqa: B008
        try:
            return getInvoiceStore().createInvoice(body.dict(exclude_none=True))
        except InvoiceValidationError as ex:
            raise HttpError(400, {"code": "INVOICE_VALIDATION_ERROR", "message": str(ex)}) from ex

    @r.post("/update")
    def updateInvoice(request, body: InvoiceUpdateBody):
        patch = body.dict(exclude_none=True)
        patch.pop("id", None)
        try:
            return getInvoiceStore().updateInvoice(body.id, patch)
        except InvoiceValidationError as ex:
            raise HttpError(400, {"code": "INVOICE_VALIDATION_ERROR", "message": str(ex)}) from ex

    @r.post("/delete")
    def deleteInvoice(request, body: IdBody):
        return {"deleted": getInvoiceStore().deleteInvoice(body.id)}

    @r.post("/store/status")
    def storeStatus(request):
        return getInvoiceStore().storeStatus()


_mount(router)
_mount(compat_router)
