from __future__ import annotations

from ninja.testing import TestClient

from config.api import api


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
