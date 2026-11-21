"""fml.ws.dat.readiness_api — Ninja routers cho DAT-001 (Readiness Matrix)."""
from __future__ import annotations

from typing import Any

from ninja import Router

from fml.ws.dat.readiness_web_service import ReadinessWebService

router = Router(tags=["dat-readiness"])
compat_router = Router(tags=["dat-readiness-compat"])

_readiness_service = ReadinessWebService()


@router.get("/readiness/matrix")
def get_readiness_matrix(request, period_id: str = "2026-Q2"):
    """DAT-001: GET /api/v1/data/readiness/matrix?periodId=2026-Q2.

    Trả về ma trận sẵn sàng pack × nguồn cho kỳ phân tích.
    """
    return _readiness_service.find_matrix(period_id)


@router.get("/readiness/history")
def get_readiness_history(request, from_period: str | None = None, to_period: str | None = None):
    """DAT-001: GET /api/v1/data/readiness/history?from=&to=&grain=Q.

    Trả về lịch sử sẵn sàng dữ liệu theo dải kỳ.
    """
    return _readiness_service.get_history(from_period, to_period)


@router.post("/readiness/refresh")
def post_refresh_matrix(request):
    """DAT-001: POST /api/v1/data/readiness/refresh.

    Làm mới ma trận sẵn sàng (re-validate).
    """
    import json

    raw = request.body or b"{}"
    data = json.loads(raw.decode("utf-8")) if raw.strip() else {}
    period_id = str(data.get("period_id") or "2026-Q2")
    return _readiness_service.find_matrix(period_id)


@router.post("/publish-draft")
def post_publish_draft(request):
    """DAT-001: POST /api/v1/data/publish-draft?periodId=.

    Xuất bản nháp kỳ (BR-DAT001-006: disabled nếu có ô LOI).
    """
    period_id = request.GET.get("period_id", "2026-Q2")
    return _readiness_service.publish_draft(period_id)


# --- Compat endpoints (POST body style, g AngularFE cũ) ---


@compat_router.post("/readiness/matrix")
def compat_get_readiness_matrix(request):
    """DAT-001 compat: POST /webapi/ctx/fml/dat/readiness/matrix.

    Body: {"period_id": "2026-Q2"}
    """
    import json

    raw = request.body or b"{}"
    data = json.loads(raw.decode("utf-8")) if raw.strip() else {}
    period_id = str(data.get("period_id") or "2026-Q2")
    return _readiness_service.find_matrix(period_id)


@compat_router.post("/publish-draft")
def compat_post_publish_draft(request):
    """DAT-001 compat: POST /webapi/ctx/fml/dat/publish-draft.

    Body: {"period_id": "2026-Q2"}
    """
    import json

    raw = request.body or b"{}"
    data = json.loads(raw.decode("utf-8")) if raw.strip() else {}
    period_id = str(data.get("period_id") or "2026-Q2")
    return _readiness_service.publish_draft(period_id)