"""nts.arc.spring.boot.properties.ArcProperties — arc.* config shell."""
from __future__ import annotations

from dataclasses import dataclass, field


@dataclass
class ArcProperties:
    server: "ArcProperties.Server" = field(default_factory=lambda: ArcProperties.Server())
    async_: "ArcProperties.Async" = field(default_factory=lambda: ArcProperties.Async())
    observability: "ArcProperties.Observability" = field(
        default_factory=lambda: ArcProperties.Observability()
    )
    web: "ArcProperties.Web" = field(default_factory=lambda: ArcProperties.Web())
    web_app: "ArcProperties.WebApp" = field(default_factory=lambda: ArcProperties.WebApp())
    application: "ArcProperties.Application" = field(
        default_factory=lambda: ArcProperties.Application()
    )
    primitive_value: "ArcProperties.PrimitiveValue" = field(
        default_factory=lambda: ArcProperties.PrimitiveValue()
    )
    performance: "ArcProperties.Performance" = field(
        default_factory=lambda: ArcProperties.Performance()
    )
    dev: "ArcProperties.Dev" = field(default_factory=lambda: ArcProperties.Dev())
    system: "ArcProperties.SystemSettings" = field(
        default_factory=lambda: ArcProperties.SystemSettings()
    )
    diagnose: "ArcProperties.Diagnose" = field(default_factory=lambda: ArcProperties.Diagnose())

    # Java bean getter names
    def getAsync(self) -> "ArcProperties.Async":
        return self.async_

    @dataclass
    class Server:
        exposes_error_details: bool = False
        performance_warn_threshold_ms: int = 500

    @dataclass
    class Async:
        core_pool_size: int = 4

        def getCorePoolSize(self) -> int:
            return self.core_pool_size

    @dataclass
    class Observability:
        enabled: bool = True
        warn_slow_requests: bool = True

    @dataclass
    class Web:
        problem_details: bool = False

    @dataclass
    class WebApp:
        default_id: str = "fn"

    @dataclass
    class Application:
        name: str | None = None

    @dataclass
    class PrimitiveValue:
        search_packages: str = (
            "nts.arc.time.calendar,nts.arc.time,application.domain.primitive"
        )

    @dataclass
    class Performance:
        log_dir: str = ""

    @dataclass
    class Dev:
        proxy_enabled: bool = False
        proxy_port: int = 8085

    @dataclass
    class SystemSettings:
        debug_mode: str = "off"

    @dataclass
    class Diagnose:
        embed_stopwatch: str = "off"
        response_time_log: str = "off"
