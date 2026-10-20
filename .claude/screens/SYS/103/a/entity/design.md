# SYS-103 — Entity Design

**Screen:** SYS-103 — TK thanh khoản mặc định
**Bounded Context:** SYS — System Configuration (shared platform)
**Spec:** `../SPEC.md` §5, §7
**Contract:** `uk.core/fixtures/api_registry/sys-coa-defaults.json`

---

## Value Objects

### CashAccountVO

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| accountId | string | required, unique trong catalog | Khóa chọn tài khoản | `GET /api/v1/sys/coa-defaults` → `cashAccounts[].accountId` |
| bank | string | required | Mã ngân hàng (VCB, TCB…) | `cashAccounts[].bank` |
| glCode | string | required | Mã tài khoản phụ thu (1121) | `cashAccounts[].glCode` |
| currency | string | required (ISO 4217) | Loại tiền tệ | `cashAccounts[].currency` |
| isDefault | boolean | — | Cờ mặc định trong catalog | `cashAccounts[].isDefault` |

**Invariant:** `accountId` phải là duy nhất trong `cashAccounts[]` (BR-SYS103-01).

### LiquidityDefaultVO

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| defaultCf01AccountId | string | required, phải tồn tại trong `cashAccounts[]` | Tài khoản thanh khoản mặc định | `defaultCf01AccountId` |
| cashAccounts | CashAccountVO[] | có thể rỗng → empty state | Catalog tài khoản | `cashAccounts[]` |
| coaTemplate | string | required | Mẫu bảng tài khoản (VN-TT99-SME) | `coaTemplate` |

> ⚠ Domain cũ dùng `CashFlowAccountVO{id, bankName, accountNumber, accountName, currency}` và
> endpoint `GET /settings/sys/bank-default` → **không tồn tại**. Đã sửa theo contract (GAP-02, GAP-03).

### LiquidityDefault (Aggregate Root)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| defaultsId | string | PK, cố định `'default'` | Định danh singleton | system |
| defaultCf01AccountId | string | FK → `CashAccountVO.accountId` | Con trỏ tài khoản mặc định | contract |
| updatedAt | string | read-only | Thời điểm sửa | system (chưa có trong contract) |
| updatedBy | string | read-only | Người sửa | system (chưa có trong contract) |

---

## DTOs (SPEC §7 — contract thật)

### Response DTO

| DTO | Fields | Source |
|---|---|---|
| `CoaDefaultsResponse` | sourceClass, source, how, defaultCf01AccountId, cashAccounts[], coaTemplate, links | `GET /api/v1/sys/coa-defaults` |

### Request DTO

| DTO | Fields | Usage |
|---|---|---|
| `CoaDefaultsUpdateRequest` | defaultCf01AccountId | `PUT /api/v1/sys/coa-defaults` |

> ⚠ `PUT` của backend **thay thế toàn bộ** `data` trong fixture bằng payload (overlay in-memory,
> không persist) → không có validate server-side (GAP-01).

---

## Empty / Error States

| State | Copy (vi) | Domain Meaning |
|---|---|---|
| `EMPTY_ACCOUNTS` | "Chưa có tài khoản thanh khoản — [Khai báo ở CAS-101]" | `cashAccounts[]` rỗng (BR-SYS103-02) |
| `ERROR` (load) | "Đã xảy ra lỗi. [Thử lại]" | `GET` thất bại |
| `ERROR` (save) | "Không lưu được tài khoản mặc định." | `PUT` thất bại |
| validation | "Vui lòng chọn một tài khoản." / "Tài khoản không hợp lệ." | BR-SYS103-01 |

---

## Data Source

- **Catalog tài khoản:** `GET /api/v1/sys/coa-defaults` → `cashAccounts[]` (read-only ở màn này).
- **Mặc định:** `defaultCf01AccountId` — cùng resource, cùng payload.
- **Master data:** CAS-101 (tài khoản ngân hàng) — cross-link, không phải parent (R-NAV-06).
- **BC Reference:** BC-1 (Data Sources).
- **Consumed by:** CAS-001 (dashboard) — **chưa đọc** trong prototype → GAP.
