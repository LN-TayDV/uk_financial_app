"""nts.arc.layer.ws.json.serializer.GeneralDateTimeDeserializer."""
from __future__ import annotations

from nts.arc.time.general_date_time import GeneralDateTime
from nts.arc.time.general_date_time_wire import GeneralDateTimeWire


class GeneralDateTimeDeserializer:
    @staticmethod
    def deserialize(text: str | None) -> GeneralDateTime | None:
        return GeneralDateTimeWire.fromJson(text)
