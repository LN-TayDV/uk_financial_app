"""AccountWebService — Web service layer cho Account (ACC-002).

Thin facade over AccountService, expose methods cho cashflow_api.py.
"""
from __future__ import annotations

from typing import Any

from ffr.app.account.account_service import AccountService
from ffr.infra.repository.account.in_memory_account_repository import InMemoryAccountRepository


class AccountWebService:
    """Web service cho Account (ACC-002)."""

    def __init__(self) -> None:
        self._service = AccountService(InMemoryAccountRepository())

    def findById(self, account_id: str) -> dict[str, Any]:
        """Tìm account theo ID, trả về summary dict."""
        account = self._service.findById(account_id)
        return account.toDict()

    def findTransactions(self, account_id: str, tab: str = "ALL") -> dict[str, Any]:
        """Tìm transactions theo tab.

        Args:
            account_id: Account ID
            tab: ALL / DEPOSIT / WITHDRAW / HISTORY

        Returns:
            {"transactions": [...], "total": int}
        """
        account = self._service.findById(account_id)
        transactions = account.transactions

        # Filter by tab
        if tab == "DEPOSIT":
            filtered = [t for t in transactions if t.type == "DEPOSIT"]
        elif tab == "WITHDRAW":
            filtered = [t for t in transactions if t.type == "WITHDRAW"]
        elif tab == "HISTORY":
            filtered = [t for t in transactions if t.status == "COMPLETED"]
        else:  # ALL
            filtered = transactions

        # Serialize
        return {
            "transactions": [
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
                }
                for t in filtered
            ],
            "total": len(filtered),
        }