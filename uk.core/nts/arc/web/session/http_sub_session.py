"""nts.arc.web.session.HttpSubSession."""
from __future__ import annotations

from typing import Any

from nts.arc.web.session.http_sub_session_values import HttpSubSessionValues


class HttpSubSession:
    def __init__(self) -> None:
        self._sub_session = HttpSubSessionValues.empty()

    def prepare(self, sub_session: HttpSubSessionValues) -> None:
        self._sub_session = sub_session

    def getAttribute(self, name: str) -> Any:
        return self._sub_session.get(name)

    def setAttribute(self, name: str, value: Any) -> None:
        self._sub_session.put(name, value)

