"""nts.arc.time.GeneralDateWire — Java wire JSON helpers."""
from __future__ import annotations

from datetime import date, datetime

from nts.arc.time.general_date import GeneralDate


class GeneralDateWire:
    JSON_DATE = "%Y/%m/%d"

    @staticmethod
    def toJson(value: GeneralDate) -> str:
        return value.toLocalDate().strftime(GeneralDateWire.JSON_DATE)

    @staticmethod
    def fromJsonInstant(text: str | None) -> GeneralDate | None:
        if text is None or not str(text).strip():
            return None
        # ISO-8601 instant → local date
        cleaned = text.replace("Z", "+00:00") if text.endswith("Z") else text
        try:
            dt = datetime.fromisoformat(cleaned)
            return GeneralDate.localDate(dt.date())
        except ValueError:
            # also accept yyyy/MM/dd
            if "/" in text:
                return GeneralDate.fromString(text[:10], "yyyy/MM/dd")
            return GeneralDate.parse(text[:10])

    @staticmethod
    def fromLocalDate(local_date: date | None) -> GeneralDate | None:
        if local_date is None:
            return None
        return GeneralDate.localDate(local_date)
