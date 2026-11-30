"""ffr.infra.bank_account — In-memory repository impl for CAS-101."""

from __future__ import annotations

from dataclasses import dataclass
from datetime import datetime
from typing import Optional
import uuid

from ffr.dom.bank_account.bank_account import (
    BankAccount,
    BankAccountListDTO,
    ConnectionStatus,
    CreateBankAccountCommand,
    UpdateBankAccountCommand,
    TestConnectionCommand,
    TestConnectionResult,
)
from ffr.dom.bank_account.repository import BankAccountRepository


@dataclass
class _AccountRow:
    id: str
    ten_ngan_hang: str
    so_tai_khoan: str
    ten_chu_tk: str
    ma_api: str | None
    tai_khoan_ke_toan: str
    trang_thai_ket_noi: str
    lan_dong_bo_cuoi: datetime | None
    created_at: datetime
    updated_at: datetime


class InMemoryBankAccountRepository(BankAccountRepository):
    """Triển khai in-memory (dev/prototype) của BankAccountRepository."""

    def __init__(self) -> None:
        self._accounts: dict[str, _AccountRow] = {}
        self._seed_defaults()

    def _seed_defaults(self) -> None:
        now = datetime(2026, 6, 30, 10, 0, 0)
        rows = [
            _AccountRow(
                id="BA-001",
                ten_ngan_hang="VCB",
                so_tai_khoan="1234567890",
                ten_chu_tk="Công ty TNHH Thương mại Dữ liệu Tài chính",
                ma_api="api_key_vcb_001",
                tai_khoan_ke_toan="1121",
                trang_thai_ket_noi=ConnectionStatus.HOAT_DONG,
                lan_dong_bo_cuoi=now,
                created_at=datetime(2026, 1, 15, 9, 0, 0),
                updated_at=now,
            ),
            _AccountRow(
                id="BA-002",
                ten_ngan_hang="TCB",
                so_tai_khoan="0987654321",
                ten_chu_tk="Công ty TNHH Thương mại Dữ liệu Tài chính",
                ma_api="api_key_tcb_002",
                tai_khoan_ke_toan="1121",
                trang_thai_ket_noi=ConnectionStatus.HOAT_DONG,
                lan_dong_bo_cuoi=now,
                created_at=datetime(2026, 2, 20, 9, 0, 0),
                updated_at=now,
            ),
            _AccountRow(
                id="BA-003",
                ten_ngan_hang="BIDV",
                so_tai_khoan="5678901234",
                ten_chu_tk="Công ty TNHH Thương mại Dữ liệu Tài chính",
                ma_api="api_key_bidv_003",
                tai_khoan_ke_toan="1122",
                trang_thai_ket_noi=ConnectionStatus.LOI,
                lan_dong_bo_cuoi=datetime(2026, 6, 28, 14, 23, 0),
                created_at=datetime(2026, 3, 10, 9, 0, 0),
                updated_at=datetime(2026, 6, 28, 14, 23, 0),
            ),
        ]
        for row in rows:
            self._accounts[row.id] = row

    def _to_entity(self, row: _AccountRow) -> BankAccount:
        return BankAccount(
            id=row.id,
            ten_ngan_hang=row.ten_ngan_hang,
            so_tai_khoan=row.so_tai_khoan,
            ten_chu_tk=row.ten_chu_tk,
            ma_api=row.ma_api,
            tai_khoan_ke_toan=row.tai_khoan_ke_toan,
            trang_thai_ket_noi=row.trang_thai_ket_noi,
            lan_dong_bo_cuoi=row.lan_dong_bo_cuoi,
            created_at=row.created_at,
            updated_at=row.updated_at,
        )

    def list_accounts(self) -> BankAccountListDTO:
        accounts = [self._to_entity(r) for r in sorted(self._accounts.values(), key=lambda x: x.id)]
        return BankAccountListDTO(accounts=accounts)

    def get_account(self, account_id: str) -> Optional[BankAccount]:
        row = self._accounts.get(account_id)
        return self._to_entity(row) if row else None

    def create_account(self, cmd: CreateBankAccountCommand) -> BankAccount:
        now = datetime.now()
        account_id = f"BA-{uuid.uuid4().hex[:8].upper()}"
        row = _AccountRow(
            id=account_id,
            ten_ngan_hang=cmd.ten_ngan_hang,
            so_tai_khoan=cmd.so_tai_khoan,
            ten_chu_tk=cmd.ten_chu_tk,
            ma_api=cmd.ma_api,
            tai_khoan_ke_toan=cmd.tai_khoan_ke_toan,
            trang_thai_ket_noi=ConnectionStatus.CHUA_KET_NOI,
            lan_dong_bo_cuoi=None,
            created_at=now,
            updated_at=now,
        )
        self._accounts[account_id] = row
        return self._to_entity(row)

    def update_account(self, cmd: UpdateBankAccountCommand) -> BankAccount:
        row = self._accounts.get(cmd.id)
        if not row:
            raise ValueError(f"Account {cmd.id} not found")

        updated = _AccountRow(
            id=row.id,
            ten_ngan_hang=cmd.ten_ngan_hang if cmd.ten_ngan_hang is not None else row.ten_ngan_hang,
            so_tai_khoan=cmd.so_tai_khoan if cmd.so_tai_khoan is not None else row.so_tai_khoan,
            ten_chu_tk=cmd.ten_chu_tk if cmd.ten_chu_tk is not None else row.ten_chu_tk,
            ma_api=cmd.ma_api if cmd.ma_api is not None else row.ma_api,
            tai_khoan_ke_toan=cmd.tai_khoan_ke_toan if cmd.tai_khoan_ke_toan is not None else row.tai_khoan_ke_toan,
            trang_thai_ket_noi=row.trang_thai_ket_noi,
            lan_dong_bo_cuoi=row.lan_dong_bo_cuoi,
            created_at=row.created_at,
            updated_at=datetime.now(),
        )
        self._accounts[cmd.id] = updated
        return self._to_entity(updated)

    def delete_account(self, account_id: str) -> None:
        self._accounts.pop(account_id, None)

    def test_connection(self, cmd: TestConnectionCommand) -> TestConnectionResult:
        # Mock: success for VCB/TCB, fail for BIDV
        if cmd.provider in ("VCB", "TCB"):
            return TestConnectionResult(
                success=True,
                status=ConnectionStatus.HOAT_DONG,
                last_sync=datetime.now(),
            )
        return TestConnectionResult(
            success=False,
            status=ConnectionStatus.LOI,
            error_message=f"Provider {cmd.provider} not configured or invalid credentials",
        )