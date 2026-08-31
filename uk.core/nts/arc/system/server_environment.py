"""nts.arc.system.ServerEnvironment — post-start cache refresh shell."""
from __future__ import annotations


class ServerEnvironment:
    def refreshStaticCaches(self) -> None:
        try:
            from nts.arc.diagnose.stopwatch.embed.embed_stopwatch import EmbedStopwatch

            refresh = getattr(EmbedStopwatch, "refreshConfiguration", None) or getattr(
                EmbedStopwatch, "refresh_configuration", None
            )
            if callable(refresh):
                refresh()
        except Exception:
            pass

