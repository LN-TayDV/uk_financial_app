"""nts.arc.web.session.HttpSubSessionContainer."""
from __future__ import annotations

from nts.arc.web.session.http_sub_session_values import HttpSubSessionValues


class HttpSubSessionContainer:
    def __init__(self) -> None:
        self._sub_sessions: dict[str, HttpSubSessionValues] = {}

    def getSubSessionValues(self, sub_session_id: str) -> HttpSubSessionValues:
        if sub_session_id not in self._sub_sessions:
            self._sub_sessions[sub_session_id] = HttpSubSessionValues()
        return self._sub_sessions[sub_session_id]

    def aliveSubSessions(self, alive_ids: list[str]) -> None:
        alive_set = set(alive_ids)
        for key in list(self._sub_sessions.keys()):
            if key not in alive_set:
                del self._sub_sessions[key]

    def deadSubSessions(self, dead_ids: list[str]) -> None:
        for dead_id in dead_ids:
            self._sub_sessions.pop(dead_id, None)

