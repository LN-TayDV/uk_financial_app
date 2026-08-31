"""nts.arc.layer.infra.data.entity.type.GeneralDateTimeToDBConverter."""
from __future__ import annotations

from datetime import datetime
from typing import Any

from nts.arc.time.general_date_time import GeneralDateTime


class GeneralDateTimeToDBConverter:
    def convertToDatabaseColumn(self, attribute: GeneralDateTime | None) -> datetime | None:  # noqa: N802
        if attribute is None:
            return None
        local = getattr(attribute, "localDateTime", None)
        if callable(local):
            return local()
        value = getattr(attribute, "_value", None)
        return value if isinstance(value, datetime) else None


    def convertToEntityAttribute(self, db_data: Any) -> GeneralDateTime | None:  # noqa: N802
        if db_data is None:
            return None
        if isinstance(db_data, GeneralDateTime):
            return db_data
        return GeneralDateTime(db_data)

