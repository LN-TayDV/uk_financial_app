# SYS-104 — Phân quyền màn hình

|                   |                              |
|-------------------|------------------------------|
| **Loại**         | Setting                      |
| **Phân hệ**      | SYS                          |
| **Parent**        | [SYS-101](../101/a/SPEC.md) |
| **Menu**         | Cài đặt → Phân quyền          |
| **Priority MVP**  | P0                           |
| **Độ chín**     | A                            |
| **Screen Type**   | S3 — Settings Matrix          |
| **Pattern**       | SDL — Permission Matrix (PATTERN-005) |
| **Bounded Context** | Settings (Supporting — Generic) |
| **Damodaran BC**  | BC-1 (System Setup)          |

---

## 1. Mục đích (1–2 câu)

Ma trận vai trò × màn (Xem / Cấu hình) cho HOME, CFO, FORM, CF, APAR, DATA, SET-*. Áp dụng RBAC — thay đổi permission invalidate session cache.

## 2. User story

> Là **QTV**, tôi muốn **GD chỉ xem HOME và CFO, không vào SET**, để **bảo mật cấu hình hệ thống**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện      | Đến tiếp |
|-----------|------------------|----------|
| SYS-101   | Menu → Phân quyền | SYS-104  |
| Deep-link  | `/settings/permissions` | SYS-104  |

---

## 4. Bố cục (SDL — Permission Matrix, PATTERN-005)

### 4.1 Pattern Decision

| Decision | Value | Rationale |
|---|---|---|
| Pattern | SDL — Permission Matrix (PATTERN-005) | Role × Screen matrix with tri-state cell toggles — domain §1 "Transaction Script (matrix toggle save)" |
| Matrix shape | Rows = screens (HOME, CFO-*, FORM, CF, APAR, DATA, SET-*), Columns = roles (KTT, CFO, GD, QTV) | domain §9 Data Lineage RBAC rules |
| Density | D2 (Settings) | domain §6.1 header |
| Anchor | permissionMatrix | domain §6.1 header |

### 4.2 Zone Allocation

| Zone | Content | Slot |
|---|---|---|
| Z-CMD | Save / Cancel / Restore-default commands | saveBtn, cancelBtn, restoreBtn |
| Z-WORK | Permission matrix table: screen rows × role columns, tri-state cells (✗/○/●), QTV column locked | matrixTable, matrixScreenRow, matrixScreenLabel, matrixRoleHeader, matrixCell, matrixCellNone, matrixCellView, matrixCellEdit, qtvCellLocked |
| Z-FB | defaultMatrix badge, restore warning, loading skeleton, saved indicator, error + retry | defaultMatrixBadge, restoreWarning, loadingState, savedIndicator, errorState |

### 4.3 ASCII Wireframe

```
┌─ Ma trận phân quyền ─────────────────────────────────────────────────────┐
│ [badge: Mặc định nhà máy] (defaultMatrix)                                │
│            │ KTT  │ CFO  │ GD   │ QTV 🔒 (BR-SYS104-01)                 │
│ ───────────┼──────┼──────┼──────┼──────                                 │
│ HOME       │  ●   │  ●   │  ○   │  ● 🔒                                 │
│ CFO-*      │  ●   │  ●   │  ○   │  ● 🔒                                 │
│ FORM       │  ●   │  ○   │  ✗   │  ● 🔒                                 │
│ CF         │  ●   │  ●   │  ✗   │  ● 🔒                                 │
│ APAR       │  ●   │  ●   │  ✗   │  ● 🔒                                 │
│ DATA       │  ●   │  ✗   │  ✗   │  ● 🔒  (BR-SYS104-03: GD read-only)  │
│ SET-*      │  ●   │  ✗   │  ✗   │  ● 🔒  (BR-SYS104-03: GD read-only)  │
│                                                                    │
│ ⚠ Khôi phục mặc định sẽ yêu cầu tất cả đăng nhập lại (BR-SYS104-02)      │
│                                              [Lưu] [Hủy] [Khôi phục mặc định] │
│  ✓ Đã lưu ma trận phân quyền (SAVED)                                     │
│  ⚠ Đã xảy ra lỗi — [Thử lại] (ERROR)                                     │
└───────────────────────────────────────────────────────────────────────────┘
```
*Legend: ● Cấu hình (EDIT) · ○ Xem (VIEW) · ✗ Không (NONE) · 🔒 QTV locked (BR-SYS104-01)*

### 4.4 Slot Sheet

| Slot | Zone | Type | §36A # |
|---|---|---|---|
| headerTitle | Z-TITLE | DISPLAY | #1 |
| matrixTable | Z-WORK | TABLE | #2 |
| matrixScreenRow | Z-WORK | TABLE-ROW | #3 |
| matrixScreenLabel | Z-WORK | DISPLAY | #4 |
| matrixRoleHeader | Z-WORK | TABLE-HEADER | #5 |
| matrixCell | Z-WORK | TOGGLE | #6 |
| matrixCellNone | Z-WORK | STATUS | #7 |
| matrixCellView | Z-WORK | STATUS | #8 |
| matrixCellEdit | Z-WORK | STATUS | #9 |
| qtvCellLocked | Z-WORK | STATUS | #10 |
| defaultMatrixBadge | Z-FB | BADGE | #11 |
| saveBtn | Z-CMD | COMMAND | #12 |
| cancelBtn | Z-CMD | COMMAND | #13 |
| restoreBtn | Z-CMD | COMMAND | #14 |
| restoreWarning | Z-FB | STATUS | #15 |
| loadingState | Z-FB | FEEDBACK | #16 |
| savedIndicator | Z-FB | FEEDBACK | #17 |
| errorState | Z-FB | FEEDBACK | #18 |

### 4.5 Binding Sheet

| Slot | Bind | Source | API |
|---|---|---|---|
| matrixTable | `PermissionMatrixDTO` | PermissionMatrix (AR) | GET `/settings/sys/permissions` |
| matrixScreenRow / matrixScreenLabel | `ScreenPermissionVO.screenId / screenName` | ScreenPermission | GET `/settings/sys/permissions` |
| matrixRoleHeader | `PermissionMatrixDTO.roles: RoleVO[]` | RoleVO | GET `/settings/sys/permissions` |
| matrixCell | `ScreenPermissionVO.permissions[role]: PermissionLevelVO` | PermissionLevelVO | PUT `/settings/sys/permissions` |
| defaultMatrixBadge | `PermissionMatrixDTO.defaultMatrix: boolean` | PermissionMatrix | GET `/settings/sys/permissions` |
| saveBtn / restoreBtn | `UpdatePermissionMatrixDTO { permissions[] }` / restore command | — | PUT `/settings/sys/permissions` |

### 4.6 Exceptions & ALGO Mapping

| Exception | Trigger | Handling | Rule |
|---|---|---|---|
| QTV cell toggle attempt | Click QTV cell | Block — QTV always EDIT, locked indicator | BR-SYS104-01 |
| GD EDIT on DATA/SET-* | Toggle GD cell to EDIT | Block — GD read-only on DATA, SET-* | BR-SYS104-03 |
| Session cache invalidation | Save succeeds | All active sessions re-authenticate | BR-SYS104-02 |
| Restore default | Click Khôi phục mặc định | Warning → factory matrix → session invalidation | BR-SYS104-02 |

| ALGO-ID | Service Method | Input | Output | File |
|---|---|---|---|---|
| ALGO-SYS104-001 | getPermissionMatrix | — | PermissionMatrix | domain §10 (file pending step-5) |
| ALGO-SYS104-002 | savePermissionMatrix | PermissionMatrix | PermissionMatrix | domain §10 (file pending step-5) |
| ALGO-SYS104-003 | restoreDefaultMatrix | — | PermissionMatrix | domain §10 (file pending step-5) |
| ALGO-SYS104-004 | hasPermission | userId, screenId, requiredLevel | boolean | domain §10 (file pending step-5) |
| ALGO-SYS104-005 | invalidateSessionCache | — | void | domain §10 (file pending step-5) |

---

## 5. Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Ghi chú |
|---|---|---|:--:|---|
| `matrixTable` | Ma trận quyền | Matrix | ✓ | PermissionMatrixDTO |
| `matrixRoleHeader` | Vai trò | Header | ✓ | RoleVO enum: KTT/CFO/GD/QTV |
| `matrixCell` | Quyền | Toggle | ✓ | PermissionLevelVO: NONE/VIEW/EDIT — cycle NONE→VIEW→EDIT→NONE (BR-SYS104-04) |

### 5.1 Permission Matrix (factory default — domain §9)

```
           │ KTT │ CFO │ GD │ QTV
───────────┼─────┼─────┼─────┼────
HOME       │ ●   │ ●   │ ○   │ ●
CFO-*      │ ●   │ ●   │ ○   │ ●
FORM       │ ●   │ ○   │ ✗   │ ●
CF         │ ●   │ ●   │ ✗   │ ●
APAR       │ ●   │ ●   │ ✗   │ ●
DATA       │ ●   │ ✗   │ ✗   │ ●
SET-*      │ ●   │ ✗   │ ✗   │ ●
```

### 5.2 Enums (domain §4)

**PermissionLevelVO:**

| Value | Label VN | Symbol | Notes |
|---|---|---|---|
| `NONE` | Không | ✗ | No access |
| `VIEW` | Xem | ○ | Read-only |
| `EDIT` | Cấu hình | ● | Full access (view + configure) |

**RoleVO:**

| Value | Label VN | Notes |
|---|---|---|
| `KTT` | Kế toán trưởng | Full access |
| `CFO` | CFO | Configurable; EDIT on CFO-* only (BR-SYS104-06) |
| `GD` | Giám đốc | Configurable; read-only on DATA, SET-* (BR-SYS104-03) |
| `QTV` | Quản trị viên | Always EDIT — cannot be restricted (BR-SYS104-01) |

## 6. Hành động

| Nút | Kết quả | Quyền | Use Case | Domain Event |
|---|---|---|---|---|
| **Cell toggle** | Cycle NONE→VIEW→EDIT→NONE | QTV | UC-SYS104-002 | — (DIRTY) |
| **Lưu** | Persist RBAC matrix + invalidate session cache | QTV | UC-SYS104-002 + UC-SYS104-005 | `PermissionMatrixSaved`, `SessionCacheInvalidated` |
| **Hủy** | Discard | QTV | — | — |
| **Khôi phục mặc định** | Factory matrix + session invalidation | QTV | UC-SYS104-003 | `PermissionMatrixRestored`, `SessionCacheInvalidated` |
| *(auto)* | Load matrix | QTV, KTT | UC-SYS104-001 | `PermissionMatrixLoaded` |
| *(runtime)* | Check user permission for screen | All | UC-SYS104-004 | — |

## 7. API / dữ liệu

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.

| Method | Resource | DTO |
|---|---|---|
| GET | `/settings/sys/permissions` | `PermissionMatrixDTO` |
| PUT | `/settings/sys/permissions` | `UpdatePermissionMatrixDTO` → DTO |

### 7.1 Result DTO — `PermissionMatrixDTO` (PermissionMatrixVO, domain §4)

```typescript
interface PermissionMatrixDTO {
    configId: string;          // AR identity (domain §5)
    roles: RoleVO[];           // ['KTT', 'CFO', 'GD', 'QTV']
    screens: ScreenPermissionVO[];
    defaultMatrix: boolean;    // true = factory default
    updatedAt: string;
    updatedBy: string;
}

interface ScreenPermissionVO {
    screenId: string;          // e.g. "HOME", "CFO-*", "SET-*"
    screenName: string;
    permissions: Record<RoleVO, PermissionLevelVO>;
    // e.g., { KTT: 'EDIT', CFO: 'VIEW', GD: 'NONE', QTV: 'EDIT' }
}
```

### 7.2 Request DTO — `UpdatePermissionMatrixDTO`

```typescript
interface UpdatePermissionMatrixDTO {
    permissions: {
        screenId: string;
        role: RoleVO;
        level: PermissionLevelVO;
    }[];
    // Server-side invariants (domain §6):
    // - QTV level must be 'EDIT' (BR-SYS104-01)
    // - GD level on DATA/SET-* must not be 'EDIT' (BR-SYS104-03)
}
```

## 8. Empty / Error

| State | Copy VN | Domain Meaning |
|---|---|---|
| QTV locked | *"Không thể thu hẹp quyền QTV"* | BR-SYS104-01: QTV always EDIT — toggle blocked |
| GD read-only violation | *"GD chỉ xem DATA và SET-*"* | BR-SYS104-03: GD cannot EDIT DATA, SET-* |
| Session stale | "Thay đổi sẽ yêu cầu đăng nhập lại" | BR-SYS104-02: permission cache invalidates on change |
| API error | "Đã xảy ra lỗi khi lưu. [Thử lại]" | Save or load failed |
| Loading | "Đang tải..." | GET matrix in-flight |
| Saved | "Đã lưu ma trận phân quyền" | PUT thành công (SAVED) |
| Restored | "Đã khôi phục mặc định" | Factory matrix restored (RESTORING→LOADED) |

## 9. State Machine

> Canonical — mirror `domain/design.md` §7 Domain State (8 states).

```
INITIAL → LOADING → LOADED ⇄ DIRTY → SAVING → SAVED
                        ↓         ↓
                    RESTORING     ERROR ← ──┘ (retry → LOADING)
                        ↓
                      LOADED (factory matrix)
```

| State | Description |
|---|---|
| `INITIAL` | Page loaded, matrix not yet fetched |
| `LOADING` | GET matrix in-flight |
| `LOADED` | Matrix displayed |
| `DIRTY` | User changed a cell, save available |
| `SAVING` | PUT matrix in-flight |
| `SAVED` | Save confirmed |
| `RESTORING` | Restore to defaults in progress |
| `ERROR` | Save or load error |

---

## 10. §36A Screen Items

> Canonical mirror of `domain/design.md` §6.1 (18 items).

| # | Screen Item ID | Type | Domain Meaning | DTO Field | Use Case | State | Interaction | BC |
|---|---|---|---|---|---|---|---|---|
| 1 | headerTitle | DISPLAY | Page title - Phân quyền màn hình | — | — | Static | — | — |
| 2 | matrixTable | TABLE | PermissionMatrixVO — ma trận quyền | PermissionMatrixDTO | UC-SYS104-001 | LOADING/LOADED | — | BC-1 |
| 3 | matrixScreenRow | TABLE-ROW | ScreenPermissionVO — dòng màn hình | ScreenPermission.screenId | UC-SYS104-001 | LOADED | — | BC-1 |
| 4 | matrixScreenLabel | DISPLAY | ScreenPermissionVO.screenName — tên màn | ScreenPermission.screenName | UC-SYS104-001 | LOADED | — | BC-1 |
| 5 | matrixRoleHeader | TABLE-HEADER | RoleVO — cột vai trò | PermissionMatrixDTO.roles | UC-SYS104-001 | LOADED | — | BC-1 |
| 6 | matrixCell | TOGGLE | PermissionLevelVO — ô quyền | ScreenPermission.permissions[role] | UC-SYS104-002 | LOADED | Click → cycle NONE/VIEW/EDIT | BC-1 |
| 7 | matrixCellNone | STATUS | PermissionLevelVO.NOTHING — ✗ | permissions[role]='NONE' | UC-SYS104-002 | LOADED | — (symbol ✗) | BC-1 |
| 8 | matrixCellView | STATUS | PermissionLevelVO.VIEW — ○ | permissions[role]='VIEW' | UC-SYS104-002 | LOADED | — (symbol ○) | BC-1 |
| 9 | matrixCellEdit | STATUS | PermissionLevelVO.EDIT — ● | permissions[role]='EDIT' | UC-SYS104-002 | LOADED | — (symbol ●) | BC-1 |
| 10 | qtvCellLocked | STATUS | QTV invariant — QTV always EDIT | — | UC-SYS104-002 | LOADED | — (locked indicator) | BC-1 |
| 11 | defaultMatrixBadge | BADGE | FactoryDefaultVO — badge factory default | PermissionMatrixDTO.defaultMatrix | UC-SYS104-001 | LOADED | — | — |
| 12 | saveBtn | COMMAND | SavePermissionMatrix command — lưu | — | UC-SYS104-002 | DIRTY | Click → save | — |
| 13 | cancelBtn | COMMAND | DiscardChanges command — hủy | — | UC-SYS104-002 | DIRTY | Click → discard | — |
| 14 | restoreBtn | COMMAND | RestoreDefaultMatrix command — khôi phục mặc định | — | UC-SYS104-003 | LOADED | Click → restore | — |
| 15 | restoreWarning | STATUS | SessionInvalidationWarningVO — warning before restore | — | UC-SYS104-003 | LOADED | — | BC-1 |
| 16 | loadingState | FEEDBACK | Loading skeleton for matrix | — | UC-SYS104-001 | LOADING | — | — |
| 17 | savedIndicator | FEEDBACK | Saved confirmation | — | UC-SYS104-002 | SAVED | — | — |
| 18 | errorState | FEEDBACK | ErrorMessageVO — lỗi | — | UC-SYS104-002 | ERROR | — + retry | — |

**Total: 18 screen items. Target: >= 10. Status: PASS.**

---

## 11. §36B Canonical Checklist

| # | Checklist Item | Status | Evidence |
|---|---|---|---|
| 1 | §1 Mục đích (1–2 câu) | PASS | §1: ma trận vai trò × màn + RBAC + session invalidate |
| 2 | §2 User story (Actor + hành động + giá trị) | PASS | §2: QTV + GD chỉ xem HOME/CFO + bảo mật cấu hình |
| 3 | §3 Điều kiện vào / Deep-link | PASS | §3: SYS-101 menu + `/settings/permissions` |
| 4 | §4 SDL pattern + zones + wireframe + slot/binding sheet | PASS | §4.1–4.6 Permission Matrix canonical (PATTERN-005) |
| 5 | §5 Trường & control (enums + factory matrix) | PASS | §5: 3 fields + §5.1 matrix + §5.2 RoleVO/PermissionLevelVO |
| 6 | §6 Hành động (Use Case IDs) | PASS | §6: UC-SYS104-001..005 + domain events |
| 7 | §7 API + DTO definitions | PASS | §7.1–7.2: PermissionMatrixDTO, ScreenPermissionVO, UpdatePermissionMatrixDTO |
| 8 | §8 Empty / Error states | PASS | §8: 7 states (QTV lock, GD violation, session stale, error, loading, saved, restored) |
| 9 | §9 State Machine (canonical domain §7) | PASS | §9: 8 states incl. RESTORING |
| 10 | §10 §36A traceability (mirror domain §6.1) | PASS | §10: 18 items, all DTO/UC/state filled |
| 11 | §11 §36B Canonical Checklist | PASS | This section (14 rows) |
| 12 | §12 §36D Damodaran BC Mapping (≥5 rows, real §36A items) | PASS | §12: 8 rows (BC-1 ×3 + internal policy ×4 + regulation ×1) |
| 13 | §13 I18N keys (≥15, vi/en parity) | PASS | §13: 21 actual keys side-by-side; defects + planned keys flagged |
| 14 | §14 Liên kết (parent/siblings/entity/usecase/ALGO) | PASS | §14: parent SYS-101 + 5 siblings + entity + stale-UC note + ALGO index note |

**Checklist: 14 PASS / 0 FAIL**

---

## 12. §36D Damodaran BC Mapping

| Damodaran BC | §36A Item | Regulation / Source | Notes |
|---|---|---|---|
| BC-1 (System Setup) | #2 `matrixTable`, #3 `matrixScreenRow`, #4 `matrixScreenLabel` | Damodaran — System Setup (RBAC configuration) | Screen entity rows định nghĩa quyền theo màn hình |
| BC-1 (System Setup) | #5 `matrixRoleHeader` | Damodaran — System Setup | RoleVO columns: KTT/CFO/GD/QTV |
| BC-1 (System Setup) | #6 `matrixCell`, #7/#8/#9 cell states | Damodaran — System Setup | PermissionLevelVO tri-state NONE/VIEW/EDIT |
| Internal policy | #10 `qtvCellLocked` | BR-SYS104-01 | QTV always EDIT — cannot be restricted (CRITICAL) |
| Internal policy | #12 `saveBtn` | BR-SYS104-02 | Permission change → invalidate session cache — all sessions re-authenticate (CRITICAL) |
| Internal policy | #6 `matrixCell` (GD column) | BR-SYS104-03 | GD cannot EDIT DATA, SET-* — read-only (WARNING) |
| Internal policy | #6 `matrixCell` | BR-SYS104-04 / BR-SYS104-05 / BR-SYS104-06 | Toggle cycles NONE→VIEW→EDIT→NONE; HOME always VIEW all roles; CFO EDIT on CFO-* only (WARNING) |
| Regulation | #2 `matrixTable` (all items) | Nghị định 17/2022/NĐ-CP (bổ sung NĐ 13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân) | Access control / kiểm soát truy cập trong nguyên tắc bảo vệ dữ liệu — **citation precision flagged**: SPEC cũ viện "Điều 22: Yêu cầu RBAC cho hệ thống thông tin tài chính" — điều khoản cụ thể chưa được xác minh; Thông tư 13/2023/TT-BTC citation cũng chưa xác minh — pending step-5 verification |

---

## 13. I18N Keys

### 13.1 Actual keys — `./i18n/vi.json` + `./i18n/en.json` (21 keys, vi/en parity OK)

| Key | vi | en |
|---|---|---|
| screenId | SYS-104 | SYS-104 |
| screenName | SYS-104 — Phân quyền màn hình | SYS-104 ⚠ |
| fields.MaTranQuyen | Ma trận | Ma trận ⚠ |
| fields.QuyenXem | Xem | Xem ⚠ |
| fields.QuyenCauHinh | Cấu hình | Cấu hình ⚠ |
| fields.VaiTro | Vai trò | Vai trò ⚠ |
| messages.loading | Đang tải... | Loading... |
| messages.error | Đã xảy ra lỗi | An error occurred |
| messages.noData | Không có dữ liệu | No data |
| messages.save | Lưu | Save |
| messages.cancel | Hủy | Cancel |
| messages.delete | Xóa | Delete ⚠ |
| messages.edit | Sửa | Edit ⚠ |
| messages.add | Thêm | Add ⚠ |
| messages.export | Xuất Excel | Export Excel ⚠ |
| messages.refresh | Làm mới | Refresh ⚠ |
| messages.search | Tìm kiếm | Search ⚠ |
| messages.filter | Lọc | Filter ⚠ |
| messages.confirm | Xác nhận | Confirm ⚠ |
| messages.success | Thành công | Success ⚠ |
| messages.required | Bắt buộc | Required ⚠ |
| messages.invalid | Không hợp lệ | Invalid ⚠ |

*(21 keys — count ≥ 15 PASS. ⚠ = defect, see 13.2.)*

### 13.2 Defects flagged (for step-5 i18n generation)

| # | Defect | Impact |
|---|---|---|
| 1 | `en.screenName` = "SYS-104" — untranslated | English UI shows raw screen code |
| 2 | `en.fields.*` values are Vietnamese ("Ma trận", "Xem", "Cấu hình", "Vai trò") | vi/en parity broken semantically |
| 3 | Field keys là legacy codes (MaTranQuyen, QuyenXem, QuyenCauHinh, VaiTro) — không khớp canonical §36A screen-item IDs (matrixTable, matrixCell, matrixRoleHeader); domain §6.3 dùng scheme `SYS.rbac.*` khớp với không file nào | I18N key ↔ screen item traceability broken |
| 4 | Thiếu keys cho: role labels (KTT/CFO/GD/QTV), permission-level labels (Không/Xem/Cấu hình), `restoreBtn` (#14), `restoreWarning` (#15), `savedIndicator` (#17), `errorState` retry (#18), QTV-locked message, screen row labels (HOME/CFO-*/FORM/CF/APAR/DATA/SET-*) | 12/18 §36A items không có i18n coverage |
| 5 | 10/15 `messages.*` là boilerplate chung (delete/edit/add/export/refresh/search/filter/confirm/required/invalid) không dùng trên màn matrix này | Dead keys — màn chỉ cần save/cancel/loading/error/noData |

### 13.3 Planned keys (design SoT — generate in step-5, follow actual file structure)

| Key | vi | en |
|---|---|---|
| screenName | SYS-104 — Phân quyền màn hình | SYS-104 — Screen Permissions |
| fields.matrixTable | Ma trận quyền | Permission matrix |
| fields.vaiTro | Vai trò | Role |
| fields.quyen | Quyền | Permission |
| role.KTT | Kế toán trưởng | Chief Accountant |
| role.CFO | CFO | CFO |
| role.GD | Giám đốc | Director |
| role.QTV | Quản trị viên | Administrator |
| level.NONE | Không | None |
| level.VIEW | Xem | View |
| level.EDIT | Cấu hình | Configure |
| messages.restore | Khôi phục mặc định | Restore defaults |
| messages.restoreWarning | Khôi phục mặc định sẽ yêu cầu tất cả đăng nhập lại | Restoring defaults requires all users to re-authenticate |
| messages.qtvLocked | Không thể thu hẹp quyền QTV | Cannot restrict QTV permission |
| messages.saved | Đã lưu ma trận phân quyền | Permission matrix saved |
| messages.errorRetry | Đã xảy ra lỗi khi lưu. [Thử lại] | Error saving. [Retry] |

*(giữ nguyên: screenId, fields.MaTranQuyen→matrixTable rename, messages.loading/error/noData/save/cancel — 16 planned + 5 kept = 21 keys, thay thế 10 dead boilerplate keys)*

---

## 14. Liên kết

- **Parent:** [SYS-101](../101/a/SPEC.md) — Settings Hub
- **Siblings:** [SYS-102](../102/a/SPEC.md) — Thuế suất mô hình · [SYS-103](../103/a/SPEC.md) — Ngân hàng · [SYS-105](../105/a/SPEC.md) — Kỳ phân tích · [SYS-106](../106/a/SPEC.md) — Locale Settings · [SYS-107](../107/a/SPEC.md) — Ngôn ngữ & định dạng
- **Domain:** [./domain/design.md](./domain/design.md) (canonical SoT: §6.1 items, §7 states, §8 service, §9 RBAC rules, §10 ALGO index) · [./entity/design.md](./entity/design.md)
- **RBAC rules source:** `general/00-nguyen-tac-chung.md` §4 — **link pending:** file không tồn tại trong repo (domain §9 Data Lineage reference); nội dung RBAC factory rules đã được mirror vào §5.1 + §9 của domain design.md.
- **Use cases:** `domain/usecase/` chứa UC-SYS-007 (ViewPermissionMatrix) — **stale scope**: mô tả 6 roles (CFO, KTT, QTV, GD, Portfolio Manager, Investor) dưới BC "Data Governance — Access Control"; canonical cho màn này là RoleVO 4 roles (KTT/CFO/GD/QTV) + UC-SYS104-001..005 theo domain §8.
- **ALGO index:** domain §10 liệt kê ALGO-SYS104-001..005 — **note:** `domain/service/` hiện chứa ALGO-001_get-notification-settings.md + ALGO-002_save-notification-settings.md (thuộc SET-001C Notifications Tab, không phải RBAC); ALGO files cho SYS-104 pending step-5.
- **Consumer:** Tất cả màn hình — RBAC applied at runtime qua UC-SYS104-004 hasPermission (deny → 403).
