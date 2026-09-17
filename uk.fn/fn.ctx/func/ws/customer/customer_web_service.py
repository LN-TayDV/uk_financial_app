"""func.ws.customer.CustomerWebService — Ninja routers for the canonical Customer store (T-025).

Same POST-only, one-path-per-action convention as func.ws.invoice/func.ws.sbiz.
"""
from __future__ import annotations

from ninja import Router, Schema
from ninja.errors import HttpError

from func.app.customer import CustomerValidationError, getCustomerStore

router = Router(tags=["customer"])
compat_router = Router(tags=["customer-compat"])


class CustomerCreateBody(Schema):
    name: str | None = None
    creditLimit: float | None = None
    paymentTermDays: int | None = None
    earlyPaymentDiscountPercent: float | None = None
    alertThresholdPercent: float | None = None


class CustomerUpdateBody(Schema):
    id: str
    name: str | None = None
    creditLimit: float | None = None
    paymentTermDays: int | None = None
    earlyPaymentDiscountPercent: float | None = None
    alertThresholdPercent: float | None = None


class IdBody(Schema):
    id: str


def _mount(r: Router) -> None:
    @r.post("/list")
    def listCustomers(request):
        return getCustomerStore().listCustomers()

    @r.post("/get")
    def getCustomer(request, body: IdBody):
        row = getCustomerStore().getCustomer(body.id)
        if row is None:
            raise HttpError(404, {"code": "CUSTOMER_NOT_FOUND", "message": f"customer not found: {body.id}"})
        return row

    @r.post("/save")
    def createCustomer(request, body: CustomerCreateBody = CustomerCreateBody()):  # noqa: B008
        try:
            return getCustomerStore().createCustomer(body.dict(exclude_none=True))
        except CustomerValidationError as ex:
            raise HttpError(400, {"code": "CUSTOMER_VALIDATION_ERROR", "message": str(ex)}) from ex

    @r.post("/update")
    def updateCustomer(request, body: CustomerUpdateBody):
        patch = body.dict(exclude_none=True)
        patch.pop("id", None)
        try:
            return getCustomerStore().updateCustomer(body.id, patch)
        except CustomerValidationError as ex:
            raise HttpError(400, {"code": "CUSTOMER_VALIDATION_ERROR", "message": str(ex)}) from ex

    @r.post("/delete")
    def deleteCustomer(request, body: IdBody):
        return {"deleted": getCustomerStore().deleteCustomer(body.id)}

    @r.post("/store/status")
    def storeStatus(request):
        return getCustomerStore().storeStatus()


_mount(router)
_mount(compat_router)
