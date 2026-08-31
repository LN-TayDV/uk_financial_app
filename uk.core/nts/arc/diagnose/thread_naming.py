"""nts.arc.diagnose.ThreadNaming."""
from __future__ import annotations

import threading
from dataclasses import dataclass


@dataclass(frozen=True, slots=True)
class ThreadNaming:
    originalName: str

    @staticmethod
    def change(new_name: str) -> ThreadNaming:
        current = threading.current_thread()
        original = current.name
        current.name = new_name
        return ThreadNaming(original)

    @staticmethod
    def currentThreadName() -> str:  # noqa: N802
        return threading.current_thread().name


    @staticmethod
    def stackName(child_name: str) -> str:  # noqa: N802
        return f"{child_name} << {ThreadNaming.currentThreadName()}"


    def restore(self) -> None:
        threading.current_thread().name = self.originalName
