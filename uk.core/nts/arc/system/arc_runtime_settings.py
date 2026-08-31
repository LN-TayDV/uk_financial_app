"""nts.arc.system.ArcRuntimeSettings — runtime flag shell (Django/env)."""
from __future__ import annotations

import os


class ArcRuntimeSettings:
    _instance: "ArcRuntimeSettings | None" = None

    def __init__(self, settings: dict[str, str] | None = None) -> None:
        self._settings = dict(settings or {})
        ArcRuntimeSettings._instance = self

    @staticmethod
    def _get(key: str, default: str | None = None) -> str | None:
        inst = ArcRuntimeSettings._instance
        if inst is not None and key in inst._settings:
            return inst._settings[key]
        return os.environ.get(key, default)

    @staticmethod
    def isDebugMode() -> bool:
        return ArcRuntimeSettings._isOn(
            ArcRuntimeSettings._get("arc.system.debug-mode")
            or ArcRuntimeSettings._get("nts.arc.system.debugmode")
        )

    @staticmethod
    def isEnabledEmbedStopwatches() -> bool:
        return ArcRuntimeSettings._isOn(
            ArcRuntimeSettings._get("arc.diagnose.embed-stopwatch")
            or ArcRuntimeSettings._get("nts.arc.diagnose.performance.embedstopwatch")
        )

    @staticmethod
    def responseTimeLogOptions() -> str | None:
        return ArcRuntimeSettings._get("arc.diagnose.response-time-log") or ArcRuntimeSettings._get(
            "nts.arc.diagnose.performance.responsetime"
        )

    @staticmethod
    def getAsyncCorePoolSize() -> int:
        raw = ArcRuntimeSettings._get("arc.async.core-pool-size")
        if raw is None or not str(raw).strip():
            return 4
        return int(raw)

    @staticmethod
    def isResponseTimeLogEnabled(environment: object | None = None) -> bool:
        value = ArcRuntimeSettings.responseTimeLogOptions()
        if (value is None or not str(value).strip()) and environment is not None:
            getter = getattr(environment, "get", None) or getattr(environment, "getProperty", None)
            if callable(getter):
                value = getter("arc.diagnose.response-time-log") or getter(
                    "nts.arc.diagnose.performance.responsetime"
                )
        return bool(value) and str(value).strip().lower().startswith("on")

    @staticmethod
    def _isOn(value: str | None) -> bool:
        return value is not None and str(value).strip().lower() == "on"
