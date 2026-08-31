from __future__ import annotations

from application.PlatformApplication import PlatformApplication
from nts.arc.collection.collection_util import CollectionUtil
from nts.arc.enums.enum_constant import EnumConstant
from nts.arc.layer.infra.file.storage.file_gate_web_service import FileGateWebService
from nts.arc.text.string_util import StringUtil


def test_collection_util_is_empty_and_partition():
    assert CollectionUtil.isEmpty(None)
    assert CollectionUtil.isEmpty([])
    assert not CollectionUtil.isEmpty([1])
    parts = CollectionUtil.partition([1, 2, 3, 4, 5], 2)
    assert parts == [[1, 2], [3, 4], [5]]


def test_string_util_is_null_or_empty():
    assert StringUtil.isNullOrEmpty(None)
    assert StringUtil.isNullOrEmpty("")
    assert StringUtil.isNullOrEmpty("  ", True)
    assert not StringUtil.isNullOrEmpty("x")


def test_enum_constant_fields():
    ec = EnumConstant(1, "OPEN", "Open")
    assert ec.value == 1
    assert ec.fieldName == "OPEN"
    assert ec.localizedName == "Open"


def test_platform_application_class_exists():
    assert isinstance(PlatformApplication, type)
    PlatformApplication.main([])


def test_file_gate_web_service_class_exists():
    assert isinstance(FileGateWebService, type)
    svc = FileGateWebService()
    uploaded = svc.upload(b"hello", filename="a.txt")
    assert "id" in uploaded
    info = svc.download(uploaded["id"])
    assert info.original_name == "a.txt"
