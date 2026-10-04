# SYS-103 — Tài khoản ngân hàng (nguồn thanh khoản)

|                   |                              |
|-------------------|------------------------------|
| **Loại**         | Setting                      |
| **Phân hệ**      | SYS                          |
| **Parent**        | [SYS-101](./../101/a/SPEC.md) |
| **Menu**         | Cài đặt → Ngân hàng          |
| **Priority MVP**  | P0 → **Merge**               |
| **Độ chín**     | B                            |
| **Screen Type**   | S3 — Settings Form           |
| **Pattern**       | PATTERN-006 (Form with Sections) |
| **Bounded Context** | Settings (Supporting — Generic) |

---

## 1. Mục đích (1–2 câu)

Điểm vào cấu hình thanh khoản — link tới SET-CF-01 chi tiết và chọn TK mặc định hiển thị trên CF-01.

> **Status: MERGE.** Chỉ giữ để chọn TK mặc định. Cấu hình chi tiết sang SET-CF-01.

## 2. User story

> Là **KTT**, tôi muốn **chọn TK mặc định trên dashboard dòng tiền**, để **mở CF-01 đúng tài khoản chính**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện             | Đến tiếp |
|-----------|--------------------------|----------|
| SYS-101   | Menu → Ngân hàng         | SYS-103  |
| Deep-link  | `/settings/bank-default`  | SYS-103 |

## 4. Bố cục (wire)

```
┌─ Ngân hàng — nguồn thanh khoản ──────────────────────────────────────────────────┐
│ [Mở cấu hình chi tiết SET-CF-01]                                                 │
│ Tài khoản hiển thị mặc định trên CF-01: [VCB 1234… ▼]                            │
│ [Lưu] [Hủy]                                                                      │
└──────────────────────────────────────────────────────────────────────────────────┘
```

**Nguồn trường:**
- `LinkSetCf01`: navigation → SET-CF-01
- `TaiKhoanHienThiMacDinh`: dropdown từ `GET /settings/cf/accounts` — FK reference

## 5. Trường & control

| Mã                       | Nhãn VN            | Kiểu     | BB | Validation         | DTO Field                       |
|--------------------------|---------------------|----------|:--:|-------------------|---------------------------------|
| `LinkSetCf01`           | Cấu hình chi tiết  | Link     |    | Navigate → SET-CF-01 | —                             |
| `TaiKhoanHienThiMacDinh` | TK mặc định CF-01 | Dropdown | ✓  | Must exist in SET-CF-01 | `BankDefaultSettingsDTO.defaultAccountId` |

## 6. Hành động

| Nút              | Kết quả              | Quyền    | Use Case   |
|------------------|----------------------|----------|-----------|
| **Mở SET-CF-01** | Navigate chi tiết TK  | View     | —          |
| **Lưu**          | Lưu TK mặc định      | KTT, QTV | UC-SYS-002 |
| **Hủy**          | Discard              |          | —          |

## 7. API / dữ liệu

| Method  | Resource                        | DTO                               |
|---------|--------------------------------|------------------------------------|
| GET     | `/settings/sys/bank-default`    | `BankDefaultSettingsDTO`            |
| PUT     | `/settings/sys/bank-default`    | `UpdateBankDefaultSettingsDTO` → DTO |
| GET     | `/settings/cf/accounts`         | `CashFlowAccountDTO[]` (read-only) |

### 7.1 Result DTO — `BankDefaultSettingsDTO`

```typescript
interface BankDefaultSettingsDTO {
    defaultAccountId: string;    // FK → CashFlowAccount
    defaultAccountName: string; // from CashFlowAccount
    updatedAt: string;
}
```

### 7.2 Result DTO — `CashFlowAccountDTO`

```typescript
interface CashFlowAccountDTO {
    id: string;
    bankName: string;    // e.g., "VCB"
    accountNumber: string;
    accountName: string;
    currency: 'VND' | 'USD';
}
```

## 8. Empty / Error

| State            | Copy VN                                | Domain Meaning          |
|-----------------|----------------------------------------|----------------------|
| Chưa SET-CF-01 | *"Chưa có tài khoản — [Cấu hình CF]"* | No accounts configured |
| API error        | "Đã xảy ra lỗi khi lưu. [Thử lại]" | Operation failed      |

## 9. §36A Domain Traceability

| Screen Item               | Domain Concept                | DTO Field                            |
|--------------------------|------------------------------|-------------------------------------|
| Link: Cấu hình chi tiết | Navigation to SET-CF-01       | —                                   |
| Dropdown: TK mặc định   | Default CashFlowAccount FK     | `BankDefaultSettingsDTO.defaultAccountId` |
| Button: Mở SET-CF-01   | Navigate to SET-CF-01         | —                                   |
| Button: Lưu              | UC-SYS-002 SaveBankDefault    | `UpdateBankDefaultSettingsDTO`       |
| Button: Hủy              | Discard action                 | —                                   |

**§36A total: 5 items**

## 10. §36B Canonical Checklist

| Check | Status | Evidence |
|-------|--------|---------|
| Bounded Context | ✅ | Settings BC (Generic) |
| §36A traceable | ✅ | §9: 5 screen items traceable |
| DTO definitions | ✅ | §7.1–7.2: BankDefaultSettingsDTO, CashFlowAccountDTO |
| State machine | ✅ | Form states: initial → dirty → submitting → success/error |
| Error state | ✅ | §8: empty state + API error + retry |
| Wire: **FIXED** | ✅ | Wire rewritten — no longer "invented" |

## 11. Liên kết

- Parent: [SYS-101](./../101/a/SPEC.md)
- SET-CF-01: Cấu hình chi tiết tài khoản ngân hàng
- CF-01: Dashboard dòng tiền — consumer của defaultAccountId
