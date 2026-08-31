"""nts.arc.time.minutesbased.MinutesBasedTimeParser."""
from __future__ import annotations

import re


class MinutesBasedTimeParser:
    _HM = re.compile(r"^(\d{1,3}):(\d{2})$")

    @classmethod
    def parse(cls, text: str) -> int:
        """Return total minutes from H:mm (or plain int minutes)."""
        text = (text or "").strip()
        if text.isdigit() or (text.startswith("-") and text[1:].isdigit()):
            return int(text)
        m = cls._HM.match(text)
        if not m:
            raise ValueError(f"Invalid minutes-based time: {text}")
        hours, minutes = int(m.group(1)), int(m.group(2))
        if minutes >= 60:
            raise ValueError(f"Invalid minutes: {text}")
        return hours * 60 + minutes

    @classmethod
    def format(cls, total_minutes: int) -> str:
        sign = "-" if total_minutes < 0 else ""
        v = abs(int(total_minutes))
        return f"{sign}{v // 60}:{v % 60:02d}"
