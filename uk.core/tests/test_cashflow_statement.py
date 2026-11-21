"""Test cash flow statement domain + app service + endpoint (ACC-001).

Coverage:
  - CashFlowStatement entity (computed fields: totalInflow, totalOutflow, netFlow, cumulative, breach)
  - CashFlowStatementService (findByPeriod, seed from fixture)
  - GET /api/v1/ffr/cashflow/statement endpoint
"""
from __future__ import annotations

from decimal import Decimal

import pytest
from django.test import Client

from ffr.app.cashflow.cash_flow_statement_service import CashFlowStatementService
from ffr.dom.cashflow.cash_flow_statement import CashFlowStatement, CashMovement
from ffr.infra.repository.cashflow.in_memory_cash_flow_statement_repository import (
    InMemoryCashFlowStatementRepository,
)


@pytest.mark.django_db
class TestCashFlowStatementDomain:
    """Domain entity tests."""

    def test_totalInflow(self):
        """BR-ACC001-003: tính tổng dòng vào."""
        movements = [
            CashMovement("CF001", "2026-07-01", "INFLOW", "OPERATING", _amount(45.0), "PENDING", "Thu tiền", "NAP-001"),
            CashMovement("CF002", "2026-07-15", "INFLOW", "OPERATING", _amount(35.0), "PENDING", "Thu tiền", "NAP-003"),
            CashMovement("CF003", "2026-08-01", "OUTFLOW", "OPERATING", _amount(38.0), "COMPLETED", "Chi trả", "WIT-001"),
        ]
        stmt = CashFlowStatement("2026-Q3", "ABC", movements)

        assert stmt.totalInflow().v() == Decimal("80.0")
        assert stmt.totalOutflow().v() == Decimal("38.0")
        assert stmt.netFlow().v() == Decimal("42.0")

    def test_cumulativeBalance(self):
        """BR-ACC001-004: số dư luỹ kế theo ngày (đã sort)."""
        movements = [
            CashMovement("CF001", "2026-07-01", "INFLOW", "OPERATING", _amount(45.0), "PENDING", "Thu tiền", "NAP-001"),
            CashMovement("CF002", "2026-07-15", "OUTFLOW", "OPERATING", _amount(38.0), "COMPLETED", "Chi trả", "WIT-001"),
            CashMovement("CF003", "2026-08-01", "INFLOW", "OPERATING", _amount(22.0), "PENDING", "Thu tiền", "NAP-002"),
        ]
        stmt = CashFlowStatement("2026-Q3", "ABC", movements)

        cumulative = stmt.cumulativeBalance()
        assert len(cumulative) == 3
        assert cumulative[0] == ("2026-07-01", Decimal("45.0"))
        assert cumulative[1] == ("2026-07-15", Decimal("7.0"))  # 45 - 38
        assert cumulative[2] == ("2026-08-01", Decimal("29.0"))  # 7 + 22

    def test_findBreachDate(self):
        """BR-ACC001-005: tìm ngày đầu tiên cumulative < safetyThreshold."""
        movements = [
            CashMovement("CF001", "2026-07-01", "INFLOW", "OPERATING", _amount(45.0), "PENDING", "Thu tiền", "NAP-001"),
            CashMovement("CF002", "2026-07-15", "OUTFLOW", "OPERATING", _amount(50.0), "COMPLETED", "Chi trả", "WIT-001"),  # breach
            CashMovement("CF003", "2026-08-01", "INFLOW", "OPERATING", _amount(22.0), "PENDING", "Thu tiền", "NAP-002"),
        ]
        stmt = CashFlowStatement("2026-Q3", "ABC", movements)

        safety_threshold = Decimal("20.0")
        breach_date = stmt.findBreachDate(safety_threshold)
        assert breach_date == "2026-07-15"  # cumulative = -5.0 < 20.0

    def test_toDict(self):
        """Serialize to wire format."""
        movements = [
            CashMovement("CF001", "2026-07-01", "INFLOW", "OPERATING", _amount(45.0), "PENDING", "Thu tiền", "NAP-001"),
        ]
        stmt = CashFlowStatement("2026-Q3", "ABC", movements)

        wire = stmt.toDict()
        assert wire["periodId"] == "2026-Q3"
        assert wire["accountId"] == "ABC"
        assert wire["totalInflow"] == 45.0
        assert wire["totalOutflow"] == 0.0
        assert wire["netFlow"] == 45.0
        assert len(wire["movements"]) == 1
        assert wire["movements"][0]["id"] == "CF001"


@pytest.mark.django_db
class TestCashFlowStatementService:
    """Application service tests."""

    def test_findByPeriod_creates_new_with_fixture(self):
        """Lần đầu gọi findByPeriod → tạo mới từ fixture LOCKED_V2."""
        repo = InMemoryCashFlowStatementRepository()
        service = CashFlowStatementService(repo)

        stmt = service.findByPeriod("2026-Q3", "ABC-COMPANY")

        assert stmt.periodId == "2026-Q3"
        assert stmt.accountId == "ABC-COMPANY"
        assert len(stmt.movements) == 9  # LOCKED_V2 fixture

    def test_findByPeriod_returns_existing(self):
        """Lần thứ 2 gọi findByPeriod → trả về statement đã lưu."""
        repo = InMemoryCashFlowStatementRepository()
        service = CashFlowStatementService(repo)

        stmt1 = service.findByPeriod("2026-Q3", "ABC-COMPANY")
        stmt2 = service.findByPeriod("2026-Q3", "ABC-COMPANY")

        assert stmt1 is stmt2


@pytest.mark.django_db
class TestCashFlowStatementEndpoint:
    """API endpoint tests (GET /api/v1/ffr/cashflow/statement)."""

    def test_getStatement_default_params(self):
        """GET /api/v1/ffr/cashflow/statement không có query params → dùng default."""
        client = Client()
        response = client.get("/webapi/ctx/ffr/cashflow/statement")

        assert response.status_code == 200
        data = response.json()
        assert data["periodId"] == "2026-Q3"
        assert data["accountId"] == "ABC-COMPANY"
        assert len(data["movements"]) == 9

    def test_getStatement_with_params(self):
        """GET /api/v1/ffr/cashflow/statement?period=2026-Q3&accountId=ABC-COMPANY."""
        client = Client()
        response = client.get("/webapi/ctx/ffr/cashflow/statement?period=2026-Q3&accountId=XYZ")

        assert response.status_code == 200
        data = response.json()
        assert data["periodId"] == "2026-Q3"
        assert data["accountId"] == "XYZ"
        assert len(data["movements"]) == 9


def _amount(value: float) -> "CashFlowAmount":
    """Helper: float → CashFlowAmount."""
    from ffr.dom.cashflow.cash_flow_amount import CashFlowAmount

    return CashFlowAmount(Decimal(str(value)))