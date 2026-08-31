"""func.ws.governance — Ninja routers."""
from __future__ import annotations

from ninja import Router, Schema

from func.app.insight import getInsight

router = Router(tags=["governance"])


class CertifyIn(Schema):
    orgTaxId: str | None = None
    periodIds: list[str] = []
    actor: str | None = "user"


class ReopenIn(Schema):
    orgTaxId: str | None = None
    periodId: str
    actor: str | None = "user"
    note: str | None = None


@router.post("/certification/certify")
def certify(request, body: CertifyIn):
    return getInsight().certify(body.dict())


@router.post("/certification/reopen")
def reopen(request, body: ReopenIn):
    return getInsight().reopen(body.dict())
