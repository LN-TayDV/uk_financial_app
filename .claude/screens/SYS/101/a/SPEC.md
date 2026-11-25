# SYS-101 — Cấu hình doanh nghiệp (Company Configuration)

|                 |                                          |
|-----------------|------------------------------------------|
| **Loại**        | Setting Form + Configuration Status Board |
| **Phân hệ**     | SYS (System Configuration)                |
| **Parent**      | — (**entry point** của nhóm SYS)          |
| **Menu**        | Hệ thống → Cấu hình doanh nghiệp        |
| **Persona chính** | Kế toán trưởng (KTT) — Quản trị viên (QTV) |
| **Priority**    | P0 (MVP)                                 |
| **Độ chín**     | A                                        |
| **Screen Type** | S3 Setting Form                          |
| **Pattern**     | R-fin-L-10 Param/Settings + Z-AUX status strip (5 capability: C2–C6) |
| **Bounded Context** | SYS — System Configuration (shared platform) |
| **Damodaran BC** | BC-1 (Data Sources)                      |
| **Route**       | `/view/sys/101/a`                        |
| **API**         | `GET/PUT /api/v1/sys/enterprise` + 5 GET tóm tắt |
| **Nguồn SoT**   | `.claude/screens/SYS/SYS_DOMAIN_RESET.md` §3 (C1) · `.claude/screens/SYS/SCREEN_SYSTEM_DESIGN.md` §4.1 |

---

## §1 Mục đích

Khai báo **danh tính pháp lý** + **chế độ BCTC** của doanh nghiệp, đồng thời là **bảng trạng thái cấu
hình** của toàn nhóm SYS: 5 ô tóm tắt hiển thị giá trị hiện hành của C2–C6, mỗi ô là một cross-link
tới màn con tương ứng. (C1 là chính màn này → không có ô.)

> ⚠ **Không phải** màn "hub chỉ chứa link": status strip đọc **6 nguồn contract** và hiển thị giá trị
> nghiệp vụ thật (`CIT 20% (2026)`, `Q2/2026`, `VCB`, `vi-VN · dd/MM/yyyy · #.### ₫`).
> ⚠ Các trường domain cũ (SĐKKD, email KTT, điện thoại, đại diện pháp luật, ngày niêm yết) **không có
> trong contract** → bỏ khỏi form MVP (GAP-03).

## §2 User story

> Là **KTT**, tôi muốn **khai báo tên pháp lý, MST và thông tư BCTC áp dụng**, để **hệ thống sinh báo cáo
> tài chính đúng chế độ kế toán của doanh nghiệp**.

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực.
- Truy cập từ sidebar "Hệ thống" → "Cấu hình doanh nghiệp" hoặc deep-link `/view/sys/101/a`.

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Deep-link** | `/view/sys/101/a` → SYS-101 (không cần param) |
| **Entry point** | Sidebar section `system` → entry `SYS101A` (`isMainEntry: true`) |
| **Phân cấp** | **Không có parent** — SYS-101 là gốc của nhóm SYS |
| **Ngữ cảnh** | Singleton toàn cục → `inherits = []`, `requiredParams = []` (R-NAV-05) |
| **restoreOnBack** | — (cha của SYS-102/103/105/106; con giữ `enterpriseFormDirty`) |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp | Cơ chế |
|----|-----------|----------|--------|
| Sidebar | Hệ thống → Cấu hình doanh nghiệp | SYS-101 | `router.push('/view/sys/101/a')` |
| SYS-101 | Click tile C2 | SYS-102 | `router.push('/view/sys/102/a')` |
| SYS-101 | Click tile C3 | SYS-104 | `router.push('/view/sys/104/a')` — **cross-link**, không breadcrumb cha–con (R-NAV-03) |
| SYS-101 | Click tile C4 | SYS-105 | `router.push('/view/sys/105/a')` |
| SYS-101 | Click tile C5 | SYS-106 | `router.push('/view/sys/106/a')` |
| SYS-101 | Click tile C6 | SYS-103 | `router.push('/view/sys/103/a')` |
| SYS-101 | Click [Lưu] | — | `PUT /api/v1/sys/enterprise` (UC-SYS101-002) |

---

## §4 Layout (wireframe)

> **SDL:** `.claude/skills/uk-design/SCREEN_DESIGN_LANGUAGE.md`.
> **Business Pattern:** R-fin-L-10 Param/Settings + Z-AUX status strip —
> Z-CMD (title + [Lưu]/[Hủy]), Z-WORK (status strip 6 ô + 3 form section), Z-ACTION (hint + [Lưu]/[Hủy]),
> Z-AUX (modal xác nhận đổi chế độ BCTC, toast). **Không tab.**

### 4.1 Pattern Decision

**Pattern:** R-fin-L-10 Param/Settings + Z-AUX status strip.
**Phù hợp vì:** Màn vừa là form pháp lý (3 section, ~8 trường) vừa là **bảng trạng thái** của nhóm
SYS. Status strip đặt **trên** form để người dùng thấy ngay "hệ thống đã cấu hình xong chưa".

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | Primitive | SDL Rule |
|------|--------------|---------|-----------|----------|
| Z-CMD | Top | Title + subtitle + [Lưu] [Hủy] | FP-06, FP-07 | R06, R19-R24 |
| Z-WORK | Center | Z-AUX status strip (6 ô) · Section 1 thông tin pháp lý · Section 2 chế độ BCTC · Section 3 ngành nghề | FP-01, FP-02 | R07 |
| Z-ACTION | Bottom | Hint + [Lưu] [Hủy] | FP-06 | R19-R24 |
| Z-AUX | Overlay | Modal xác nhận đổi thông tư BCTC (BR-SYS101-02) · toast | FP-09 | R07 |

### 4.3 Wireframe

```
FULL SCREEN (R-fin-L-10 Param/Settings)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ "Cấu hình doanh nghiệp"                                                     │
│ "Danh tính pháp lý, chế độ BCTC và trạng thái cấu hình hệ thống"   [Lưu][Hủy]│
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│  ┌─ Z-AUX status strip (5 ô · C2–C6) ─────────────────────────────────────┐ │
│  │ Tham số thuế mô hình │ Phân quyền màn hình │ Kỳ phân tích              │ │
│  │ 20% (2026)           │ 4 vai trò          │ 2026-Q2                   │ │
│  │ 1−T = 0.80           │ 7 nhóm màn hình     │ Quý II/2026               │ │
│  │ Chính sách hiển thị  │ TK thanh khoản mặc định                            │ │
│  │ vi-VN                │ VCB                │                            │ │
│  │ dd/MM/yyyy · #.### ₫ │ VCB-0123456789     │                            │ │
│  └─────────────────────────────────────────────────────────────────────────────┘ │
│                                                                               │
│  Thông tin pháp lý                                                           │
│  Tên pháp lý *  [Công ty TNHH Demo ABC                              ]          │
│  Mã số thuế  *  [0123456789                                    ]              │
│  Loại hình DN     [Doanh nghiệp nhỏ và vừa ▼]                                │
│  Địa chỉ trụ sở   [123 Nguyễn Huệ, Q.1, TP.HCM                 ]            │
│                                                                               │
│  Chế độ báo cáo tài chính                                                    │
│  Thông tư BCTC áp dụng       [TT 99/2025/TT-BTC ▼]                          │
│  Tháng bắt đầu năm tài chính [Tháng 1 ▼]                                    │
│                                                                               │
│  Ngành nghề                                                                    │
│  Mã ngành VSICP  [6201]        Tên ngành  [Lập trình máy vi tính     ]        │
│                                                                               │
│  ┌─ Z-AUX modal (BR-SYS101-02) ────────────────────────────────────────────┐ │
│  │ Xác nhận đổi chế độ BCTC                                                 │ │
│  │ Đổi thông tư BCTC sẽ ảnh hưởng mapping dòng BCTC trên DAT-002.          │ │
│  │ Số liệu cũ không bị xoá.                                    [Huỷ][Áp dụng]│ │
│  └─────────────────────────────────────────────────────────────────────────────┘ │
└─ Z-ACTION ─────────────────────────────────────────────────────────────────────┘
│ Cấu hình doanh nghiệp áp dụng cho toàn hệ thống.                  [Hủy][Lưu]│
│                          ✓ Đã lưu cấu hình doanh nghiệp (SAVED)               │
│                          ⚠ Đã xảy ra lỗi — [Thử lại] (ERROR)                   │
└─────────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- Status strip đọc **5 nguồn** song song sau khi nạp hồ sơ DN; lỗi cục bộ chỉ ảnh hưởng 1 ô
  (hiện "Không tải được"), **không** chặn form.
- Mỗi ô = cross-link tới màn con (R-NAV-01/R-NAV-06).
- Đổi thông tư BCTC → **modal xác nhận** (BR-SYS101-02); hủy modal → trả về giá trị cũ.
- [Lưu] → `PUT /api/v1/sys/enterprise` → SAVING → SAVED/ERROR; sau khi lưu nạp lại status strip.

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| pageTitle | Z-CMD | title | ✓ | S | always |
| pageSubtitle | Z-CMD | subtitle | ✓ | M | always |
| saveBtn | Z-CMD / Z-ACTION | [PRI] | ✓ | S | LOADED + DIRTY |
| cancelBtn | Z-CMD / Z-ACTION | [DES] | — | S | LOADED + DIRTY |
| statusStrip | Z-WORK | strip | ✓ | L | LOADED |
| statusTileC2 | Z-WORK | tile/link | ✓ | M | luôn có (C2) |
| statusTileC3 | Z-WORK | tile/link | ✓ | M | luôn có (C3) |
| statusTileC4 | Z-WORK | tile/link | ✓ | M | luôn có (C4) |
| statusTileC5 | Z-WORK | tile/link | ✓ | M | luôn có (C5) |
| statusTileC6 | Z-WORK | tile/link | ✓ | M | luôn có (C6) |
| identitySection | Z-WORK | section | ✓ | L | LOADED |
| nameInput | Z-WORK | input[text] | ✓ | M | BR-SYS101-04 |
| taxIdInput | Z-WORK | input[text] | ✓ | M | BR-SYS101-01 |
| entityTypeSelect | Z-WORK | select | — | M | GAP-04 — cảnh báo dưới ô |
| addressInput | Z-WORK | input[text] | — | L | — |
| regimeSection | Z-WORK | section | ✓ | M | LOADED |
| bctcCircularSelect | Z-WORK | select | ✓ | M | BR-SYS101-02 (mở modal) |
| fiscalMonthSelect | Z-WORK | select | ✓ | S | BR-SYS101-07 |
| industrySection | Z-WORK | section | — | M | LOADED |
| industryCodeInput | Z-WORK | input[text] | — | S | BR-SYS101-06 |
| industryLabelInput | Z-WORK | input[text] | — | M | — |
| circularConfirmModal | Z-AUX | modal | — | M | khi đổi thông tư |
| actionHint | Z-ACTION | hint | — | S | always |
| loadingState | Z-WORK | skeleton | — | XL | LOADING |
| savedToast | Z-AUX | feedback | — | S | SAVED |
| errorBanner | Z-AUX | feedback | — | S | ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| saveBtn | click | `updateEnterpriseProfile` | ALGO-SYS101-002 (UC-SYS101-002) | SAVING → SAVED/ERROR | SYS101_SAVED / SYS101_ERROR_RETRY |
| cancelBtn | click | discard changes | — | LOADED | SYS101_CHANGES_DISCARDED |
| nameInput / taxIdInput / addressInput / entityTypeSelect / fiscalMonthSelect / industryCodeInput / industryLabelInput | input/change | mark dirty + validate | ALGO-SYS101-002 | DIRTY | SYS101_ERROR_* |
| bctcCircularSelect | change | open confirm modal | ALGO-SYS101-003 (UC-SYS101-003) | DIRTY (sau khi xác nhận) | SYS101_CONFIRM_* |
| statusTileC2…C6 | click | navigate | — | — | — |
| loadData | mount | `getEnterpriseProfile` + 5 GET | ALGO-SYS101-001 / ALGO-SYS101-004 | INITIAL → LOADING → LOADED | SYS101_LOADING |
| retry | click | reload | ALGO-SYS101-001 | LOADING → LOADED | SYS101_RETRY |

### 4.6 Exceptions

| Exception | Reason | Impact | Alternative |
|-----------|--------|--------|-------------|
| Đổi thông tư BCTC | BR-SYS101-02 | Bắt buộc qua modal xác nhận | Hủy → trả về giá trị cũ |
| 1 nguồn status strip lỗi | 5 GET chạy song song | Ô đó hiện "Không tải được", form vẫn dùng được | Thử lại (A4) |
| `entityType` khác `SME` | GAP-04 | Hiện cảnh báo dưới ô; giá trị ghi nguyên văn | — |
| `listingDate` không có trong contract | BR-SYS101-03 không kiểm tra được | Ghi `DOMAIN_GAP` | — |

### 4.7 ALGO Mapping

| Screen Element | ALGO ID | Description |
|----------------|---------|-------------|
| form fields (identity, regime, industry) | ALGO-SYS101-001 / 002 | Nạp & lưu hồ sơ doanh nghiệp |
| bctcCircularSelect + modal | ALGO-SYS101-003 | Đổi chế độ BCTC sau khi xác nhận remap |
| statusTileC2…C6 | ALGO-SYS101-004 | Nạp trạng thái tóm tắt của C2–C6 |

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
| F1 | Tên pháp lý | input[text] | ✓ | `enterprise.name` (BR-SYS101-04) |
| F2 | Mã số thuế | input[text] | ✓ | `enterprise.taxId` (BR-SYS101-01) |
| F3 | Loại hình doanh nghiệp | select | — | `enterprise.entityType` (GAP-04) |
| F4 | Địa chỉ trụ sở | input[text] | — | `enterprise.address` |
| F5 | Thông tư BCTC áp dụng | select | ✓ | `enterprise.bctcCircular` (BR-SYS101-02) |
| F6 | Tháng bắt đầu năm tài chính | select | ✓ | `enterprise.fiscalYearStartMonth` (BR-SYS101-07) |
| F7 | Mã ngành VSICP | input[text] | — | `enterprise.industryCode` (BR-SYS101-06) |
| F8 | Tên ngành | input[text] | — | `enterprise.industryLabel` |
| F9 | Ô trạng thái C2–C6 | tile (link) | — | derived từ 5 contract |

> **Không có** SĐKKD · email KTT · điện thoại · đại diện pháp luật · ngày niêm yết · quận/thành phố
> → không có trong contract (GAP-03).

## §6 Hành động

| Mã | Hành động | Loại | Command/Query | Điều kiện | Tác động |
|----|-----------|------|---------------|-----------|----------|
| A1 | Lưu | submit | `PUT /api/v1/sys/enterprise` | DIRTY + hợp lệ | Ghi hồ sơ; SAVED + nạp lại status strip |
| A2 | Hủy | cancel | — | DIRTY (xác nhận) | Khôi phục `original` |
| A3 | Áp dụng thông tư | confirm-dialog → submit | `PUT /api/v1/sys/enterprise` | sau khi xác nhận modal | Ghi `bctcCircular` |
| A4 | Thử lại | retry | `GET /api/v1/sys/enterprise` | ERROR | LOADING → LOADED |
| A5 | Mở màn con | navigation | — | always | `router.push('/view/sys/{102..106}/a')` |

## §7 API / dữ liệu (DTO definitions)

**Endpoint chính:** `GET/PUT /api/v1/sys/enterprise`.
**Nguồn:** `uk.core/fixtures/api_registry/sys-enterprise-profile.json`.

### 7.1 Request DTO

```typescript
interface EnterpriseProfileUpdateRequest {
  enterprise: {
    name: string;
    taxId: string;
    address: string;
    industryCode: string;
    industryLabel: string;
    entityType: string;           // contract chỉ hiểu 'SME' (GAP-04)
    bctcCircular: string;
    fiscalYearStartMonth: number;
  };
}
```

### 7.2 Result DTO

```typescript
interface EnterpriseProfileResponse {
  sourceClass: string;
  source: string;
  how: string;
  enterprise: EnterpriseProfile;
  quality: string;
  links: {feedsDecision: string[]; setting: string[]};
}
```

**5 GET cho status strip (Z-AUX):**

| Capability | Endpoint | Field dùng cho ô |
|------------|----------|-------------------|
| C2 | `GET /api/v1/sys/tax` | `citLadder[current].citPct`, `citLadder[current].year` |
| C3 | `GET /api/v1/sys/rbac` | `roles.length`, `matrix.length` |
| C4 | `GET /api/v1/sys/period` | `periodId`, `periodLabel` |
| C5 | `GET /api/v1/sys/locale` | `locale`, `dateFormat`, `numberFormat`, `currencySymbol` |
| C6 | `GET /api/v1/sys/coa-defaults` | `defaultCf01AccountId`, `cashAccounts[].bank` |

> ⚠ **DOMAIN_GAP-01**: `PUT` là fixture passthrough — overlay in-memory, không persist, không validate.

### 7.3 Enums

```typescript
// entityType: 'SME' | 'TNHH_2TV_PLUS' | 'TNHH_1TV' | 'CTCP' | 'DNNN' | 'HOP_TAC' | 'TAM' | 'KHAC'
// ⚠ GAP-04 — contract chỉ hiểu 'SME'.
// bctcCircular: 'TT99' | 'TT200' | 'TT133'
// fiscalYearStartMonth: 1..12
```

## §8 Empty / Error States

| State | Điều kiện | Copy (vi) | Hành vi |
|-------|-----------|-----------|---------|
| `LOADING` | đang gọi GET | "Đang tải…" | skeleton |
| `ERROR` (load) | GET lỗi | "Đã xảy ra lỗi" + [Thử lại] | giữ màn |
| `ERROR` (save) | PUT lỗi | "Không lưu được cấu hình doanh nghiệp." | giữ form |
| validation tên | rỗng hoặc > 200 ký tự | "Tên pháp lý là bắt buộc, tối đa 200 ký tự." | chặn lưu |
| validation MST | không phải 10/13 số | "Mã số thuế phải có 10 hoặc 13 chữ số." | chặn lưu |
| validation ngành | có giá trị nhưng ≠ 4 hoặc 5 số | "Mã ngành VSICP phải có 4 hoặc 5 chữ số." | chặn lưu |
| validation tháng | ngoài 1–12 | "Tháng bắt đầu năm tài chính phải từ 1 đến 12." | chặn lưu |
| tile lỗi | 1 nguồn status strip lỗi | "Không tải được" | chỉ ảnh hưởng 1 ô |
| modal hủy | hủy xác nhận đổi thông tư | — | trả về giá trị cũ |

## §9 State Machine

```
INITIAL ──load──▶ LOADING ──ok──▶ LOADED ──edit──▶ DIRTY ──save──▶ SAVING
   │                  │                                │                 │
   │                  └──error──▶ ERROR ◀──error───────┘                 │
   │                                    │                              │
   │                                    └──retry──▶ LOADING            ├─ok──▶ SAVED ──3s──▶ LOADED
   └──────────────────────────────────────────────────────────────────────┘
```

| State | Mô tả |
|-------|-------|
| INITIAL | Màn vừa mở |
| LOADING | `GET /sys/enterprise` đang chạy |
| LOADED | Form + status strip hiển thị |
| DIRTY | Đã sửa form |
| SAVING | `PUT` đang chạy |
| SAVED | Lưu thành công (+ nạp lại status strip) |
| ERROR | Lỗi nạp/lưu/validation |

> Trạng thái phụ: `statusLoading` (đọc 5 nguồn status strip) — lỗi cục bộ không đổi state chính.

## §10 §36A Domain Traceability

| UI element | DTO field | Domain concept | ALGO | Use Case |
|------------|-----------|----------------|------|----------|
| nameInput | `enterprise.name` | CompanyProfile | ALGO-SYS101-002 | UC-SYS101-002 |
| taxIdInput | `enterprise.taxId` | CompanyProfile | ALGO-SYS101-002 | UC-SYS101-002 |
| entityTypeSelect | `enterprise.entityType` | CompanyProfile | ALGO-SYS101-002 | UC-SYS101-002 |
| addressInput | `enterprise.address` | CompanyProfile | ALGO-SYS101-002 | UC-SYS101-002 |
| bctcCircularSelect | `enterprise.bctcCircular` | CompanyProfile | ALGO-SYS101-003 | UC-SYS101-003 |
| fiscalMonthSelect | `enterprise.fiscalYearStartMonth` | CompanyProfile | ALGO-SYS101-002 | UC-SYS101-002 |
| industryCodeInput | `enterprise.industryCode` | CompanyProfile | ALGO-SYS101-002 | UC-SYS101-002 |
| industryLabelInput | `enterprise.industryLabel` | CompanyProfile | ALGO-SYS101-002 | UC-SYS101-002 |
| statusTileC2…C6 | 5 contract | ConfigurationStatus | ALGO-SYS101-004 | UC-SYS101-004 |

> Chi tiết: `domain/design.md` §6.1 (21 screen items).

## §11 §36B Canonical Checklist

| # | Checklist Item | Status | Evidence |
|---|----------------|--------|----------|
| 1 | §1 Mục đích | PASS | §1 |
| 2 | §2 User story | PASS | §2 |
| 3 | §3 Điều kiện vào / Deep-link (3 loại quan hệ) | PASS | §3.2 — entry point + hierarchy + context |
| 4 | §4 Layout đủ 7 subsection | PASS | §4.1–§4.7 |
| 5 | §5 Trường & control có nguồn | PASS | §5 (F1–F9) |
| 6 | §6 Hành động có command thật | PASS | §6 (A1–A5) |
| 7 | §7 API/DTO đúng contract | PASS | §7 (`sys-enterprise-profile.json` + 5 GET) |
| 8 | §8 Empty/Error states | PASS | §8 |
| 9 | §9 State machine | PASS | §9 (7 states + trạng thái phụ) |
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
| BC-1 (Data Sources) | Hồ sơ doanh nghiệp + 5 giá trị tham số là đầu vào cho các bài toán downstream | `sys-enterprise-profile.json` (`sourceClass: "C"`, `how: "GET profile + circular mapping (TT99/TT200/TT133)") |

## §13 I18N keys

> Nguồn chuẩn: `.claude/screens/SYS/101/a/i18n/vi.json` + `en.json` (khớp 1–1 với
> `src/views/sys/101/a/sys101.vm.ts`).

```json
{
  "SYS101_TITLE": "Cấu hình doanh nghiệp",
  "SYS101_SUBTITLE": "Danh tính pháp lý, chế độ BCTC và trạng thái cấu hình hệ thống",
  "SYS101_LOADING": "Đang tải…",
  "SYS101_ERROR": "Đã xảy ra lỗi",
  "SYS101_SAVE": "Lưu",
  "SYS101_CANCEL": "Hủy",
  "SYS101_SECTION_STATUS": "Trạng thái cấu hình",
  "SYS101_SECTION_IDENTITY": "Thông tin pháp lý",
  "SYS101_SECTION_REGIME": "Chế độ báo cáo tài chính",
  "SYS101_SECTION_INDUSTRY": "Ngành nghề",
  "SYS101_NAME": "Tên pháp lý",
  "SYS101_TAX_ID": "Mã số thuế",
  "SYS101_ADDRESS": "Địa chỉ trụ sở",
  "SYS101_ENTITY_TYPE": "Loại hình doanh nghiệp",
  "SYS101_CIRCULAR": "Thông tư BCTC áp dụng",
  "SYS101_FISCAL_MONTH": "Tháng bắt đầu năm tài chính",
  "SYS101_INDUSTRY_CODE": "Mã ngành VSICP",
  "SYS101_INDUSTRY_LABEL": "Tên ngành",
  "SYS101_TILE_C2": "Tham số thuế mô hình",
  "SYS101_TILE_C3": "Phân quyền màn hình",
  "SYS101_TILE_C4": "Kỳ phân tích",
  "SYS101_TILE_C5": "Chính sách hiển thị",
  "SYS101_TILE_C6": "TK thanh khoản mặc định",
  "SYS101_TILE_UNAVAILABLE": "Không tải được",
  "SYS101_SAVED": "Đã lưu cấu hình doanh nghiệp",
  "SYS101_BROADCAST": "Các màn hình liên quan sẽ dùng cấu hình mới.",
  "SYS101_ERROR_RETRY": "Không lưu được cấu hình doanh nghiệp.",
  "SYS101_CHANGES_DISCARDED": "Bạn có thay đổi chưa lưu. Hủy bỏ?",
  "SYS101_RETRY": "Thử lại",
  "SYS101_HINT": "Cấu hình doanh nghiệp áp dụng cho toàn hệ thống.",
  "SYS101_ERROR_NAME": "Tên pháp lý là bắt buộc, tối đa 200 ký tự.",
  "SYS101_ERROR_TAX_ID": "Mã số thuế phải có 10 hoặc 13 chữ số.",
  "SYS101_ERROR_INDUSTRY_CODE": "Mã ngành VSICP phải có 4 hoặc 5 chữ số.",
  "SYS101_ERROR_FISCAL_MONTH": "Tháng bắt đầu năm tài chính phải từ 1 đến 12.",
  "SYS101_ERROR_CIRCULAR_LOCKED": "Thông tư BCTC không được đổi nếu chưa xác nhận remap dòng BCTC.",
  "SYS101_CONFIRM_CIRCULAR": "Đổi thông tư BCTC sẽ ảnh hưởng mapping dòng BCTC trên DAT-002. Tiếp tục?",
  "SYS101_CONFIRM_TITLE": "Xác nhận đổi chế độ BCTC",
  "SYS101_CONFIRM_BODY": "Đổi thông tư BCTC sẽ ảnh hưởng mapping dòng BCTC trên DAT-002. Số liệu cũ không bị xoá.",
  "SYS101_CONFIRM_ACCEPT": "Áp dụng",
  "SYS101_CONFIRM_CANCEL": "Huỷ",
  "SYS101_GAP_ENTITY_TYPE": "Contract hiện chỉ hiểu giá trị \"SME\" (DOMAIN_GAP-04).",
  "SYS101_MOCK_NOTICE": "Dữ liệu mô phỏng theo contract backend (fixture)."
}
```

## §14 Liên kết

### 14.1 Liên kết

| Màn | Loại quan hệ | Nội dung | Cơ chế |
|-----|--------------|-----------|--------|
| SYS-102 | **child (hierarchy)** | Tham số thuế mô hình — mở từ status strip | `parentScreen: 'SYS101A'` |
| SYS-103 | **child (hierarchy)** | TK thanh khoản mặc định | `parentScreen: 'SYS101A'` |
| SYS-105 | **child (hierarchy)** | Kỳ phân tích | `parentScreen: 'SYS101A'` |
| SYS-106 | **child (hierarchy)** | Chính sách hiển thị | `parentScreen: 'SYS101A'` |
| SYS-104 | **cross-link** | Phân quyền màn hình — actor QTV, **không** phải child (R-NAV-03) | `router.push('/view/sys/104/a')` |
| DAT-002 | **consumer** | Mapping dòng BCTC bị ảnh hưởng khi đổi thông tư (BR-SYS101-02) | `links.feedsDecision` |

### 14.2 Context Contracts

| Screen | inherits | requiredParams | restoreOnBack | Bằng chứng |
|--------|----------|----------------|---------------|-----------|
| SYS101A | `[]` | `[]` | `[]` | Entry point — không có cha |
| SYS102A / SYS103A / SYS105A / SYS106A | `[]` | `[]` | `['enterpriseFormDirty']` | R-NAV-04/05 |

### 14.3 Acceptance Criteria

#### AC-1: Nạp hồ sơ + status strip

- **Given** người dùng mở `/view/sys/101/a`
- **When** `GET /api/v1/sys/enterprise` trả về
- **Then** form điền đúng `enterprise{}`; status strip hiển thị 5 giá trị tóm tắt từ 5 contract còn lại.

#### AC-2: Đổi thông tư BCTC

- **Given** `bctcCircular = TT99`
- **When** người dùng chọn `TT200`
- **Then** mở modal xác nhận; nếu bấm [Huỷ] → `bctcCircular` quay lại `TT99`; nếu bấm [Áp dụng] →
  giá trị mới được giữ và form DIRTY.

#### AC-3: MST sai

- **Given** `taxId` = "123"
- **When** bấm [Lưu]
- **Then** hiện "Mã số thuế phải có 10 hoặc 13 chữ số." và **không** gọi PUT.

#### AC-4: Lỗi cục bộ của status strip

- **Given** `GET /api/v1/sys/tax` lỗi
- **Then** ô C2 hiện "Không tải được"; form vẫn nhập và lưu được bình thường.
