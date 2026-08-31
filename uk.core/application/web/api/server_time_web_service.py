"""application.web.api.ServerTimeWebService — Java path parity."""
from __future__ import annotations

from nts.arc.time.general_date_time import GeneralDateTime


class ServerTimeWebService:
    def today(self) -> str:
        return GeneralDateTime.now().toString("yyyy/MM/dd")

    def now(self) -> str:
        return GeneralDateTime.now().toString()
