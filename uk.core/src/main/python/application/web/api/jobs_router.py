"""application.web.api.jobs_router — thin Ninja over nts.arc.task.webapi."""
from __future__ import annotations

from dataclasses import dataclass
from typing import Any, Callable

from ninja import Router, Schema
from ninja.errors import HttpError

from nts.arc.task.webapi import AsyncTaskInfoWebService

router = Router(tags=["jobs"])
compat_router = Router(tags=["jobs-compat"])

_ws = AsyncTaskInfoWebService()


@dataclass
class JobHandle:
    """FE-friendly job DTO (replaces former Django AsyncJob)."""

    id: str
    job_type: str
    status: str
    payload: dict
    result: dict
    error: str | None = None

    @property
    def pk(self) -> str:
        return self.id

    def toDto(self) -> dict[str, Any]:
        done = self.status in {"DONE", "COMPLETED"}
        pending = self.status in {"PENDING"}
        return {
            "id": self.id,
            "jobType": self.job_type,
            "status": "DONE" if self.status == "COMPLETED" else self.status,
            "payload": self.payload,
            "result": self.result,
            "error": self.error,
            "createdAt": None,
            "updatedAt": None,
            "taskId": self.id,
            "state": "DONE" if self.status == "COMPLETED" else self.status,
            "progress": 100 if done else (0 if pending else 50),
        }


def enqueue(
    job_type: str,
    payload: dict | None = None,
    handler: Callable[[dict], Any] | None = None,
) -> JobHandle:
    body = payload or {}

    def run() -> Any:
        if handler:
            return handler(body)
        return {"ok": True, "echo": body}

    dto = _ws.enqueueSync(run)
    err = dto.get("error")
    err_msg = err.get("message") if isinstance(err, dict) else None
    status = str(dto.get("status") or "PENDING")
    if status == "COMPLETED":
        status = "DONE"
    elif status == "ABORTED":
        status = "FAILED"
    result = dto.get("result")
    if result is not None and not isinstance(result, dict):
        result = {"value": result}
    return JobHandle(
        id=str(dto["id"]),
        job_type=job_type,
        status=status,
        payload=body,
        result=result or {},
        error=err_msg,
    )


class EnqueueIn(Schema):
    jobType: str = "generic"
    payload: dict = {}


@router.post("/enqueue")
def jobsEnqueue(request, body: EnqueueIn):
    job = enqueue(body.jobType, body.payload)
    return job.toDto()


@router.get("/{job_id}")
def jobsStatus(request, job_id: str):
    dto = _ws.get(job_id)
    if dto is None:
        raise HttpError(404, {"code": "NOT_FOUND", "message": "Không tìm thấy job"})
    status = str(dto.get("status") or "PENDING")
    if status == "COMPLETED":
        status = "DONE"
    elif status == "ABORTED":
        status = "FAILED"
    result = dto.get("result")
    if result is not None and not isinstance(result, dict):
        result = {"value": result}
    err = dto.get("error")
    handle = JobHandle(
        id=str(dto["id"]),
        job_type="generic",
        status=status,
        payload={},
        result=result or {},
        error=err.get("message") if isinstance(err, dict) else None,
    )
    return handle.toDto()


@compat_router.get("/info/{job_id}")
@compat_router.post("/info/{job_id}")
def compatTaskInfo(request, job_id: str):
    return jobsStatus(request, job_id)
