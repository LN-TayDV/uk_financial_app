"""nts.arc.web.session.HttpSubSessionFilter."""
from __future__ import annotations

from typing import Any, Callable

from nts.arc.web.session.http_sub_session import HttpSubSession
from nts.arc.web.session.http_sub_session_container import HttpSubSessionContainer

# Java ArcWebFilterOrder.SUB_SESSION = 6
FILTER_ORDER = 6

REQUEST_SUBSESSION_ID = "X-SubSessionId"
REQUEST_ALIVE_SUBSESSION_IDS = "X-AliveSubSessionIds"
REQUEST_DEAD_SUBSESSION_IDS = "X-DeadSubSessionIds"
SESSION_CONTAINER = "nts.arc.web.session.SubSessionContainer"
DEFAULT_SUBSESSION_ID = "__DEFAULT__"


class HttpSubSessionFilter:
    FILTER_ORDER = FILTER_ORDER

    def __init__(
        self,
        http_sub_session: HttpSubSession | None = None,
        get_response: Callable[[Any], Any] | None = None,
    ) -> None:
        self._http_sub_session = http_sub_session or HttpSubSession()
        self.get_response = get_response

    def __call__(self, request: Any) -> Any:
        if self.get_response is None:
            raise RuntimeError("HttpSubSessionFilter requires get_response")
        return self.process(request, self.get_response)

    def process(self, request: Any, nextHandler: Callable[[Any], Any]) -> Any:
        session = getattr(request, "session", None)
        if session is not None:
            self._prepareSubSession(request, session)
        return nextHandler(request)

    def _prepareSubSession(self, http_request: Any, http_session: Any) -> None:
        headers = getattr(http_request, "headers", {})
        get = headers.get if hasattr(headers, "get") else lambda _k, d=None: d
        sub_session_id = get(REQUEST_SUBSESSION_ID) or DEFAULT_SUBSESSION_ID

        container = self._prepareSubSessionContainer(http_session)
        self._pruneDeadSubSessions(http_request, container)
        self._http_sub_session.prepare(container.getSubSessionValues(sub_session_id))
        http_request.arc_sub_session = self._http_sub_session

    def _pruneDeadSubSessions(
        self, http_request: Any, container: HttpSubSessionContainer
    ) -> None:
        headers = getattr(http_request, "headers", {})
        get = headers.get if hasattr(headers, "get") else lambda _k, d=None: d
        alive = get(REQUEST_ALIVE_SUBSESSION_IDS)
        if alive:
            container.aliveSubSessions([x for x in str(alive).split(",") if x])
        dead = get(REQUEST_DEAD_SUBSESSION_IDS)
        if dead:
            container.deadSubSessions([x for x in str(dead).split(",") if x])

    def _prepareSubSessionContainer(self, http_session: Any) -> HttpSubSessionContainer:
        if hasattr(http_session, "get"):
            container = http_session.get(SESSION_CONTAINER)
        else:
            get_attr = getattr(http_session, "getAttribute", None)
            container = get_attr(SESSION_CONTAINER) if callable(get_attr) else None
        if isinstance(container, HttpSubSessionContainer):
            return container
        created = HttpSubSessionContainer()
        if hasattr(http_session, "__setitem__"):
            http_session[SESSION_CONTAINER] = created
        else:
            set_attr = getattr(http_session, "setAttribute", None)
            if callable(set_attr):
                set_attr(SESSION_CONTAINER, created)
        return created
