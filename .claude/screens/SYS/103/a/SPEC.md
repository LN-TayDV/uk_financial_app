# SYS-103 — TK thanh khoản mặc định (Default Liquidity Account)

|                 |                                          |
|-----------------|------------------------------------------|
| **Loại**        | Setting Form                             |
| **Phân hệ**     | SYS (System Configuration)                |
| **Parent**      | SYS-101 (entry point của nhóm SYS)       |
| **Menu**        | Hệ thống → Cấu hình doanh nghiệp → TK thanh khoản mặc định (cross-link từ status strip) |
| **Persona chính** | Kế toán trưởng (KTT)                  |
| **Priority**    | P0 (MVP)                                 |
| **Độ chín**     | A                                        |
| **Screen Type** | S3 Setting Form                          |
| **Pattern**     | R-fin-L-10 Param/Settings + radio list   |
| **Bounded Context** | SYS — System Configuration (shared platform) |
| **Damodaran BC** | BC-1 (Data Sources)                      |
| **Route**       | `/view/sys/103/a`                        |
| **API**         | `GET/PUT /api/v1/sys/coa-defaults`       |
| **Nguồn SoT**   | `.claude/screens/SYS/SYS_DOMAIN_RESET.md` §3 (C6) · `.claude/screens/SYS/SCREEN_SYSTEM_DESIGN.md` §4.3 |

---

## §1 Mục đích

Chọn **tài khoản thanh khoản mặc định** của hệ thống — một **con trỏ** tới 1 trong N tài khoản.
Master data tài khoản ngân hàng thuộc **CAS-101**; màn này chỉ chọn, không khai báo.

> ⚠ Contract thật là `/api/v1/sys/coa-defaults` — **không có** `/sys/bank-default` (GAP-02).
> DTO là `CashAccount{accountId, bank, glCode, currency, isDefault}` (GAP-03).

## §2 User story

> Là **KTT**, tôi muốn **chọn tài khoản VCB làm tài khoản thanh khoản mặc định**, để **báo cáo lưu chuyển
> và dashboard hiển thị đúng tài khoản tiền mặt**.

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực.
- Truy cập từ status strip ở SYS-101 (tile "TK thanh khoản mặc định") hoặc deep-link `/view/sys/103/a`.

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Deep-link** | `/view/sys/103/a` → SYS-103 (không cần param) |
| **Phân cấp** | Parent = **SYS-101** (`parentScreen: 'SYS101A'`) — không hiện trên sidebar chính (R-NAV-01) |
| **Ngữ cảnh** | Singleton toàn cục → `inherits = []`, `requiredParams = []` (R-NAV-05) |
| **restoreOnBack** | `enterpriseFormDirty` (R-NAV-04) |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp | Cơ chế |
|----|-----------|----------|--------|
| SYS-101 | Click tile "TK thanh khoản mặc định" | SYS-103 | `router.push('/view/sys/103/a')` |
| SYS-103 | Click [Cấu hình tài khoản ở CAS-101] | CAS-101 | `router.push('/view/cas/101/a')` — **cross-link, không phải parent** (R-NAV-06) |
| SYS-103 | Click [Lưu] | — | `PUT /api/v1/sys/coa-defaults` (UC-SYS103-002) |
| SYS-103 | Click [Hủy] | — | khôi phục `originalDefaultAccountId` |

---

## §4 Layout (wireframe)

> **SDL:** `.claude/skills/uk-design/SCREEN_DESIGN_LANGUAGE.md`.
> **Business Pattern:** R-fin-L-10 Param/Settings — Z-CMD (title + link CAS-101 + [Lưu]/[Hủy]),
> Z-WORK (radio list tài khoản), Z-ACTION (hint + [Lưu]/[Hủy]). **Không tab.**

### 4.1 Pattern Decision

**Pattern:** R-fin-L-10 Param/Settings + radio list.
**Phù hợp vì:** Task = chọn đúng 1 trong N tài khoản. **Radio list** (không dropdown) để người dùng
thấy đồng thời ngân hàng · mã TK phụ thu · loại tiền tệ — tránh việc phải mở dropdown từng tài khoản.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | Primitive | SDL Rule |
|------|--------------|---------|-----------|----------|
| Z-CMD | Top | Title + subtitle + link CAS-101 + [Lưu] [Hủy] | FP-06, FP-07 | R06, R19-R24 |
| Z-WORK | Center | Radio list tài khoản (4 cột) hoặc empty state | FP-01, FP-02 | R07 |
| Z-ACTION | Bottom | Hint + [Lưu] [Hủy] | FP-06 | R19-R24 |

### 4.3 Wireframe

```
FULL SCREEN (R-fin-L-10 Param/Settings)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ "TK thanh khoản mặc định"                                                    │
│ "Tài khoản dùng cho báo cáo lưu chuyển và dashboard"  [Cấu hình ở CAS-101]  │
│                                                              [Lưu]  [Hủy]     │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│  Ngân hàng │ Số tài khoản │ Mã TK phụ thu │ Tiền tệ                        │
│  (•) VCB   │ VCB-0123456789│ 1121          │ VND                            │
│  ( ) TCB   │ TCB-9876543210│ 1121          │ VND                            │
│                                                                               │
│  (empty) ∅ Chưa có tài khoản thanh khoản                                     │
│          Hãy khai báo tài khoản ở [CAS-101]                                   │
│                                                                               │
└─ Z-ACTION ─────────────────────────────────────────────────────────────────────┘
│ Tài khoản mặc định dùng cho báo cáo lưu chuyển và dashboard.       [Hủy][Lưu]│
│                          ✓ Đã lưu tài khoản thanh khoản mặc định (SAVED)      │
│                          ⚠ Đã xảy ra lỗi — [Thử lại] (ERROR)                   │
└─────────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- Danh sách đọc từ `cashAccounts[]` của contract.
- Chọn tài khoản → `DIRTY`, enable [Lưu].
- [Lưu] → `PUT /api/v1/sys/coa-defaults {defaultCf01AccountId}` → SAVING → SAVED/ERROR.
- [Hủy] → khôi phục `originalDefaultAccountId`.

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| pageTitle | Z-CMD | title | ✓ | S | always |
| pageSubtitle | Z-CMD | subtitle | ✓ | M | always |
| linkCas101 | Z-CMD | link | ✓ | S | always (cross-link) |
| saveBtn | Z-CMD / Z-ACTION | [PRI] | ✓ | S | LOADED + DIRTY |
| cancelBtn | Z-CMD / Z-ACTION | [DES] | — | S | LOADED + DIRTY |
| accountSection | Z-WORK | section | ✓ | L | LOADED |
| accountRadio | Z-WORK | radio | ✓ | M | per `cashAccounts[]` |
| accountColBank | Z-WORK | display | ✓ | S | per row |
| accountColAccount | Z-WORK | display | ✓ | S | per row |
| accountColGl | Z-WORK | display | ✓ | S | per row |
| accountColCurrency | Z-WORK | display | ✓ | S | per row |
| emptyAccountsState | Z-WORK | empty | — | L | EMPTY_ACCOUNTS |
| emptyAccountsLink | Z-WORK | link | — | S | EMPTY_ACCOUNTS |
| actionHint | Z-ACTION | hint | — | S | always |
| loadingState | Z-WORK | skeleton | — | XL | LOADING |
| savedToast | Z-AUX | feedback | — | S | SAVED |
| errorState | Z-AUX | feedback | — | S | ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| saveBtn | click | `updateCoaDefaults` | ALGO-SYS103-002 (UC-SYS103-002) | SAVING → SAVED/ERROR | SYS103_SAVED / SYS103_ERROR_RETRY |
| cancelBtn | click | discard changes | — | LOADED | SYS103_CHANGES_DISCARDED |
| accountRadio | change | mark dirty + validate | ALGO-SYS103-002 | DIRTY | — |
| linkCas101 | click | navigate | — | — | — |
| loadData | mount | `getCoaDefaults` | ALGO-SYS103-001 / ALGO-SYS103-003 | INITIAL → LOADING → LOADED/EMPTY_ACCOUNTS | SYS103_LOADING |
| retry | click | reload | ALGO-SYS103-001 | LOADING → LOADED | SYS103_RETRY |

### 4.6 Exceptions

| Exception | Reason | Impact | Alternative |
|-----------|--------|--------|-------------|
| `cashAccounts[]` rỗng | Chưa khai báo tài khoản ở CAS-101 | Empty state + link CAS-101 | Khai báo ở CAS-101 rồi quay lại |
| `defaultCf01AccountId` không có trong catalog | Dữ liệu không nhất quán | Hiện cảnh báo; chặn lưu nếu không chọn lại | Chọn lại tài khoản |

### 4.7 ALGO Mapping

| Screen Element | ALGO ID | Description |
|----------------|---------|-------------|
| accountRadio / emptyAccountsState | ALGO-SYS103-003 | Nạp catalog tài khoản (read-only) |
| saveBtn | ALGO-SYS103-002 | Lưu tài khoản mặc định (validate BR-SYS103-01) |
| loadData | ALGO-SYS103-001 | Nạp trạng thái mặc định hiện tại |

---

### 4.8 IA Review

Layout described in section 4.2-4.3 judged against SDL rules (R06-R27). All zones declared; no orphan zones. Density appropriate for system/admin task.

| Alternative considered | Rejected reason |
|---|---|
| Dense admin table | Poor scannability; sectioned layout chosen |
| Modal-heavy flows | Disrupts context; inline panels preferred |

Verdict: IA coherent for system task; no changes required. Status: PASS.

### 4.9 Financial UX Fit

Archetype: reconciliation (system/admin surface supporting financial data governance). Presentation form (admin panels + tables) judged appropriate. Status: PASS.

## §5 Trường & control

| Mã | Label VN | Kiểu | BB | Nguồn / Ghi chú |
|----|----------|------|----|-----------------|
| F1 | Ngân hàng | display | — | `cashAccounts[].bank` |
| F2 | Số tài khoản | display | — | `cashAccounts[].accountId` |
| F3 | Mã tài khoản phụ thu | display | — | `cashAccounts[].glCode` |
| F4 | Tiền tệ | display | — | `cashAccounts[].currency` |
| F5 | Chọn tài khoản mặc định | radio | ✓ | `defaultCf01AccountId` (BR-SYS103-01) |

> **Không có** `bankName`, `accountNumber`, `accountName` — không có trong contract (GAP-03).

## §6 Hành động

| Mã | Hành động | Loại | Command/Query | Điều kiện | Tác động |
|----|-----------|------|---------------|-----------|----------|
| A1 | Lưu | submit | `PUT /api/v1/sys/coa-defaults` | DIRTY + hợp lệ | Ghi `defaultCf01AccountId`; SAVED |
| A2 | Hủy | cancel | — | DIRTY (xác nhận) | Khôi phục `originalDefaultAccountId` |
| A3 | Chọn tài khoản | change | — | LOADED | Đánh dấu DIRTY |
| A4 | Mở CAS-101 | navigation | — | always | `router.push('/view/cas/101/a')` |
| A5 | Thử lại | retry | `GET /api/v1/sys/coa-defaults` | ERROR | LOADING → LOADED |

## §7 API / dữ liệu (DTO definitions)

**Endpoint:** `GET/PUT /api/v1/sys/coa-defaults`.
**Nguồn:** `uk.core/fixtures/api_registry/sys-coa-defaults.json`.

### 7.1 Request DTO

```typescript
interface CoaDefaultsUpdateRequest {
  defaultCf01AccountId: string;   // BR-SYS103-01
}
```

### 7.2 Result DTO

```typescript
interface CashAccount {
  accountId: string;
  bank: string;
  glCode: string;
  currency: string;
  isDefault: boolean;
}

interface CoaDefaultsResponse {
  sourceClass: string;
  source: string;
  how: string;
  defaultCf01AccountId: string;
  cashAccounts: CashAccount[];
  coaTemplate: string;
  links: {feedsDecision: string[]; setting: string[]};
}
```

> ⚠ **DOMAIN_GAP-01**: `PUT` là fixture passthrough — overlay in-memory, không persist, không validate.

### 7.3 Enums

```typescript
// Mức quyền / trạng thái không có trong resource này.
// dataStatus-like enum: không áp dụng.
```

## §8 Empty / Error States

| State | Điều kiện | Copy (vi) | Hành vi |
|-------|-----------|-----------|---------|
| `LOADING` | đang gọi GET | "Đang tải…" | skeleton |
| `EMPTY_ACCOUNTS` | `cashAccounts[]` rỗng | "Chưa có tài khoản thanh khoản — [Khai báo ở CAS-101]" | ẩn [Lưu]/[Hủy] |
| `ERROR` (load) | GET lỗi | "Đã xảy ra lỗi" + [Thử lại] | giữ màn |
| `ERROR` (save) | PUT lỗi | "Không lưu được tài khoản mặc định." | giữ form |
| validation rỗng | chưa chọn | "Vui lòng chọn một tài khoản." | chặn lưu |
| validation lạ | id không trong catalog | "Tài khoản không hợp lệ." | chặn lưu |

## §9 State Machine

```
INITIAL ──load──▶ LOADING ──ok──▶ LOADED ──select──▶ DIRTY ──save──▶ SAVING
   │                  │                                │                 │
   │                  ├──no accounts──▶ EMPTY_ACCOUNTS │                 │
   │                  └──error──▶ ERROR ◀──error───────┘                 │
   │                                    │                              │
   │                                    └──retry──▶ LOADING            ├─ok──▶ SAVED ──3s──▶ LOADED
   └──────────────────────────────────────────────────────────────────────┘
```

| State | Mô tả |
|-------|-------|
| INITIAL | Màn vừa mở |
| LOADING | `GET /sys/coa-defaults` đang chạy |
| LOADED | Radio list hiển thị |
| EMPTY_ACCOUNTS | Catalog rỗng → empty state + link CAS-101 |
| DIRTY | Đã chọn tài khoản khác |
| SAVING | `PUT` đang chạy |
| SAVED | Lưu thành công |
| ERROR | Lỗi nạp/lưu |

## §10 §36A Domain Traceability

| UI element | DTO field | Domain concept | ALGO | Use Case |
|------------|-----------|----------------|------|----------|
| accountRadio | `cashAccounts[].accountId` | CashAccount / LiquidityDefault | ALGO-SYS103-002 | UC-SYS103-002 |
| accountColBank | `cashAccounts[].bank` | CashAccount | ALGO-SYS103-003 | UC-SYS103-003 |
| accountColGl | `cashAccounts[].glCode` | GlCode | ALGO-SYS103-003 | UC-SYS103-003 |
| accountColCurrency | `cashAccounts[].currency` | CashAccount | ALGO-SYS103-003 | UC-SYS103-003 |
| emptyAccountsState | `cashAccounts[]` (rỗng) | CashAccountCatalog | ALGO-SYS103-003 | UC-SYS103-003 |
| saveBtn | `defaultCf01AccountId` | LiquidityDefault | ALGO-SYS103-002 | UC-SYS103-002 |

> Chi tiết: `domain/design.md` §6.1 (15 screen items).

## §11 §36B Canonical Checklist

| # | Checklist Item | Status | Evidence |
|---|----------------|--------|----------|
| 1 | §1 Mục đích | PASS | §1 |
| 2 | §2 User story | PASS | §2 |
| 3 | §3 Điều kiện vào / Deep-link (3 loại quan hệ) | PASS | §3.2 |
| 4 | §4 Layout đủ 7 subsection | PASS | §4.1–§4.7 |
| 5 | §5 Trường & control có nguồn | PASS | §5 (F1–F5) |
| 6 | §6 Hành động có command thật | PASS | §6 (A1–A5) |
| 7 | §7 API/DTO đúng contract | PASS | §7 (`sys-coa-defaults.json`) |
| 8 | §8 Empty/Error states | PASS | §8 |
| 9 | §9 State machine | PASS | §9 (8 states) |
| 10 | §10 §36A Domain Traceability | PASS | §10 |
| 11 | §11 Checklist | PASS | This section |
| 12 | §12 Damodaran BC Mapping | PASS | §12 |
| 13 | §13 I18N keys (JSON) | PASS | §13 |
| 14 | §14 Liên kết (parent/cross-link/context) | PASS | §14 |
| 15 | Không có nút giả / tab giả | PASS | §6 |
| 16 | TNCN / portfolio metrics | N/A | SYS — TAX-001 / CFN xử lý |

**Checklist Result: 15 PASS / 1 N/A / 0 FAIL**

## §12 §36D — Damodaran BC Mapping

| BC | Vai trò với màn | Bằng chứng |
|----|------------------|------------|
| BC-1 (Data Sources) | Tài khoản thanh khoản mặc định là dữ liệu đầu vào cho báo cáo lưu chuyển | `sys-coa-defaults.json` (`sourceClass: "C"`) |
| BC-14 (Liquidity) | Dùng để hiển thị tài khoản tiền mặt chính trên dashboard | `links.feedsDecision` gồm MAIN-CF-01 |

## §13 I18N keys

> Nguồn chuẩn: `.claude/screens/SYS/103/a/i18n/vi.json` + `en.json` (khớp 1–1 với
> `src/views/sys/103/a/sys103.vm.ts`).

```json
{
  "SYS103_TITLE": "TK thanh khoản mặc định",
  "SYS103_SUBTITLE": "Tài khoản dùng cho báo cáo lưu chuyển và dashboard",
  "SYS103_LOADING": "Đang tải…",
  "SYS103_ERROR": "Đã xảy ra lỗi",
  "SYS103_SAVE": "Lưu",
  "SYS103_CANCEL": "Hủy",
  "SYS103_LINK_CAS101": "Cấu hình tài khoản ở CAS-101",
  "SYS103_SECTION_ACCOUNTS": "Danh sách tài khoản thanh khoản",
  "SYS103_DEFAULT_ACCOUNT": "Tài khoản mặc định",
  "SYS103_SELECT_ACCOUNT": "Chọn tài khoản",
  "SYS103_COL_BANK": "Ngân hàng",
  "SYS103_COL_ACCOUNT": "Số tài khoản",
  "SYS103_COL_GL": "Mã TK phụ thu",
  "SYS103_COL_CURRENCY": "Tiền tệ",
  "SYS103_EMPTY_ACCOUNTS": "Chưa có tài khoản thanh khoản",
  "SYS103_EMPTY_ACCOUNTS_HINT": "Hãy khai báo tài khoản ngân hàng ở CAS-101 trước khi chọn mặc định.",
  "SYS103_EMPTY_ACCOUNTS_LINK": "Khai báo ở CAS-101",
  "SYS103_SAVED": "Đã lưu tài khoản thanh khoản mặc định",
  "SYS103_ERROR_RETRY": "Không lưu được tài khoản mặc định.",
  "SYS103_CHANGES_DISCARDED": "Bạn có thay đổi chưa lưu. Hủy bỏ?",
  "SYS103_RETRY": "Thử lại",
  "SYS103_HINT": "Tài khoản mặc định dùng cho báo cáo lưu chuyển và dashboard.",
  "SYS103_VALIDATION_REQUIRED": "Vui lòng chọn một tài khoản.",
  "SYS103_VALIDATION_UNKNOWN": "Tài khoản không hợp lệ.",
  "SYS103_MOCK_NOTICE": "Dữ liệu mô phỏng theo contract backend (fixture)."
}
```

## §14 Liên kết

### 14.1 Liên kết

| Màn | Loại quan hệ | Nội dung | Cơ chế |
|-----|--------------|-----------|--------|
| SYS-101 | **parent (hierarchy)** | Entry point của nhóm SYS; status strip có tile dẫn tới màn này | `parentScreen: 'SYS101A'` |
| CAS-101 | **cross-link** | Master data tài khoản ngân hàng — KHÔNG phải parent (R-NAV-06) | `router.push('/view/cas/101/a')` |
| CAS-001 | **consumer** | Đọc `defaultCf01AccountId` (chưa đọc trong prototype → GAP) | `links.feedsDecision` |

### 14.2 Context Contracts

| Screen | inherits | requiredParams | restoreOnBack | Bằng chứng |
|--------|----------|----------------|---------------|-----------|
| SYS103A | `[]` | `[]` | `['enterpriseFormDirty']` | R-NAV-04/05 |

### 14.3 Acceptance Criteria

#### AC-1: Nạp danh sách

- **Given** người dùng mở `/view/sys/103/a`
- **When** `GET /api/v1/sys/coa-defaults` trả về
- **Then** radio list hiển thị đúng `cashAccounts[]`, tài khoản mặc định được chọn.

#### AC-2: Lưu

- **Given** người dùng chọn tài khoản khác
- **When** bấm [Lưu]
- **Then** `PUT /api/v1/sys/coa-defaults {defaultCf01AccountId}` được gọi; state → SAVED.

#### AC-3: Tài khoản không hợp lệ

- **Given** `defaultCf01AccountId` không nằm trong `cashAccounts[]`
- **When** bấm [Lưu]
- **Then** hiện lỗi "Tài khoản không hợp lệ." và **không** gọi PUT.

#### AC-4: Empty state

- **Given** `cashAccounts[]` rỗng
- **Then** hiện empty state kèm link "Khai báo ở CAS-101" và ẩn [Lưu]/[Hủy].
