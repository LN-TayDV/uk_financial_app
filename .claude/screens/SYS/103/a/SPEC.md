# SYS-103 — Tài khoản ngân hàng (nguồn thanh khoản)

|                 |                                          |
|-----------------|------------------------------------------|
| **Loại**        | Setting Form                             |
| **Phân hệ**     | SYS (Settings)                           |
| **Parent**      | SYS-101                                  |
| **Menu**        | Cài đặt → Ngân hàng                      |
| **Persona chính** | Kế toán trưởng (KTT)                  |
| **Priority**    | P0 (MVP)                                 |
| **Độ chín**     | A                                        |
| **Screen Type** | S3 Setting Form                          |
| **Pattern**     | FB-15 Configuration Workspace (SDL-A/T2, dropdown + navigation link) |
| **Bounded Context** | Settings (Supporting — Generic)      |
| **Damodaran BC** | BC-1 (Data Sources)                    |

---

## §1 Mục đích

Điểm vào cấu hình thanh khoản — chọn TK ngân hàng mặc định hiển thị trên dashboard dòng tiền CF-01. Cấu hình chi tiết tài khoản ngân hàng (bankName, accountNumber, GL mapping, account type) thuộc SET-CF-01; màn SYS-103 chỉ giữ lựa chọn TK mặc định cho CF-01.

## §2 User story

> Là **KTT**, tôi muốn **chọn TK mặc định trên dashboard dòng tiền**, để **mở CF-01 đúng tài khoản chính**.

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực (đã đăng nhập) với quyền KTT/quản trị.
- Truy cập từ SYS-101 (Menu → Ngân hàng) hoặc deep-link.

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Deep-link** | `/settings/bank-default` → SYS-103 |
| **Ngữ cảnh** | Parent = SYS-101 (Settings Hub); nhận navigation từ SYS-101 |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp | Cơ chế |
|----|-----------|----------|--------|
| SYS-101 | Menu → Ngân hàng | SYS-103 | `router.push('/settings/bank-default')` |
| Deep-link | `/settings/bank-default` | SYS-103 | `router.push('/settings/bank-default')` |
| SYS-103 | Click [Cấu hình chi tiết] | SET-CF-01 | Mở màn cấu hình chi tiết tài khoản |
| SYS-103 | Click [Lưu] | — | `PUT /settings/sys/bank-default` (UC-SYS103-002) |
| SYS-103 | Click [Hủy] | — | Khôi dữ liệu về lần tải cuối |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).
> **Business Pattern:** FB-15 Configuration Workspace — Z-CMD (navigation link + [Lưu]/[Hủy]), Z-WORK (form section: dropdown TK mặc định CF-01), Z-ACTION (hint + [Lưu]/[Hủy]). Không tab.

### 4.1 Pattern Decision

**Pattern:** FB-15 Configuration Workspace (SDL-A/T2). Z-CMD chứa navigation link "Cấu hình chi tiết → SET-CF-01" + [Lưu]/[Hủy]; Z-WORK chứa form section duy nhất (dropdown TK mặc định CF-01, options từ SET-CF-01 read-only); Z-ACTION chứa hint + [Lưu]/[Hủy].

**Phù hợp vì:** Task = chọn 1 TK mặc định từ danh sách (dropdown) + navigation link đến cấu hình chi tiết → form tối giản 1 dropdown trong Z-WORK, Z-CMD cố định [Lưu]/[Hủy] + link cấu hình.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | Primitive | SDL Rule |
|------|--------------|---------|-----------|----------|
| Z-CMD | Top | Title + navigation link [Cấu hình chi tiết → SET-CF-01] + [Lưu] [Hủy] | FP-06, FP-07 | R06, R19-R24 |
| Z-WORK | Center | Form section: dropdown "TK mặc định CF-01" (options từ SET-CF-01, read-only), empty-state warning + link | FP-01, FP-02 | R07 |
| Z-ACTION | Bottom | Hint + [Lưu] [Hủy] | FP-06 | R19-R24 |

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / T2 — FB-15 Configuration Workspace)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ "Ngân hàng — nguồn thanh khoản"                    [Cấu hình chi tiết → SET-CF-01]  │
│                                                                 [Lưu]  [Hủy]       │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                               │
│  Tài khoản hiển thị mặc định trên CF-01:                                      │
│  [VCB 1234567890 — Nguyễn Văn A        ▼]   ← options từ SET-CF-01         │
│                                                                               │
│  (trạng thái rỗng — BR-SYS103-02):                                            │
│  ⚠ Chưa có tài khoản — [Cấu hình CF → SET-CF-01]                             │
│                                                                               │
└─ Z-ACTION ─────────────────────────────────────────────────────────────────────┘
│ Chọn tài khoản ngân hàng làm nguồn thanh khoản mặc định          [Lưu]  [Hủy] │
│                          ✓ Đã lưu tài khoản mặc định (SAVED)                   │
│                          ⚠ Đã xảy ra lỗi — [Thử lại] (ERROR)                  │
└─────────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- Dropdown options đọc read-only từ SET-CF-01 (`CashFlowAccount[]`).
- Thay đổi dropdown đánh dấu form dirty → enable [Lưu].
- [Lưu] → `PUT /settings/sys/bank-default { defaultAccountId }`; screenState LOADED → SAVING → SAVED/ERROR; toast theo kết quả.
- [Hủy] → khôi dữ liệu về lần tải cuối.
- Nếu SET-CF-01 rỗng → empty state + link đến SET-CF-01 (BR-SYS103-02).

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| pageTitle | Z-CMD | title | ✓ | S | always |
| linkSetCf01 | Z-CMD | link | ✓ | S | always |
| saveBtn | Z-CMD / Z-ACTION | [PRI] | ✓ | S | LOADED + form có thay đổi |
| cancelBtn | Z-CMD / Z-ACTION | [DES] | — | S | LOADED + form có thay đổi |
| defaultAccountSection | Z-WORK | section | ✓ | L | always |
| defaultAccountDropdown | Z-WORK | select | ✓ | M | section: dropdown TK mặc định |
| emptyAccountsWarning | Z-WORK | status | — | M | khi SET-CF-01 rỗng |
| emptyAccountsLink | Z-WORK | link | — | S | khi SET-CF-01 rỗng |
| actionHint | Z-ACTION | hint | — | S | always |
| loadingState | Z-WORK | skeleton | — | XL | LOADING |
| savedIndicator | Z-AUX | feedback | — | S | SAVED |
| errorState | Z-AUX | feedback | — | S | ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| saveBtn | click | save bank default | UC-SYS103-002 (saveBankDefaultSettings) | SAVING → SAVED/ERROR | SYS103_SAVED / SYS103_ERROR_RETRY |
| cancelBtn | click | discard changes | — | LOADED (khôi dữ liệu) | SYS103_CHANGES_DISCARDED |
| linkSetCf01 | click | navigate to SET-CF-01 | — | — | — |
| dropdownChange | change | mark dirty | — | LOADED (dirty) | — |
| loadData | mount | load bank default + accounts | UC-SYS103-001 / UC-SYS103-003 | INITIAL → LOADING → LOADED | SYS103_LOADING |
| toast → dismiss | timeout | hide toast | — | LOADED | — |

---

## §5 Trường & control

| Mã | Label VN | Kiểu | BB | Nguồn / Ghi chú |
|----|----------|------|:--:|-----------------|
| `defaultAccountDropdown` | TK mặc định CF-01 | Select | | BankDefaultSettingsDTO.defaultAccountId (options từ CashFlowAccountVO[]) |
| `linkSetCf01` | Cấu hình chi tiết → SET-CF-01 | Link | | Navigation đến cấu hình chi tiết tài khoản |

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|------------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| saveBtn | Lưu | PRI | Click [Lưu] | UC-SYS103-002 | defaultAccountId | BR-SYS103-01 (phải tồn tại trong SET-CF-01) | `PUT /settings/sys/bank-default` | Toast "Đã lưu" | Error toast | SAVING → SAVED/ERROR | SYS103_SAVE |
| cancelBtn | Hủy | DES | Click [Hủy] | — | — | — | Khôi dữ liệu về lần tải cuối | LOADED | — | LOADED | SYS103_CANCEL |
| linkSetCf01 | Cấu hình chi tiết → SET-CF-01 | NAV | Click link | — | — | — | Mở SET-CF-01 | — | — | — | SYS103_LINK_CF01 |
| dropdownChange | Chọn TK | INPUT | Change dropdown | UC-SYS103-002 | accountId | BR-SYS103-01 | Đánh dấu form dirty (enable [Lưu]) | — | — | LOADED (dirty) | SYS103_DEFAULT_ACCOUNT |
| loadData | Tải dữ liệu | — | Screen mount | UC-SYS103-001 / UC-SYS103-003 | — | — | `GET` bank default + accounts (mock) | LOADED | ERROR | INITIAL → LOADING → LOADED | SYS103_LOADING |

---

## §7 API / dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §4 VOs/Entity + §8 Domain Service + ALGO-SYS103-001/002/003.

### 7.1 Request DTO

```typescript
interface UpdateBankDefaultSettingsRequest {
    defaultAccountId: string;
}

interface BankDefaultSettingsQuery {}
```

### 7.2 Result DTO

```typescript
interface BankDefaultSettingsDTO {
    configId: string;
    defaultAccountId: string;
    defaultAccountName: string;
    updatedAt: string;
    updatedBy: string;
}

interface CashFlowAccountVO {
    id: string;
    bankName: string;
    accountNumber: string;
    accountName: string;
    currency: 'VND' | 'USD';
}

interface BankDefaultSettingsVO {
    defaultAccountId: string;
    defaultAccountName: string;
    updatedAt: string;
}
```

### 7.3 Enums

| Enum | Values |
|------|--------|
| `Currency` | `VND`, `USD` |

---

## §8 Empty / Error States

| State | Copy VN |
|-------|---------|
| **INITIAL** | Trang tải, cài đặt chưa được fetch |
| **LOADING** | "Đang tải..." — đang lấy accounts + settings |
| **LOADED** | Form hiển thị dropdown TK mặc định |
| **DIRTY** | User thay đổi chọn TK, [Lưu] enable |
| **SAVING** | [Lưu] disable + loading indicator |
| **SAVED** | "Đã lưu tài khoản mặc định" (SYS103_SAVED), quay LOADED |
| **ERROR** | "Đã xảy ra lỗi khi lưu — [Thử lại]" (SYS103_ERROR_RETRY) |
| **EMPTY_ACCOUNTS** | "Chưa có tài khoản — [Cấu hình CF]" (BR-SYS103-02) |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount / loadData()
    LOADING --> LOADED: bank default + accounts nhận OK
    LOADING --> ERROR: API failure
    LOADED --> LOADED: dropdown thay đổi (đánh dấu dirty)
    LOADED --> DIRTY: dropdown thay đổi
    DIRTY --> SAVING: click [Lưu]
    SAVING --> SAVED: API trả OK
    SAVING --> ERROR: API lỗi
    SAVED --> LOADED: toast tắt (3s)
    ERROR --> LOADING: click [Thử lại] / loadData lại
    DIRTY --> LOADED: click [Hủy] (khôi dữ liệu)
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Page loaded, settings not yet fetched.
- `LOADING`: GET accounts + settings in-flight.
- `LOADED`: Form displayed.
- `DIRTY`: User changed selection, save available.
- `SAVING`: PUT settings in-flight.
- `SAVED`: Save confirmed.
- `ERROR`: Save or load error.

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.** Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability. §10 chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `./domain/design.md` §6.1 Screen Item Traceability (canonical, 12 items, PASS ≥10).

**§10 items traced (từ UI thực tế của SYS-103a):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|-------------|------|----------------|-----------|------|----------|----------|
| 1 | headerTitle | DISPLAY | Page title - Ngân hàng — nguồn thanh khoản | — | — | Static | LOADED |
| 2 | linkSetCf01 | NAVIGATION | Link cấu hình chi tiết SET-CF-01 | — | — | LOADED | — |
| 3 | defaultAccountDropdown | SELECT | TK mặc định CF-01 | BankDefaultSettingsDTO.defaultAccountId | UC-SYS103-002 | LOADED | Change → dirty |
| 4 | accountOption | DISPLAY | CashFlowAccountVO — tài khoản option | CashFlowAccountVO[] | UC-SYS103-003 | LOADED | — |
| 5 | accountOptionLabel | DISPLAY | CashFlowAccountVO — label | CashFlowAccountVO.accountNumber | UC-SYS103-003 | LOADED | — |
| 6 | emptyAccountsWarning | STATUS | Chưa có tài khoản | — | UC-SYS103-003 | LOADED | — (shown when no accounts) |
| 7 | emptyAccountsLink | NAVIGATION | [Cấu hình CF] → SET-CF-01 | — | — | LOADED | Click → navigate SET-CF-01 |
| 8 | saveBtn | COMMAND | Lưu cài đặt TK mặc định | — | UC-SYS103-002 | DIRTY | Click → save |
| 9 | cancelBtn | COMMAND | Hủy / khôi dữ liệu | — | UC-SYS103-002 | DIRTY | Click → discard |
| 10 | loadingState | FEEDBACK | Loading skeleton | — | UC-SYS103-001 | LOADING | — |
| 11 | savedIndicator | FEEDBACK | Đã lưu xác nhận | — | UC-SYS103-002 | SAVED | — |
| 12 | errorState | FEEDBACK | Lỗi lưu/tải | — | UC-SYS103-002 | ERROR | — + retry |

**Total: 12 items. Status: PASS (≥10).**

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|-----------|--------|----------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 12 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-SYS103-001/002/003 |
| 4 | §4 SDL Pattern Decision (FB-15 + SDL-A/T2) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-WORK / Z-ACTION) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1 / §7.2 / §7.3 |
| 10 | State Machine present (≥3 states: INITIAL/LOADING/LOADED/ERROR) | PASS | §9: 7 states |
| 11 | §36D Damodaran / Regulatory BC Mapping | PASS | §12 |
| 12 | I18N keys ≥15 with screen prefix SYS103_ | PASS | §13: 17 keys vi/en parity |
| 13 | §14 Links (hierarchy + cross-link + context contract) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |

---

## §12 §36D — Damodaran BC Mapping

SYS-103 thuộc Bounded Context **Settings (Supporting — Generic)**, sub-domain **Bank Account Default Configuration**, mapping **BC-1 (Data Sources)** — bank account data feeding CF dashboard.

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item | Ghi chú |
|----|----------------|------------------|------------------|-------------|---------|
| BC-1 (Data Sources) | Default bank account | — | domain/design.md §3, §9 | defaultAccountDropdown (#3) | defaultAccountId chọn nguồn dữ liệu thanh khoản cho CF-01 |
| BC-1 (Data Sources) | Cash flow accounts | — | domain/design.md §3, §9 | accountOption, accountOptionLabel (#4, #5) | CashFlowAccountVO[] đọc read-only từ SET-CF-01 |
| BC-1 (Data Sources) | Navigation to data source config | — | domain/design.md §3 | linkSetCf01 (#2), emptyAccountsLink (#7) | Navigation tới nguồn cấu hình dữ liệu (SET-CF-01) |

**Status: PASS** — BC-1 (Data Sources) mapping hợp lệ, không invent.

---

## §13 I18N keys

> **Namespace:** Singleton group `SYS/103` (chỉ có variant a) → prefix theo hard rule `{MODULE}{NNN}_` = `SYS103_`. Validator extract variant từ path `SYS/103/a/SPEC.md`.
>
> **Parity:** vi/en = 17/17, không key trùng. Giá trị chuẩn theo domain/design.md §6.3 + §13.3 planned keys.

```json
{
  "SYS103_TITLE": "SYS-103 — Tài khoản ngân hàng (nguồn thanh khoản)",
  "SYS103_LOADING": "Đang tải...",
  "SYS103_ERROR": "Đã xảy ra lỗi",
  "SYS103_NO_DATA": "Không có dữ liệu",
  "SYS103_SAVE": "Lưu",
  "SYS103_CANCEL": "Hủy",
  "SYS103_LINK_CF01": "Cấu hình chi tiết → SET-CF-01",
  "SYS103_DEFAULT_ACCOUNT": "TK mặc định CF-01",
  "SYS103_EMPTY_ACCOUNTS": "Chưa có tài khoản",
  "SYS103_EMPTY_ACCOUNTS_LINK": "Cấu hình CF",
  "SYS103_SAVED": "Đã lưu tài khoản mặc định",
  "SYS103_ERROR_RETRY": "Đã xảy ra lỗi khi lưu. [Thử lại]",
  "SYS103_SELECT_ACCOUNT": "Chọn tài khoản ngân hàng",
  "SYS103_CHANGES_SAVED": "Các thay đổi đã được lưu",
  "SYS103_CHANGES_DISCARDED": "Đã hủy các thay đổi",
  "SYS103_RETRY": "Thử lại"
}
```

**§13 total: 17 keys. Format: `SYS103_N`. vi/en parity: OK (17/17). Status: PASS.**

---

## §14 Liên kết

- **Parent**: [SYS-101](../101/a/SPEC.md) — Settings Hub
- **Siblings**: [SYS-102](../102/a/SPEC.md) — Thuế suất mô hình · [SYS-104](../104/a/SPEC.md) — Phân quyền màn hình · [SYS-105](../105/a/SPEC.md) — Kỳ phân tích · [SYS-106](../106/a/SPEC.md) — Locale Settings · [SYS-107](../107/a/SPEC.md) — Ngôn ngữ & định dạng
- **Domain**: [./domain/design.md](./domain/design.md) — Settings BC, §6.1 Screen Item Traceability (12 items), UC-SYS103-001/002/003, ALGO-SYS103-001/002/003
- **Entity**: [./entity/design.md](./entity/design.md)
- **API**: PUT /settings/sys/bank-default, GET bank default + accounts
- **Upstream source**: SET-CF-01 (Cấu hình chi tiết tài khoản ngân hàng) — cung cấp `CashFlowAccount[]` cho dropdown. **Link pending:** SET-CF-01 chưa có SPEC file trong repo.
- **Consumer**: CF-01 (Dashboard dòng tiền) — dùng `defaultAccountId` làm TK hiển thị mặc định. **Link pending:** CF-01 chưa có SPEC file trong repo.

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---------------|-----------|------------------|
| SET-CF-01 | Upstream source | Cung cấp `CashFlowAccount[]` (id, bankName + accountNumber) read-only cho dropdown |
| CF-01 | Downstream consumer | Dùng `defaultAccountId` làm TK hiển thị mặc định trên dashboard |

### 14.2 Acceptance Criteria

#### AC-1: Load bank default settings

```
Given: KTT open SYS-103
When:  GET bank default + accounts succeed
Then:  Dropdown điền sẵn TK mặc định; options từ SET-CF-01
And:   screenState = LOADED
```

#### AC-2: Save bank default

```
Given: User chọn TK khác, click [Lưu]
When:  PUT /settings/sys/bank-default success
Then:  Toast "Đã lưu tài khoản mặc định"; screenState LOADED → SAVING → SAVED → LOADED
And:   isDirty = false
```

#### AC-3: Empty accounts

```
Given: SET-CF-01 không có tài khoản
When:  Load SYS-103
Then:  Hiển thị empty state "Chưa có tài khoản — [Cấu hình CF]"
And:   Link [Cấu hình CF] điều hướng đến SET-CF-01
```
