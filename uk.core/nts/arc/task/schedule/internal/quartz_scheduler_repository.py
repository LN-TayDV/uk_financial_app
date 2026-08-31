"""nts.arc.task.schedule.internal.QuartzSchedulerRepository — in-memory QRTZ shell.

Java issues JDBC against QRTZ_* tables. Python keeps an in-process map with the same
method names (getNextFireTime / deleteJob).
"""
from __future__ import annotations

from datetime import datetime, timezone
from threading import RLock
from typing import Any, Optional


class QuartzSchedulerRepository:
    def __init__(self) -> None:
        self._lock = RLock()
        # job_group -> next fire datetime
        self._next_fire: dict[str, datetime] = {}
        # (job_name, job_group) entries
        self._jobs: set[tuple[str, str]] = set()

    def getNextFireTime(self, jobContextKey: str) -> Optional[Any]:
        with self._lock:
            dt = self._next_fire.get(jobContextKey)
            if dt is None:
                return None
            try:
                from nts.arc.time.general_date_time import GeneralDateTime

                return GeneralDateTime(dt)
            except Exception:
                return dt

    def putNextFireTime(self, jobContextKey: str, when: datetime | None = None) -> None:
        with self._lock:
            self._next_fire[jobContextKey] = when or datetime.now(timezone.utc)

    def deleteJob(self, jobKey) -> None:
        name = getattr(jobKey, "name", None) or getattr(jobKey, "getName", lambda: None)()
        group = getattr(jobKey, "group", None) or getattr(jobKey, "getGroup", lambda: None)()
        if hasattr(jobKey, "getName") and callable(jobKey.getName):
            name = jobKey.getName()
        if hasattr(jobKey, "getGroup") and callable(jobKey.getGroup):
            group = jobKey.getGroup()
        self._deleteCronTriggers(name, group)
        self._deleteTriggers(name, group)
        self._deleteJobDetails(name, group)

    def _deleteCronTriggers(self, name: str, group: str) -> None:
        self._executeDeletingBy(name, group)

    def _deleteTriggers(self, name: str, group: str) -> None:
        self._executeDeletingBy(name, group)

    def _deleteJobDetails(self, name: str, group: str) -> None:
        self._executeDeletingBy(name, group)

    def _executeDeletingBy(self, name: str, group: str) -> None:
        with self._lock:
            self._jobs.discard((name, group))
            self._next_fire.pop(group, None)
