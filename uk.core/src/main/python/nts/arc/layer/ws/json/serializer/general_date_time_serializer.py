"""nts.arc.layer.ws.json.serializer.GeneralDateTimeSerializer — ISO helpers."""
from __future__ import annotations

from nts.arc.time.general_date_time import GeneralDateTime


class GeneralDateTimeSerializer:
    @staticmethod
    def serialize(value: GeneralDateTime | None) -> str | None:
        if value is None:
            return None
        return value.format("ISO")

    @staticmethod
    def deserialize(text: str | None) -> GeneralDateTime | None:
        if text is None or not str(text).strip():
            return None
        return GeneralDateTime.parse(text, "ISO")
