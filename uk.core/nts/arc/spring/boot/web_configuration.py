"""nts.arc.spring.boot.WebConfiguration — filter registration shell."""
from __future__ import annotations

from nts.arc.spring.boot.arc_web_filter_order import ArcWebFilterOrder


class WebConfiguration:
    """Java Spring @Configuration — Python shell; orders match ArcWebFilterOrder."""

    FILTER_ORDERS = {
        "webAppRouting": ArcWebFilterOrder.WEB_APP_ROUTING,
        "arcAppContext": ArcWebFilterOrder.APP_CONTEXT,
        "arcScopedContext": ArcWebFilterOrder.SCOPED_CONTEXT,
        "arcObservability": ArcWebFilterOrder.OBSERVABILITY,
        "requestPreProcessor": ArcWebFilterOrder.REQUEST_PREPROCESSOR,
        "csrfProtection": ArcWebFilterOrder.CSRF,
        "httpSubSession": ArcWebFilterOrder.SUB_SESSION,
        "responseTime": ArcWebFilterOrder.RESPONSE_TIME,
    }
