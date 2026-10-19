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

## §1 Mục đích (1–2 câu)

Ma trận vai trò × màn (Xem / Cấu hình) cho HOME, CFO, FORM, CF, APAR, DATA, SET-*. Áp dụng RBAC — thay đổi permission invalidate session cache.

## §2 User story

> Là **QTV**, tôi muốn **GD chỉ xem HOME và CFO, không vào SET**, để **bảo mật cấu hình hệ thống**.

## §3 Điều kiện vào / Deep-link

| Từ        | Điều kiện      | Đến tiếp |
|-----------|------------------|----------|
| SYS-101   | Menu → Phân quyền | SYS-104  |
| Deep-link  | `/settings/permissions` | SYS-104  |

---

## §4 Bố cục (SDL — Permission Matrix, PATTERN-005)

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


### Domain Alignment Notes (§4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| Matrix: Role x Screen | PermissionMatrixVO | 4 roles (KTT/CFO/GD/QTV) x 7 screen groups |
| Permission levels | PermissionLevelVO | NONE / VIEW / EDIT per cell |
| QTV always EDIT (locked) | BR-SYS104 invariant | QTV role always has EDIT on all screens; shown with lock icon |
| Restore default button | BR-SYS104 | Resets matrix to system defaults; shows session invalidation warning |
| Session invalidation | BR-SYS104 | Changing own permissions invalidates current session |

### §4.3 --> §5 field mapping:
| §4.3 Zone | §5 Field | Domain Source |
|---|---|---|
| Matrix rows | roleId | RoleVO |
| Matrix cols | screenId | ScreenVO |
| Cell value | permissionLevel | PermissionLevelVO (NONE/VIEW/EDIT) |
| Lock icon | QTV invariant | BR-SYS104 |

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

### 4.6 Exceptions


### 4.7 ALGO Mapping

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

## §13 I18N Keys

```json
"SYS104_1": "title"
```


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

## §14 Liên kết

- **Parent:** [SYS-101](../101/a/SPEC.md) — Settings Hub
- **Siblings:** [SYS-102](../102/a/SPEC.md) — Thuế suất mô hình · [SYS-103](../103/a/SPEC.md) — Ngân hàng · [SYS-105](../105/a/SPEC.md) — Kỳ phân tích · [SYS-106](../106/a/SPEC.md) — Locale Settings · [SYS-107](../107/a/SPEC.md) — Ngôn ngữ & định dạng
- **Domain:** [./domain/design.md](./domain/design.md) (canonical SoT: §6.1 items, §7 states, §8 service, §9 RBAC rules, §10 ALGO index) · [./entity/design.md](./entity/design.md)
- **RBAC rules source:** `general/00-nguyen-tac-chung.md` §4 — **link pending:** file không tồn tại trong repo (domain §9 Data Lineage reference); nội dung RBAC factory rules đã được mirror vào §5.1 + §9 của domain design.md.
- **Use cases:** `domain/usecase/` chứa UC-SYS-007 (ViewPermissionMatrix) — **stale scope**: mô tả 6 roles (CFO, KTT, QTV, GD, Portfolio Manager, Investor) dưới BC "Data Governance — Access Control"; canonical cho màn này là RoleVO 4 roles (KTT/CFO/GD/QTV) + UC-SYS104-001..005 theo domain §8.
- **ALGO index:** domain §10 liệt kê ALGO-SYS104-001..005 — **note:** `domain/service/` hiện chứa ALGO-001_get-notification-settings.md + ALGO-002_save-notification-settings.md (thuộc SET-001C Notifications Tab, không phải RBAC); ALGO files cho SYS-104 pending step-5.
- **Consumer:** Tất cả màn hình — RBAC applied at runtime qua UC-SYS104-004 hasPermission (deny → 403).

---

## §36B Canonical Checklist (§11)

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | FAIL | §36A: 2 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC rows present |
| 4 | §4 SDL Pattern Decision | PASS | §4 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK / Z-AUX) | PASS | §4 contains Z- zones |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4 |
| 7 | §4 Slot Sheet | PASS | §4 |
| 8 | §4 Binding Sheet | PASS | §4 |
| 9 | TypeScript DTO interfaces present | PASS | §7 |
| 10 | State Machine present (≥3 states) | FAIL | §9: 0 states |
| 11 | I18N keys ≥15 with screen prefix | FAIL | §13: 0 keys `SYS104_N` |
| 12 | §14 Liên kết (back links) | PASS | §14 |
| 13 | §36B checklist itself present | PASS | This section |

**Total: 13 items.**
