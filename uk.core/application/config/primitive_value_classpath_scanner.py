"""application.config.PrimitiveValueClasspathScanner — registry scan shell."""
from __future__ import annotations

from nts.arc.validate.primitive_value_class_registry import PrimitiveValueClassRegistry


class PrimitiveValueClasspathScanner:
    def __init__(self, search_packages: str = "") -> None:
        self.search_packages = search_packages
        self._registered: set[str] = set()

    def afterPropertiesSet(self) -> None:  # noqa: N802
        for pkg in (p.strip() for p in self.search_packages.split(",")):
            if not pkg:
                continue
            self._registered.add(pkg)
        # Soft-touch registry so it exists
        _ = PrimitiveValueClassRegistry


    def registeredPackages(self) -> set[str]:
        return set(self._registered)
