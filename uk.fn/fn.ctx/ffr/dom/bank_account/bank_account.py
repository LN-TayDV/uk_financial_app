"""ffr.dom.bank_account — Domain entities for CAS-101 Bank Account Configuration."""

from __future__ import annotations

from dataclasses import dataclass
from datetime import datetime
from typing import Any


@dataclass(frozen=True)
class BankAccount:
    """Bank account linked for cash flow feed."""

    id: str
    ten_ngan_hang: str
    so_tai_khoan: str
    ten_chu_tk: str
    ma_api: str | None
    tai_khoan_ke_toan: str
    trang_thai_ket_noi: ConnectionStatus
    lan_dong_bo_cuoi: datetime | None
    created_at: datetime
    updated_at: datetime

    def to_dto(self) -> dict[str, Any]:
        return {
            "id": self.id,
            "tenNganHang": self.ten_ngan_hang,
            "soTaiKhoan": self.so_tai_khoan,
            "tenChuTK": self.ten_chu_tk,
            "taiKhoanKeToan": self.tai_khoan_ke_toan,
            "trangThaiKetNoi": self.trang_thai_ket_noi.value,
            "lanDongBoCuoi": self.lan_dong_bo_cuoi.isoformat() if self.lan_dong_bo_cuoi else None,
            "createdAt": self.created_at.isoformat(),
            "updatedAt": self.updated_at.isoformat(),
        }


class ConnectionStatus:
    HOAT_DONG = "HOAT_DONG"
    LOI = "LOI"
    CHUA_KET_NOI = "CHUA_KET_NOI"

    @classmethod
    def values(cls) -> list[str]:
        return [cls.HOAT_DONG, cls.LOI, cls.CHUA_KET_NOI]


@dataclass(frozen=True)
class CreateBankAccountCommand:
    ten_ngan_hang: str
    so_tai_khoan: str
    ten_chu_tk: str
    ma_api: str | None
    tai_khoan_ke_toan: str


@dataclass(frozen=True)
class UpdateBankAccountCommand:
    id: str
    ten_ngan_hang: str | None = None
    so_tai_khoan: str | None = None
    ten_chu_tk: str | None = None
    ma_api: str | None = None
    tai_khoan_ke_toan: str | None = None


@dataclass(frozen=True)
class TestConnectionCommand:
    provider: str
    api_key: str
    account_number: str


@dataclass(frozen=True)
class TestConnectionResult:
    success: bool
    status: str  # ConnectionStatus
    error_message: str | None = None
    last_sync: datetime | None = None


@dataclass(frozen=True)
class BankAccountListDTO:
    accounts: list[BankAccount]