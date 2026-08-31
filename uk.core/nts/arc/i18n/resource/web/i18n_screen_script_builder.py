"""nts.arc.i18n.resource.web.I18nScreenScriptBuilder."""
from __future__ import annotations


class I18nScreenScriptBuilder:
    def __init__(self, messages: dict[str, str] | None = None) -> None:
        self._messages = dict(messages or {})

    def put(self, key: str, value: str) -> "I18nScreenScriptBuilder":
        self._messages[key] = value
        return self

    def build(self) -> str:
        pairs = ", ".join(f"{k!r}: {v!r}" for k, v in self._messages.items())
        return f"window.ntsI18n = {{{pairs}}};"
