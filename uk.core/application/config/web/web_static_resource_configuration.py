"""application.config.web.WebStaticResourceConfiguration — static path shell."""
from __future__ import annotations


class WebStaticResourceConfiguration:
    def __init__(self, resource_locations: list[str] | None = None) -> None:
        self.resource_locations = list(resource_locations or ["classpath:/static/"])

    def addResourceHandlers(self, registry: dict | None = None) -> dict:  # noqa: N802
        mapping = registry if registry is not None else {}
        mapping["/**"] = list(self.resource_locations)
        return mapping

