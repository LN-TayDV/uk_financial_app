"""nts.arc.i18n.format.DateTimeTranscoderUS."""
from __future__ import annotations

from typing import Callable

from nts.arc.i18n.format.date_time_transcoder import DateTimeTranscoder


class DateTimeTranscoderUS(DateTimeTranscoder):
    def create(self) -> dict[str, Callable[[str], str]]:
        return self.createFormatterMap(DateTimeTranscoderUS())
