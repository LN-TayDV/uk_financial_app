"""func.ws.ai — Ninja routers."""
from __future__ import annotations

from ninja import Router, Schema

from application.web.api.jobs_router import enqueue
from func.app.insight import getInsight

router = Router(tags=["ai"])


class ExplainIn(Schema):
    formulaCode: str | None = "30"
    periodId: str | None = None
    orgTaxId: str | None = None


class AnalyzeIn(Schema):
    topic: str | None = "general"
    orgTaxId: str | None = None
    payload: dict = {}


@router.post("/explain")
def aiExplain(request, body: ExplainIn):
    return getInsight().explain(body.orgTaxId, body.formulaCode, body.periodId)


@router.post("/analyze")
def aiAnalyze(request, body: AnalyzeIn):
    def handler(payload: dict):
        pulse = getInsight().homePulse(payload.get("orgTaxId"))
        return {
            "topic": payload.get("topic"),
            "summary": pulse.get("sourceNote"),
            "roe": pulse.get("roe"),
            "tone": pulse.get("tone"),
            "primaryDecision": pulse.get("primaryDecision"),
        }

    job = enqueue(
        "ai.analyze",
        {"topic": body.topic, "orgTaxId": body.orgTaxId, **(body.payload or {})},
        handler=handler,
    )
    return {"jobId": str(job.pk), "status": job.status, **job.toDto()}
