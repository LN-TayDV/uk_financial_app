"""nts.arc.i18n.format.DateTimeFormatProvider."""
from __future__ import annotations

from nts.arc.i18n.format.date_time_transcoder import DateTimeTranscoder
from nts.arc.i18n.format.date_time_transcoder_jp import DateTimeTranscoderJP
from nts.arc.i18n.format.date_time_transcoder_us import DateTimeTranscoderUS
from nts.arc.i18n.language_consts import LanguageConsts


class DateTimeFormatProvider:
    LocaleTranscoderMap: dict[str, DateTimeTranscoder] = {
        LanguageConsts.DEFAULT_LANGUAGE_ID: DateTimeTranscoderJP(),
        "en": DateTimeTranscoderUS(),
    }

    @classmethod
    def get(cls, language_id: str) -> DateTimeTranscoder:
        return cls.LocaleTranscoderMap.get(
            language_id, cls.LocaleTranscoderMap[LanguageConsts.DEFAULT_LANGUAGE_ID]
        )
