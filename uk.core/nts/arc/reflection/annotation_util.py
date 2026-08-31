"""nts.arc.reflection.AnnotationUtil — attribute annotation scan shell."""
from __future__ import annotations

from typing import Any

from nts.arc.reflection.fields_worker_stream import FieldsWorkerStream


class AnnotationUtil:
    def __init__(self) -> None:
        raise TypeError("AnnotationUtil is a static utility")

    @staticmethod
    def getFieldAnnotated(target_class: type, annotation_marker: Any = None) -> str | None:
        stream = AnnotationUtil.getStreamOfFieldsAnnotated(target_class, annotation_marker)
        return stream.findAny()

    @staticmethod
    def getStreamOfFieldsAnnotated(
        target_class: type, annotation_marker: Any = None
    ) -> FieldsWorkerStream:
        names = [
            name
            for name in dir(target_class)
            if not name.startswith("_") and not callable(getattr(target_class, name, None))
        ]
        if annotation_marker is not None:
            # Python has no field annotations like Java; keep all public attrs
            pass
        return FieldsWorkerStream(names)

