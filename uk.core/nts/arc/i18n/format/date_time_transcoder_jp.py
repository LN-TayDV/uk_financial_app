"""nts.arc.i18n.format.DateTimeTranscoderJP."""
from __future__ import annotations

from typing import Callable

from nts.arc.i18n.format.date_time_transcoder import DateTimeTranscoder


class DateTimeTranscoderJP(DateTimeTranscoder):
    def create(self) -> dict[str, Callable[[str], str]]:
        return self.createFormatterMap(DateTimeTranscoderJP())
