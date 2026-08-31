"""nts.arc.task.schedule.internal.DefaultJobScheduler — in-process scheduler shell.

Uses an in-memory job registry (APScheduler-like process-local store). Not Quartz JDBC;
method signatures match Java DefaultJobScheduler / JobScheduler.
"""
from __future__ import annotations

import logging
from dataclasses import dataclass, field
from datetime import datetime, timezone
from threading import RLock
from typing import Any, Callable, Optional

from nts.arc.task.schedule.job_scheduler import JobScheduler
from nts.arc.task.schedule.job.jobdata.job_data_map_spec import JobDataMapSpec

log = logging.getLogger(__name__)


@dataclass
class _ScheduledEntry:
    options: Any
    job_data: dict[str, Any] = field(default_factory=dict)
    next_fire_time: Optional[datetime] = None
    job_callable: Optional[Callable[[], None]] = None


class InMemoryScheduler:
    """Minimal process-local stand-in for org.quartz.Scheduler."""

    def __init__(self) -> None:
        self._lock = RLock()
        self._jobs: dict[tuple[str, str], _ScheduledEntry] = {}

    def scheduleJob(self, job_key, options, job_data: dict[str, Any]) -> None:
        key = self._key(job_key)
        with self._lock:
            self._jobs[key] = _ScheduledEntry(
                options=options,
                job_data=dict(job_data),
                next_fire_time=datetime.now(timezone.utc),
            )

    def deleteJob(self, job_key) -> bool:
        key = self._key(job_key)
        with self._lock:
            return self._jobs.pop(key, None) is not None

    def getTriggersOfJob(self, job_key) -> list:
        key = self._key(job_key)
        with self._lock:
            entry = self._jobs.get(key)
            if entry is None:
                return []
            return [entry]

    def getNextFireTime(self, job_key) -> Optional[datetime]:
        key = self._key(job_key)
        with self._lock:
            entry = self._jobs.get(key)
            return None if entry is None else entry.next_fire_time

    @staticmethod
    def _key(job_key) -> tuple[str, str]:
        if hasattr(job_key, "toQuartz"):
            q = job_key.toQuartz()
            return (getattr(q, "group", "DEFAULT"), getattr(q, "name", str(q)))
        if hasattr(job_key, "getGroup") and hasattr(job_key, "getName"):
            return (job_key.getGroup(), job_key.getName())
        name = getattr(job_key, "name", str(job_key))
        group = getattr(job_key, "group", "DEFAULT")
        return (group, name)


class DefaultJobScheduler(JobScheduler):
    _sharedScheduler: Optional[InMemoryScheduler] = None

    def __init__(self, quartz: InMemoryScheduler | None = None) -> None:
        self.quartz = quartz or InMemoryScheduler()
        # JobKeySpec → options; mirrors quartz registry for tests / inspection
        self._jobs: dict[Any, Any] = {}
        DefaultJobScheduler._sharedScheduler = self.quartz
        log.info("DefaultJobScheduler init: %s", self.quartz)

    @classmethod
    def getQuartzScheduler(cls) -> InMemoryScheduler:
        if cls._sharedScheduler is None:
            raise IllegalStateError("Quartz Scheduler is not initialized yet")
        return cls._sharedScheduler

    def scheduleOptions(self, options) -> None:
        self.unschedule(options.jobKey)

        job_data_map = JobDataMapSpec()
        job_data_map.putCurrentScopedContexts()
        if getattr(options, "userData", None) is not None:
            job_data_map.putUserData(options.userData)

        self.quartz.scheduleJob(options.jobKey, options, job_data_map.toMap())
        self._jobs[options.jobKey] = options

    def unschedule(self, jobKey) -> None:
        self.quartz.deleteJob(jobKey)
        self._jobs.pop(jobKey, None)

    def getNextFireTime(self, jobKey) -> Optional[object]:
        dt = self.quartz.getNextFireTime(jobKey)
        if dt is None:
            return None
        try:
            from nts.arc.time.general_date_time import GeneralDateTime

            return GeneralDateTime(dt)
        except Exception:
            return dt


class IllegalStateError(RuntimeError):
    """Raised when shared Quartz/in-memory scheduler is not initialized."""
