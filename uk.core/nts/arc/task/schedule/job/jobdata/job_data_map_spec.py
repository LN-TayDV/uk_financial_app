"""nts.arc.task.schedule.job.jobdata.JobDataMapSpec."""
from __future__ import annotations

from typing import Any, Optional

from nts.arc.context.app_context import AppContext, UserContext
from nts.arc.scoped.request.request_context_provider import RequestContextProvider
from nts.arc.scoped.scoped_context import ScopedContext
from nts.arc.scoped.session.session_context_provider import SessionContextProvider
from nts.arc.task.schedule.job.jobdata.scheduled_job_user_data import ScheduledJobUserData
from nts.arc.web.app.web_app_context import WebAppContext


class JobDataMapSpec:
    SESSION = "JobDataMapSpec.SESSION"
    REQUEST = "JobDataMapSpec.REQUEST"
    USER = "JobDataMapSpec.USER"
    WEB_APP = "JobDataMapSpec.WEB_APP"
    USER_DATA_PREFIX = "JobDataMapSpec.USER_DATA@"

    def __init__(self) -> None:
        self._map: dict[str, Any] = {}

    @classmethod
    def restore(cls, data: dict[str, Any]) -> "JobDataMapSpec":
        spec = cls()
        for k, v in data.items():
            spec._putObj(k, v)
        return spec

    def put(self, key: str, value: Any) -> "JobDataMapSpec":
        self._putObj(key, value)
        return self

    def _putObj(self, key: str, value: Any) -> None:
        self._map[key] = value

    def get(self, key: str, default: Any = None) -> Any:
        return self._map.get(key, default)

    def getString(self, key: str) -> Optional[str]:
        value = self._map.get(key)
        return None if value is None else str(value)

    def putUserData(self, userData: ScheduledJobUserData) -> None:
        def _put(key: str, value: Any) -> None:
            self._putObj(self.USER_DATA_PREFIX + str(key), value)

        if hasattr(userData, "forEach"):
            userData.forEach(_put)
        else:
            for key, value in getattr(userData, "data", {}).items():
                _put(key, value)

    def getUserData(self) -> ScheduledJobUserData:
        result = ScheduledJobUserData()
        prefix = self.USER_DATA_PREFIX
        for key, value in self._map.items():
            if isinstance(key, str) and key.startswith(prefix):
                result.put(key[len(prefix) :], value)
        return result

    def copyTo(self, target: dict[str, Any]) -> None:
        target.update(self._map)

    def toMap(self) -> dict[str, Any]:
        return dict(self._map)

    def asMap(self) -> dict[str, Any]:
        return self.toMap()

    def toQuartz(self) -> dict[str, Any]:
        return self.toMap()

    def putCurrentScopedContexts(self) -> None:
        self.scopedContexts().setSession(SessionContextProvider.get())
        self.scopedContexts().setRequest(RequestContextProvider.get())
        self._putObj(self.USER, AppContext.user())
        web_app = WebAppContext.current()
        if web_app is not None:
            self._putObj(self.WEB_APP, web_app)
        else:
            self._map.pop(self.WEB_APP, None)

    def userContext(self) -> UserContext:
        stored = self._map.get(self.USER)
        if isinstance(stored, UserContext):
            return stored
        return UserContext.guest()

    def webAppContext(self) -> Any:
        return self._map.get(self.WEB_APP)

    def scopedContexts(self) -> "JobDataMapSpec.ScopedContexts":
        return JobDataMapSpec.ScopedContexts(self)

    class ScopedContexts:
        def __init__(self, parent: "JobDataMapSpec") -> None:
            self._parent = parent

        def getSession(self) -> ScopedContext | None:
            value = self._parent._map.get(JobDataMapSpec.SESSION)
            return value if isinstance(value, ScopedContext) else None

        def setSession(self, context: ScopedContext) -> None:
            self._parent._putObj(JobDataMapSpec.SESSION, context.clone())

        def getRequest(self) -> ScopedContext | None:
            value = self._parent._map.get(JobDataMapSpec.REQUEST)
            return value if isinstance(value, ScopedContext) else None

        def setRequest(self, context: ScopedContext) -> None:
            self._parent._putObj(JobDataMapSpec.REQUEST, context.clone())
