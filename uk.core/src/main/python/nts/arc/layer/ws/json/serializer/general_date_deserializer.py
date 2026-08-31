"""nts.arc.layer.ws.json.serializer.GeneralDateDeserializer."""
from __future__ import annotations

from nts.arc.time.general_date import GeneralDate
from nts.arc.time.general_date_wire import GeneralDateWire


class GeneralDateDeserializer:
    @staticmethod
    def deserialize(text: str | None) -> GeneralDate | None:
        return GeneralDateWire.fromJsonInstant(text)
