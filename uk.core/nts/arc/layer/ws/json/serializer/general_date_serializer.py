"""nts.arc.layer.ws.json.serializer.GeneralDateSerializer — ISO helpers."""
from __future__ import annotations

from nts.arc.time.general_date import GeneralDate


class GeneralDateSerializer:
    @staticmethod
    def serialize(value: GeneralDate | None) -> str | None:
        if value is None:
            return None
        return value.format("ISO")

    @staticmethod
    def deserialize(text: str | None) -> GeneralDate | None:
        if text is None or not str(text).strip():
            return None
        # accept ISO date or instant prefix
        return GeneralDate.parse(text[:10], "ISO")
