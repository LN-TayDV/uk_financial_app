"""ffr.ws.b03_report — Ninja API endpoints for CAS-003 B03 Report.

Thin facade over B03ReportApplicationService. No business logic here.
"""

from __future__ import annotations

from typing import Any

from ninja import Router
from ninja.responses import Response

from ffr.app.b03_report.application_service import B03ReportApplicationService
from ffr.dom.b03_report.b03_report import (
    B03ExportQuery,
    B03GenerateCommand,
    B03ImportCommand,
    B03Query,
    B03RangeQuery,
)
from ffr.infra.b03_report.in_memory_b03_report_repository import InMemoryB03ReportRepository

router = Router(tags=["b03-report"])

_repo = InMemoryB03ReportRepository()
_service = B03ReportApplicationService(_repo)


@router.get("/cf/b03")
def get_filing(
    request,
    period_id: str,
    method: str = "DIRECT",
) -> dict[str, Any]:
    """GET /api/cf/b03?periodId=&method= → B03FilingDTO."""
    query = B03Query(period_id=period_id, method=method)
    result = _service.get_filing(query)
    if result is None:
        return {"error": "B03 not found"}
    return result.to_dict()


@router.get("/cf/b03/range")
def get_range(
    request,
    to_year: int,
    years: int = 5,
    method: str = "DIRECT",
) -> dict[str, Any]:
    """GET /api/cf/b03/range?toYear=&years=&method= → B03RangeDTO."""
    query = B03RangeQuery(to_year=to_year, years=years, method=method)
    result = _service.get_range(query)
    if result is None:
        return {"error": "B03 range not found"}
    return result.to_dict()


@router.post("/cf/b03/generate")
def generate_report(request, payload: dict[str, Any]) -> dict[str, Any]:
    """POST /api/cf/b03/generate → B03GenerateResult."""
    cmd = B03GenerateCommand(
        period_id=payload["periodId"],
        method=payload["method"],
    )
    result = _service.generate(cmd)
    return result.to_dict()


@router.post("/cf/b03/import")
def import_b03(request, payload: dict[str, Any]) -> dict[str, Any]:
    """POST /api/cf/b03/import → {ok: true}."""
    cmd = B03ImportCommand(
        period_id=payload["periodId"],
        rows=payload["rows"],  # Already in correct format from FE
        source=payload.get("source", "MANUAL"),
    )
    _service.import_b03(cmd)
    return {"ok": True}


@router.get("/cf/b03/export/pdf")
def export_pdf(request, period_id: str) -> Response:
    """GET /api/cf/b03/export/pdf?periodId= → PDF file download."""
    query = B03ExportQuery(period_id=period_id)
    pdf_bytes = _service.export_pdf(query)
    return Response(
        pdf_bytes,
        media_type="application/pdf",
        headers={"Content-Disposition": f'attachment; filename="B03_{period_id}.pdf"'},
    )


@router.get("/cf/b03/cross-check")
def cross_check(request, period_id: str) -> dict[str, Any]:
    """GET /api/cf/b03/cross-check?periodId= → CrossCheckResult."""
    result = _service.cross_check(period_id)
    return result.to_dict()