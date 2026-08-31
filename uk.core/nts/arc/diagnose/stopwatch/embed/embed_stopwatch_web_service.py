"""nts.arc.diagnose.stopwatch.embed.EmbedStopwatchWebService."""
from __future__ import annotations

from nts.arc.diagnose.stopwatch.embed.embed_stopwatch import EmbedStopwatch
from nts.arc.layer.app.command.java_type_result import JavaTypeResult


class EmbedStopwatchWebService:
    def reinit(self) -> JavaTypeResult[str]:
        EmbedStopwatch.set(None)
        return JavaTypeResult("OK")
