"""nts.arc.task.schedule.job.TriggerKeySpec."""
from __future__ import annotations


class TriggerKeySpec:
    def __init__(self, name: str, group: str = "DEFAULT") -> None:
        self.name = name
        self.group = group

    @classmethod
    def of(cls, name: str, group: str = "DEFAULT") -> "TriggerKeySpec":
        return cls(name, group)
