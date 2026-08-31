"""nts.arc.task.AsyncTaskInfoRepositoryImpl — in-memory stand-in for JPA repository."""
from __future__ import annotations

from decimal import Decimal
from threading import RLock
from typing import Any, List, Optional

from nts.arc.task.async_task_error import AsyncTaskError
from nts.arc.task.async_task_error_type import AsyncTaskErrorType
from nts.arc.task.async_task_info import AsyncTaskInfo
from nts.arc.task.async_task_status import AsyncTaskStatus
from nts.arc.task.data.async_task_data import AsyncTaskData
from nts.arc.task.entity.cisdt_async_task import CisdtAsyncTask
from nts.arc.task.entity.cisdt_async_task_abort import CisdtAsyncTaskAbort
from nts.arc.task.entity.cisdt_async_task_data import CisdtAsyncTaskData
from nts.arc.task.entity.cisdt_async_task_data_id import CisdtAsyncTaskDataId


class AsyncTaskInfoRepositoryImpl:
    """
    Java extends JpaRepository. Python keeps domain conversion logic and stores
    entities in process memory (no Quarkus/Spring EntityManager).
    """

    def __init__(self) -> None:
        self._lock = RLock()
        self._tasks: dict[str, CisdtAsyncTask] = {}
        self._data: dict[tuple[str, str], CisdtAsyncTaskData] = {}

    @staticmethod
    def toDomain(entity: CisdtAsyncTask) -> AsyncTaskInfo:
        status = AsyncTaskStatus.of(int(entity.getTaskSts()))
        abort = entity.getAbort()
        error = (
            AsyncTaskInfoRepositoryImpl.toDomainAbort(abort) if abort is not None else None
        )
        info = AsyncTaskInfo(
            id=entity.getTaskId(),
            status=status,
            created_at=entity.getCreatedAt(),
            started_at=entity.getStartedAt(),
            finished_at=entity.getFinishedAt(),
            error=error,
        )
        return info

    @staticmethod
    def toDomainAbort(entity: CisdtAsyncTaskAbort) -> AsyncTaskError:
        error_type = AsyncTaskErrorType(int(entity.getErrorType()))
        return AsyncTaskError(
            error_type, entity.getErrorMessage() or "", entity.getMessageId()
        )

    @staticmethod
    def toEntity(taskInfo: AsyncTaskInfo) -> CisdtAsyncTask:
        entity = CisdtAsyncTask()
        entity.setTaskSts(taskInfo.getStatus().intValue)
        entity.setTaskId(taskInfo.getId())
        entity.setCreatedAt(taskInfo.getCreatedAt())
        entity.setStartedAt(taskInfo.getStartedAt())
        entity.setFinishedAt(taskInfo.getFinishedAt())
        err = taskInfo.getError()
        entity.setAbort(
            AsyncTaskInfoRepositoryImpl.toEntityAbort(taskInfo.getId(), err)
            if err is not None
            else None
        )
        return entity

    @staticmethod
    def toEntityAbort(task_id: str, domain: AsyncTaskError) -> CisdtAsyncTaskAbort:
        entity = CisdtAsyncTaskAbort()
        entity.setTaskId(task_id)
        entity.setErrorType(1 if domain.isBusinessException() else 0)
        msg_id = domain.getMessageId()
        entity.setMessageId(msg_id[:20] if msg_id else None)
        msg = domain.getMessage()
        entity.setErrorMessage(msg[:200] if msg else None)
        return entity

    def find(self, id: str) -> Optional[AsyncTaskInfo]:
        with self._lock:
            entity = self._tasks.get(id)
            if entity is None:
                return None
            return self.toDomain(entity)

    def add(self, taskInfo: AsyncTaskInfo) -> None:
        with self._lock:
            self._tasks[taskInfo.getId()] = self.toEntity(taskInfo)

    def update(self, taskInfo: AsyncTaskInfo) -> None:
        with self._lock:
            self._tasks[taskInfo.getId()] = self.toEntity(taskInfo)

    def removeAllTaskData(self, taskId: str) -> None:
        with self._lock:
            keys = [k for k in self._data if k[0] == taskId]
            for k in keys:
                del self._data[k]

    def removeTaskData(self, taskId: str, key: str) -> None:
        with self._lock:
            self._data.pop((taskId, key), None)

    def insertTaskData(self, taskId: str, data: AsyncTaskData) -> None:
        with self._lock:
            en = self._convertToTaskDataEntity(taskId, data)
            assert en.id is not None
            self._data[(en.id.taskId, en.id.dataKey)] = en

    def updateTaskData(self, taskId: str, data: AsyncTaskData) -> None:
        with self._lock:
            key = (taskId, data.getKey())
            en = self._data.get(key)
            if en is not None:
                en.setValue(data.getValueAsString())

    def getTaskData(self, taskId: str) -> List[AsyncTaskData]:
        with self._lock:
            return [
                self._convertToTaskDataDom(en)
                for (tid, _), en in self._data.items()
                if tid == taskId
            ]

    def _convertToTaskDataEntity(self, taskId: str, data: AsyncTaskData) -> CisdtAsyncTaskData:
        en = CisdtAsyncTaskData()
        en.setId(CisdtAsyncTaskDataId(taskId, data.getKey()))
        en.setValue(data.getValueAsString())
        return en

    def _convertToTaskDataDom(self, en: CisdtAsyncTaskData) -> AsyncTaskData:
        assert en.id is not None
        return AsyncTaskData(en.id.getDataKey(), en.getValue())

    def removeOldTasks(self, baseDateTime: Any) -> None:
        with self._lock:
            to_remove = [
                tid
                for tid, e in self._tasks.items()
                if e.getFinishedAt() is not None and e.getFinishedAt() < baseDateTime
            ]
            for tid in to_remove:
                del self._tasks[tid]
                keys = [k for k in self._data if k[0] == tid]
                for k in keys:
                    del self._data[k]

    def getStatus(self, taskId: str) -> AsyncTaskStatus:
        with self._lock:
            entity = self._tasks.get(taskId)
            if entity is None:
                raise KeyError(taskId)
            return AsyncTaskStatus.of(int(entity.getTaskSts()))
