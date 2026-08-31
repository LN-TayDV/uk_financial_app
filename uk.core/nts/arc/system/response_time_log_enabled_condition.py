"""nts.arc.system.ResponseTimeLogEnabledCondition — Spring Condition shell."""
from __future__ import annotations

from nts.arc.system.arc_runtime_settings import ArcRuntimeSettings


class ResponseTimeLogEnabledCondition:
    def matches(self, context: object | None = None, metadata: object | None = None) -> bool:
        environment = None
        if context is not None:
            environment = getattr(context, "environment", None) or getattr(
                context, "getEnvironment", lambda: None
            )()
        return ArcRuntimeSettings.isResponseTimeLogEnabled(environment)
