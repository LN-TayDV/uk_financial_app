# SYS-103 — Domain Design

**Screen:** SYS-103 — Tài khoản ngân hàng (nguồn thanh khoản)
**Bounded Context:** Settings (Supporting — Generic)
**Damodaran Refs:** BC-1 (Data Sources)

---

## Ubiquitous Language

| Term | Definition |
|------|-----------|
| `LinkSetCf01` | Link navigate đến SET-CF-01 (cấu hình chi tiết) |
| `TaiKhoanHienThiMacDinh` | TK ngân hàng mặc định hiển thị trên CF-01 |

> **Status: MERGE** — chỉ giữ để chọn TK mặc định. Cấu hình chi tiết sang SET-CF-01.

### UC-SYS-002: Select Default Cash Flow Account
**Actor:** KTT
**Flow:** Load TK list (read-only từ SET-CF-01) → chọn TK mặc định → save

## API Contract

```typescript
enum Currency {
  VND = 1,
  USD = 2,
}

interface CashFlowAccountDTO {
  id: string;
  bankName: string;
  accountNumber: string;
  accountName: string;
  currency: Currency;
}

interface BankDefaultSettingsDTO {
  defaultAccountId: string;
  defaultAccountName: string;
  updatedAt: string;
}

interface UpdateBankDefaultSettingsDTO {
  defaultAccountId: string;
}
```

| Method | Resource | DTO |
|--------|----------|-----|
| GET | `/settings/sys/bank-default` | `BankDefaultSettingsDTO` |
| PUT | `/settings/sys/bank-default` | `UpdateBankDefaultSettingsDTO` → `BankDefaultSettingsDTO` |
| GET | `/settings/cf/accounts` | `CashFlowAccountDTO[]` (read-only) |