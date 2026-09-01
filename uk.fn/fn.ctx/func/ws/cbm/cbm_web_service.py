"""func.ws.cbm — Ninja routers (CBM runtime bundles + series)."""
from __future__ import annotations

import io
import json
from pathlib import Path
from typing import Any

from ninja import File, Router, Schema
from ninja.files import UploadedFile

router = Router(tags=["cbm"])


def _findRepoRoot() -> Path:
    """Monorepo root = dir containing both uk.core/ and uk.fn/ (Wave 1 depth-safe)."""
    here = Path(__file__).resolve()
    for p in [here, *here.parents]:
        if (p / "uk.core").is_dir() and (p / "uk.fn").is_dir():
            return p
        if (p / ".claude" / "docs" / "excel-analysis" / "runtime").is_dir():
            return p
    raise RuntimeError(f"cannot locate monorepo root from {here}")


_REPO = _findRepoRoot()
_RUNTIME = _REPO / ".claude" / "docs" / "excel-analysis" / "runtime"
_VIEW_PILOT = (
    _REPO
    / "uk.fn"
    / "fn.web"
    / "nts.uk.fn.web"
    / "src"
    / "main"
    / "webapp"
    / "view"
    / "cbm"
    / "001"
    / "a"
    / "pilot.bundle.json"
)
_VIEW_ASSUMPTIONS = (
    _REPO
    / "uk.fn"
    / "fn.web"
    / "nts.uk.fn.web"
    / "src"
    / "main"
    / "webapp"
    / "view"
    / "cbm"
    / "101"
    / "a"
    / "assumptions.bundle.json"
)

_SERIES: list[dict[str, Any]] = [
    {"period": "2024-Q1", "revenue": 120.0, "ebitda": 18.0, "cash": 12.0},
    {"period": "2024-Q2", "revenue": 128.0, "ebitda": 19.5, "cash": 11.2},
    {"period": "2024-Q3", "revenue": 135.0, "ebitda": 20.1, "cash": 13.4},
    {"period": "2024-Q4", "revenue": 142.0, "ebitda": 21.0, "cash": 14.0},
    {"period": "2025-Q1", "revenue": 150.0, "ebitda": 22.0, "cash": 15.4},
    {"period": "2025-Q2", "revenue": 158.0, "ebitda": 23.5, "cash": 14.8},
]


def _readJson(*candidates: Path) -> dict[str, Any]:
    for p in candidates:
        if p.is_file():
            return json.loads(p.read_text(encoding="utf-8"))
    raise FileNotFoundError(f"bundle not found among {[str(c) for c in candidates]}")


class ApplyAssumptionsIn(Schema):
    """Assumption id → value (SET registry ids) or pilot liveInputId → value."""

    values: dict[str, float] = {}
    useLiveInputIds: bool = False


@router.get("/series")
def cbmSeries(request):
    return {"unit": "tỷ VND", "series": _SERIES}


@router.get("/runtime/meta")
def cbmRuntimeMeta(request):
    pilot = _RUNTIME / "pilot.bundle.json"
    assumptions = _RUNTIME / "assumptions.bundle.json"
    charts = _RUNTIME / "charts.wave10.json"
    return {
        "runtimeDir": str(_RUNTIME),
        "xlsx": str(
            _REPO / ".claude" / "docs" / "excel" / "Pro Excel Financial Modeling - Company Business Model - (CBM).xlsx"
        ),
        "files": {
            "pilot": pilot.is_file(),
            "assumptions": assumptions.is_file(),
            "charts": charts.is_file(),
            "viewPilot": _VIEW_PILOT.is_file(),
            "viewAssumptions": _VIEW_ASSUMPTIONS.is_file(),
        },
        "note": "FE DAG recompute stays client-side (CbmPilotEngine); BE serves SoT bundles.",
    }


@router.get("/runtime/pilot-bundle")
def cbmPilotBundle(request):
    data = _readJson(_VIEW_PILOT, _RUNTIME / "pilot.bundle.json")
    return {
        "ok": True,
        "schemaVersion": data.get("schemaVersion"),
        "source": "view" if _VIEW_PILOT.is_file() else "runtime",
        "bundle": data,
    }


@router.get("/runtime/assumptions")
def cbmAssumptions(request):
    data = _readJson(_VIEW_ASSUMPTIONS, _RUNTIME / "assumptions.bundle.json")
    return {
        "ok": True,
        "schemaVersion": data.get("schemaVersion"),
        "counts": data.get("counts"),
        "bundle": data,
    }


@router.get("/runtime/charts")
def cbmCharts(request):
    data = _readJson(_RUNTIME / "charts.wave10.json")
    return {"ok": True, "schemaVersion": data.get("schemaVersion"), "bundle": data}


@router.post("/runtime/resolve-live-inputs")
def cbmResolveLiveInputs(request, body: ApplyAssumptionsIn):
    """
    Map SET assumption registry values → pilot editableInput ids.
    Does not run DAG on server (client CbmPilotEngine owns recompute).
    """
    assumptions = _readJson(_VIEW_ASSUMPTIONS, _RUNTIME / "assumptions.bundle.json")
    rows = assumptions.get("assumptions") or []
    patch: dict[str, float] = {}
    if body.useLiveInputIds:
        patch = {k: float(v) for k, v in body.values.items() if isinstance(v, (int, float))}
    else:
        by_id = {a["id"]: a for a in rows if isinstance(a, dict)}
        for aid, val in body.values.items():
            a = by_id.get(aid)
            if not a or a.get("status") != "live":
                continue
            lid = a.get("liveInputId")
            if lid and isinstance(val, (int, float)):
                patch[str(lid)] = float(val)
    return {
        "ok": True,
        "liveInputCount": len(patch),
        "liveInputs": patch,
        "pilotSchema": assumptions.get("pilotSchema"),
    }


@router.post("/extract")
def cbmExtract(request, file: UploadedFile = File(...)):  # noqa: B008
    name = file.name or "upload.xlsx"
    rows: list[dict[str, Any]] = []
    try:
        import openpyxl

        data = file.read()
        wb = openpyxl.load_workbook(io.BytesIO(data), data_only=True, read_only=True)
        ws = wb.active
        headers = None
        for i, row in enumerate(ws.iter_rows(values_only=True)):
            values = list(row)
            if i == 0:
                headers = [str(c) if c is not None else f"col{j}" for j, c in enumerate(values)]
                continue
            if headers:
                rows.append({headers[j]: values[j] for j in range(min(len(headers), len(values)))})
            if len(rows) >= 50:
                break
        return {"ok": True, "filename": name, "sheets": wb.sheetnames, "rows": rows, "engine": "openpyxl"}
    except Exception:
        return {
            "ok": True,
            "filename": name,
            "rows": [],
            "engine": "stub",
            "note": "Không đọc được xlsx — trả stub series",
            "series": _SERIES,
        }
