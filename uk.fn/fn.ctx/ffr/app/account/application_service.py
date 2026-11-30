"""ffr.app.account — Application service orchestrating domain services for ACC-002."""

from __future__ import annotations

from decimal import Decimal
from datetime import datetime, timezone
from typing import Optional

from ffr.dom.account.account_repository import AccountRepository
from ffr.dom.account.account import Account, AccountTransaction


class AccountApplicationService:
    """Orchestrates AccountRepository for account summary + transactions (UC-ACC-002 / UC-ACC-002b / UC-ACC-002c)."""

    def __init__(self, repository: AccountRepository) -> None:
        self._repo = repository

    def get_account_summary(self, account_id: str) -> Optional[dict]:
        """GET /api/accounts/:id → AccountSummaryDTO."""
        account = self._repo.findById(account_id)
        if account is None:
            return None
        return account.toDict()

    def get_transactions(
        self,
        account_id: str,
        period_id: Optional[str] = None,
        txn_type: Optional[str] = None,
        status: Optional[str] = None,
        reference: Optional[str] = None,
        page: int = 1,
        page_size: int = 20,
        sort: str = "created_at",
        order: str = "desc",
    ) -> dict:
        """GET /api/accounts/:id/transactions → Transaction[] + pagination."""
        account = self._repo.findById(account_id)
        if account is None:
            return {"items": [], "pagination": {"current": page, "pageSize": page_size, "total": 0, "totalPages": 0}}

        transactions = list(account.transactions)

        # Filter by period (simplified - using created_at date)
        if period_id:
            # period_id format: "2026-Q3"
            pass  # Simplified for now

        # Filter by type
        if txn_type:
            transactions = [t for t in transactions if t.type == txn_type]

        # Filter by status
        if status:
            transactions = [t for t in transactions if t.status == status]

        # Filter by reference (search)
        if reference:
            transactions = [t for t in transactions if reference.lower() in t.reference.lower()]

        # Sort
        reverse = order == "desc"
        if sort == "created_at":
            transactions.sort(key=lambda t: t.created_at, reverse=reverse)
        elif sort == "amount":
            transactions.sort(key=lambda t: t.amount, reverse=reverse)

        # Pagination
        total = len(transactions)
        total_pages = max((total + page_size - 1) // page_size, 1)
        current = min(max(page, 1), total_pages)
        start = (current - 1) * page_size
        end = start + page_size
        paged = transactions[start:end]

        return {
            "items": [
                {
                    "id": t.id,
                    "createdAt": t.created_at,
                    "type": t.type,
                    "amount": float(t.amount),
                    "fee": float(t.fee),
                    "netAmount": float(t.net_amount),
                    "status": t.status,
                    "reference": t.reference,
                    "description": t.description,
                    "counterparty": t.description,  # Using description as counterparty
                    "balanceBefore": float(account.openingBalance),
                    "balanceAfter": float(account.totalBalance()),
                }
                for t in paged
            ],
            "pagination": {
                "current": current,
                "pageSize": page_size,
                "total": total,
                "totalPages": total_pages,
            },
        }

    def deposit(self, account_id: str, amount: Decimal, reference: Optional[str] = None) -> Optional[dict]:
        """POST /api/accounts/:id/deposit → DepositResponseVO."""
        account = self._repo.findById(account_id)
        if account is None:
            return None

        # Validate daily limit
        today_deposit = account.todayDepositAmount()
        if today_deposit + amount > account.dailyDepositLimit:
            raise ValueError("Vượt quá hạn mức nạp hàng ngày")

        # Create transaction
        txn = AccountTransaction(
            id=f"TXN-{datetime.now().strftime('%Y%m%d%H%M%S')}",
            account_id=account_id,
            created_at=datetime.now(timezone.utc).isoformat(),
            type="DEPOSIT",
            amount=amount,
            fee=Decimal("0"),
            net_amount=amount,
            status="COMPLETED",
            reference=reference or f"NAP_{datetime.now().strftime('%Y%m%d')}_{datetime.now().strftime('%H%M%S')}",
            description="Nạp tiền qua chuyển khoản",
        )
        account.addTransaction(txn)
        self._repo.save(account)

        return {
            "transaction": {
                "id": txn.id,
                "createdAt": txn.created_at,
                "type": txn.type,
                "amount": float(txn.amount),
                "fee": float(txn.fee),
                "netAmount": float(txn.net_amount),
                "status": txn.status,
                "reference": txn.reference,
                "description": txn.description,
                "counterparty": txn.description,
                "balanceBefore": float(account.openingBalance),
                "balanceAfter": float(account.totalBalance()),
            },
            "newBalance": float(account.availableBalance()),
        }

    def withdraw(self, account_id: str, amount: Decimal, bank_code: str, bank_account_number: str, bank_account_name: str, reference: Optional[str] = None) -> Optional[dict]:
        """POST /api/accounts/:id/withdraw → WithdrawResponseVO."""
        account = self._repo.findById(account_id)
        if account is None:
            return None

        # Validate available balance
        if amount > account.availableBalance():
            raise ValueError("Số tiền vượt quá số dư khả dụng")

        # Validate daily limit
        today_withdraw = account.todayWithdrawAmount()
        if today_withdraw + amount > account.dailyWithdrawLimit:
            raise ValueError("Vượt quá hạn mức rút hàng ngày")

        # Calculate fee (0.1%, min 10,000, max 50,000)
        fee = amount * Decimal("0.001")
        fee = max(fee, Decimal("10000"))
        fee = min(fee, Decimal("50000"))
        net_amount = amount - fee

        # Create transaction
        txn = AccountTransaction(
            id=f"TXN-{datetime.now().strftime('%Y%m%d%H%M%S')}",
            account_id=account_id,
            created_at=datetime.now(timezone.utc).isoformat(),
            type="WITHDRAW",
            amount=amount,
            fee=fee,
            net_amount=net_amount,
            status="PENDING",
            reference=reference or f"WIT_{datetime.now().strftime('%Y%m%d')}_{datetime.now().strftime('%H%M%S')}",
            description=f"Rút tiền về {bank_account_name} - {bank_account_number}",
        )
        account.addTransaction(txn)
        self._repo.save(account)

        return {
            "transactionId": txn.id,
            "accountId": account_id,
            "amount": float(amount),
            "fee": float(fee),
            "netAmount": float(net_amount),
            "reference": txn.reference,
            "status": txn.status,
            "availableBalance": float(account.availableBalance()),
            "processingTime": "1-3 ngày làm việc",
            "transactionDate": txn.created_at,
        }

    def get_transaction_detail(self, transaction_id: str) -> Optional[dict]:
        """GET /api/acc/transactions/:transactionId → TransactionDetailDto."""
        # Search across all accounts
        for account in self._repo.findAll():
            for txn in account.transactions:
                if txn.id == transaction_id:
                    return {
                        "transactionId": txn.id,
                        "accountId": account.id,
                        "accountNumber": account.accountNumber,
                        "type": txn.type,
                        "amount": float(txn.amount),
                        "fee": float(txn.fee),
                        "netAmount": float(txn.net_amount),
                        "balanceBefore": float(account.openingBalance),
                        "balanceAfter": float(account.totalBalance()),
                        "status": txn.status,
                        "reference": txn.reference,
                        "bankTransactionId": f"BANK-{txn.id}",
                        "bankCode": account.bankCode,
                        "bankAccountNumber": "****" + txn.reference[-4:] if len(txn.reference) > 4 else "****",
                        "bankAccountName": txn.description,
                        "paymentMethod": "BANK_TRANSFER",
                        "description": txn.description,
                        "createdAt": txn.created_at,
                        "processedAt": txn.created_at,
                        "completedAt": txn.created_at,
                    }
        return None