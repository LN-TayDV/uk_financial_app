from __future__ import annotations

import json
from pathlib import Path

from ninja.testing import TestClient

from config.api import api

PROGRAMS_JSON = (
    Path(__file__).resolve().parents[2]
    / "uk.fn"
    / "fn.web"
    / "nts.uk.fn.web"
    / "src"
    / "main"
    / "webapp"
    / "view"
    / "_registry"
    / "programs.json"
)


def test_navigation_tree_fe_shape():
    client = TestClient(api)
    res = client.post("/nts.uk.fn.web/webapi/navigation/tree", json={})
    assert res.status_code == 200
    body = res.json()
    assert "masters" in body and body["masters"]
    assert "groups" in body and body["groups"]
    assert "subGroups" in body
    assert "links" in body and body["links"]
    assert "linksBySubGroup" in body
    # CF-001 present
    ids = {link["id"] for link in body["links"]}
    assert "CF001A" in ids
    assert "HOME001A" in ids
    # Công thức SoT: FUNC-001 + FORM-101; DEMO catalog khôi phục cho dev (nhãn TV, không mã trên UI)
    assert "FUNC001A" in ids
    assert "FORM101A" in ids
    assert "FORM001A" not in ids
    assert "FORM002A" not in ids
    assert "FORM102A" not in ids
    assert "DEMO001A" in ids
    demo_link = next(link for link in body["links"] if link["id"] == "DEMO001A")
    assert demo_link["label"] == "Thư viện thành phần (Demo)"
    assert demo_link["path"] == "/view/demo/001/a"
    assert "DEMO001" not in demo_link["label"]
    formula_groups = [g for g in body["groups"] if g["title"] == "Công thức"]
    assert len(formula_groups) == 1
    func_link = next(link for link in body["links"] if link["id"] == "FUNC001A")
    assert func_link["label"] == "Máy tính / Thư viện Công thức"
    assert func_link["path"] == "/view/func/001/a"


def test_navigation_tree_newly_wired_screens_present():
    """FUNC002A + CBM (8) + SBIZ (2) — registered in programs.json but had zero nav entry
    until this pass (PRODUCT_FLEET_INVENTORY.md's Day-1 audit finding)."""
    client = TestClient(api)
    res = client.post("/nts.uk.fn.web/webapi/navigation/tree", json={})
    body = res.json()
    ids = {link["id"] for link in body["links"]}
    for screen_id in (
        "FUNC002A",
        "CBM000A",
        "CBM001A",
        "CBM002A",
        "CBM003A",
        "CBM004A",
        "CBM005A",
        "CBM006A",
        "CBM101A",
        "SBIZ001A",
        "SBIZ009A",
    ):
        assert screen_id in ids, f"{screen_id} missing from nav tree"
    group_titles = {g["title"] for g in body["groups"]}
    assert "Mô hình CBM" in group_titles
    assert "Doanh nghiệp nhỏ" in group_titles


def test_navigation_tree_no_orphan_programs():
    """Every programId in programs.json (the FE registry SSOT) must have a nav link — the
    'no orphan user-facing screen' guarantee, verified against the real registry, not just a
    hardcoded snapshot, so this stays true as new screens are registered."""
    client = TestClient(api)
    res = client.post("/nts.uk.fn.web/webapi/navigation/tree", json={})
    body = res.json()
    nav_ids = {link["id"] for link in body["links"]}
    registered = json.loads(PROGRAMS_JSON.read_text(encoding="utf-8"))["programs"]
    registered_ids = {p["programId"] for p in registered}
    missing = registered_ids - nav_ids
    assert not missing, f"registered screens with no nav entry: {sorted(missing)}"
