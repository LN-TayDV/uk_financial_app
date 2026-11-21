"""AccountService — Application service cho Account (ACC-002).

Port từ prototype fixture (acc002.a.vm.ts) sang production domain + repository.
"""
from __future__ import annotations

from decimal import Decimal

from ffr.dom.account.account import Account, AccountTransaction
from ffr.dom.account.account_repository import AccountRepository


class AccountService:
    """Application service cho Account."""

    def __init__(self, repository: AccountRepository) -> None:
        self._repository = repository

    def findById(self, account_id: str) -> Account:
        """Tìm account theo ID. Tạo mới nếu chưa có (seed từ fixture)."""
        account = self._repository.findById(account_id)
        if account is None:
            # Seed from prototype fixture (acc002.a.vm.ts)
            account = self._seedFromFixture(account_id)
            self._repository.save(account)
        return account

    def save(self, account: Account) -> None:
        """Lưu account."""
        self._repository.save(account)

    def _seedFromFixture(self, account_id: str) -> Account:
        """Seed account từ prototype fixture (acc002.a.vm.ts — 13 transactions + opening balance).

        Fixture giữ nguyên cho đến khi có data flow thực từ bank/ERP.
        """
        # Opening balance = 133,295,000 (prototype)
        opening_balance = Decimal("133295000")

        # 13 transactions (prototype fixture)
        transactions = [
            AccountTransaction(
                id="TXN001",
                account_id=account_id,
                created_at="2026-11-15T09:30:00",
                type="DEPOSIT",
                amount=Decimal("50000000"),
                fee=Decimal("0"),
                net_amount=Decimal("50000000"),
                status="COMPLETED",
                reference="NAP-2026-11-15-001",
                description="Nạp tiền mặt",
            ),
            AccountTransaction(
                id="TXN002",
                account_id=account_id,
                created_at="2026-11-15T10:15:00",
                type="WITHDRAW",
                amount=Decimal("10000000"),
                fee=Decimal("5000"),
                net_amount=Decimal("9995000"),
                status="PENDING",
                reference="RUT-2026-11-15-001",
                description="Rút tiền ATM",
            ),
            AccountTransaction(
                id="TXN003",
                account_id=account_id,
                created_at="2026-11-14T14:20:00",
                type="TRADE",
                amount=Decimal("25000000"),
                fee=Decimal("25000"),
                net_amount=Decimal("24975000"),
                status="COMPLETED",
                reference="GD-2026-11-14-001",
                description="Mua cổ phiếu VNM",
            ),
            AccountTransaction(
                id="TXN004",
                account_id=account_id,
                created_at="2026-11-13T11:00:00",
                type="DIVIDEND",
                amount=Decimal("3500000"),
                fee=Decimal("0"),
                net_amount=Decimal("3500000"),
                status="COMPLETED",
                reference="CT-2026-11-13-001",
                description="Cổ tức VNM",
            ),
            AccountTransaction(
                id="TXN005",
                account_id=account_id,
                created_at="2026-11-12T16:45:00",
                type="FEE",
                amount=Decimal("50000"),
                fee=Decimal("0"),
                net_amount=Decimal("50000"),
                status="COMPLETED",
                reference="PHI-2026-11-12-001",
                description="Phí quản lý tài khoản",
            ),
            AccountTransaction(
                id="TXN006",
                account_id=account_id,
                created_at="2026-11-11T08:30:00",
                type="DEPOSIT",
                amount=Decimal("75000000"),
                fee=Decimal("0"),
                net_amount=Decimal("75000000"),
                status="COMPLETED",
                reference="NAP-2026-11-11-001",
                description="Nạp tiền từ ngân hàng khác",
            ),
            AccountTransaction(
                id="TXN007",
                account_id=account_id,
                created_at="2026-11-10T13:20:00",
                type="WITHDRAW",
                amount=Decimal("20000000"),
                fee=Decimal("10000"),
                net_amount=Decimal("19990000"),
                status="COMPLETED",
                reference="RUT-2026-11-10-001",
                description="Rút tiền mua nhà",
            ),
            AccountTransaction(
                id="TXN008",
                account_id=account_id,
                created_at="2026-11-09T15:10:00",
                type="INTEREST",
                amount=Decimal("125000"),
                fee=Decimal("0"),
                net_amount=Decimal("125000"),
                status="COMPLETED",
                reference="LH-2026-11-09-001",
                description="Lãi tiết kiệm",
            ),
            AccountTransaction(
                id="TXN009",
                account_id=account_id,
                created_at="2026-11-08T10:00:00",
                type="TRADE",
                amount=Decimal("30000000"),
                fee=Decimal("30000"),
                net_amount=Decimal("29970000"),
                status="COMPLETED",
                reference="GD-2026-11-08-001",
                description="Bán cổ phiếu HPG",
            ),
            AccountTransaction(
                id="TXN010",
                account_id=account_id,
                created_at="2026-11-07T09:45:00",
                type="DEPOSIT",
                amount=Decimal("40000000"),
                fee=Decimal("0"),
                net_amount=Decimal("40000000"),
                status="COMPLETED",
                reference="NAP-2026-11-07-001",
                description="Nạp tiền bán hàng",
            ),
            AccountTransaction(
                id="TXN011",
                account_id=account_id,
                created_at="2026-11-06T14:30:00",
                type="WITHDRAW",
                amount=Decimal("15000000"),
                fee=Decimal("7500"),
                net_amount=Decimal("14992500"),
                status="FAILED",
                reference="RUT-2026-11-06-001",
                description="Rút tiền (thất bại)",
            ),
            AccountTransaction(
                id="TXN012",
                account_id=account_id,
                created_at="2026-11-05T11:20:00",
                type="FEE",
                amount=Decimal("100000"),
                fee=Decimal("0"),
                net_amount=Decimal("100000"),
                status="COMPLETED",
                reference="PHI-2026-11-05-001",
                description="Phí chuyển tiền",
            ),
            AccountTransaction(
                id="TXN013",
                account_id=account_id,
                created_at="2026-11-04T16:00:00",
                type="DEPOSIT",
                amount=Decimal("60000000"),
                fee=Decimal("0"),
                net_amount=Decimal("60000000"),
                status="COMPLETED",
                reference="NAP-2026-11-04-001",
                description="Nạp tiền đầu tư",
            ),
        ]

        return Account(
            account_id=account_id,
            account_number="0123456789",
            bank_name="Vietcombank",
            bank_branch="Hội Sở",
            bank_code="VCB",
            account_type="MAIN",
            opening_balance=opening_balance,
            daily_deposit_limit=Decimal("100000000"),
            daily_withdraw_limit=Decimal("50000000"),
            transactions=transactions,
        )