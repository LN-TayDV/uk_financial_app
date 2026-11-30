"""ffr.ws.account — Ninja API endpoints cho Account (ACC-002).

Thin facade over AccountApplicationService. No business logic here.
"""

from __future__ import annotations

from decimal import Decimal
from typing import Any, Optional

from ninja import Router

from ffr.app.account.application_service import AccountApplicationService
from ffr.infra.account.in_memory_account_repository import InMemoryAccountRepository

router = Router(tags=["account"])

_service = AccountApplicationService(InMemoryAccountRepository())


def _to_dict_list(items: list[Any]) -> list[dict[str, Any]]:
    return [it.to_dict() if hasattr(it, "to_dict") else it for it in items]


@router.get("/accounts/{account_id}")
def get_account(request, account_id: str) -> dict[str, Any]:
    """GET /api/accounts/{account_id} → AccountSummaryDTO."""
    summary = _service.get_account_summary(account_id)
    if summary is None:
        return {"error": "Account not found"}
    return summary


@router.get("/accounts/{account_id}/transactions")
def get_transactions(
    request,
    account_id: str,
    period_id: Optional[str] = None,
    type: Optional[str] = None,
    status: Optional[str] = None,
    reference: Optional[str] = None,
    page: int = 1,
    page_size: int = 20,
    sort: str = "created_at",
    order: str = "desc",
) -> dict[str, Any]:
    """GET /api/accounts/{account_id}/transactions → Transaction[] + pagination."""
    return _service.get_transactions(
        account_id=account_id,
        period_id=period_id,
        txn_type=type,
        status=status,
        reference=reference,
        page=page,
        page_size=page_size,
        sort=sort,
        order=order,
    )


@router.post("/accounts/{account_id}/deposit")
def deposit(
    request,
    account_id: str,
    payload: dict[str, Any],
) -> dict[str, Any]:
    """POST /api/accounts/{account_id}/deposit → DepositResponseVO."""
    amount = Decimal(str(payload.get("amount", 0)))
    reference = payload.get("reference")
    try:
        result = _service.deposit(account_id, amount, reference)
        if result is None:
            return {"error": "Account not found"}
        return result
    except ValueError as e:
        return {"error": str(e)}


@router.post("/accounts/{account_id}/withdraw")
def withdraw(
    request,
    account_id: str,
    payload: dict[str, Any],
) -> dict[str, Any]:
    """POST /api/accounts/{account_id}/withdraw → WithdrawResponseVO."""
    amount = Decimal(str(payload.get("amount", 0)))
    bank_code = payload.get("bankCode", "")
    bank_account_number = payload.get("bankAccountNumber", "")
    bank_account_name = payload.get("bankAccountName", "")
    reference = payload.get("reference")
    try:
        result = _service.withdraw(account_id, amount, bank_code, bank_account_number, bank_account_name, reference)
        if result is None:
            return {"error": "Account not found"}
        return result
    except ValueError as e:
        return {"error": str(e)}


@router.get("/acc/transactions/{transaction_id}")
def get_transaction_detail(request, transaction_id: str) -> dict[str, Any]:
    """GET /api/acc/transactions/{transaction_id} → TransactionDetailDto."""
    detail = _service.get_transaction_detail(transaction_id)
    if detail is None:
        return {"error": "Transaction not found"}
    return detail