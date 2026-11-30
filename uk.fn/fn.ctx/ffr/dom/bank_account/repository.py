"""ffr.dom.bank_account.repository — Repository port for CAS-101."""

from __future__ import annotations

from abc import ABC, abstractmethod
from typing import Optional

from ffr.dom.bank_account.bank_account import (
    BankAccount,
    BankAccountListDTO,
    CreateBankAccountCommand,
    UpdateBankAccountCommand,
    TestConnectionCommand,
    TestConnectionResult,
)


class BankAccountRepository(ABC):
    """Cổng truy xuất dữ liệu tài khoản ngân hàng (CAS-101)."""

    @abstractmethod
    def list_accounts(self) -> BankAccountListDTO:
        """Lấy danh sách tài khoản đã liên kết."""
        raise NotImplementedError

    @abstractmethod
    def get_account(self, account_id: str) -> Optional[BankAccount]:
        """Lấy chi tiết tài khoản theo ID."""
        raise NotImplementedError

    @abstractmethod
    def create_account(self, cmd: CreateBankAccountCommand) -> BankAccount:
        """Tạo tài khoản mới."""
        raise NotImplementedError

    @abstractmethod
    def update_account(self, cmd: UpdateBankAccountCommand) -> BankAccount:
        """Cập nhật tài khoản."""
        raise NotImplementedError

    @abstractmethod
    def delete_account(self, account_id: str) -> None:
        """Xóa tài khoản."""
        raise NotImplementedError

    @abstractmethod
    def test_connection(self, cmd: TestConnectionCommand) -> TestConnectionResult:
        """Kiểm tra kết nối API ngân hàng."""
        raise NotImplementedError