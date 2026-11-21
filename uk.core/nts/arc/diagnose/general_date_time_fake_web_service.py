"""nts.arc.diagnose.GeneralDateTimeFakeWebService — clock override shell."""
from __future__ import annotations

from nts.arc.time.general_date_time import GeneralDateTime


class GeneralDateTimeFakeWebService:
    """Allows tests to pin GeneralDateTime.now() when supported by time module."""

    def __init__(self) -> None:
        self._fake: GeneralDateTime | None = None

    def set(self, value: GeneralDateTime | None) -> None:
        self._fake = value

    def get(self) -> GeneralDateTime | None:
        return self._fake

    def clear(self) -> None:
        self._fake = None
