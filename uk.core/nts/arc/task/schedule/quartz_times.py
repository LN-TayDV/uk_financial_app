"""nts.arc.task.schedule.QuartzTimes."""
from __future__ import annotations

from datetime import datetime
from typing import Any, Optional


class QuartzTimes:
    def __init__(self) -> None:
        raise TypeError("QuartzTimes is a static utility")

    @staticmethod
    def toGeneralDateTime(date: Any) -> Optional[Any]:
        if date is None:
            return None
        return QuartzTimes.fromDate(date)

    @staticmethod
    def fromDate(date: Any):
        from nts.arc.time.general_date_time import GeneralDateTime

        if isinstance(date, datetime):
            return GeneralDateTime(date)
        if hasattr(date, "toInstant"):
            return GeneralDateTime.fromInstant(date.toInstant())
        return GeneralDateTime(date)

    @staticmethod
    def nextFireTime(trigger: Any) -> Optional[Any]:
        nft = getattr(trigger, "next_fire_time", None)
        if nft is None and hasattr(trigger, "getNextFireTime"):
            nft = trigger.getNextFireTime()
        return QuartzTimes.toGeneralDateTime(nft)

    @staticmethod
    def scheduledFireTime(context: Any) -> Optional[Any]:
        nft = getattr(context, "next_fire_time", None)
        if nft is None and hasattr(context, "getNextFireTime"):
            nft = context.getNextFireTime()
        return QuartzTimes.toGeneralDateTime(nft)

    @staticmethod
    def toDate(general_date_time) -> Optional[datetime]:
        if general_date_time is None:
            return None
        if hasattr(general_date_time, "toLocalDateTime"):
            return general_date_time.toLocalDateTime()
        if hasattr(general_date_time, "localDateTime"):
            ldt = general_date_time.localDateTime()
            return ldt
        if isinstance(general_date_time, datetime):
            return general_date_time
        return None

    @staticmethod
    def toInstant(general_date_time):
        dt = QuartzTimes.toDate(general_date_time)
        return None if dt is None else dt
