# SYS-104 — Phân quyền màn hình (Screen Permissions)

|                 |                                          |
|-----------------|------------------------------------------|
| **Loại**        | Setting Matrix                           |
| **Phân hệ**     | SYS (Settings)                           |
| **Parent**      | SYS-101                                  |
| **Menu**        | Cài đặt → Phân quyền                      |
| **Persona chính** | Quản trị viên (QTV)                    |
| **Priority**    | P0 (MVP)                                 |
| **Độ chín**     | A                                        |
| **Screen Type** | S3 Setting Matrix                        |
| **Pattern**     | FB-15 Configuration Workspace (SDL-A/T2, permission matrix role × screen) |
| **Bounded Context** | Settings (Supporting — Generic)      |
| **Damodaran BC** | BC-1 (System Setup)                    |

---

## §1 Mục đích

Ma trận vai trò × màn hình (Xem / Cấu hình) cho HOME, CFO-*, FORM, CF, APAR, DATA, SET-*. Áp dụng RBAC — thay đổi permission invalidate session cache (tất cả phiên phải đăng nhập lại).

## §2 User story

> Là **QTV**, tôi muốn **GD chỉ xem HOME và CFO, không vào SET**, để **bảo mật cấu hình hệ thống**.

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực (đã đăng nhập) với quyền QTV/KTT.
- Truy cập từ SYS-101 (Menu → Phân quyền) hoặc deep-link.

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Deep-link** | `/settings/permissions` → SYS-104 |
| **Ngữ cảnh** | Parent = SYS-101 (Settings Hub) |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp | Cơ chế |
|----|-----------|----------|--------|
| SYS-101 | Menu → Phân quyền | SYS-104 | `router.push('/settings/permissions')` |
| Deep-link | `/settings/permissions` | SYS-104 | `router.push('/settings/permissions')` |
| SYS-104 | Click [Lưu] | — | `PUT /settings/sys/permissions` (UC-SYS104-002) |
| SYS-104 | Click [Hủy] | — | Khôi dữ liệu về lần tải cuối |
| SYS-104 | Click [Khôi phục mặc định] | — | `restoreDefaultMatrix()` (UC-SYS104-003) |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).
> **Business Pattern:** FB-15 Configuration Workspace — Z-CMD ([Lưu]/[Hủy]/[Khôi phục mặc định]), Z-WORK (ma trận quyền: các dòng màn hình × cột vai trò, ô tri-state ✗/○/●, cột QTV khóa), Z-ACTION (hint + lệnh). Không tab.

### 4.1 Pattern Decision

**Pattern:** FB-15 Configuration Workspace (SDL-A/T2). Z-CMD chứa lệnh [Lưu]/[Hủy]/[Khôi phục mặc định]; Z-WORK chứa bảng ma trận quyền (rows = màn hình, columns = vai trò, ô tri-state); Z-ACTION chứa hint + lệnh dưới bảng.

**Phù hợp vì:** Task = cấu hình ma trận quyền theo từng màn hình và từng vai trò → bảng ma trận trong Z-WORK, mỗi ô là một permission cell độc lập, Z-CMD cố định [Lưu]/[Hủy]/[Khôi phục] áp dụng toàn bộ ma trận.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | Primitive | SDL Rule |
|------|--------------|---------|-----------|----------|
| Z-CMD | Top | Title + [Lưu] [Hủy] [Khôi phục mặc định] | FP-06, FP-07 | R06, R19-R24 |
| Z-WORK | Center | Bảng ma trận quyền: dòng màn hình (HOME, CFO-*, FORM, CF, APAR, DATA, SET-*) × cột vai trò (KTT, CFO, GD, QTV), ô tri-state ✗/○/●, cột QTV khóa | FP-01, FP-02 | R07 |
| Z-ACTION | Bottom | Hint + [Lưu] [Hủy] [Khôi phục mặc định] | FP-06 | R19-R24 |

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / T2 — FB-15 Configuration Workspace)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ "Ma trận phân quyền"                                               [Khôi phục mặc định] │
│                                                                 [Lưu]  [Hủy]       │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                               │
│            │ KTT  │ CFO  │ GD   │ QTV 🔒 (locked, BR-SYS104-01)            │
│ ───────────┼──────┼──────┼──────┼─────────────────────────────────────────│
│ HOME       │  ●   │  ●   │  ○   │  ● 🔒                                     │
│ CFO-*      │  ●   │  ●   │  ○   │  ● 🔒                                     │
│ FORM       │  ●   │  ○   │  ✗   │  ● 🔒                                     │
│ CF         │  ●   │  ●   │  ✗   │  ● 🔒                                     │
│ APAR       │  ●   │  ●   │  ✗   │  ● 🔒                                     │
│ DATA       │  ●   │  ✗   │  ✗   │  ● 🔒  (BR-SYS104-03 GD read-only)      │
│ SET-*      │  ●   │  ✗   │  ✗   │  ● 🔒  (BR-SYS104-03 GD read-only)      │
│                                                                               │
└─ Z-ACTION ─────────────────────────────────────────────────────────────────────┘
│ ⚠ Khôi phục mặc định sẽ yêu cầu tất cả đăng nhập lại (BR-SYS104-02)          │
│                                              [Lưu]  [Hủy]  [Khôi phục mặc định] │
│                          ✓ Đã lưu ma trận phân quyền (SAVED)                    │
│                          ⚠ Đã xảy ra lỗi — [Thử lại] (ERROR)                   │
└─────────────────────────────────────────────────────────────────────────────────┘
*Legend: ● Cấu hình (EDIT) · ○ Xem (VIEW) · ✗ Không (NONE) · 🔒 QTV locked (BR-SYS104-01)*
```

**Behavior annotations:**
- Mỗi ô matrixCell là một permission level (NONE/VIEW/EDIT); click cycle NONE→VIEW→EDIT→NONE (BR-SYS104-04).
- Cột QTV khóa luôn EDIT (BR-SYS104-01).
- Thay đổi bất kỳ ô → đánh dấu ma trận dirty → enable [Lưu].
- [Lưu] → `PUT /settings/sys/permissions { permissions[] }`; screenState LOADED → SAVING → SAVED/ERROR; invalidate session cache (BR-SYS104-02).
- [Hủy] → khôi dữ liệu về lần tải cuối.
- [Khôi phục mặc định] → reset matrix về factory default; hiển thị warning session invalidation (BR-SYS104-02).

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| pageTitle | Z-CMD | title | ✓ | S | always |
| saveBtn | Z-CMD / Z-ACTION | [PRI] | ✓ | S | LOADED + ma trận dirty |
| cancelBtn | Z-CMD / Z-ACTION | [DES] | — | S | LOADED + ma trận dirty |
| restoreBtn | Z-CMD / Z-ACTION | [DES] | ✓ | S | LOADED |
| matrixTable | Z-WORK | table | ✓ | XL | always |
| matrixRoleHeader | Z-WORK | table-header | ✓ | S | always |
| matrixScreenRow | Z-WORK | table-row | ✓ | M | per screen |
| matrixScreenLabel | Z-WORK | display | ✓ | S | per screen row |
| matrixCell | Z-WORK | toggle[tri-state] | ✓ | S | per cell |
| qtvCellLocked | Z-WORK | status | — | S | cột QTV (locked) |
| restoreWarning | Z-WORK | status | — | M | khi hiển thị restore |
| actionHint | Z-ACTION | hint | — | S | always |
| loadingState | Z-WORK | skeleton | — | XL | LOADING |
| savedIndicator | Z-AUX | feedback | — | S | SAVED |
| errorState | Z-AUX | feedback | — | S | ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| saveBtn | click | save permission matrix | UC-SYS104-002 (savePermissionMatrix) | SAVING → SAVED/ERROR | SYS104_SAVED / SYS104_ERROR_RETRY |
| cancelBtn | click | discard changes | — | LOADED (khôi dữ liệu) | SYS104_CHANGES_DISCARDED |
| restoreBtn | click | restore factory defaults | UC-SYS104-003 (restoreDefaultMatrix) | RESTORING → LOADED | SYS104_RESTORE_WARNING |
| matrixCell | click | cycle permission level | UC-SYS104-002 | LOADED (dirty) | — |
| loadData | mount | load permission matrix | UC-SYS104-001 | INITIAL → LOADING → LOADED | SYS104_LOADING |
| toast → dismiss | timeout | hide toast | — | LOADED | — |

---

## §5 Trường & control

| Mã | Label VN | Kiểu | BB | Nguồn / Ghi chú |
|----|----------|------|:--:|-----------------|
| `matrixCell` | Quyền (NONE/VIEW/EDIT) | Toggle tri-state | | ScreenPermissionVO.permissions[role] (PermissionLevelVO) |
| `matrixScreenLabel` | Tên màn hình | Display | | ScreenPermissionVO.screenName |
| `matrixRoleHeader` | Vai trò | Table header | | RoleVO (KTT/CFO/GD/QTV) |
| `qtvCellLocked` | QTV locked | Status | | BR-SYS104-01 (QTV luôn EDIT) |

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|------------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| saveBtn | Lưu | PRI | Click [Lưu] | UC-SYS104-002 | permissions[] | BR-SYS104-01 (QTV luôn EDIT) | `PUT /settings/sys/permissions`; invalidate session cache | Toast "Đã lưu ma trận" | Error toast | SAVING → SAVED/ERROR | SYS104_SAVE |
| cancelBtn | Hủy | DES | Click [Hủy] | — | — | — | Khôi dữ liệu về lần tải cuối | LOADED | — | LOADED | SYS104_CANCEL |
| restoreBtn | Khôi phục mặc định | DES | Click [Khôi phục] | UC-SYS104-003 | — | — | Reset matrix về factory default | RESTORING → LOADED | — | RESTORING → LOADED | SYS104_RESTORE |
| matrixCell | Thay đổi quyền | INPUT | Click ô | UC-SYS104-002 | screenId, role, level | BR-SYS104-04 (cycle NONE→VIEW→EDIT→NONE) | Đánh dấu ma trận dirty | — | — | LOADED (dirty) | SYS104_PERMISSION |
| loadData | Tải dữ liệu | — | Screen mount | UC-SYS104-001 | — | — | `GET /settings/sys/permissions` (mock) | LOADED | ERROR | INITIAL → LOADING → LOADED | SYS104_LOADING |

---

## §7 API / dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §4 VOs/Entity + §8 Domain Service + ALGO-SYS104-001/002/003.

### 7.1 Request DTO

```typescript
interface UpdatePermissionMatrixRequest {
    permissions: Array<{
        screenId: string;
        role: 'KTT' | 'CFO' | 'GD' | 'QTV';
        level: 'NONE' | 'VIEW' | 'EDIT';
    }>;
}

interface PermissionMatrixQuery {}
```

### 7.2 Result DTO

```typescript
interface PermissionMatrixDTO {
    configId: string;
    roles: ('KTT' | 'CFO' | 'GD' | 'QTV')[];
    screens: Array<{
        screenId: string;
        screenName: string;
        permissions: Record<'KTT' | 'CFO' | 'GD' | 'QTV', 'NONE' | 'VIEW' | 'EDIT'>;
    }>;
    defaultMatrix: boolean;
    updatedAt: string;
    updatedBy: string;
}

interface ScreenPermissionVO {
    screenId: string;
    screenName: string;
    permissions: Record<'KTT' | 'CFO' | 'GD' | 'QTV', 'NONE' | 'VIEW' | 'EDIT'>;
}

interface PermissionMatrixVO {
    roles: ('KTT' | 'CFO' | 'GD' | 'QTV')[];
    screens: ScreenPermissionVO[];
    defaultMatrix: boolean;
    updatedAt: string;
}
```

### 7.3 Enums

| Enum | Values |
|------|--------|
| `RoleVO` | `KTT`, `CFO`, `GD`, `QTV` |
| `PermissionLevelVO` | `NONE`, `VIEW`, `EDIT` |

---

## §8 Empty / Error States

| State | Copy VN |
|-------|---------|
| **INITIAL** | Trang tải, ma trận chưa được fetch |
| **LOADING** | "Đang tải..." — đang lấy ma trận |
| **LOADED** | Bảng ma trận quyền hiển thị |
| **DIRTY** | User thay đổi ít nhất 1 ô, [Lưu] enable |
| **SAVING** | [Lưu] disable + loading indicator |
| **SAVED** | "Đã lưu ma trận phân quyền" (SYS104_SAVED), quay LOADED |
| **RESTORING** | Đang khôi phục mặc định |
| **ERROR** | "Đã xảy ra lỗi khi lưu — [Thử lại]" (SYS104_ERROR_RETRY) |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount / loadData()
    LOADING --> LOADED: permission matrix nhận OK
    LOADING --> ERROR: API failure
    LOADED --> LOADED: matrix cell thay đổi (đánh dấu dirty)
    LOADED --> DIRTY: matrix cell thay đổi
    DIRTY --> SAVING: click [Lưu]
    SAVING --> SAVED: API trả OK
    SAVING --> ERROR: API lỗi
    SAVED --> LOADED: toast tắt (3s)
    ERROR --> LOADING: click [Thử lại] / loadData lại
    DIRTY --> LOADED: click [Hủy] (khôi dữ liệu)
    LOADED --> RESTORING: click [Khôi phục mặc định]
    RESTORING --> LOADED: reset thành công
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Page loaded, matrix not yet fetched.
- `LOADING`: GET matrix in-flight.
- `LOADED`: Matrix displayed.
- `DIRTY`: User changed a cell, save available.
- `SAVING`: PUT matrix in-flight.
- `SAVED`: Save confirmed.
- `RESTORING`: Restore to defaults in progress.
- `ERROR`: Save or load error.

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.** Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability. §10 chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `./domain/design.md` §6.1 Screen Item Traceability (canonical, 18 items, PASS ≥10).

**§10 items traced (từ UI thực tế của SYS-104a):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|-------------|------|----------------|-----------|------|----------|----------|
| 1 | headerTitle | DISPLAY | Page title - Phân quyền màn hình | — | — | Static | LOADED |
| 2 | matrixTable | TABLE | PermissionMatrixVO — ma trận quyền | PermissionMatrixDTO | UC-SYS104-001 | LOADING/LOADED | — |
| 3 | matrixScreenRow | TABLE-ROW | ScreenPermissionVO — dòng màn hình | ScreenPermission.screenId | UC-SYS104-001 | LOADED | — |
| 4 | matrixScreenLabel | DISPLAY | ScreenPermissionVO.screenName | ScreenPermission.screenName | UC-SYS104-001 | LOADED | — |
| 5 | matrixRoleHeader | TABLE-HEADER | RoleVO — cột vai trò | PermissionMatrixDTO.roles | UC-SYS104-001 | LOADED | — |
| 6 | matrixCell | TOGGLE | PermissionLevelVO — ô quyền | ScreenPermission.permissions[role] | UC-SYS104-002 | LOADED | Click → cycle NONE/VIEW/EDIT |
| 7 | matrixCellNone | STATUS | PermissionLevelVO.NOTHING — ✗ | permissions[role]='NONE' | UC-SYS104-002 | LOADED | — (symbol ✗) |
| 8 | matrixCellView | STATUS | PermissionLevelVO.VIEW — ○ | permissions[role]='VIEW' | UC-SYS104-002 | LOADED | — (symbol ○) |
| 9 | matrixCellEdit | STATUS | PermissionLevelVO.EDIT — ● | permissions[role]='EDIT' | UC-SYS104-002 | LOADED | — (symbol ●) |
| 10 | qtvCellLocked | STATUS | QTV invariant — QTV always EDIT | — | UC-SYS104-002 | LOADED | — (locked indicator) |
| 11 | defaultMatrixBadge | BADGE | FactoryDefaultVO — badge factory default | PermissionMatrixDTO.defaultMatrix | UC-SYS104-001 | LOADED | — |
| 12 | saveBtn | COMMAND | SavePermissionMatrix command — lưu | — | UC-SYS104-002 | DIRTY | Click → save |
| 13 | cancelBtn | COMMAND | DiscardChanges command — hủy | — | UC-SYS104-002 | DIRTY | Click → discard |
| 14 | restoreBtn | COMMAND | RestoreDefaultMatrix command — khôi phục mặc định | — | UC-SYS104-003 | LOADED | Click → restore |
| 15 | restoreWarning | STATUS | SessionInvalidationWarningVO — warning before restore | — | UC-SYS104-003 | LOADED | — |
| 16 | loadingState | FEEDBACK | Loading skeleton for matrix | — | UC-SYS104-001 | LOADING | — |
| 17 | savedIndicator | FEEDBACK | Saved confirmation | — | UC-SYS104-002 | SAVED | — |
| 18 | errorState | FEEDBACK | ErrorMessageVO — lỗi | — | UC-SYS104-002 | ERROR | — + retry |

**Total: 18 items. Status: PASS (≥10).**

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|-----------|--------|----------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 18 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-SYS104-001/002/003 |
| 4 | §4 SDL Pattern Decision (FB-15 + SDL-A/T2) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-WORK / Z-ACTION) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1 / §7.2 / §7.3 |
| 10 | State Machine present (≥3 states: INITIAL/LOADING/LOADED/ERROR) | PASS | §9: 8 states |
| 11 | §36D Damodaran / Regulatory BC Mapping | PASS | §12 |
| 12 | I18N keys ≥15 with screen prefix SYS104_ | PASS | §13: 22 keys vi/en parity |
| 13 | §14 Links (hierarchy + cross-link + context contract) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |

---

## §12 §36D — Damodaran BC Mapping

SYS-104 thuộc Bounded Context **Settings (Supporting — Generic)**, sub-domain **Role-Based Access Control (RBAC)**, mapping **BC-1 (System Setup)**.

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item | Ghi chú |
|----|----------------|------------------|------------------|-------------|---------|
| BC-1 (System Setup) | Permission matrix (Screen × Role) | — | domain/design.md §3, §9 | matrixTable (#2) | Screen entity rows định nghĩa quyền theo màn hình |
| BC-1 (System Setup) | Role headers (KTT/CFO/GD/QTV) | — | domain/design.md §3 | matrixRoleHeader (#5) | RoleVO columns |
| BC-1 (System Setup) | Permission levels (NONE/VIEW/EDIT) | — | domain/design.md §3 | matrixCell (#6-#9) | PermissionLevelVO tri-state |
| Internal policy | QTV always EDIT (locked) | BR-SYS104-01 | domain/design.md §6 | qtvCellLocked (#10) | QTV luôn EDIT, không thể thu hẹp (CRITICAL) |
| Internal policy | Session invalidation on change | BR-SYS104-02 | domain/design.md §6 | saveBtn (#12) | Thay đổi quyền → invalidate session cache (CRITICAL) |

**Status: PASS** — BC-1 (System Setup) mapping hợp lệ, không invent. Các citation pháp luật (NĐ 17/2022/NĐ-CP, Thông tư 13/2023/TT-BTC) trong SPEC cũ chưa xác minh → không vét cắt vào SPEC canonical, để pending step-5.

---

## §13 I18N keys

> **Namespace:** Singleton group `SYS/104` (chỉ có variant a) → prefix theo hard rule `{MODULE}{NNN}_` = `SYS104_`. Validator extract variant từ path `SYS/104/a/SPEC.md`.
>
> **Parity:** vi/en = 22/22, không key trùng.

```json
{
  "SYS104_TITLE": "SYS-104 — Phân quyền màn hình",
  "SYS104_LOADING": "Đang tải...",
  "SYS104_ERROR": "Đã xảy ra lỗi",
  "SYS104_NO_DATA": "Không có dữ liệu",
  "SYS104_SAVE": "Lưu",
  "SYS104_CANCEL": "Hủy",
  "SYS104_RESTORE": "Khôi phục mặc định",
  "SYS104_PERMISSION": "Quyền",
  "SYS104_ROLE_KTT": "Kế toán trưởng",
  "SYS104_ROLE_CFO": "CFO",
  "SYS104_ROLE_GD": "Giám đốc",
  "SYS104_ROLE_QTV": "Quản trị viên",
  "SYS104_LEVEL_NONE": "Không",
  "SYS104_LEVEL_VIEW": "Xem",
  "SYS104_LEVEL_EDIT": "Cấu hình",
  "SYS104_QTV_LOCKED": "Không thể thu hẹp quyền QTV",
  "SYS104_SAVED": "Đã lưu ma trận phân quyền",
  "SYS104_ERROR_RETRY": "Đã xảy ra lỗi khi lưu. [Thử lại]",
  "SYS104_RESTORE_WARNING": "Khôi phục mặc định sẽ yêu cầu tất cả đăng nhập lại",
  "SYS104_CHANGES_SAVED": "Các thay đổi đã được lưu",
  "SYS104_CHANGES_DISCARDED": "Đã hủy các thay đổi",
  "SYS104_RETRY": "Thử lại"
}
```

**§13 total: 22 keys. Format: `SYS104_N`. vi/en parity: OK (22/22). Status: PASS.**

---

## §14 Liên kết

- **Parent**: [SYS-101](../101/a/SPEC.md) — Settings Hub
- **Siblings**: [SYS-102](../102/a/SPEC.md) — Thuế suất mô hình · [SYS-103](../103/a/SPEC.md) — Ngân hàng · [SYS-105](../105/a/SPEC.md) — Kỳ phân tích · [SYS-106](../106/a/SPEC.md) — Locale Settings · [SYS-107](../107/a/SPEC.md) — Ngôn ngữ & định dạng
- **Domain**: [./domain/design.md](./domain/design.md) — Settings BC, §6.1 Screen Item Traceability (18 items), UC-SYS104-001..005, ALGO-SYS104-001..005
- **Entity**: [./entity/design.md](./entity/design.md)
- **API**: GET /settings/sys/permissions, PUT /settings/sys/permissions
- **RBAC rules source**: `general/00-nguyen-tac-chung.md` §4 — **link pending:** file không tồn tại trong repo; nội dung RBAC factory rules đã mirror vào domain design.md §5.1 + §9.
- **Consumer**: Tất cả màn hình — RBAC applied at runtime qua UC-SYS104-004 hasPermission (deny → 403).

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---------------|-----------|------------------|
| All screens | Downstream consumer | RBAC applied at runtime via hasPermission (deny → 403) |

### 14.2 Acceptance Criteria

#### AC-1: Load permission matrix

```
Given: QTV open SYS-104
When:  GET /settings/sys/permissions succeed
Then:  Bảng ma trận hiển thị 7 màn hình × 4 vai trò; ô tri-state ✗/○/●; cột QTV khóa
And:   screenState = LOADED
```

#### AC-2: Save permission matrix

```
Given: User thay đổi ít nhất 1 ô, click [Lưu]
When:  PUT /settings/sys/permissions success
Then:  Toast "Đã lưu ma trận phân quyền"; session cache invalidate (tất cả phiên đăng nhập lại)
And:   screenState LOADED → SAVING → SAVED → LOADED; isDirty = false
```

#### AC-3: QTV invariant

```
Given: Cột QTV
When:  User click ô QTV
Then:  Ô QTV không thay đổi (luôn EDIT), hiển thị lock icon (BR-SYS104-01)
```
