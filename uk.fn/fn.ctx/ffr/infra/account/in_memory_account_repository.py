"""ffr.infra.account — In-memory repository impl cho Account (ACC-002)."""

from __future__ import annotations

from decimal import Decimal
from datetime import datetime, timezone

from ffr.dom.account.account_repository import AccountRepository
from ffr.dom.account.account import Account, AccountTransaction


class InMemoryAccountRepository(AccountRepository):
    """Triển khai in-memory (chỉ dùng dev / prototype) của AccountRepository."""

    def __init__(self) -> None:
        self._accounts: dict[str, Account] = {}
        self._seed()

    def _seed(self) -> None:
        """Seed demo data cho ACC-002."""
        txns = [
            AccountTransaction(
                id="TXN-001",
                account_id="ACC-1121",
                created_at="2026-06-30T10:00:00Z",
                type="DEPOSIT",
                amount=Decimal("50000000"),
                fee=Decimal("0"),
                net_amount=Decimal("50000000"),
                status="COMPLETED",
                reference="NAP-001",
                description="Tiền gửi ngân hàng",
            ),
            AccountTransaction(
                id="TXN-002",
                account_id="ACC-1121",
                created_at="2026-06-28T14:30:00Z",
                type="WITHDRAW",
                amount=Decimal("10000000"),
                fee=Decimal("11000"),
                net_amount=Decimal("9989000"),
                status="COMPLETED",
                reference="WIT-001",
                description="Thanh toán KH",
            ),
            AccountTransaction(
                id="TXN-003",
                account_id="ACC-1121",
                created_at="2026-06-25T09:15:00Z",
                type="WITHDRAW",
                amount=Decimal("5000000"),
                fee=Decimal("11000"),
                net_amount=Decimal("4989000"),
                status="PENDING",
                reference="WIT-002",
                description="Chi trả NCC",
            ),
            AccountTransaction(
                id="TXN-004",
                account_id="ACC-1121",
                created_at="2026-06-20T11:00:00Z",
                type="DEPOSIT",
                amount=Decimal("15000000"),
                fee=Decimal("0"),
                net_amount=Decimal("15000000"),
                status="COMPLETED",
                reference="NAP-002",
                description="Thu hoàn BH",
            ),
        ]

        account = Account(
            account_id="ACC-1121",
            account_number="1121",
            bank_name="Vietcombank",
            bank_branch="Chi nhánh Hà Nội",
            bank_code="VCB",
            account_type="MAIN",
            opening_balance=Decimal("138500000"),
            daily_deposit_limit=Decimal("500000000"),
            daily_withdraw_limit=Decimal("200000000"),
            transactions=txns,
        )
        self._accounts[account.id] = account

    def findById(self, account_id: str) -> Account | None:
        return self._accounts.get(account_id)

    def save(self, account: Account) -> None:
        self._accounts[account.id] = account

    def delete(self, account_id: str) -> bool:
        if account_id in self._accounts:
            del self._accounts[account_id]
            return True
        return False

    def findAll(self) -> list[Account]:
        return list(self._accounts.values())