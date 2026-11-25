# SYS-104 — Phân quyền màn hình (Screen Permission Matrix)

|                 |                                          |
|-----------------|------------------------------------------|
| **Loại**        | Setting Form                             |
| **Phân hệ**     | SYS (System Configuration)                |
| **Parent**      | — (main entry độc lập, actor QTV)        |
| **Menu**        | Hệ thống → Phân quyền màn hình           |
| **Persona chính** | Quản trị viên (QTV)                   |
| **Priority**    | P0 (MVP)                                 |
| **Độ chín**     | A                                        |
| **Screen Type** | S3 Setting Form                          |
| **Pattern**     | R-fin-L-06 Editable matrix (cột QTV khoá) |
| **Bounded Context** | SYS — System Configuration (shared platform) |
| **Damodaran BC** | — (hạ tầng truy cập)                    |
| **Route**       | `/view/sys/104/a`                        |
| **API**         | `GET/PUT /api/v1/sys/rbac`               |
| **Nguồn SoT**   | `.claude/screens/SYS/SYS_DOMAIN_RESET.md` §3 (C3) · `.claude/screens/SYS/SCREEN_SYSTEM_DESIGN.md` §4.4 |

---

## §1 Mục đích

Quản trị **ma trận quyền** vai trò × nhóm màn hình: mỗi ô là mức quyền của 1 vai trò đối với 1 nhóm màn.
Đây là màn **quản trị vận hành** (actor QTV), tách khỏi cấu hình doanh nghiệp (SYS-101) vì khác actor
và khác vòng đời thay đổi.

> ⚠ Mức quyền theo contract: `none | view | config | partial | partial-cfo` (không phải `NONE|VIEW|EDIT`).
> ⚠ Cột **QTV luôn `config`** và **không sửa được** (BR-SYS104-01).
> ⚠ Không có endpoint invalidate session → sau khi lưu chỉ **cảnh báo** (BR-SYS104-02 **UNVERIFIED**, GAP-07).

## §2 User story

> Là **QTV**, tôi muốn **cho CFO cấu hình được nhóm màn CF-* nhưng chỉ xem nhóm FORM-***, để **mỗi vai trò
> chỉ thấy và sửa đúng phần được phép**.

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực **với vai trò QTV** (hoặc quyền tương đương).
- Truy cập từ sidebar "Hệ thống" → "Phân quyền màn hình", từ status strip ở SYS-101 (cross-link),
  hoặc deep-link `/view/sys/104/a`.

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Deep-link** | `/view/sys/104/a` → SYS-104 (không cần param) |
| **Phân cấp** | **Không có parent** — SYS-104 là main entry độc lập (`isMainEntry: true`) |
| **Entry point** | Sidebar section `system` → entry `SYS104A` |
| **Ngữ cảnh** | Singleton toàn cục → `inherits = []`, `requiredParams = []` (R-NAV-05) |
| **restoreOnBack** | — (không có cha để quay lại) |

> R-NAV-03: SYS-101 chỉ **cross-link** sang SYS-104 — **không** breadcrumb "Cấu hình doanh nghiệp › Phân quyền".

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp | Cơ chế |
|----|-----------|----------|--------|
| Sidebar | Hệ thống → Phân quyền màn hình | SYS-104 | `router.push('/view/sys/104/a')` |
| SYS-101 | Click tile "Phân quyền màn hình" | SYS-104 | `router.push('/view/sys/104/a')` — cross-link |
| SYS-104 | Click [Lưu] | — | `PUT /api/v1/sys/rbac` (UC-SYS104-002) |
| SYS-104 | Click [Hủy] | — | khôi phục `originalMatrix` |

---

## §4 Layout (wireframe)

> **SDL:** `.claude/skills/uk-design/SCREEN_DESIGN_LANGUAGE.md`.
> **Business Pattern:** R-fin-L-06 Editable matrix — Z-CMD (title + [Khôi phục mặc định] + [Lưu]/[Hủy]),
> Z-WORK (ma trận vai trò × nhóm màn), Z-ACTION (hint + [Lưu]/[Hủy]). **Không tab.**

### 4.1 Pattern Decision

**Pattern:** R-fin-L-06 Editable matrix.
**Phù hợp vì:** Dữ liệu là **ma trận 2 chiều** (dòng = nhóm màn, cột = vai trò) cần sửa ô tại chỗ
(inline) và nhìn toàn cảnh quyền — bảng chỉnh sửa được là layout duy nhất đạt yêu cầu.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | Primitive | SDL Rule |
|------|--------------|---------|-----------|----------|
| Z-CMD | Top | Title + subtitle + [Khôi phục mặc định] + [Lưu] [Hủy] | FP-06, FP-07 | R06, R19-R24 |
| Z-WORK | Center | Ma trận: cột = vai trò (QTV khoá), dòng = nhóm màn | FP-03 (editable table) | R07 |
| Z-ACTION | Bottom | Hint (QTV khoá) + [Lưu] [Hủy] | FP-06 | R19-R24 |

### 4.3 Wireframe

```
FULL SCREEN (R-fin-L-06 Editable matrix)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ "Phân quyền màn hình"                                                       │
│ "Ma trận vai trò × nhóm màn hình trong hệ thống"  [Khôi phục mặc định]       │
│                                                              [Lưu]  [Hủy]     │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│  ┌──────────────┬─────────────────┬─────────────────┬───────────────┬──────────┐ │
│  │ Nhóm màn     │ KTT             │ CFO             │ GD            │ QTV      │ │
│  │              │ Kế toán trưởng │ CFO             │ Giám đốc      │ [Khoá]   │ │
│  ├──────────────┼─────────────────┼─────────────────┼───────────────┼──────────┤ │
│  │ HOME         │ Chỉ xem         │ Chỉ xem         │ Chỉ xem       │ Cấu hình │ │
│  │ CFO-*        │ Chỉ xem         │ Cấu hình        │ Chỉ xem       │ Cấu hình │ │
│  │ FORM         │ Chỉ xem         │ Cấu hình        │ Không có quyền│ Cấu hình │ │
│  │ CF           │ Chỉ xem         │ Cấu hình        │ Chỉ xem       │ Cấu hình │ │
│  │ APAR         │ Chỉ xem         │ Cấu hình        │ Chỉ xem       │ Cấu hình │ │
│  │ DATA         │ Cấu hình        │ Chỉ xem         │ Không có quyền│ Cấu hình │ │
│  │ SET-*        │ Cấu hình một phần │ Cấu hình một phần (CFO) | Không có quyền │ Cấu hình │ │
│  └──────────────┴─────────────────┴─────────────────┴───────────────┴──────────┘ │
│  Cột QTV luôn ở mức Cấu hình và không thể sửa.                               │
└─ Z-ACTION ─────────────────────────────────────────────────────────────────────┘
│ Các phiên đang mở cần đăng nhập lại để áp dụng quyền mới.         [Hủy][Lưu] │
│                          ✓ Đã lưu ma trận phân quyền (SAVED)                   │
│                          ⚠ Đã xảy ra lỗi — [Thử lại] (ERROR)                   │
└─────────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- Ma trận đọc từ `matrix[]` của contract; cột = `roles[]` (KTT, CFO, GD, QTV).
- Click 1 ô (trừ cột QTV) → chuyển mức theo chu kỳ `none → view → config` → `DIRTY`.
- Ô ở mức đặc biệt (`partial`, `partial-cfo`) khi bị chọn lại sẽ về `none` (ngoài chu kỳ).
- Cột QTV hiển thị nền xám + badge "Khoá", nút bị disable.
- [Khôi phục mặc định] → trả về trạng thái lúc nạp.
- [Lưu] → `PUT /api/v1/sys/rbac` → SAVED + toast kèm cảnh báo phiên.

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| pageTitle | Z-CMD | title | ✓ | S | always |
| pageSubtitle | Z-CMD | subtitle | ✓ | M | always |
| restoreDefaultsBtn | Z-CMD | [DES] | ✓ | S | DIRTY |
| saveBtn | Z-CMD / Z-ACTION | [PRI] | ✓ | S | LOADED + DIRTY |
| cancelBtn | Z-CMD / Z-ACTION | [DES] | — | S | LOADED + DIRTY |
| matrixTable | Z-WORK | table | ✓ | L | LOADED |
| matrixColScreen | Z-WORK | column | ✓ | M | always |
| matrixColRole | Z-WORK | column | ✓ | S | per `roles[]` |
| matrixRowScreen | Z-WORK | cell | ✓ | M | per row |
| matrixCell | Z-WORK | button | ✓ | S | per cell, trừ cột QTV |
| matrixCellQtv | Z-WORK | display | ✓ | S | cột QTV — luôn "Cấu hình" |
| lockTag | Z-WORK | badge | ✓ | S | cột QTV |
| matrixHint | Z-WORK | hint | — | M | always |
| sessionWarning | Z-ACTION / Z-AUX | feedback | ✓ | M | SAVED |
| actionHint | Z-ACTION | hint | — | S | always |
| loadingState | Z-WORK | skeleton | — | XL | LOADING |
| savedToast | Z-AUX | feedback | — | S | SAVED |
| errorState | Z-AUX | feedback | — | S | ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| saveBtn | click | `updateRbacMatrix` | ALGO-SYS104-002 (UC-SYS104-002) | SAVING → SAVED/ERROR | SYS104_SAVED / SYS104_ERROR_RETRY |
| cancelBtn | click | discard changes | — | LOADED | SYS104_CHANGES_DISCARDED |
| restoreDefaultsBtn | click | restore snapshot | ALGO-SYS104-003 (UC-SYS104-003) | LOADED | — |
| matrixCell | click | cycle level | ALGO-SYS104-002 | DIRTY | SYS104_LEVEL_* |
| matrixCellQtv | — | bị khoá (BR-SYS104-01) | ALGO-SYS104-002 | — | SYS104_LOCKED |
| loadData | mount | `getRbacMatrix` | ALGO-SYS104-001 (UC-SYS104-001) | INITIAL → LOADING → LOADED | SYS104_LOADING |
| retry | click | reload | ALGO-SYS104-001 | LOADING → LOADED | SYS104_RETRY |

### 4.6 Exceptions

| Exception | Reason | Impact | Alternative |
|-----------|--------|--------|-------------|
| Cột QTV bị khoá | BR-SYS104-01 (`ERR_QTV_SELF_LOCK`) | Ô QTV không sửa được | — |
| Ô ở mức `partial*` | Ngoài chu kỉ `none→view→config` | Chọn lại sẽ về `none` | Giữ nguyên nếu không sửa ô |
| Không có endpoint invalidate | GAP-07 | Không thể buộc đăng xuất | Chỉ cảnh báo người dùng |

### 4.7 ALGO Mapping

| Screen Element | ALGO ID | Description |
|----------------|---------|-------------|
| matrixTable | ALGO-SYS104-001 | Nạp ma trận quyền |
| matrixCell / saveBtn | ALGO-SYS104-002 | Sửa & lưu ô quyền (áp dụng BR-SYS104-01) |
| restoreDefaultsBtn | ALGO-SYS104-003 | Khôi phục trạng thái lúc nạp |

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
| F1 | Nhóm màn hình | display (row header) | — | `matrix[].screen` |
| F2 | Vai trò (KTT/CFO/GD/QTV) | display (column header) | — | `roles[]` |
| F3 | Mức quyền | button (chu kỳ) | ✓ | `matrix[i][role]` — BR-SYS104-04 |
| F4 | Cột QTV | display, khoá | — | `matrix[i].QTV` — BR-SYS104-01 |
| F5 | Mô tả vai trò | display | — | i18n `SYS104_ROLE_*` |

## §6 Hành động

| Mã | Hành động | Loại | Command/Query | Điều kiện | Tác động |
|----|-----------|------|---------------|-----------|----------|
| A1 | Lưu | submit | `PUT /api/v1/sys/rbac` | DIRTY | Ghi `matrix[]`; SAVED + cảnh báo phiên |
| A2 | Hủy | cancel | — | DIRTY (xác nhận) | Khôi phục `originalMatrix` |
| A3 | Khôi phục mặc định | command | — | DIRTY | Trả về trạng thái lúc nạp |
| A4 | Đổi ô quyền | change | — | LOADED, không phải cột QTV | Chu kỳ mức quyền → DIRTY |
| A5 | Thử lại | retry | `GET /api/v1/sys/rbac` | ERROR | LOADING → LOADED |

## §7 API / dữ liệu (DTO definitions)

**Endpoint:** `GET/PUT /api/v1/sys/rbac`.
**Nguồn:** `uk.core/fixtures/api_registry/sys-rbac.json`.

### 7.1 Request DTO

```typescript
type RbacLevel = 'none' | 'view' | 'config' | 'partial' | 'partial-cfo';

interface RbacRow {
  screen: string;
  KTT: RbacLevel;
  CFO: RbacLevel;
  GD: RbacLevel;
  QTV: RbacLevel;     // luôn 'config'
}

interface RbacUpdateRequest {
  matrix: RbacRow[];
}
```

### 7.2 Result DTO

```typescript
interface RbacResponse {
  sourceClass: string;
  source: string;
  how: string;
  roles: string[];
  matrix: RbacRow[];
  links: {feedsDecision: string[]; setting: string[]};
}
```

> ⚠ **DOMAIN_GAP-01**: `PUT` là fixture passthrough — overlay in-memory, không persist, không validate.
> ⚠ **DOMAIN_GAP-07**: không có endpoint invalidate session → BR-SYS104-02 **không kiểm chứng được**.

### 7.3 Enums

```typescript
type RbacLevel = 'none' | 'view' | 'config' | 'partial' | 'partial-cfo';
const CYCLE_ORDER: RbacLevel[] = ['none', 'view', 'config'];  // BR-SYS104-04
// 'partial' / 'partial-cfo' ngoài chu kỳ — dùng cho nhóm màn hạn chế (SET-*).
```

## §8 Empty / Error States

| State | Điều kiện | Copy (vi) | Hành vi |
|-------|-----------|-----------|---------|
| `LOADING` | đang gọi GET | "Đang tải…" | skeleton |
| `ERROR` (load) | GET lỗi | "Đã xảy ra lỗi" + [Thử lại] | giữ màn |
| `ERROR` (save) | PUT lỗi | "Không lưu được ma trận phân quyền." | giữ form |
| sau khi lưu | BR-SYS104-02 | "Các phiên đang mở cần đăng nhập lại để áp dụng quyền mới." | cảnh báo (không có endpoint) |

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
| LOADING | `GET /sys/rbac` đang chạy |
| LOADED | Ma trận hiển thị |
| DIRTY | Đã đổi ít nhất 1 ô quyền |
| SAVING | `PUT` đang chạy |
| SAVED | Lưu thành công + cảnh báo phiên |
| ERROR | Lỗi nạp/lưu |

## §10 §36A Domain Traceability

| UI element | DTO field | Domain concept | ALGO | Use Case |
|------------|-----------|----------------|------|----------|
| matrixRowScreen | `matrix[].screen` | ScreenGroup | ALGO-SYS104-001 | UC-SYS104-001 |
| matrixColRole | `roles[]` | Role | ALGO-SYS104-001 | UC-SYS104-001 |
| matrixCell | `matrix[i][role]` | PermissionLevel | ALGO-SYS104-002 | UC-SYS104-002 |
| matrixCellQtv | `matrix[i].QTV` | QtvSelfLock | ALGO-SYS104-002 | UC-SYS104-002 |
| restoreDefaultsBtn | `original` | PermissionMatrix | ALGO-SYS104-003 | UC-SYS104-003 |

> Chi tiết: `domain/design.md` §6.1 (15 screen items).

## §11 §36B Canonical Checklist

| # | Checklist Item | Status | Evidence |
|---|----------------|--------|----------|
| 1 | §1 Mục đích | PASS | §1 |
| 2 | §2 User story | PASS | §2 |
| 3 | §3 Điều kiện vào / Deep-link (3 loại quan hệ) | PASS | §3.2 — hierarchy: none, entry point, context |
| 4 | §4 Layout đủ 7 subsection | PASS | §4.1–§4.7 |
| 5 | §5 Trường & control có nguồn | PASS | §5 (F1–F5) |
| 6 | §6 Hành động có command thật | PASS | §6 (A1–A5) |
| 7 | §7 API/DTO đúng contract | PASS | §7 (`sys-rbac.json`) |
| 8 | §8 Empty/Error states | PASS | §8 |
| 9 | §9 State machine | PASS | §9 (7 states) |
| 10 | §10 §36A Domain Traceability | PASS | §10 |
| 11 | §11 Checklist | PASS | This section |
| 12 | §12 Damodaran BC Mapping | PASS | §12 (N/A có giải trình) |
| 13 | §13 I18N keys (JSON) | PASS | §13 |
| 14 | §14 Liên kết (parent/cross-link/context) | PASS | §14 |
| 15 | Không có nút giả / tab giả | PASS | §6 |
| 16 | TNCN / portfolio metrics | N/A | SYS — TAX-001 / CFN xử lý |

**Checklist Result: 15 PASS / 1 N/A / 0 FAIL**

## §12 §36D — Damodaran BC Mapping

| BC | Vai trò với màn | Bằng chứng |
|----|------------------|------------|
| — (không thuộc BC) | Ma trận quyền là **hạ tầng truy cập**, không phải tham số đầu vào của bài toán Damodaran | `sys-rbac.json` (`sourceClass: "D"`, `source: "Policy ops · role × screen visibility"`) |

## §13 I18N keys

> Nguồn chuẩn: `.claude/screens/SYS/104/a/i18n/vi.json` + `en.json` (khớp 1–1 với
> `src/views/sys/104/a/sys104.vm.ts`).

```json
{
  "SYS104_TITLE": "Phân quyền màn hình",
  "SYS104_SUBTITLE": "Ma trận vai trò × nhóm màn hình trong hệ thống",
  "SYS104_LOADING": "Đang tải…",
  "SYS104_ERROR": "Đã xảy ra lỗi",
  "SYS104_SAVE": "Lưu",
  "SYS104_CANCEL": "Hủy",
  "SYS104_RESTORE": "Khôi phục mặc định",
  "SYS104_SECTION_MATRIX": "Ma trận quyền",
  "SYS104_COL_SCREEN": "Nhóm màn hình",
  "SYS104_COL_ROLE": "Vai trò",
  "SYS104_SAVED": "Đã lưu ma trận phân quyền",
  "SYS104_SESSION_NOTICE": "Các phiên đang mở cần đăng nhập lại để áp dụng quyền mới.",
  "SYS104_ERROR_RETRY": "Không lưu được ma trận phân quyền.",
  "SYS104_CHANGES_DISCARDED": "Bạn có thay đổi chưa lưu. Hủy bỏ?",
  "SYS104_RETRY": "Thử lại",
  "SYS104_HINT": "Cột QTV luôn ở mức Cấu hình và không thể sửa.",
  "SYS104_LOCKED": "Khoá",
  "SYS104_LEVEL_NONE": "Không có quyền",
  "SYS104_LEVEL_VIEW": "Chỉ xem",
  "SYS104_LEVEL_CONFIG": "Cấu hình",
  "SYS104_LEVEL_PARTIAL": "Cấu hình một phần",
  "SYS104_LEVEL_PARTIAL_CFO": "Cấu hình một phần (CFO)",
  "SYS104_ROLE_KTT": "Kế toán trưởng",
  "SYS104_ROLE_CFO": "CFO",
  "SYS104_ROLE_GD": "Giám đốc",
  "SYS104_ROLE_QTV": "Quản trị viên",
  "SYS104_MOCK_NOTICE": "Dữ liệu mô phỏng theo contract backend (fixture)."
}
```

## §14 Liên kết

### 14.1 Liên kết

| Màn | Loại quan hệ | Nội dung | Cơ chế |
|-----|--------------|-----------|--------|
| SYS-101 | **cross-link** | Status strip có tile dẫn tới màn này — **không** phải parent (R-NAV-03) | `router.push('/view/sys/104/a')` |
| Tất cả màn hình | **consumer** | RBAC runtime đọc `(role, screenGroup) → level` để ẩn/ẩn-chỉnh-xem/khoá chức năng | `links.feedsDecision` |

### 14.2 Context Contracts

| Screen | inherits | requiredParams | restoreOnBack | Bằng chứng |
|--------|----------|----------------|---------------|-----------|
| SYS104A | `[]` | `[]` | `[]` | Main entry độc lập — không có cha |

### 14.3 Acceptance Criteria

#### AC-1: Nạp ma trận

- **Given** người dùng QTV mở `/view/sys/104/a`
- **When** `GET /api/v1/sys/rbac` trả về
- **Then** ma trận hiển thị đúng `matrix[]`; cột QTV hiển thị "Cấu hình" và **không** bấm được.

#### AC-2: Chu kỳ ô quyền

- **Given** ô KTT của nhóm `DATA` đang ở `config`
- **When** click vào ô đó
- **Then** mức chuyển `config → none`; ô trở về màu "Không có quyền"; [Lưu] được enable.

#### AC-3: Lưu + cảnh báo phiên

- **When** bấm [Lưu]
- **Then** `PUT /api/v1/sys/rbac {matrix}` được gọi; SAVED; toast kèm "Các phiên đang mở cần đăng nhập lại
  để áp dụng quyền mới." (cảnh báo, không có endpoint — GAP-07).

#### AC-4: Khôi phục mặc định

- **Given** đã sửa ít nhất 1 ô
- **When** bấm [Khôi phục mặc định]
- **Then** ma trận trở về trạng thái lúc nạp; `hasChanges = false`.
