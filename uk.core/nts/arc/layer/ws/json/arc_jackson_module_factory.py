"""nts.arc.layer.ws.json.ArcJacksonModuleFactory — shell."""
from __future__ import annotations


class ArcJacksonModuleFactory:
    @staticmethod
    def create():
        return {
            "GeneralDate": "nts.arc.layer.ws.json.serializer.GeneralDateSerializer",
            "GeneralDateTime": "nts.arc.layer.ws.json.serializer.GeneralDateTimeSerializer",
        }
