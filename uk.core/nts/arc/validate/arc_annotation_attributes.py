"""nts.arc.validate.ArcAnnotationAttributes — attribute map helper (Python stub)."""
from __future__ import annotations

from typing import Any


class ArcAnnotationAttributes:
    def __init__(self) -> None:
        raise TypeError("ArcAnnotationAttributes is a utility holder")

    @staticmethod
    def asMap(annotation: Any) -> dict[str, Any]:
        if annotation is None:
            return {}
        if isinstance(annotation, dict):
            return dict(annotation)
        if hasattr(annotation, "__dict__"):
            return {k: v for k, v in vars(annotation).items() if not k.startswith("_")}
        return {}
