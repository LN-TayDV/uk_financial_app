"""Test Account domain + service + endpoint (ACC-002).

Coverage:
  - Account entity (computed fields: totalBalance, pendingBalance, availableBalance, limits)
  - AccountService (findById, seed from fixture)
  - GET/POST /webapi/ctx/ffr/cashflow/accounts/{id} endpoints
"""
from __future__ import annotations

from decimal import Decimal

import pytest
from django.test import Client

from ffr.app.account.account_service import AccountService
from ffr.dom.account.account import Account, AccountTransaction
from ffr.infra.repository.account.in_memory_account_repository import InMemoryAccountRepository


@pytest.mark.django_db
class TestAccountDomain:
    """Domain entity tests."""

    def test_totalBalance(self):
        """BR-ACC002-002: totalBalance = openingBalance + Σ(COMPLETED transactions)."""
        opening = Decimal("100000")
        transactions = [
            AccountTransaction("T1", "ACC001", "2026-11-15T10:00:00", "DEPOSIT", Decimal("50000"), Decimal("0"), Decimal("50000"), "COMPLETED", "REF1", "Nạp"),
            AccountTransaction("T2", "ACC001", "2026-11-15T11:00:00", "WITHDRAW", Decimal("20000"), Decimal("0"), Decimal("20000"), "COMPLETED", "REF2", "Rút"),
            AccountTransaction("T3", "ACC001", "2026-11-15T12:00:00", "DEPOSIT", Decimal("30000"), Decimal("0"), Decimal("30000"), "PENDING", "REF3", "Nạp chờ"),
        ]
        account = Account("ACC001", "123", "VCB", "Hội Sở", "VCB", "MAIN", opening, Decimal("0"), Decimal("0"), transactions)

        # totalBalance = 100000 + 50000 - 20000 = 130000 (PENDING không tính)
        assert account.totalBalance() == Decimal("130000")

    def test_pendingBalance(self):
        """BR-ACC002-003: pendingBalance = Σ(PENDING/PROCESSING outflow transactions)."""
        transactions = [
            AccountTransaction("T1", "ACC001", "2026-11-15T10:00:00", "WITHDRAW", Decimal("20000"), Decimal("0"), Decimal("20000"), "PENDING", "REF1", "Rút"),
            AccountTransaction("T2", "ACC001", "2026-11-15T11:00:00", "WITHDRAW", Decimal("30000"), Decimal("0"), Decimal("30000"), "COMPLETED", "REF2", "Rút"),
            AccountTransaction("T3", "ACC001", "2026-11-15T12:00:00", "DEPOSIT", Decimal("50000"), Decimal("0"), Decimal("50000"), "PENDING", "REF3", "Nạp"),
        ]
        account = Account("ACC001", "123", "VCB", "Hội Sở", "VCB", "MAIN", Decimal("100000"), Decimal("0"), Decimal("0"), transactions)

        # pendingBalance = 20000 (chỉ WITHDRAW PENDING)
        assert account.pendingBalance() == Decimal("20000")

    def test_availableBalance(self):
        """BR-ACC002-003: availableBalance = totalBalance - pendingBalance."""
        transactions = [
            AccountTransaction("T1", "ACC001", "2026-11-15T10:00:00", "DEPOSIT", Decimal("50000"), Decimal("0"), Decimal("50000"), "COMPLETED", "REF1", "Nạp"),
            AccountTransaction("T2", "ACC001", "2026-11-15T11:00:00", "WITHDRAW", Decimal("20000"), Decimal("0"), Decimal("20000"), "PENDING", "REF2", "Rút"),
        ]
        account = Account("ACC001", "123", "VCB", "Hội Sở", "VCB", "MAIN", Decimal("100000"), Decimal("0"), Decimal("0"), transactions)

        # totalBalance = 100000 + 50000 = 150000
        # pendingBalance = 20000
        # availableBalance = 150000 - 20000 = 130000
        assert account.availableBalance() == Decimal("130000")

    def test_toDict(self):
        """Serialize to wire format."""
        transactions = [
            AccountTransaction("T1", "ACC001", "2026-11-15T10:00:00", "DEPOSIT", Decimal("50000"), Decimal("0"), Decimal("50000"), "COMPLETED", "REF1", "Nạp"),
        ]
        account = Account("ACC001", "123", "VCB", "Hội Sở", "VCB", "MAIN", Decimal("100000"), Decimal("200000"), Decimal("100000"), transactions)

        wire = account.toDict()
        assert wire["accountId"] == "ACC001"
        assert wire["accountNumber"] == "123"
        assert wire["bankName"] == "VCB"
        assert wire["totalBalance"] == 150000.0
        assert wire["pendingBalance"] == 0.0
        assert wire["availableBalance"] == 150000.0
        assert wire["dailyDepositLimit"] == 200000.0
        assert wire["dailyWithdrawLimit"] == 100000.0


@pytest.mark.django_db
class TestAccountService:
    """Application service tests."""

    def test_findById_creates_new_with_fixture(self):
        """Lần đầu gọi findById → tạo mới từ fixture (13 transactions)."""
        repo = InMemoryAccountRepository()
        service = AccountService(repo)

        account = service.findById("ACC001")

        assert account.id == "ACC001"
        assert account.accountNumber == "0123456789"
        assert account.bankName == "Vietcombank"
        assert len(account.transactions) == 13

    def test_findById_returns_existing(self):
        """Lần thứ 2 gọi findById → trả về account đã lưu."""
        repo = InMemoryAccountRepository()
        service = AccountService(repo)

        acc1 = service.findById("ACC001")
        acc2 = service.findById("ACC001")

        assert acc1 is acc2


@pytest.mark.django_db
class TestAccountEndpoint:
    """API endpoint tests (POST /webapi/ctx/ffr/cashflow/accounts/{id})."""

    def test_getAccount_default(self):
        """POST /webapi/ctx/ffr/cashflow/accounts/ACC001 không có body → trả về account fixture."""
        import json

        client = Client()
        response = client.post(
            "/webapi/ctx/ffr/cashflow/accounts/ACC001",
            data=json.dumps({}),
            content_type="application/json",
        )

        assert response.status_code == 200
        data = response.json()
        assert data["accountId"] == "ACC001"
        assert data["accountNumber"] == "0123456789"
        assert data["bankName"] == "Vietcombank"
        assert "totalBalance" in data

    def test_getAccountTransactions_all(self):
        """POST /webapi/ctx/ffr/cashflow/accounts/ACC001/transactions với tab=ALL."""
        import json

        client = Client()
        response = client.post(
            "/webapi/ctx/ffr/cashflow/accounts/ACC001/transactions",
            data=json.dumps({"tab": "ALL"}),
            content_type="application/json",
        )

        assert response.status_code == 200
        data = response.json()
        assert "transactions" in data
        assert data["total"] == 13

    def test_getAccountTransactions_deposit(self):
        """POST /webapi/ctx/ffr/cashflow/accounts/ACC001/transactions với tab=DEPOSIT."""
        import json

        client = Client()
        response = client.post(
            "/webapi/ctx/ffr/cashflow/accounts/ACC001/transactions",
            data=json.dumps({"tab": "DEPOSIT"}),
            content_type="application/json",
        )

        assert response.status_code == 200
        data = response.json()
        assert "transactions" in data
        # Chỉ có 4 giao dịch DEPOSIT (TXN001, TXN006, TXN010, TXN013)
        assert data["total"] == 4
        for txn in data["transactions"]:
            assert txn["type"] == "DEPOSIT"