# CAS-101 — Entity Design

**Screen:** Cấu hình Nguồn dữ liệu Dòng tiền
**Bounded Context:** Cash Flow (CF) — BC-14 (Portfolio NAV / Liquidity)
**Spec:** `../SPEC.md` §5, §9 · Domain: `../domain/design.md`

---

## Entity: BankAccountLink (Aggregate Root)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| id | UUID | PK, auto | Account link identity | system |
| organizationId | UUID | required, FK | Tổ chức sở hữu | system |
| tenNganHang | string | required, FK | Mã ngân hàng | SET-SYS-03 |
| soTaiKhoan | string | required, unique/org | 10-20 chữ số | user input |
| tenChuTK | string | required | Tên chủ tài khoản | user input |
| maAPI | string | encrypted | Open Banking API key | user input |
| taiKhoanKeToan | string | required, FK | 1111 (TM) / 1121 (NH) | SET-SYS-03 |
| trangThaiKetNoi | TrangThaiKetNoi | required | HOAT_DONG / LOI / DANG_KIEM_TRA | API test |
| lanDongBoCuoi | datetime | nullable | Timestamp đồng bộ cuối | auto |
| createdAt | datetime | required | Ngày tạo | system |
| updatedAt | datetime | required | Ngày cập nhật | system |
| createdBy | UUID | required | Actor tạo | system |

**Invariant:** `soTaiKhoan` unique per `organizationId`. `maAPI` stored encrypted.

---

## Value Objects

### TenNganHang

| Field | Type | Description |
|---|---|---|
| code | string | Mã NH: VCB, TCB, BIDV, VietinBank, ACB, VPBank |
| name | string | Tên đầy đủ |
| logo | string | URL logo |

### SoTaiKhoan

| Field | Type | Description |
|---|---|---|
| value | string | 10-20 chữ số |
| masked | string | First 4 + *** + last 4 |

### TenChuTK

| Field | Type | Description |
|---|---|---|
| value | string | Tên chủ TK — phải khớp sao kê NH |

### MaAPI

| Field | Type | Description |
|---|---|---|
| value | string | Encrypted API token |
| masked | string | Display: ****xxxx |

### TaiKhoanKeToan

| Field | Type | Description |
|---|---|---|
| code | string | 1111 / 1121 |
| label | string | Tiền mặt VND / Tiền gửi ngân hàng |

### TrangThaiKetNoi

| Field | Type | Description |
|---|---|---|
| value | enum | HOAT_DONG / LOI / DANG_KIEM_TRA |
| label | string | Label tiếng Việt |
| color | string | CSS color class |

### LanDongBoCuoi

| Field | Type | Description |
|---|---|---|
| value | datetime | Timestamp đồng bộ |
| isStale | boolean | > 24h → true |

### accountId

| Field | Type | Description |
|---|---|---|
| id | UUID | Internal account ID — maps to CashPosition.accountId |

---

## Enums

### TrangThaiKetNoiEnum

| Value | i18n | Color | Description |
|---|---|---|---|
| HOAT_DONG | Hoat dong | xanh | Kết nối OK, balance available |
| LOI | Loi | do | Kết nối thất bại, cần kiểm tra |
| DANG_KIEM_TRA | Dang kiem tra | vang | Đang kiểm tra kết nối |

### TaiKhoanKeToanEnum

| Value | i18n | BCTC Sheet | Dòng |
|---|---|---|---|
| 1111 | Tien mat VND | B01 | 111 |
| 1121 | Tien gui NH | B01 | 112 |

---

## Relationships

```
BankAccountLink (aggregate root)
  ├── TenNganHang (value object, FK → SET-SYS-03)
  ├── TaiKhoanKeToan (enum → B01 row mapping)
  ├── TrangThaiKetNoi (enum)
  ├── LanDongBoCuoi (value object)
  └── Triggers → BankAccountLinked event → CashPosition (CF-01 tab)
```

---

## DTOs (from SPEC.md §9)

### Query DTOs

| DTO | Fields | Usage |
|---|---|---|
| `BankAccountQuery` | organizationId | GET /settings/cf/accounts |

### Result DTOs

| DTO | Fields | Source |
|---|---|---|
| `BankAccountDTO` | id, tenNganHang, soTaiKhoan, tenChuTK, taiKhoanKeToan, trangThaiKetNoi, lanDongBoCuoi, createdAt, updatedAt | BankAccountLink |
| `BankAccountListDTO` | BankAccountDTO[] | GET /settings/cf/accounts |
| `TestConnectionResult` | success, status, errorMessage?, lastSync? | POST /settings/cf/accounts/test-connection |

### Command DTOs

| DTO | Fields | Usage |
|---|---|---|
| `CreateBankAccountCommand` | tenNganHang, soTaiKhoan, tenChuTK, maAPI, taiKhoanKeToan | POST /settings/cf/accounts |
| `UpdateBankAccountCommand` | id, tenNganHang, soTaiKhoan, tenChuTK, maAPI?, taiKhoanKeToan | PUT /settings/cf/accounts |
| `TestConnectionCommand` | provider, apiKey, accountNumber | POST /settings/cf/accounts/test-connection |
| `DeleteBankAccountCommand` | id | DELETE /settings/cf/accounts/{id} |

---

## Data Source

- **SET-SYS-03**: Danh sách ngân hàng (TenNganHang dropdown)
- **Open Banking API**: Balance data, transaction feed (via maAPI)
- **B01 BCTC**: TK KT mapping (1111 / 1121)
- **BC Reference:** BC-14 (Bank account as primary cash position source)
