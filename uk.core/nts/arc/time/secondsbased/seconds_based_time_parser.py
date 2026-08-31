"""nts.arc.time.secondsbased.SecondsBasedTimeParser."""
from __future__ import annotations

import re


class SecondsBasedTimeParser:
    _HMS = re.compile(r"^(\d{1,3}):(\d{2}):(\d{2})$")
    _HM = re.compile(r"^(\d{1,3}):(\d{2})$")

    @classmethod
    def parse(cls, text: str) -> int:
        text = (text or "").strip()
        if text.isdigit() or (text.startswith("-") and text[1:].isdigit()):
            return int(text)
        m = cls._HMS.match(text)
        if m:
            h, mi, s = int(m.group(1)), int(m.group(2)), int(m.group(3))
            if mi >= 60 or s >= 60:
                raise ValueError(f"Invalid seconds-based time: {text}")
            return h * 3600 + mi * 60 + s
        m = cls._HM.match(text)
        if m:
            h, mi = int(m.group(1)), int(m.group(2))
            if mi >= 60:
                raise ValueError(f"Invalid seconds-based time: {text}")
            return h * 3600 + mi * 60
        raise ValueError(f"Invalid seconds-based time: {text}")

    @classmethod
    def format(cls, total_seconds: int) -> str:
        sign = "-" if total_seconds < 0 else ""
        v = abs(int(total_seconds))
        h, rem = divmod(v, 3600)
        mi, s = divmod(rem, 60)
        return f"{sign}{h}:{mi:02d}:{s:02d}"
