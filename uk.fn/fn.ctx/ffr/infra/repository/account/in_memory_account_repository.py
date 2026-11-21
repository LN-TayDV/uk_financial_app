"""InMemoryAccountRepository — In-memory implementation cho testing/dev.

Production sẽ thay bằng DB repository (PostgreSQL, v.v.).
"""
from __future__ import annotations

from threading import RLock

from ffr.dom.account.account import Account
from ffr.dom.account.account_repository import AccountRepository


class InMemoryAccountRepository(AccountRepository):
    """In-memory repository cho Account (testing/dev only)."""

    def __init__(self) -> None:
        self._store: dict[str, Account] = {}
        self._lock = RLock()

    def findById(self, account_id: str) -> Account | None:
        """Tìm account theo ID."""
        with self._lock:
            return self._store.get(account_id)

    def save(self, account: Account) -> None:
        """Lưu account (upsert)."""
        with self._lock:
            self._store[account.id] = account

    def delete(self, account_id: str) -> bool:
        """Xoá account. Trả True nếu tìm thấy."""
        with self._lock:
            if account_id in self._store:
                del self._store[account_id]
                return True
            return False

    def findAll(self) -> list[Account]:
        """Lấy tất cả accounts."""
        with self._lock:
            return list(self._store.values())