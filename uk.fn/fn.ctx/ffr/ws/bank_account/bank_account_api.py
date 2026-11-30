"""ffr.ws.bank_account — Ninja API endpoints for CAS-101 Bank Accounts.

Thin facade over BankAccountApplicationService. No business logic here.
"""

from __future__ import annotations

from typing import Any

from ninja import Router

from ffr.app.bank_account.application_service import BankAccountApplicationService
from ffr.dom.bank_account.bank_account import (
    CreateBankAccountCommand,
    UpdateBankAccountCommand,
    TestConnectionCommand,
)
from ffr.infra.bank_account.in_memory_bank_account_repository import InMemoryBankAccountRepository

router = Router(tags=["bank-account"])

_repo = InMemoryBankAccountRepository()
_service = BankAccountApplicationService(_repo)


@router.get("/settings/cf/accounts")
def list_accounts(request) -> dict[str, Any]:
    """GET /api/settings/cf/accounts → BankAccountListDTO."""
    dto = _service.list_accounts()
    return {"accounts": [a.to_dto() for a in dto.accounts]}


@router.post("/settings/cf/accounts")
def create_account(request, payload: dict[str, Any]) -> dict[str, Any]:
    """POST /api/settings/cf/accounts → BankAccountDTO."""
    cmd = CreateBankAccountCommand(
        ten_ngan_hang=payload["tenNganHang"],
        so_tai_khoan=payload["soTaiKhoan"],
        ten_chu_tk=payload["tenChuTK"],
        ma_api=payload.get("maAPI"),
        tai_khoan_ke_toan=payload["taiKhoanKeToan"],
    )
    account = _service.create_account(cmd)
    return account.to_dto()


@router.put("/settings/cf/accounts/{account_id}")
def update_account(request, account_id: str, payload: dict[str, Any]) -> dict[str, Any]:
    """PUT /api/settings/cf/accounts/{id} → BankAccountDTO."""
    cmd = UpdateBankAccountCommand(
        id=account_id,
        ten_ngan_hang=payload.get("tenNganHang"),
        so_tai_khoan=payload.get("soTaiKhoan"),
        ten_chu_tk=payload.get("tenChuTK"),
        ma_api=payload.get("maAPI"),
        tai_khoan_ke_toan=payload.get("taiKhoanKeToan"),
    )
    account = _service.update_account(cmd)
    return account.to_dto()


@router.delete("/settings/cf/accounts/{account_id}")
def delete_account(request, account_id: str) -> dict[str, Any]:
    """DELETE /api/settings/cf/accounts/{id} → {ok: true}."""
    _service.delete_account(account_id)
    return {"ok": True}


@router.post("/settings/cf/accounts/test-connection")
def test_connection(request, payload: dict[str, Any]) -> dict[str, Any]:
    """POST /api/settings/cf/accounts/test-connection → TestConnectionResult."""
    cmd = TestConnectionCommand(
        provider=payload["provider"],
        api_key=payload["apiKey"],
        account_number=payload["accountNumber"],
    )
    result = _service.test_connection(cmd)
    return {
        "success": result.success,
        "status": result.status,
        "errorMessage": result.error_message,
        "lastSync": result.last_sync.isoformat() if result.last_sync else None,
    }