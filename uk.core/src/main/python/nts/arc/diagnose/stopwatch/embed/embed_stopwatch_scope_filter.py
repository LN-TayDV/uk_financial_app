"""nts.arc.diagnose.stopwatch.embed.EmbedStopwatchScopeFilter — middleware shell."""
from __future__ import annotations

from nts.arc.diagnose.stopwatch.embed.embed_stopwatch import EmbedStopwatch


class EmbedStopwatchScopeFilter:
    """Binds EmbedStopwatch around a request; thin Django/ASGI-agnostic shell."""

    def __init__(self, get_response=None) -> None:
        self.get_response = get_response

    def __call__(self, request):
        EmbedStopwatch.start("request")
        try:
            if self.get_response is None:
                return None
            return self.get_response(request)
        finally:
            EmbedStopwatch.stop()
