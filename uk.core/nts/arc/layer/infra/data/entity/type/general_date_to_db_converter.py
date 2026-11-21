"""nts.arc.layer.infra.data.entity.type.GeneralDateToDBConverter."""
from __future__ import annotations

from datetime import date
from typing import Any

from nts.arc.time.general_date import GeneralDate


class GeneralDateToDBConverter:
    def convertToDatabaseColumn(self, attribute: GeneralDate | None) -> date | None:  # noqa: N802
        if attribute is None:
            return None
        local = getattr(attribute, "localDate", None) or getattr(attribute, "to_date", None)
        if callable(local):
            return local()
        value = getattr(attribute, "_value", None) or getattr(attribute, "value", None)
        if isinstance(value, date):
            return value
        return None


    def convertToEntityAttribute(self, db_data: Any) -> GeneralDate | None:  # noqa: N802
        if db_data is None:
            return None
        if isinstance(db_data, GeneralDate):
            return db_data
        if hasattr(GeneralDate, "localDate"):
            factory = GeneralDate.localDate
            if callable(factory):
                return factory(db_data)  # type: ignore[misc]
        return GeneralDate(db_data)  # type: ignore[call-arg]

