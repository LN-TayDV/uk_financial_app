"""ffr.app.bank_account — Application service for CAS-101."""

from __future__ import annotations

from ffr.dom.bank_account.bank_account import (
    BankAccount,
    BankAccountListDTO,
    CreateBankAccountCommand,
    UpdateBankAccountCommand,
    TestConnectionCommand,
    TestConnectionResult,
)
from ffr.dom.bank_account.repository import BankAccountRepository


class BankAccountApplicationService:
    """Orchestrates BankAccountRepository for CAS-101 (UC-SET-CF-01)."""

    def __init__(self, repository: BankAccountRepository) -> None:
        self._repo = repository

    def list_accounts(self) -> BankAccountListDTO:
        return self._repo.list_accounts()

    def get_account(self, account_id: str) -> BankAccount | None:
        return self._repo.get_account(account_id)

    def create_account(self, cmd: CreateBankAccountCommand) -> BankAccount:
        return self._repo.create_account(cmd)

    def update_account(self, cmd: UpdateBankAccountCommand) -> BankAccount:
        return self._repo.update_account(cmd)

    def delete_account(self, account_id: str) -> None:
        self._repo.delete_account(account_id)

    def test_connection(self, cmd: TestConnectionCommand) -> TestConnectionResult:
        return self._repo.test_connection(cmd)