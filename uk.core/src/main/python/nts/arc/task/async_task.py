"""nts.arc.task.AsyncTask — runnable capturing scoped contexts."""
from __future__ import annotations

from typing import Any, Callable, Optional
from uuid import uuid4


class AsyncTask:
    def __init__(
        self,
        task: Callable[[], Any],
        *,
        request_context: Any = None,
        session_context: Any = None,
        user_context: Any = None,
        web_app_context: Any = None,
        keeps_track: bool = False,
        thread_name: str = "ANONYMOUS",
        task_id: str | None = None,
    ) -> None:
        self.id = task_id or str(uuid4())
        self.task = task
        self.requestContext = request_context
        self.sessionContext = session_context
        self.userContext = user_context
        self.webAppContext = web_app_context
        self.keepsTrack = keeps_track
        self.threadName = thread_name
        self.dataSetter: Any = None

    def isKeepsTrack(self) -> bool:
        return self.keepsTrack

    def getId(self) -> str:
        return self.id

    def getDataSetter(self) -> Any:
        return self.dataSetter

    def setDataSetter(self, setter: Any) -> None:
        self.dataSetter = setter

    def run(self) -> None:
        self.task()

    @staticmethod
    def builder() -> "AsyncTask.ManagedTaskBuilder":
        return AsyncTask.ManagedTaskBuilder()

    class ManagedTaskBuilder:
        def __init__(self) -> None:
            self.keepsTrack = False
            self.dataSetter = None
            self.threadName = "ANONYMOUS"
            self.requestContext = None
            self.sessionContext = None
            self.userContext = None
            self.webAppContext: Optional[Any] = None

        def keepsTrack(self, keeps_track: bool) -> "AsyncTask.ManagedTaskBuilder":
            self.keepsTrack = keeps_track
            return self

        def setDataSetter(self, setter: Any) -> "AsyncTask.ManagedTaskBuilder":
            self.dataSetter = setter
            return self

        def threadName(self, thread_name: str) -> "AsyncTask.ManagedTaskBuilder":
            self.threadName = thread_name
            return self

        def build(self, task: Callable[[], Any]) -> "AsyncTask":
            async_task = AsyncTask(
                task,
                request_context=self.requestContext,
                session_context=self.sessionContext,
                user_context=self.userContext,
                web_app_context=self.webAppContext,
                keeps_track=self.keepsTrack,
                thread_name="ASYNCTASK:" + self.threadName,
            )
            async_task.setDataSetter(self.dataSetter)
            return async_task
