from __future__ import annotations

from application.web.advice import mapException
from application.web.navigation.programs import ProgramsManager
from func.dom.formula import CorporateFinanceFormulaService, catalog, getService
from nts.arc.error import BusinessException
from nts.arc.i18n import LanguageWebService
from nts.arc.layer.dom.errors import InvariantViolation
from nts.arc.layer.infra.file.storage import FileGate
from nts.arc.task import AsyncTaskInfo, AsyncTaskStatus, getRegistry
from nts.arc.task.webapi import AsyncTaskInfoWebService
from nts.arc.validate import require, requireNonEmpty


def test_async_task_registry_lifecycle():
    registry = getRegistry()
    registry.clear()
    info = AsyncTaskInfo.newTask("task-1")
    registry.put(info)
    assert registry.find("task-1") is not None
    assert info.status == AsyncTaskStatus.PENDING

    ws = AsyncTaskInfoWebService(registry)
    dto = ws.enqueueSync(lambda: 42)
    assert dto["status"] == AsyncTaskStatus.COMPLETED.value
    assert dto["result"] == 42

    failed = ws.enqueueSync(lambda: (_ for _ in ()).throw(ValueError("boom")))
    assert failed["status"] == AsyncTaskStatus.ABORTED.value
    assert "boom" in (failed.get("error") or {}).get("message", "")


def test_async_task_request_cancel():
    registry = getRegistry()
    registry.clear()
    info = AsyncTaskInfo.newTask("cancel-me")
    info.started()
    registry.put(info)
    ws = AsyncTaskInfoWebService(registry)
    out = ws.requestToCancel("cancel-me")
    assert out is not None
    assert out["status"] == AsyncTaskStatus.REQUESTED_CANCEL.value


def test_business_exception_and_mapping():
    exc = BusinessException("Msg_1", parameters=["a"]).setSupplement("field", "x")
    status, body = mapException(exc)
    assert status == 400
    assert body["messageId"] == "Msg_1"
    assert body["supplements"]["field"] == "x"


def test_validate_require():
    require(True, "ok")
    try:
        require(False, "bad", code="X")
        assert False, "expected InvariantViolation"
    except InvariantViolation as ex:
        assert ex.code == "X"
    assert requireNonEmpty(" hi ", "name") == "hi"


def test_file_gate_roundtrip():
    gate = FileGate()
    gate.storage.clear()
    up = gate.upload(b"hello", "a.txt", mime_type="text/plain")
    down = gate.download(up["id"])
    assert down.content == b"hello"
    assert down.original_name == "a.txt"


def test_language_findall():
    langs = LanguageWebService().findall()
    codes = {row["languageCode"] for row in langs}
    assert "vi" in codes and "en" in codes


def test_programs_manager_reads_fe_registry():
    mgr = ProgramsManager()
    rows = mgr.findall()
    assert len(rows) >= 1
    assert any(r["programId"] == "FUNC001A" for r in rows)
    tree = mgr.tree()
    assert "apps" in tree


def test_corporate_finance_formula_service():
    svc: CorporateFinanceFormulaService = getService()
    cat = catalog()
    assert cat["min"] == 1
    assert abs(svc.npv(0.10, [-100, 60, 60]) - 4.132) < 0.01
    assert abs(svc.gordonGrowth(2, 0.10, 0.04) - (2 / 0.06)) < 1e-9
    out = svc.evaluate({"formulaNumber": 62, "params": {"rate": 0.1}, "cashFlows": [-100, 60, 60]})
    assert out["ok"] is True
    assert abs(float(out["value"]) - 4.132) < 0.01
