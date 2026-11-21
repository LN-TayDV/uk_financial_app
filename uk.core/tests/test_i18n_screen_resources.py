from __future__ import annotations

import json
import re

import pytest
from django.test import Client

from application.web.api.i18n_screen_router import (
    MESSAGES_DIR_NAME,
    _loadBundle,
    _loadMessages,
    _loadNames,
    screensRoot,
)


@pytest.mark.django_db
def test_i18n_screen_script_returns_javascript():
    c = Client()
    r = c.get("/nts.uk.fn.web/webapi/i18n/resources/screen")

    assert r.status_code == 200
    assert "javascript" in r["Content-Type"]

    body = r.content.decode("utf-8")
    assert body.startswith("window.names = ")
    assert "window.messages" in body


@pytest.mark.django_db
def test_i18n_bundle_contains_known_labels():
    """SYS-101 đã port — nhãn phải có text thật, không phải key thô."""
    names = _loadBundle("vi")

    assert names, "bundle rỗng — kiểm tra I18N_SCREENS_DIR / .claude/screens"
    assert names.get("SYS101A_11") == "Tên pháp lý"
    assert names.get("SYS101A_12") == "Mã số thuế"


@pytest.mark.django_db
def test_i18n_bundle_skips_meta_keys():
    """`screenId` / `screenName` là metadata, không được vào map nhãn."""
    names = _loadBundle("vi")

    assert "screenId" not in names
    assert "screenName" not in names
    assert all(isinstance(v, str) and v for v in names.values())


@pytest.mark.django_db
def test_i18n_language_selection():
    """`?lang=en` trả bundle tiếng Anh."""
    c = Client()

    vi = json.loads(_extract_names(c.get("/nts.uk.fn.web/webapi/i18n/resources/screen?lang=vi")))
    en = json.loads(_extract_names(c.get("/nts.uk.fn.web/webapi/i18n/resources/screen?lang=en")))

    assert vi.get("SYS101A_11") == "Tên pháp lý"
    assert en.get("SYS101A_11") != vi.get("SYS101A_11")


@pytest.mark.django_db
def test_i18n_falls_back_to_vi_for_unknown_lang():
    c = Client()
    body = c.get("/nts.uk.fn.web/webapi/i18n/resources/screen?lang=zz").content.decode("utf-8")
    names = json.loads(_extract_names_from_body(body))

    assert names.get("SYS101A_11") == "Tên pháp lý"


def test_screens_root_points_at_claude_screens():
    root = screensRoot()
    assert root.name == "screens"
    assert (root / "SYS" / "101" / "a" / "i18n" / "vi.json").exists()


def _extract_names(response) -> str:
    return _extract_names_from_body(response.content.decode("utf-8"))


def _extract_names_from_body(body: str) -> str:
    prefix = "window.names = "
    assert body.startswith(prefix)
    payload = body[len(prefix) :]
    # Body: `window.names = {...};\nwindow.messages = {...}` — cắt tại marker phân tách.
    return payload.split(";\nwindow.messages")[0].strip()


def _extract_messages_from_body(body: str) -> str:
    marker = ";\nwindow.messages = "
    assert marker in body
    return body.split(marker, 1)[1].strip().rstrip(";").strip()


def test_i18n_script_separates_names_and_messages():
    """`window.names` = nhãn màn ({MOD}{NUM}{VAR}_{N}); `window.messages` = Msg_N."""
    c = Client()
    body = c.get("/nts.uk.fn.web/webapi/i18n/resources/screen").content.decode("utf-8")

    names = json.loads(_extract_names_from_body(body))
    messages = json.loads(_extract_messages_from_body(body))

    assert names["SYS101A_11"] == "Tên pháp lý"
    assert messages["Msg_1"] == "Đồng ý"
    # Msg_N không được lẫn vào từ điển nhãn.
    assert not any(k.startswith("Msg_") for k in names)


#: Key nhãn màn đã port sang quy ước — cập nhật khi thêm màn mới.
#: Sau chuẩn hoá toàn catalog, mọi bundle `.claude/screens/*/*/a|i18n/vi.json`
#: đều theo `{MOD}{NUM}{VAR}_{N}`; danh sách này liệt kê màn tiêu biểu.
_PORTED_SCREENS = (
    "DAT/001/a",
    "DAT/002/a",
    "DAT/003/a",
    "SET/001/a",
    "SET/001/b",
    "SET/002/a",
    "SET/003/a",
    "SET/004/a",
    "SYS/101/a",
    "SYS/104/a",
)


def test_i18n_all_screen_bundles_use_variant_suffix():
    """Mọi bundle màn hình phải có variant trong prefix (`SYS101A_`, không `SYS101_`).

    Thiếu variant sẽ trùng key giữa các biến thể a/b/c/d của cùng một màn.
    """
    root = screensRoot()
    bundle_paths = [
        p
        for p in sorted(root.glob("*/*/*/i18n/vi.json"))
        if MESSAGES_DIR_NAME not in p.parts
    ]

    assert bundle_paths, "không tìm thấy bundle màn hình nào"

    pattern = re.compile(r"^[A-Z]{3}\d{3}[A-Z]_[1-9]\d*[a-z]?$")
    offenders = []
    for path in bundle_paths:
        payload = json.loads(path.read_text(encoding="utf-8"))
        for key in payload:
            if key in ("screenId", "screenName", "$schema"):
                continue
            if not pattern.match(key):
                offenders.append(f"{path.parent.parent.parent.name}/{path.parent.parent.name}: {key}")

    assert not offenders, f"key sai quy ước: {offenders[:10]}"


def test_i18n_screen_keys_follow_convention():
    """Màn đã port phải dùng key `{MOD}{NUM}{VAR}_{N}` (ví dụ SYS001A_1).

    Chỉ kiểm tra các màn đã port (`_PORTED_SCREENS`); bundle cũ chưa port
    nằm ngoài phạm vi cho tới khi được chuẩn hoá.
    """
    names = _loadNames("vi")
    convention = re.compile(r"^[A-Z]{3}\d{3}[A-Z]_\d+$")

    for rel in _PORTED_SCREENS:
        screen_id = "".join(rel.split("/")[:-1]).upper()
        path = screensRoot() / rel / "i18n" / "vi.json"

        assert path.is_file(), f"{screen_id}: thiếu {path}"
        payload = json.loads(path.read_text(encoding="utf-8"))
        keys = [k for k in payload if k not in ("screenId", "screenName", "$schema")]

        assert keys, f"{screen_id}: bundle rỗng"
        for key in keys:
            assert convention.match(key), f"{screen_id}: key sai quy ước {key!r}"
            assert key in names, f"{screen_id}: {key} không có trong bundle gộp"


def test_i18n_messages_are_shared_not_per_screen():
    """`Msg_N` chỉ đến từ `_messages/`, không bị màn ghi đè."""
    messages = _loadMessages("vi")
    names = _loadNames("vi")

    assert messages, "từ điển Msg_N rỗng — kiểm tra _messages/vi.json"
    assert all(re.match(r"^Msg_?\d+$|^Msg[A-Za-z]_\d+$", k) for k in messages)
    assert not (set(messages) & set(names))


def test_i18n_messages_dir_is_skipped_by_names():
    """Bundle `_messages/` không được rò vào `window.names`."""
    root = screensRoot()

    assert (root / MESSAGES_DIR_NAME / "vi.json").is_file()
    assert not any(p.parent.parent.name == MESSAGES_DIR_NAME for p in root.rglob("i18n/vi.json"))