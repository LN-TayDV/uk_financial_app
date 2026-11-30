"""Ninja router (thin facade) for SYS screens."""
from __future__ import annotations

from ninja import Router

router = Router()


@router.get("/configs")
def list_configs(request):
    return []


@router.put("/configs/{code}")
def update_config(request, code: str, payload: dict):
    return {"code": code, **payload}
