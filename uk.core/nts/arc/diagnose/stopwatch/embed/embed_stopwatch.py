"""nts.arc.diagnose.stopwatch.embed.EmbedStopwatch — scope holder shell."""
from __future__ import annotations

from nts.arc.diagnose.stopwatch.stopwatch import Stopwatch


class EmbedStopwatch:
    _current: Stopwatch | None = None

    @classmethod
    def current(cls) -> Stopwatch | None:
        return cls._current

    @classmethod
    def set(cls, stopwatch: Stopwatch | None) -> None:
        cls._current = stopwatch

    @classmethod
    def start(cls, name: str = "embed") -> Stopwatch:
        sw = Stopwatch(name, True)
        sw.start()
        cls._current = sw
        return sw

    @classmethod
    def stop(cls) -> Stopwatch | None:
        sw = cls._current
        if sw is not None:
            sw.stop()
        return sw
