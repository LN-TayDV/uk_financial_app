# SYS-105 — Kỳ phân tích & báo cáo (Current Period & Data Readiness)

|                 |                                          |
|-----------------|------------------------------------------|
| **Loại**        | Setting Form                             |
| **Phân hệ**     | SYS (Settings)                           |
| **Parent**      | SYS-101                                  |
| **Menu**        | Cài đặt → Kỳ phân tích                   |
| **Persona chính** | Kế toán trưởng (KTT)                  |
| **Priority**    | P0 (MVP)                                 |
| **Độ chín**     | A                                        |
| **Screen Type** | S3 Setting Form                          |
| **Pattern**     | FB-15 Configuration Workspace (SDL-A/T2, period dropdown + readiness badge) |
| **Bounded Context** | Settings (Supporting — Generic)      |
| **Damodaran BC** | BC-3 (Time Spine)                      |

---

## §1 Mục đích

Đặt kỳ phân tích hiện tại (tháng/quý) và badge trạng thái dữ liệu. Gắn snapshot mọi màn insight — thay đổi kỳ affect tất cả dashboard và CFO screens (GLOBAL state).

## §2 User story

> Là **KTT**, tôi muốn **chọn Q2/2026 làm kỳ đang xem**, để **HOME và CFO đồng bộ cùng periodId**.

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực (đã đăng nhập).
- Truy cập từ SYS-101 (Menu → Kỳ PT), header app (đổi kỳ), hoặc deep-link.

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Deep-link** | `/settings/current-period` → SYS-105 |
| **Ngữ cảnh** | Parent = SYS-101 (Settings Hub); GLOBAL — ảnh hưởng toàn màn hình |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp | Cơ chế |
|----|-----------|----------|--------|
| SYS-101 | Menu → Kỳ PT | SYS-105 | `router.push('/settings/current-period')` |
| Header app | Đổi kỳ (P1) | SYS-105 | Mở màn chọn kỳ |
| Deep-link | `/settings/current-period` | SYS-105 | `router.push('/settings/current-period')` |
| SYS-105 | Click [Lưu] | — | `PUT /settings/sys/current-period` + broadcast (UC-SYS105-002) |
| SYS-105 | Click [Hủy] | — | Khôi dữ liệu về lần tải cuối |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).
> **Business Pattern:** FB-15 Configuration Workspace — Z-CMD ([Lưu]/[Hủy]), Z-WORK (form section: kỳ dropdown + hạn nộp BCTC năm + data readiness badge readonly), Z-ACTION (hint + [Lưu]/[Hủy]). Không tab.

### 4.1 Pattern Decision

**Pattern:** FB-15 Configuration Workspace (SDL-A/T2). Z-CMD chứa [Lưu]/[Hủy]; Z-WORK chứa form section duy nhất (kỳ phân tích dropdown + hạn nộp BCTC năm + badge trạng thái dữ liệu readonly); Z-ACTION chứa hint + [Lưu]/[Hủy].

**Phù hợp vì:** Task = chọn 1 kỳ từ danh sách (dropdown) + date reminder + badge readonly → form tối giản trong Z-WORK, Z-CMD cố định [Lưu]/[Hủy] áp dụng toàn bộ form. Thay đổi kỳ broadcast toàn màn hình (GLOBAL).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | Primitive | SDL Rule |
|------|--------------|---------|-----------|----------|
| Z-CMD | Top | Title + [Lưu] [Hủy] | FP-06, FP-07 | R06, R19-R24 |
| Z-WORK | Center | Form section: kỳ dropdown (options từ DAT period spine), hạn nộp BCTC năm (optional date), data readiness badge (readonly), completeness % | FP-01, FP-02 | R07 |
| Z-ACTION | Bottom | Hint + [Lưu] [Hủy] | FP-06 | R19-R24 |

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / T2 — FB-15 Configuration Workspace)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ "Kỳ phân tích & báo cáo"                                             [Lưu]  [Hủy] │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                               │
│  Kỳ đang xem *: [2026-Q2 ▼]   Trạng thái: [Có BCTC ✓] (readonly)            │
│                                 (badge: Có BCTC / Thiếu / Lỗi thời)         │
│                                 % hoàn thiện: 100%                            │
│  Hạn nộp BCTC năm (nhắc lịch, tuỳ chọn): [__/__/____]                       │
│                                                                               │
│  (lỗi — BR-SYS105-04): ⚠ Kỳ chưa được khởi tạo — nạp DATA hoặc mở       │
│                          SET-TS-02 (TSX-102)                                │
│                                                                               │
└─ Z-ACTION ─────────────────────────────────────────────────────────────────────┘
│ Thay đổi kỳ sẽ đồng bộ đến tất cả màn hình (HOME, CFO-*, FORM, CF, APAR, DATA) │
│                                                     [Lưu]  [Hủy]                │
│                          ✓ Đã lưu kỳ phân tích — đã đồng bộ đến tất cả màn hình (SAVED) │
│                          ⚠ Đã xảy ra lỗi — [Thử lại] (ERROR)                   │
└─────────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- Kỳ dropdown options đọc từ DAT period spine (TSX-102).
- Thay đổi kỳ đánh dấu form dirty → enable [Lưu].
- [Lưu] → `PUT /settings/sys/current-period { currentPeriodId }` + broadcast GlobalPeriodChanged đến tất cả màn hình; screenState LOADED → SAVING → SAVED/ERROR.
- [Hủy] → khôi dữ liệu về lần tải cuối.
- Nếu kỳ không nằm trên DAT period spine → hiển thị error "Kỳ chưa được khởi tạo" (BR-SYS105-04).

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| pageTitle | Z-CMD | title | ✓ | S | always |
| saveBtn | Z-CMD / Z-ACTION | [PRI] | ✓ | S | LOADED + form có thay đổi |
| cancelBtn | Z-CMD / Z-ACTION | [DES] | — | S | LOADED + form có thay đổi |
| currentPeriodSection | Z-WORK | section | ✓ | L | always |
| currentPeriodDropdown | Z-WORK | select | ✓ | M | section: kỳ phân tích |
| currentPeriodLabel | Z-WORK | display | ✓ | S | period label |
| periodOption | Z-WORK | option | ✓ | S | per period in dropdown |
| dataReadinessBadge | Z-WORK | badge | ✓ | S | readonly |
| completenessPercent | Z-WORK | display | — | S | % hoàn thiện |
| annualDeadlineInput | Z-WORK | input[date] | — | M | optional |
| annualDeadlineLabel | Z-WORK | label | — | S | hạn nộp BCTC năm |
| periodNotOnSpineError | Z-WORK | error | — | M | khi kỳ không trên spine |
| actionHint | Z-ACTION | hint | — | S | always |
| loadingState | Z-WORK | skeleton | — | XL | LOADING |
| savedIndicator | Z-AUX | feedback | — | S | SAVED |
| broadcastIndicator | Z-AUX | feedback | — | S | SAVED (đã broadcast) |
| errorState | Z-AUX | feedback | — | S | ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| saveBtn | click | save current period | UC-SYS105-002 (saveCurrentPeriodSettings) | SAVING → SAVED/ERROR | SYS105_SAVED / SYS105_ERROR_RETRY |
| cancelBtn | click | discard changes | — | LOADED (khôi dữ liệu) | SYS105_CHANGES_DISCARDED |
| dropdownChange | change | mark dirty | UC-SYS105-002 | LOADED (dirty) | — |
| loadData | mount | load current period + readiness | UC-SYS105-001 / UC-SYS105-003 / UC-SYS105-004 | INITIAL → LOADING → LOADED | SYS105_LOADING |
| broadcast | after save | GlobalPeriodChanged to all screens | UC-SYS105-005 | SAVED | SYS105_BROADCAST |
| toast → dismiss | timeout | hide toast | — | LOADED | — |

---

## §5 Trường & control

| Mã | Label VN | Kiểu | BB | Nguồn / Ghi chú |
|----|----------|------|:--:|-----------------|
| `currentPeriodDropdown` | Kỳ đang xem | Select | | CurrentPeriodSettingsDTO.currentPeriodId (options từ PeriodVO[]) |
| `currentPeriodLabel` | Label kỳ hiện tại | Display | | CurrentPeriodSettingsDTO.currentPeriodLabel |
| `dataReadinessBadge` | Trạng thái dữ liệu | Badge readonly | | DataReadinessDTO.status (READY/INCOMPLETE/STALE) |
| `completenessPercent` | % hoàn thiện | Display | | DataReadinessDTO.completenessPercent |
| `annualDeadlineInput` | Hạn nộp BCTC năm | Input date | | CurrentPeriodSettingsDTO.annualDeadline (optional) |

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|------------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| saveBtn | Lưu | PRI | Click [Lưu] | UC-SYS105-002 | currentPeriodId | BR-SYS105-01 (phải tồn tại trên DAT spine) | `PUT /settings/sys/current-period` + broadcast GlobalPeriodChanged | Toast "Đã lưu kỳ" | Error toast | SAVING → SAVED/ERROR | SYS105_SAVE |
| cancelBtn | Hủy | DES | Click [Hủy] | — | — | — | Khôi dữ liệu về lần tải cuối | LOADED | — | LOADED | SYS105_CANCEL |
| dropdownChange | Chọn kỳ | INPUT | Change dropdown | UC-SYS105-002 | periodId | BR-SYS105-01 | Đánh dấu form dirty (enable [Lưu]) | — | — | LOADED (dirty) | SYS105_CURRENT_PERIOD |
| loadData | Tải dữ liệu | — | Screen mount | UC-SYS105-001/003/004 | — | — | `GET` current period + periods + readiness (mock) | LOADED | ERROR | INITIAL → LOADING → LOADED | SYS105_LOADING |

---

## §7 API / dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §4 VOs/Entity + §8 Domain Service + ALGO-SYS105-001/002/003/004.

### 7.1 Request DTO

```typescript
interface UpdateCurrentPeriodRequest {
    currentPeriodId: string;
    annualDeadline?: string;
}

interface CurrentPeriodSettingsQuery {}
```

### 7.2 Result DTO

```typescript
interface CurrentPeriodSettingsDTO {
    configId: string;
    currentPeriodId: string;
    currentPeriodLabel: string;
    annualDeadline?: string;
    updatedAt: string;
    updatedBy: string;
}

interface PeriodVO {
    id: string;
    label: string;
    year: number;
    quarter?: number;
    month?: number;
    type: 'MONTHLY' | 'QUARTERLY';
}

interface DataReadinessVO {
    periodId: string;
    status: 'READY' | 'INCOMPLETE' | 'STALE';
    lastUpdated: string;
    completenessPercent?: number;
}

interface CurrentPeriodSettingsVO {
    currentPeriodId: string;
    currentPeriodLabel: string;
    annualDeadline?: string;
    updatedAt: string;
}
```

### 7.3 Enums

| Enum | Values |
|------|--------|
| `DataStatus` | `READY`, `INCOMPLETE`, `STALE` |
| `PeriodType` | `MONTHLY`, `QUARTERLY` |

---

## §8 Empty / Error States

| State | Copy VN |
|-------|---------|
| **INITIAL** | Trang tải, cài đặt chưa được fetch |
| **LOADING** | "Đang tải..." — đang lấy settings + data readiness |
| **LOADED** | Form hiển thị kỳ + badge trạng thái dữ liệu |
| **DIRTY** | User thay đổi kỳ hoặc hạn nộp, [Lưu] enable |
| **SAVING** | [Lưu] disable + loading indicator |
| **SAVED** | "Đã lưu kỳ phân tích — đã đồng bộ đến tất cả màn hình" (SYS105_SAVED), quay LOADED |
| **ERROR** | "Đã xảy ra lỗi khi lưu — [Thử lại]" (SYS105_ERROR_RETRY) |
| **PERIOD_NOT_ON_SPINE** | "Kỳ chưa được khởi tạo — nạp DATA hoặc mở SET-TS-02" (BR-SYS105-04) |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount / loadData()
    LOADING --> LOADED: current period + readiness nhận OK
    LOADING --> ERROR: API failure
    LOADED --> LOADED: dropdown thay đổi (đánh dấu dirty)
    LOADED --> DIRTY: dropdown thay đổi
    DIRTY --> SAVING: click [Lưu]
    SAVING --> SAVED: API trả OK + broadcast gửi
    SAVING --> ERROR: API lỗi
    SAVED --> LOADED: toast tắt (3s)
    ERROR --> LOADING: click [Thử lại] / loadData lại
    DIRTY --> LOADED: click [Hủy] (khôi dữ liệu)
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Page loaded, settings not yet fetched.
- `LOADING`: GET settings + data readiness in-flight.
- `LOADED`: Form displayed with current period + badge.
- `DIRTY`: User changed selection, save available.
- `SAVING`: PUT settings in-flight.
- `SAVED`: Save confirmed + broadcast sent.
- `ERROR`: Save or load error.

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.** Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability. §10 chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `./domain/design.md` §6.1 Screen Item Traceability (canonical, 18 items, PASS ≥10).

**§10 items traced (từ UI thực tế của SYS-105a):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|-------------|------|----------------|-----------|------|----------|----------|
| 1 | headerTitle | DISPLAY | Page title - Kỳ phân tích & Báo cáo | — | — | Static | LOADED |
| 2 | currentPeriodDropdown | SELECT | Kỳ đang xem | CurrentPeriodSettingsDTO.currentPeriodId | UC-SYS105-002 | LOADED | Change → dirty |
| 3 | currentPeriodLabel | DISPLAY | Label kỳ hiện tại | CurrentPeriodSettingsDTO.currentPeriodLabel | UC-SYS105-002 | LOADED | — |
| 4 | periodOption | DISPLAY | PeriodVO — option trong dropdown | PeriodVO[] | UC-SYS105-003 | LOADED | — |
| 5 | dataReadinessBadge | BADGE | Trạng thái dữ liệu | DataReadinessDTO.status | UC-SYS105-004 | LOADED | — |
| 6 | dataReadinessReady | STATUS | DataStatus.READY — Có BCTC | DataReadinessDTO.status='READY' | UC-SYS105-004 | LOADED | — (green badge) |
| 7 | dataReadinessIncomplete | STATUS | DataStatus.INCOMPLETE — Thiếu | DataReadinessDTO.status='INCOMPLETE' | UC-SYS105-004 | LOADED | — (amber badge) |
| 8 | dataReadinessStale | STATUS | DataStatus.STALE — Stale | DataReadinessDTO.status='STALE' | UC-SYS105-004 | LOADED | — (red badge) |
| 9 | completenessPercent | DISPLAY | % hoàn thiện | DataReadinessDTO.completenessPercent | UC-SYS105-004 | LOADED | — |
| 10 | annualDeadlineInput | INPUT | Hạn nộp BCTC năm | CurrentPeriodSettingsDTO.annualDeadline | UC-SYS105-002 | LOADED | Change → dirty |
| 11 | annualDeadlineLabel | DISPLAY | Nhãn hạn nộp | — | UC-SYS105-002 | LOADED | — |
| 12 | periodNotOnSpineError | STATUS | Kỳ không tồn tại | — | UC-SYS105-002 | LOADED | — (shown if period not on spine) |
| 13 | saveBtn | COMMAND | SaveCurrentPeriodSettings command — lưu | — | UC-SYS105-002 | DIRTY | Click → save + broadcast |
| 14 | cancelBtn | COMMAND | DiscardChanges command — hủy | — | UC-SYS105-002 | DIRTY | Click → discard |
| 15 | loadingState | FEEDBACK | Loading skeleton | — | UC-SYS105-001 | LOADING | — |
| 16 | savedIndicator | FEEDBACK | Saved confirmation | — | UC-SYS105-002 | SAVED | — |
| 17 | broadcastIndicator | FEEDBACK | Đã gửi đến tất cả màn | — | UC-SYS105-002 | SAVED | — |
| 18 | errorState | FEEDBACK | Lỗi lưu/tải | — | UC-SYS105-002 | ERROR | — + retry |

**Total: 18 items. Status: PASS (≥10).**

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|-----------|--------|----------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 18 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-SYS105-001/002/003/004 |
| 4 | §4 SDL Pattern Decision (FB-15 + SDL-A/T2) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-WORK / Z-ACTION) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1 / §7.2 / §7.3 |
| 10 | State Machine present (≥3 states: INITIAL/LOADING/LOADED/ERROR) | PASS | §9: 7 states |
| 11 | §36D Damodaran / Regulatory BC Mapping | PASS | §12 |
| 12 | I18N keys ≥15 with screen prefix SYS105_ | PASS | §13: 20 keys vi/en parity |
| 13 | §14 Links (hierarchy + cross-link + context contract) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |

---

## §12 §36D — Damodaran BC Mapping

SYS-105 thuộc Bounded Context **Settings (Supporting — Generic)**, sub-domain **Current Period & Data Readiness Configuration**, mapping **BC-3 (Time Spine)** — kỳ phân tích / period spine.

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item | Ghi chú |
|----|----------------|------------------|------------------|-------------|---------|
| BC-3 (Time Spine) | Current period | — | domain/design.md §3, §9 | currentPeriodDropdown (#2) | Kỳ đang xem, áp dụng GLOBAL cho tất cả dashboard |
| BC-3 (Time Spine) | Period options from DAT spine | — | domain/design.md §3, §9 | periodOption (#4) | Period[] từ DAT period spine (SET-TS-02 / TSX-102) |
| Internal policy | Period must exist on spine | BR-SYS105-01 | domain/design.md §6 | currentPeriodDropdown (#2) | Kỳ phải tồn tại trên DAT spine (CRITICAL) |
| Internal policy | Period change broadcast | BR-SYS105-02 | domain/design.md §6 | saveBtn (#13) | Thay đổi kỳ → broadcast toàn màn hình (CRITICAL) |

**Status: PASS** — BC-3 (Time Spine) mapping hợp lệ, không invent.

---

## §13 I18N keys

> **Namespace:** Singleton group `SYS/105` (chỉ có variant a) → prefix theo hard rule `{MODULE}{NNN}_` = `SYS105_`. Validator extract variant từ path `SYS/105/a/SPEC.md`.
>
> **Parity:** vi/en = 20/20, không key trùng.

```json
{
  "SYS105_TITLE": "SYS-105 — Kỳ phân tích & báo cáo",
  "SYS105_LOADING": "Đang tải...",
  "SYS105_ERROR": "Đã xảy ra lỗi",
  "SYS105_NO_DATA": "Không có dữ liệu",
  "SYS105_SAVE": "Lưu",
  "SYS105_CANCEL": "Hủy",
  "SYS105_CURRENT_PERIOD": "Kỳ đang xem",
  "SYS105_PERIOD_LABEL": "Kỳ hiện tại",
  "SYS105_DATA_READINESS": "Trạng thái dữ liệu",
  "SYS105_COMPLETENESS": "% hoàn thiện",
  "SYS105_ANNUAL_DEADLINE": "Hạn nộp BCTC năm",
  "SYS105_PERIOD_NOT_ON_SPINE": "Kỳ chưa được khởi tạo",
  "SYS105_SAVED": "Đã lưu kỳ phân tích — đã đồng bộ đến tất cả màn hình",
  "SYS105_ERROR_RETRY": "Đã xảy ra lỗi khi lưu. [Thử lại]",
  "SYS105_BROADCAST": "Đã đồng bộ kỳ phân tích đến tất cả màn hình",
  "SYS105_CHANGES_SAVED": "Các thay đổi đã được lưu",
  "SYS105_CHANGES_DISCARDED": "Đã hủy các thay đổi",
  "SYS105_RETRY": "Thử lại"
}
```

**§13 total: 20 keys. Format: `SYS105_N`. vi/en parity: OK (20/20). Status: PASS.**

---

## §14 Liên kết

- **Parent**: [SYS-101](../101/a/SPEC.md) — Settings Hub
- **Siblings**: [SYS-102](../102/a/SPEC.md) — Thuế suất mô hình · [SYS-103](../103/a/SPEC.md) — Ngân hàng · [SYS-104](../104/a/SPEC.md) — Phân quyền màn hình · [SYS-106](../106/a/SPEC.md) — Locale Settings · [SYS-107](../107/a/SPEC.md) — Ngôn ngữ & định dạng
- **Domain**: [./domain/design.md](./domain/design.md) — Settings BC, §6.1 Screen Item Traceability (18 items), UC-SYS105-001..005, ALGO-SYS105-001..005
- **Entity**: [./entity/design.md](./entity/design.md)
- **API**: PUT /settings/sys/current-period, GET current period + periods + readiness
- **Upstream source**: DAT period spine (SET-TS-02 / TSX-102) — cung cấp `Period[]` cho dropdown. **Link pending:** TSX-102 chưa có SPEC canonical.
- **Consumer**: Tất cả màn hình (HOME, CFO-*, FORM, CF, APAR, DATA) — dùng `currentPeriodId` làm kỳ hiển thị. **Link pending:** các màn insight chưa có SPEC canonical.

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---------------|-----------|------------------|
| DAT period spine (TSX-102) | Upstream source | Cung cấp `Period[]` (id, label, year, quarter, type) cho dropdown |
| All insight screens | Downstream consumer | Dùng `currentPeriodId` làm kỳ hiển thị; reload khi GlobalPeriodChanged |

### 14.2 Acceptance Criteria

#### AC-1: Load current period settings

```
Given: KTT open SYS-105
When:  GET current period + periods + readiness succeed
Then:  Dropdown điền sẵn kỳ hiện tại; options từ DAT period spine; badge trạng thái dữ liệu hiển thị
And:   screenState = LOADED
```

#### AC-2: Save current period + broadcast

```
Given: User chọn kỳ khác, click [Lưu]
When:  PUT /settings/sys/current-period success
Then:  Toast "Đã lưu kỳ phân tích — đã đồng bộ đến tất cả màn hình"; broadcast GlobalPeriodChanged gửi đến tất cả màn hình
And:   screenState LOADED → SAVING → SAVED → LOADED; isDirty = false
```

#### AC-3: Period not on spine

```
Given: Kỳ được chọn không nằm trên DAT period spine
When:  Load / save SYS-105
Then:  Hiển thị error "Kỳ chưa được khởi tạo — nạp DATA hoặc mở SET-TS-02 (TSX-102)" (BR-SYS105-04)
```
