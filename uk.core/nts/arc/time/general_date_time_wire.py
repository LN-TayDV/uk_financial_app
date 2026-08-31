"""nts.arc.time.GeneralDateTimeWire — Java wire JSON helpers."""
from __future__ import annotations

from datetime import datetime

from nts.arc.time.general_date_time import GeneralDateTime


class GeneralDateTimeWire:
    @staticmethod
    def toJson(value: GeneralDateTime) -> str:
        return value.localDateTime().strftime("%Y-%m-%dT%H:%M:%S") + "Z"

    @staticmethod
    def fromJson(text: str | None) -> GeneralDateTime | None:
        if text is None or not str(text).strip():
            return None
        cleaned = text.replace("Z", "+00:00") if text.endswith("Z") else text
        dt = datetime.fromisoformat(cleaned)
        if dt.tzinfo is not None:
            dt = dt.replace(tzinfo=None)
        return GeneralDateTime.localDateTime(dt)

    @staticmethod
    def fromLocalDateTime(local_date_time: datetime | None) -> GeneralDateTime | None:
        if local_date_time is None:
            return None
        return GeneralDateTime.localDateTime(local_date_time)
