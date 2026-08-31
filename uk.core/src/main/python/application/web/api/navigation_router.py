"""application.web.api.navigation_router — ProgramsManager / NavigationTreeBuilder WS."""
from __future__ import annotations

from ninja import Router

from application.web.navigation.navigation_tree_builder import NavigationTreeBuilder

router = Router(tags=["core"])


def _navPayload() -> dict:
    return NavigationTreeBuilder.build()


# Compat for config.api nav_compat
NAV_TREE = _navPayload()


@router.get("/healthz")
def healthz(request):
    return {"status": "ok"}


@router.get("/navigation/tree")
def navigationTree(request):
    return _navPayload()


@router.post("/navigation/tree")
def navigationTreePost(request):
    return _navPayload()
