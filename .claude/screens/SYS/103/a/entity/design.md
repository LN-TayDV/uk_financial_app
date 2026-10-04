# SYS-103 — Entity Design

**Screen:** Tài khoản ngân hàng (nguồn thanh khoản)
**Bounded Context:** Settings (Supporting — Generic)
**Spec:** `../SPEC.md` §5, §7

---

## Value Objects

### LinkToCf01VO

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| targetScreen | string | fixed 'SET-CF-01' | Navigation target | UI link |
| label | string | computed | "Cấu hình chi tiết" | i18n |

### DefaultAccountVO

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| accountId | string | required, FK | ID tài khoản | UI dropdown |
| accountName | string | from CashFlowAccount | Tên TK | GET /settings/cf/accounts |
| bankName | string | from CashFlowAccount | Tên NH | GET /settings/cf/accounts |
| accountNumber | string | from CashFlowAccount | Số TK | GET /settings/cf/accounts |
| currency | CurrencyCode | from CashFlowAccount | Tiền tệ | GET /settings/cf/accounts |

**Invariant:** `accountId` must reference an existing CashFlowAccount from SET-CF-01

### BankDefaultSettings (Aggregate Root)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| settingsId | string | PK | Settings identity | system |
| defaultAccountId | string | nullable | TK mặc định trên CF-01 | UI dropdown |
| updatedAt | date | required | Last modified | system |

---

## DTOs (from SPEC.md §7)

### Result DTOs

| DTO | Fields | Source |
|---|---|---|
| `BankDefaultSettingsDTO` | defaultAccountId, defaultAccountName, updatedAt | GET /settings/sys/bank-default |
| `CashFlowAccountDTO` | id, bankName, accountNumber, accountName, currency | GET /settings/cf/accounts |

### Request DTO

| DTO | Fields | Usage |
|---|---|---|
| `UpdateBankDefaultSettingsDTO` | defaultAccountId? | PUT /settings/sys/bank-default |

---

## Empty / Error States

| State | Copy VN | Domain Meaning |
|---|---|---|
| Chưa SET-CF-01 | "Chưa có tài khoản — [Cấu hình CF]" | No accounts in SET-CF-01 |
| API error | "Đã xảy ra lỗi khi lưu. [Thử lại]" | Operation failed |

---

## Data Source

- **Account list:** from SET-CF-01 (GET /settings/cf/accounts)
- **Default selection:** persisted per org/user
- **BC Reference:** BC-14 (Portfolio NAV / Liquidity)
- **Consumed by:** CAS-001 (CF-01 dashboard — uses defaultAccountId)
