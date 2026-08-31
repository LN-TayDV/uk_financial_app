"""nts.arc.task.schedule.job.JobKeySpec."""
from __future__ import annotations

from dataclasses import dataclass
from typing import Any


@dataclass(frozen=True)
class _QuartzJobKey:
    name: str
    group: str

    def getName(self) -> str:
        return self.name

    def getGroup(self) -> str:
        return self.group


@dataclass(frozen=True)
class JobKeySpec:
    tenantCode: str
    subGroupId: str
    jobId: str

    GROUP_DELIMITER = "@"
    SERIALIZE_DELIMITER = "/"

    @classmethod
    def of(cls, name: str, group: str = "DEFAULT") -> "JobKeySpec":
        """Compat helper: treat name as jobId and group as tenant@subGroup or DEFAULT."""
        if cls.GROUP_DELIMITER in group:
            tenant, sub = group.split(cls.GROUP_DELIMITER, 1)
        else:
            tenant, sub = group, "DEFAULT"
        return cls(tenant, sub, name)

    @classmethod
    def restore(cls, group_or_key: Any, name: str | None = None) -> "JobKeySpec":
        if name is None:
            # restore(JobKey)
            job_key = group_or_key
            return cls.restore(job_key.getGroup(), job_key.getName())
        group = group_or_key
        parts = str(group).split(cls.GROUP_DELIMITER)
        tenant_code = parts[0]
        sub_group_id = parts[1] if len(parts) > 1 else "DEFAULT"
        return cls(tenant_code, sub_group_id, name)

    @classmethod
    def deserialize(cls, serialized: str) -> "JobKeySpec":
        parts = serialized.split(cls.SERIALIZE_DELIMITER, 1)
        group = parts[0]
        name = parts[1] if len(parts) > 1 else ""
        return cls.restore(group, name)

    def getGroup(self) -> str:
        return f"{self.tenantCode}{self.GROUP_DELIMITER}{self.subGroupId}"

    def getName(self) -> str:
        return self.jobId

    @property
    def name(self) -> str:
        return self.getName()

    @property
    def group(self) -> str:
        return self.getGroup()

    def toQuartz(self) -> _QuartzJobKey:
        return _QuartzJobKey(name=self.getName(), group=self.getGroup())

    def serialize(self) -> str:
        return f"{self.getGroup()}{self.SERIALIZE_DELIMITER}{self.getName()}"

    def __repr__(self) -> str:
        return f"JobKeySpec({self.getGroup()}.{self.getName()})"
