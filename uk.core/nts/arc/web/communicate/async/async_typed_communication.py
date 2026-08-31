"""nts.arc.web.communicate.async.AsyncTypedCommunication."""
from __future__ import annotations

from typing import Callable, Generic, TypeVar

from nts.arc.bean.singleton_beans_soft_cache import SingletonBeansSoftCache
from nts.arc.task.async_task import AsyncTask
from nts.arc.task.async_task_service import AsyncTaskService
from nts.arc.web.communicate.typedapi.default_typed_communication import DefaultTypedCommunication
from nts.arc.web.communicate.typedapi.failure_cause import FailureCause
from nts.arc.web.communicate.typedapi.typed_communication import TypedCommunication
from nts.arc.web.communicate.typedapi.typed_web_api import TypedWebAPI

Q = TypeVar("Q")
S = TypeVar("S")


class AsyncTypedCommunication(TypedCommunication[Q, S], Generic[Q, S]):
    def __init__(self) -> None:
        self.core: TypedCommunication[Q, S] = DefaultTypedCommunication()

    def header(self, name: str, value: str) -> TypedCommunication[Q, S]:
        self.core.header(name, value)
        return self

    def entity(self, requestEntity: Q) -> TypedCommunication[Q, S]:
        self.core.entity(requestEntity)
        return self

    def succeeded(self, succeeded: Callable[[S], None]) -> TypedCommunication[Q, S]:
        self.core.succeeded(succeeded)
        return self

    def failed(self, failed: Callable[[FailureCause], None]) -> TypedCommunication[Q, S]:
        self.core.failed(failed)
        return self

    def execute(self, api: TypedWebAPI[Q, S], client) -> None:
        task = (
            AsyncTask.builder()
            .threadName(f"AsyncTypedCommunication[{api.uri}]")
            .build(lambda: self.core.execute(api, client))
        )
        SingletonBeansSoftCache.get(AsyncTaskService).execute(task)
