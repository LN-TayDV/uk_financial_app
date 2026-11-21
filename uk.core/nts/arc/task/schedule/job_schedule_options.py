"""nts.arc.task.schedule.JobScheduleOptions."""
from __future__ import annotations


class JobScheduleOptions:
    def __init__(self, job_key=None, job_class=None, cron_schedule=None, user_data=None) -> None:
        self.jobKey = job_key
        self.jobClass = job_class
        self.cronSchedule = cron_schedule
        self.userData = user_data

    @classmethod
    def builder(cls, job_key, job_class, cron_schedule) -> "_Builder":
        return cls._Builder(job_key, job_class, cron_schedule)

    class _Builder:
        def __init__(self, job_key, job_class, cron_schedule) -> None:
            self._job_key = job_key
            self._job_class = job_class
            self._cron_schedule = cron_schedule
            self._user_data = None

        def userData(self, user_data) -> "JobScheduleOptions._Builder":
            self._user_data = user_data
            return self

        def build(self) -> "JobScheduleOptions":
            return JobScheduleOptions(
                self._job_key, self._job_class, self._cron_schedule, self._user_data
            )
