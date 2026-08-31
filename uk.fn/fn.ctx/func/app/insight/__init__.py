"""func.app.insight — InsightAppService (Java port location)."""
from func.app.insight.insight_app_service import (
    DEFAULT_ORG,
    InsightService,
    getInsight,
    resetInsightSingleton,
)

__all__ = ["DEFAULT_ORG", "InsightService", "get_insight", "reset_insight_singleton"]
