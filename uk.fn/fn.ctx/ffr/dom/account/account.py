"""Account — Tài khoản ngân hàng (ACC-002).

Aggregate root cho account summary + transactions.
Domain gap: chưa có ffr.dom.account (GAP-ACC002A-01).

Business rules (SPEC ACC-002 §4-§11):
  - BR-ACC002-002: totalBalance = openingBalance + Σ(COMPLETED transactions)
  - BR-ACC002-003: pendingBalance = Σ(PENDING/PROCESSING outflow transactions)
  - BR-ACC002-003: availableBalance = totalBalance - pendingBalance
  - BR-ACC002-015: limitUsagePercent = todayAmount / dailyLimit
"""
from __future__ import annotations

from dataclasses import dataclass
from datetime import datetime
from decimal import Decimal
from typing import Any

from nts.arc.layer.dom import AggregateRoot


@dataclass(frozen=True, slots=True)
class AccountTransaction:
    """Một giao dịch trên tài khoản (ACC-002 transaction)."""

    id: str
    account_id: str
    created_at: str  # ISO datetime
    type: str  # DEPOSIT / WITHDRAW / TRADE / DIVIDEND / FEE / INTEREST
    amount: Decimal
    fee: Decimal
    net_amount: Decimal
    status: str  # PENDING / COMPLETED / FAILED
    reference: str
    description: str


class Account(AggregateRoot[str]):
    """Account aggregate — tài khoản ngân hàng.

    Attributes:
      - id: accountId (PK)
      - account_number: số tài khoản ngân hàng
      - bank_name, bank_branch, bank_code: thông tin ngân hàng
      - type: MAIN / SUB / MARGIN / RETIREMENT / CASH
      - opening_balance: số dư đầu kỳ
      - daily_deposit_limit, daily_withdraw_limit: hạn mức ngày
      - transactions: danh sách giao dịch
    """

    def __init__(
        self,
        account_id: str,
        account_number: str,
        bank_name: str,
        bank_branch: str,
        bank_code: str,
        account_type: str = "MAIN",
        opening_balance: Decimal = Decimal("0"),
        daily_deposit_limit: Decimal = Decimal("0"),
        daily_withdraw_limit: Decimal = Decimal("0"),
        transactions: list[AccountTransaction] | None = None,
    ) -> None:
        AggregateRoot.__init__(self)
        self.id = account_id
        self._account_number = account_number
        self._bank_name = bank_name
        self._bank_branch = bank_branch
        self._bank_code = bank_code
        self._type = account_type
        self._opening_balance = opening_balance
        self._daily_deposit_limit = daily_deposit_limit
        self._daily_withdraw_limit = daily_withdraw_limit
        self._transactions = list(transactions or [])

    @property
    def accountNumber(self) -> str:
        return self._account_number

    @property
    def bankName(self) -> str:
        return self._bank_name

    @property
    def bankBranch(self) -> str:
        return self._bank_branch

    @property
    def bankCode(self) -> str:
        return self._bank_code

    @property
    def type(self) -> str:
        return self._type

    @property
    def openingBalance(self) -> Decimal:
        return self._opening_balance

    @property
    def dailyDepositLimit(self) -> Decimal:
        return self._daily_deposit_limit

    @property
    def dailyWithdrawLimit(self) -> Decimal:
        return self._daily_withdraw_limit

    @property
    def transactions(self) -> list[AccountTransaction]:
        return list(self._transactions)

    # --- computed (BR-ACC002-002/003) ---
    def totalBalance(self) -> Decimal:
        """BR-ACC002-002: totalBalance = openingBalance + Σ(COMPLETED transactions)."""
        total = self._opening_balance
        for txn in self._transactions:
            if txn.status == "COMPLETED":
                if txn.type in ("DEPOSIT", "DIVIDEND", "INTEREST"):
                    total += txn.amount
                elif txn.type in ("WITHDRAW", "TRADE", "FEE"):
                    total -= txn.amount
        return total

    def pendingBalance(self) -> Decimal:
        """BR-ACC002-003: pendingBalance = Σ(PENDING/PROCESSING outflow transactions)."""
        pending = Decimal("0")
        for txn in self._transactions:
            if txn.status in ("PENDING", "PROCESSING") and txn.type in ("WITHDRAW", "TRADE", "FEE"):
                pending += txn.amount
        return pending

    def availableBalance(self) -> Decimal:
        """BR-ACC002-003: availableBalance = totalBalance - pendingBalance."""
        return self.totalBalance() - self.pendingBalance()

    def todayDepositAmount(self) -> Decimal:
        """BR-ACC002-015: tổng nạp hôm nay (từ PENDING + COMPLETED)."""
        today = datetime.now().strftime("%Y-%m-%d")
        total = Decimal("0")
        for txn in self._transactions:
            if txn.created_at.startswith(today) and txn.type == "DEPOSIT" and txn.status in ("PENDING", "COMPLETED"):
                total += txn.amount
        return total

    def todayWithdrawAmount(self) -> Decimal:
        """BR-ACC002-015: tổng rút hôm nay (từ PENDING + COMPLETED)."""
        today = datetime.now().strftime("%Y-%m-%d")
        total = Decimal("0")
        for txn in self._transactions:
            if txn.created_at.startswith(today) and txn.type == "WITHDRAW" and txn.status in ("PENDING", "COMPLETED"):
                total += txn.amount
        return total

    def depositLimitUsagePercent(self) -> float:
        """BR-ACC002-015: % sử dụng hạn mức nạp hôm nay."""
        if self._daily_deposit_limit == Decimal("0"):
            return 0.0
        return float((self.todayDepositAmount() / self._daily_deposit_limit) * Decimal("100"))

    def withdrawLimitUsagePercent(self) -> float:
        """BR-ACC002-015: % sử dụng hạn mức rút hôm nay."""
        if self._daily_withdraw_limit == Decimal("0"):
            return 0.0
        return float((self.todayWithdrawAmount() / self._daily_withdraw_limit) * Decimal("100"))

    # --- mutation ---
    def addTransaction(self, transaction: AccountTransaction) -> None:
        """Thêm giao dịch vào account."""
        self._transactions.append(transaction)

    def toDict(self) -> dict[str, Any]:
        """Serialize to wire format (JSON-compatible)."""
        return {
            "accountId": self.id,
            "accountNumber": self._account_number,
            "bankName": self._bank_name,
            "bankBranch": self._bank_branch,
            "bankCode": self._bank_code,
            "type": self._type,
            "availableBalance": float(self.availableBalance()),
            "pendingBalance": float(self.pendingBalance()),
            "totalBalance": float(self.totalBalance()),
            "dailyDepositLimit": float(self._daily_deposit_limit),
            "todayDepositAmount": float(self.todayDepositAmount()),
            "dailyWithdrawLimit": float(self._daily_withdraw_limit),
            "todayWithdrawAmount": float(self.todayWithdrawAmount()),
            "updatedAt": datetime.now().isoformat(),
        }