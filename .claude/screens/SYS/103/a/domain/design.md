# SYS-103 — Domain Design

> **Bounded Context**: SYS — System Configuration (shared platform: DAT · FRM · GOV · SYS)
> **Sub-domain**: Default Liquidity Account (C6)
> **Parent screen**: SYS-101 (entry point của nhóm SYS) — màn con, mở bằng route riêng (R-NAV-02)
> **Screen mapping**: SYS-101 → SYS-103 · cross-link → **CAS-101** (master data tài khoản ngân hàng)

> **Bằng chứng**: `.claude/screens/SYS/SYS_DOMAIN_RESET.md` §3 (C6), §4, §5, §7 ·
> `.claude/screens/SYS/SCREEN_SYSTEM_DESIGN.md` §2, §4.3, §5, §6.

---

## 1. Bounded Context & Sub-domain

| Field               | Value                                                                                            |
|---------------------|--------------------------------------------------------------------------------------------------|
| **Bounded Context** | SYS — System Configuration (shared platform)                                                       |
| **Sub-domain**      | Default Liquidity Account (C6) — **con trỏ** tới 1 trong N tài khoản thanh khoản                  |
| **Subdomain Type**  | Supporting                                                                                       |
| **Business Logic Pattern** | Transaction Script (form save)                                                              |
| **Architecture**    | Layered (FE Vue-TS + BE Django DDD)                                                               |
| **Screen mapping**  | SYS-101 → SYS-103 (child) · cross-link CAS-101 (R-NAV-06)                                          |
| **Downstream consumer** | CAS-001 (dashboard) — đọc `defaultCf01AccountId` (**chưa đọc trong prototype** — GAP)        |
| **Damodaran BC**    | BC-1 (Data Sources)                                                                               |

> ⚠ **Đã sửa so với bản cũ**:
> 1. BC cũ ghi `Settings (Supporting — Generic)` → chuẩn **SYS — System Configuration**.
> 2. Contract thật là `GET/PUT /api/v1/sys/coa-defaults` — **không có** `/sys/bank-default` (GAP-02).
> 3. DTO contract là `CashAccount{accountId, bank, glCode, currency, isDefault}` — **không phải**
>    `CashFlowAccountVO{id, bankName, accountNumber, accountName, currency}`.

---

## 2. Domain Events

| Event                      | Description                                                       |
|----------------------------|-------------------------------------------------------------------|
| `LiquidityDefaultLoaded`   | Danh sách tài khoản + mặc định được nạp từ contract `/sys/coa-defaults` |
| `LiquidityDefaultSaved`    | Tài khoản mặc định được ghi lại                                    |
| `DefaultAccountInvalidated`| Mặc định không còn nằm trong danh sách → chặn lưu (BR-SYS103-01)   |

---

## 3. Core Domain Concepts

| Concept                  | Description                                                        | Damodaran BC |
|--------------------------|--------------------------------------------------------------------|-------------|
| **LiquidityDefault**     | Con trỏ tới tài khoản thanh khoản mặc định của hệ thống            | BC-1        |
| **CashAccount**          | Tài khoản tiền mặt/ngân hàng (master data ở CAS-101)                | BC-1        |
| **CashAccountCatalog**   | Danh sách tài khoản đọc từ contract, read-only ở màn này            | BC-1        |
| **AccountLink**          | Cross-link tới CAS-101 để khai báo thêm tài khoản                    | —           |
| **GlCode**               | Mã tài khoản phụ thu (1121) — trục rollup tiền mặt của báo cáo        | BC-1        |

---

## 4. Value Objects

> ⚠ **DTO bắt buộc theo contract thật** — `uk.core/fixtures/api_registry/sys-coa-defaults.json`.

### CashAccountVO (contract)

```typescript
interface CashAccountVO {
  accountId: string;      // ví dụ "VCB-0123456789" — khóa chọn
  bank: string;           // "VCB"
  glCode: string;         // "1121"
  currency: string;       // "VND"
  isDefault: boolean;     // cờ mặc định trong catalog
}
```

### LiquidityDefaultVO

```typescript
interface LiquidityDefaultVO {
  defaultCf01AccountId: string;   // trỏ tới 1 CashAccountVO — BR-SYS103-01
  cashAccounts: CashAccountVO[];
  coaTemplate: string;            // "VN-TT99-SME"
}
```

### Trường domain **không có trong contract** (DOMAIN_GAP-03)

`bankName`, `accountNumber`, `accountName`, `updatedAt`, `updatedBy` **không tồn tại** trong
`sys-coa-defaults.json` → không đưa vào form MVP.

---

## 5. Entity & Aggregate Root

### LiquidityDefault (Aggregate Root)

> Single-tenant; chỉ giữ **con trỏ**, không sở hữu tài khoản (master data thuộc CAS-101).

```typescript
class LiquidityDefault {
  defaultsId: string;                   // 'default'
  defaultCf01AccountId: string;         // BR-SYS103-01 — phải có trong catalog
  updatedAt: string;
  updatedBy: string;

  // Methods
  setDefault(accountId: string): void;  // raise DefaultAccountInvalidated nếu không tồn tại
}
```

---

## 6. Business Rules & Invariants

| ID            | Rule                                                                       | Severity | Nguồn |
|---------------|----------------------------------------------------------------------------|----------|-------|
| BR-SYS103-01  | `defaultCf01AccountId` phải tồn tại trong danh sách tài khoản                | CRITICAL | fixture `ERR_DEFAULT_NOT_IN_CF01` |
| BR-SYS103-02  | Danh sách tài khoản rỗng → empty state + link tới CAS-101                   | WARNING  | design §6 |
| BR-SYS103-03  | Đổi tài khoản mặc định → CAS-001 hiển thị tài khoản mới                     | WARNING  | **DERIVED** — CAS-001 chưa đọc `defaultCf01AccountId` trong prototype |

---

## 7. Domain State

**Screen State Machine (SYS-103):**

| State            | Description                                          |
|------------------|------------------------------------------------------|
| `INITIAL`        | Màn vừa mở, chưa nạp                                |
| `LOADING`        | `GET /sys/coa-defaults` đang chạy                  |
| `LOADED`         | Danh sách tài khoản hiển thị                         |
| `EMPTY_ACCOUNTS` | Danh sách rỗng → hiện empty state + link CAS-101     |
| `DIRTY`          | Người dùng chọn tài khoản khác                        |
| `SAVING`         | `PUT /sys/coa-defaults` đang chạy                   |
| `SAVED`          | Lưu thành công → toast → `LOADED`                    |
| `ERROR`          | Lỗi nạp/lưu hoặc validation                           |

---

## 8. Domain Service

```typescript
class LiquidityDefaultService {
  /** UC-SYS103-001: Nạp danh sách tài khoản + mặc định */
  getLiquidityDefault(): LiquidityDefault;

  /** UC-SYS103-002: Lưu tài khoản mặc định (validate BR-SYS103-01 trước) */
  saveLiquidityDefault(defaults: LiquidityDefault): LiquidityDefault;

  /** UC-SYS103-003: Nạp danh sách tài khoản (read-only từ contract) */
  getCashAccounts(): CashAccountVO[];
}
```

> `PUT /api/v1/sys/coa-defaults` là **fixture passthrough** → FE validate trước khi PUT (GAP-01).

---

## 9. Data Lineage

```
uk.core/fixtures/api_registry/sys-coa-defaults.json
  └─ data.cashAccounts[] ──GET /api/v1/sys/coa-defaults──▶ CashAccountVO[] → radio list
      └─ data.defaultCf01AccountId ──▶ LiquidityDefault.defaultCf01AccountId
          └─ CAS-001 (dashboard) — hiển thị tài khoản mặc định (chưa đọc — GAP)

CAS-101 (master data tài khoản ngân hàng)
  └─ cross-link từ empty state / header — KHÔNG phải parent (R-NAV-06)
```

---

## §6.1 Screen Item Traceability

> **Screen**: SYS-103 — TK thanh khoản mặc định
> **Screen Type**: S3 Settings | **Density**: D2 | **Anchor**: accountRadioList
> **Screen Role**: settings | **Pattern**: R-fin-L-10 Param/Settings + radio list (không dùng dropdown)
> **Zones**: Z-CMD (title + link CAS-101) · Z-WORK (radio list) · Z-ACTION · Z-AUX (empty/toast/error)

| #  | Screen Item ID      | Type      | Domain Meaning                          | DTO Field / Source          | ALGO | Use Case | State          | Interaction                | BC |
|----|---------------------|-----------|-----------------------------------------|------------------------------|------|----------|----------------|----------------------------|----|
| 1  | screenTitle         | DISPLAY   | Tiêu đề màn                             | —                            | —    | —        | —              | —                          | —  |
| 2  | screenSubtitle      | DISPLAY   | Mô tả phạm vi                           | —                            | —    | —        | —              | —                          | —  |
| 3  | linkCas101          | NAVIGATION| Link tới CAS-101 (master data)           | —                            | —    | —        | LOADED         | Click → `/view/cas/101/a` | —  |
| 4  | saveBtn             | COMMAND   | Lưu tài khoản mặc định                  | `defaultCf01AccountId`      | ALGO-SYS103-002 | UC-SYS103-002 | DIRTY      | Click → PUT `/sys/coa-defaults` | BC-1 |
| 5  | cancelBtn           | COMMAND   | Bỏ thay đổi chưa lưu                    | `original`                   | —    | —        | DIRTY         | Click → khôi phục           | —   |
| 6  | accountRadio        | INPUT     | Chọn tài khoản thanh khoản mặc định       | `cashAccounts[i].accountId` | ALGO-SYS103-002 | UC-SYS103-002 | LOADED    | Chọn → DIRTY             | BC-1 |
| 7  | accountColBank      | DISPLAY   | Tên ngân hàng                           | `cashAccounts[i].bank`      | ALGO-SYS103-003 | UC-SYS103-003 | LOADED    | —                          | BC-1 |
| 8  | accountColGlCode    | DISPLAY   | Mã tài khoản phụ thu                    | `cashAccounts[i].glCode`    | ALGO-SYS103-003 | UC-SYS103-003 | LOADED    | —                          | BC-1 |
| 9  | accountColCurrency  | DISPLAY   | Loại tiền tệ                            | `cashAccounts[i].currency`  | ALGO-SYS103-003 | UC-SYS103-003 | LOADED    | —                          | BC-1 |
| 10 | emptyAccountsState  | STATUS    | Chưa có tài khoản trong catalog          | `cashAccounts[]` (rỗng)     | ALGO-SYS103-003 | UC-SYS103-003 | EMPTY_ACCOUNTS | — + link CAS-101  | —   |
| 11 | emptyAccountsLink   | NAVIGATION| Link tạo tài khoản ở CAS-101              | —                            | —    | —        | EMPTY_ACCOUNTS | Click → `/view/cas/101/a` | — |
| 12 | validationError     | FEEDBACK  | Lỗi "tài khoản không hợp lệ" (BR-01)    | `defaultCf01AccountId`      | ALGO-SYS103-002 | UC-SYS103-002 | DIRTY      | Chặn lưu                 | —   |
| 13 | loadingState        | FEEDBACK  | Skeleton khi nạp                        | —                            | ALGO-SYS103-001 | UC-SYS103-001 | LOADING     | —                          | —   |
| 14 | savedToast          | FEEDBACK  | Xác nhận lưu thành công                  | —                            | ALGO-SYS103-002 | UC-SYS103-002 | SAVED       | —                          | —   |
| 15 | errorBanner         | FEEDBACK  | Lỗi nạp/lưu + nút thử lại                | —                            | ALGO-SYS103-001 | UC-SYS103-001 | ERROR       | Click → retry              | —   |

**Total: 15 screen items. Target: >= 10. Status: PASS.**

---

## §6.2 Domain Traceability Summary

| Domain Concept    | Source Contract               | DTO                 | Screen Item(s)        |
|-------------------|-------------------------------|---------------------|-----------------------|
| LiquidityDefault  | `sys-coa-defaults.json`       | `LiquidityDefaultVO`| #4, #6               |
| CashAccount       | `sys-coa-defaults.json`       | `CashAccountVO[]`   | #6–#9                |
| AccountLink       | CAS-101 (cross-link)          | —                   | #3, #11              |

---

## §6.3 I18N Key Coverage

> Key đầy đủ: `.claude/screens/SYS/103/a/i18n/{vi,en}.json` — khớp 1–1 với
> `src/views/sys/103/a/sys103.vm.ts`.

| Key group                                        | Screen Item(s) | Status |
|--------------------------------------------------|----------------|--------|
| `SYS103_TITLE` / `SYS103_SUBTITLE`               | #1, #2         | OK     |
| `SYS103_LINK_CAS101`                             | #3             | OK     |
| `SYS103_SAVE` / `SYS103_CANCEL`                  | #4, #5         | OK     |
| `SYS103_SECTION_ACCOUNTS`, `SYS103_COL_*`        | #6–#9          | OK     |
| `SYS103_EMPTY_ACCOUNTS*`                         | #10, #11       | OK     |
| `SYS103_VALIDATION_*`                            | #12            | OK     |
| `SYS103_LOADING` / `SYS103_SAVED` / `SYS103_RETRY` | #13–#15     | OK     |

---

## §10 Service Algorithm Index

> ALGO/UC định nghĩa **nội tuyến** trong `domain/design.md`. Thư mục `domain/service/` và
> `domain/usecase/` đã **xoá** (chứa artifact của domain thế hệ cũ: user roles, assign role).

| ALGO-ID           | Service Method          | Input                | Output              | Nguồn contract |
|-------------------|-------------------------|----------------------|---------------------|----------------|
| ALGO-SYS103-001   | `getLiquidityDefault`   | —                    | `LiquidityDefault`  | `GET /api/v1/sys/coa-defaults` |
| ALGO-SYS103-002   | `saveLiquidityDefault`  | `LiquidityDefault`   | `LiquidityDefault`  | `PUT /api/v1/sys/coa-defaults` |
| ALGO-SYS103-003   | `getCashAccounts`       | —                    | `CashAccountVO[]`   | `GET /api/v1/sys/coa-defaults` |

---

## §36B Canonical Checklist (§6.2)

| # | Checklist Item | Status | Evidence |
|---|----------------|--------|----------|
| 1 | §1 Bounded Context & Sub-domain table present with all 8 fields | PASS | §1 populated |
| 2 | §2 Domain Events in past tense (min 3 events) | PASS | 3 events in §2 |
| 3 | §3 Core Domain Concepts table (min 5 concepts) | PASS | 5 concepts in §3 |
| 4 | §4 Value Objects defined with TypeScript interfaces | PASS | 2 interfaces in §4 |
| 5 | §5 Entity & Aggregate Root with AR identity | PASS | `LiquidityDefault` in §5 |
| 6 | §6 Business Rules with severity (min 3 rules) | PASS | 3 rules with severity |
| 7 | §7 Domain State machine defined (min 5 states) | PASS | 8 states in §7 |
| 8 | §8 Domain Service TypeScript signatures | PASS | §8 |
| 9 | §9 Data Lineage covers all upstream/downstream | PASS | §9 |
| 10 | §10 Service Algorithm Index with file paths | PASS | §10 (nội tuyến) |
| 11 | §6.1 Screen Item Traceability present with min items | PASS | 15 items in §6.1 |
| 12 | §36B Checklist itself present in file | PASS | This section |
| 13 | Domain Source column in §6.1 filled (not empty) | PASS | BC column populated |
| 14 | DTO Field column in §6.1 filled (not empty) | PASS | DTO field populated |
| 15 | TNCN formula: GrossProceeds × 0.1% | N/A | SYS — TAX-001 xử lý TNCN |
| 16 | Portfolio metrics from fn-formula.md §1 | N/A | Không áp dụng cho SYS |

**Checklist Result: 14 PASS / 2 N/A / 0 FAIL**
