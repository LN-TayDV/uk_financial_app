"""application.web.api.i18n_screen_router — phục vụ i18n bundle cho FE `fn`.

FE (`uk.vue/.../resource/load-i18n-resources.ts`) chèn
`<script src="/{webApp}/webapi/i18n/resources/screen">` rồi đọc
`window.names` / `window.messages`.

Hai loại bundle, hai từ điển khác nhau:

* **names** — nhãn màn hình. Mỗi file
  `.claude/screens/{MOD}/{NUM}/{VAR}/i18n/{lang}.json` là dict phẳng
  `{KEY: "nhãn"}` với key theo quy ước `{MOD}{NUM}{VAR}_{N}`
  (ví dụ `SYS001A_1` → `SYS001A_N`). Kèm `screenId` / `screenName` (metadata).
* **messages** — thông điệp dùng chung toàn hệ thống, key `Msg_N`
  (ví dụ `Msg_1` → `Msg_N`). Nguồn: `.claude/screens/_messages/{lang}.json`.
  Không phân biệt theo màn hình — mọi màn dùng lại cùng một ID.

Route này gộp toàn bộ bundle thành một map cho mỗi ngôn ngữ, nên FE chỉ cần 1
request cho cả app thay vì 1 request/màn.
"""
from __future__ import annotations

import json
import re
from pathlib import Path

from django.conf import settings
from django.http import HttpResponse
from ninja import Router

router = Router(tags=["i18n"])

#: Ngôn ngữ hỗ trợ — khớp `LanguageWebService._DEFAULT_LANGUAGES`.
SUPPORTED_LANGUAGES = ("vi", "en")

#: Field mô tả của bundle, không phải nhãn hiển thị.
_NON_LABEL_KEYS = frozenset({"screenId", "screenName", "$schema"})

#: Thư mục chứa từ điển thông điệp dùng chung (`Msg_N`).
MESSAGES_DIR_NAME = "_messages"

#: `Msg_1` / `MsgB_1` / `Msg_1528` — khóa từ điển thông báo.
#: Quy ước hệ thống: `Msg_1` → `Msg_N` (không phân biệt theo màn hình).
_MESSAGE_ID = re.compile(r"^Msg_?\d+$|^Msg[A-Za-z]_\d+$")


def screensRoot() -> Path:
    """Thư mục gốc chứa bundle i18n của các màn.

    Mặc định là `.claude/screens` ở repo root; override bằng `I18N_SCREENS_DIR`
    khi deploy tách repo.
    """
    configured = getattr(settings, "I18N_SCREENS_DIR", None)
    if configured:
        return Path(configured)
    # uk.core/config/settings/base.py → BASE_DIR = uk.core
    return Path(settings.BASE_DIR).parent / ".claude" / "screens"


def _language(request) -> str:
    """Ngôn ngữ theo `?lang=` hoặc header `Accept-Language`; mặc định `vi`."""
    requested = (request.GET.get("lang") or "").strip().lower()
    if requested in SUPPORTED_LANGUAGES:
        return requested

    header = (request.headers.get("Accept-Language") or "").lower()
    for lang in SUPPORTED_LANGUAGES:
        if header.startswith(lang):
            return lang

    return "vi"


def _readBundleMap(path: Path) -> dict[str, str]:
    """Đọc một file bundle thành dict phẳng; bỏ metadata + giá trị rỗng."""
    try:
        with path.open(encoding="utf-8") as handle:
            payload = json.load(handle)
    except (OSError, json.JSONDecodeError):
        # Bundle lỗi không được làm chết cả app — bỏ qua file đó.
        return {}

    if not isinstance(payload, dict):
        return {}

    bundle: dict[str, str] = {}
    for key, value in payload.items():
        if key in _NON_LABEL_KEYS or not isinstance(value, str):
            continue
        if not value:
            continue
        bundle[key] = value
    return bundle


def _loadNames(lang: str) -> dict[str, str]:
    """Gộp nhãn màn `{MOD}/{NUM}/{VAR}/i18n/{lang}.json` thành một map phẳng."""
    root = screensRoot()
    names: dict[str, str] = {}

    if not root.is_dir():
        return names

    for path in sorted(root.rglob(f"i18n/{lang}.json")):
        if MESSAGES_DIR_NAME in path.parts:
            # Từ điển thông điệp dùng chung — không thuộc `window.names`.
            continue
        # Bundle sau ghi đè bundle trước — thứ tự rglob đã sort nên ổn định.
        names.update(_readBundleMap(path))

    return names


def _loadMessages(lang: str) -> dict[str, str]:
    """Gộp từ điển thông điệp dùng chung `_messages/{lang}.json` → `Msg_N`."""
    root = screensRoot()
    path = root / MESSAGES_DIR_NAME / f"{lang}.json"

    if not path.is_file():
        return {}

    messages = {k: v for k, v in _readBundleMap(path).items() if _MESSAGE_ID.match(k)}
    return messages


def _loadBundle(lang: str) -> dict[str, str]:
    """Giữ tương thích ngược — chỉ trả từ điển nhãn (`window.names`)."""
    return _loadNames(lang)


@router.get("/resources/screen")
def screenResources(request):
    """Script JS: `window.names = {...}` + `window.messages = {...}`.

    Trả `application/javascript` vì FE nạp qua `<script src>`, không phải `fetch`.
    """
    lang = _language(request)
    names = _loadNames(lang)
    messages = _loadMessages(lang)

    payload = json.dumps(names, ensure_ascii=False)
    message_payload = json.dumps(messages, ensure_ascii=False)

    script = (
        f"window.names = {payload};\n"
        f"window.messages = {message_payload};\n"
    )
    return HttpResponse(script, content_type="application/javascript; charset=utf-8")


def build_i18n_router() -> Router:
    """Alias giữ parity với các WS module khác (`buildRouter`)."""
    return router


__all__ = [
    "router",
    "build_i18n_router",
    "screensRoot",
    "SUPPORTED_LANGUAGES",
    "_loadBundle",
    "_loadNames",
    "_loadMessages",
]