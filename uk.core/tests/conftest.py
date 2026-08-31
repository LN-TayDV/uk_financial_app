from __future__ import annotations

import pathsetup

pathsetup.setup()

import pytest

from application.web.fixtures import resetOverlay
from ffr.ws.cashflow.cashflow_web_service import resetCashflowSingletons
from func.app.insight import resetInsightSingleton


@pytest.fixture(autouse=True)
def _resetState():
    resetOverlay()
    resetInsightSingleton()
    resetCashflowSingletons()
    yield
    resetOverlay()
    resetInsightSingleton()
    resetCashflowSingletons()
