"""AccountRepository — Repository interface cho Account (ACC-002)."""
from __future__ import annotations

from abc import ABC, abstractmethod

from ffr.dom.account.account import Account


class AccountRepository(ABC):
    """Repository interface cho Account aggregate."""

    @abstractmethod
    def findById(self, account_id: str) -> Account | None:
        """Tìm account theo ID. Trả None nếu chưa có."""
        pass

    @abstractmethod
    def save(self, account: Account) -> None:
        """Lưu account (upsert)."""
        pass

    @abstractmethod
    def delete(self, account_id: str) -> bool:
        """Xoá account. Trả True nếu tìm thấy."""
        pass

    @abstractmethod
    def findAll(self) -> list[Account]:
        """Lấy tất cả accounts."""
        pass