"""nts.arc.task.schedule.JobScheduler."""
from __future__ import annotations

from abc import ABC, abstractmethod
from typing import Optional


class JobScheduler(ABC):
    def schedule(self, *args, **kwargs) -> None:
        if len(args) == 1:
            return self.scheduleOptions(args[0])
        job_key, job_class, cron_schedule = args[0], args[1], args[2]
        user_data = args[3] if len(args) > 3 else kwargs.get("userData")
        from nts.arc.task.schedule.job_schedule_options import JobScheduleOptions
        from nts.arc.task.schedule.job.jobdata.scheduled_job_user_data import ScheduledJobUserData

        opts = JobScheduleOptions.builder(job_key, job_class, cron_schedule)
        opts.userData(user_data or ScheduledJobUserData())
        return self.scheduleOptions(opts.build())

    @abstractmethod
    def scheduleOptions(self, options) -> None: ...

    @abstractmethod
    def unschedule(self, jobKey) -> None: ...

    @abstractmethod
    def getNextFireTime(self, jobKey) -> Optional[object]: ...
