"""Unit tests for ffr.dom.valuation (DG-03 Corporate Valuation)."""
from __future__ import annotations

from decimal import Decimal

import pytest

from ffr.dom.valuation.dcf_model import DCFModel
from ffr.dom.valuation.model_status import ModelStatus
from ffr.dom.valuation.run_status import RunStatus
from ffr.dom.valuation.valuation_method import ValuationMethod
from ffr.dom.valuation.valuation_model import ValuationModel
from ffr.dom.valuation.valuation_run import ValuationRun
from ffr.dom.valuation.wacc_model import WACCModel


def test_wacc_value():
    w = WACCModel(
        "w-1",
        costOfEquity=Decimal("0.12"),
        costOfDebt=Decimal("0.06"),
        taxRate=Decimal("0.20"),
        equityWeight=Decimal("0.6"),
        debtWeight=Decimal("0.4"),
    )
    # 0.6*0.12 + 0.4*0.06*(1-0.20) = 0.072 + 0.0192 = 0.0912
    assert abs(float(w.waccValue()) - 0.0912) < 1e-9


def test_wacc_weights_must_sum_to_one():
    with pytest.raises(ValueError):
        WACCModel(
            "w-1",
            costOfEquity=Decimal("0.12"),
            costOfDebt=Decimal("0.06"),
            taxRate=Decimal("0.20"),
            equityWeight=Decimal("0.7"),
            debtWeight=Decimal("0.4"),
        )


def test_dcf_enterprise_value():
    # FCF [100,100,100], r=0.10, g=0.02 ; TV = 100*1.02/(0.10-0.02)=1275
    dcf = DCFModel(
        "d-1",
        forecastPeriods=3,
        freeCashFlows=[Decimal(100), Decimal(100), Decimal(100)],
        discountRate=Decimal("0.10"),
        terminalGrowthRate=Decimal("0.02"),
    )
    tv = dcf.terminalValue()
    assert abs(float(tv) - 1275.0) < 1e-9
    ev = dcf.enterpriseValue()
    assert ev > 0


def test_dcf_fcf_count_mismatch():
    with pytest.raises(ValueError):
        DCFModel(
            "d-1",
            forecastPeriods=3,
            freeCashFlows=[Decimal(100), Decimal(100)],  # only 2
            discountRate=Decimal("0.10"),
            terminalGrowthRate=Decimal("0.02"),
        )


def test_run_complete_only_when_completed_exposes_result():
    run = ValuationRun("r-1", "m-1", "2026-06-30", "USD")
    assert run.status is RunStatus.QUEUED
    assert run.resultValue is None
    run.start()
    run.complete(Decimal(1000), wacc=Decimal("0.09"), terminalValue=Decimal(500))
    assert run.status is RunStatus.COMPLETED
    assert run.resultValue == Decimal(1000)
    assert run.wacc == Decimal("0.09")


def test_run_fail_requires_error():
    run = ValuationRun("r-1", "m-1", "2026-06-30", "USD")
    with pytest.raises(ValueError):
        run.fail("")  # empty error
    run.fail("bad assumptions")
    assert run.status is RunStatus.FAILED
    assert run.resultValue is None


def test_model_lifecycle():
    m = ValuationModel("m-1", "DCF", ValuationMethod.DCF, "USD")
    assert m.status is ModelStatus.DRAFT
    m.publish()
    assert m.status is ModelStatus.PUBLISHED
    m.archive()
    assert m.status is ModelStatus.ARCHIVED
    with pytest.raises(ValueError):
        m.publish()  # ARCHIVED cannot publish