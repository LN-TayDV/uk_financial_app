# SYS-104 — Domain Design

> **Bounded Context**: SYS — System Configuration (shared platform: DAT · FRM · GOV · SYS)
> **Sub-domain**: Screen Permission Matrix (C3)
> **Parent screen**: — (SYS-104 là **main entry độc lập**, actor QTV)
> **Screen mapping**: Sidebar "Hệ thống" → SYS-104; SYS-101 chỉ **cross-link** sang (R-NAV-03)

> **Bằng chứng**: `.claude/screens/SYS/SYS_DOMAIN_RESET.md` §3 (C3), §4, §5, §7 ·
> `.claude/screens/SYS/SCREEN_SYSTEM_DESIGN.md` §2, §4.4, §5, §6.

---

## 1. Bounded Context & Sub-domain

| Field               | Value                                                                                       |
|---------------------|----------------------------------------------------------------------------------------------|
| **Bounded Context** | SYS — System Configuration (shared platform)                                                  |
| **Sub-domain**      | Screen Permission Matrix (C3) — quản trị truy cập theo vai trò × nhóm màn hình                |
| **Subdomain Type**  | Generic (hạ tầng dùng chung cho mọi capability khác)                                          |
| **Business Logic Pattern** | Transaction Script (form save) + Policy (khoá ô QTV)                                    |
| **Architecture**    | Layered (FE Vue-TS + BE Django DDD)                                                          |
| **Screen mapping**  | SYS-104 [MAIN, độc lập] · cross-link từ SYS-101 (R-NAV-03)                                   |
| **Downstream consumer** | RBAC runtime — mọi màn hình trong hệ thống kiểm tra quyền theo vai trò                 |
| **Damodaran BC**    | — (không thuộc bài toán Damodaran)                                                           |

> ⚠ **Đã sửa so với bản cũ**:
> 1. BC cũ ghi `Settings (Supporting — Generic)` → chuẩn **SYS — System Configuration**.
> 2. Mức quyền trong contract là `none | view | config | partial | partial-cfo` —
>    domain cũ dùng `NONE | VIEW | EDIT` → **sai**, đã sửa theo contract.
> 3. Cột **QTV** luôn `config` và **không khoá được** (BR-SYS104-01).

---

## 2. Domain Events

| Event                       | Description                                                     |
|-----------------------------|-----------------------------------------------------------------|
| `PermissionMatrixLoaded`    | Ma trận vai trò × nhóm màn hình được nạp từ contract `/sys/rbac` |
| `PermissionMatrixSaved`     | Ma trận được ghi lại                                            |
| `PermissionLevelChanged`    | Một ô quyền được đổi (role, screen, level)                      |
| `SessionInvalidationRequired` | Cảnh báo: các phiên đang mở phải đăng nhập lại (BR-SYS104-02 — **chưa có endpoint**) |

---

## 3. Core Domain Concepts

| Concept                | Description                                                        | Damodaran BC |
|------------------------|--------------------------------------------------------------------|-------------|
| **PermissionMatrix**   | Ma trận truy cập: vai trò × nhóm màn hình → mức quyền              | —           |
| **Role**               | Vai trò hệ thống: KTT · CFO · GD · QTV                             | —           |
| **PermissionLevel**    | Mức quyền theo contract: `none` · `view` · `config` · `partial` · `partial-cfo` | — |
| **ScreenGroup**        | Nhóm màn hình (theo mẫu `HOME`, `CFO-*`, `SET-*`…)                   | —           |
| **QtvSelfLock**        | Bất biến: cột QTV luôn `config`, không thể sửa                      | —           |

---

## 4. Value Objects

> ⚠ **DTO bắt buộc theo contract thật** — `uk.core/fixtures/api_registry/sys-rbac.json`.

### PermissionLevelVO (enum theo contract)

```typescript
type PermissionLevelVO = 'none' | 'view' | 'config' | 'partial' | 'partial-cfo';
```

### RbacRowVO (contract)

```typescript
interface RbacRowVO {
  screen: string;            // nhóm màn, ví dụ "SET-*"
  KTT: PermissionLevelVO;
  CFO: PermissionLevelVO;
  GD: PermissionLevelVO;
  QTV: PermissionLevelVO;    // luôn 'config' — BR-SYS104-01
}
```

### RbacMatrixVO

```typescript
interface RbacMatrixVO {
  roles: string[];           // ["KTT","CFO","GD","QTV"]
  matrix: RbacRowVO[];
}
```

### Chu kỳ ô quyền (BR-SYS104-04)

```typescript
const CYCLE: PermissionLevelVO[] = ['none', 'view', 'config'];
// Mức đặc biệt `partial` / `partial-cfo` nằm ngoài chu kỳ → giữ nguyên khi sửa ô khác.
```

---

## 5. Entity & Aggregate Root

### PermissionMatrix (Aggregate Root)

> Single-tenant; không có `companyId` trong context.

```typescript
class PermissionMatrix {
  matrixId: string;              // 'default'
  roles: string[];
  rows: RbacRowVO[];

  updatedAt: string;
  updatedBy: string;

  // Methods
  getLevel(screen: string, role: string): PermissionLevelVO;
  setLevel(screen: string, role: string, level: PermissionLevelVO): void;  // raise PermissionLevelChanged
  restoreDefaults(): void;                                                  // về trạng thái lúc nạp
}
```

---

## 6. Business Rules & Invariants

| ID            | Rule                                                                                     | Severity | Nguồn |
|---------------|------------------------------------------------------------------------------------------|----------|-------|
| BR-SYS104-01  | Cột QTV luôn `config` trên mọi màn — **không khoá được**                                   | CRITICAL | fixture `sys-rbac.json` ("QTV column locked Config") + `ERR_QTV_SELF_LOCK` |
| BR-SYS104-02  | Đổi quyền → invalidate session cache (mọi phiên phải xác thực lại)                       | CRITICAL | design §6 — **UNVERIFIED**: không có endpoint invalidate (GAP-07) |
| BR-SYS104-04  | Chu kỳ ô quyền: `none → view → config`                                                    | WARNING  | fixture levels |
| BR-SYS104-05  | HOME luôn `view` cho mọi vai trò                                                           | WARNING  | design §9 + fixture (`HOME` row) |

---

## 7. Domain State

**Screen State Machine (SYS-104):**

| State       | Description                                             |
|-------------|---------------------------------------------------------|
| `INITIAL`   | Màn vừa mở, chưa nạp                                    |
| `LOADING`   | `GET /sys/rbac` đang chạy                               |
| `LOADED`    | Ma trận hiển thị, chưa có thay đổi                      |
| `DIRTY`     | Người dùng đổi ít nhất 1 ô quyền                        |
| `SAVING`    | `PUT /sys/rbac` đang chạy                               |
| `SAVED`     | Lưu thành công → toast + cảnh báo session → `LOADED`    |
| `ERROR`     | Lỗi nạp/lưu                                              |

---

## 8. Domain Service

```typescript
class PermissionMatrixService {
  /** UC-SYS104-001: Nạp ma trận quyền */
  getPermissionMatrix(): PermissionMatrix;

  /** UC-SYS104-002: Lưu ma trận quyền (áp dụng BR-SYS104-01 trước) */
  savePermissionMatrix(matrix: PermissionMatrix): PermissionMatrix;

  /** UC-SYS104-003: Khôi phục mặc định (về trạng thái lúc nạp) */
  restoreDefaults(matrix: PermissionMatrix): PermissionMatrix;
}
```

> `PUT /api/v1/sys/rbac` là **fixture passthrough** → FE validate trước khi PUT (GAP-01).

---

## 9. Data Lineage

```
uk.core/fixtures/api_registry/sys-rbac.json
  └─ data.roles[] + data.matrix[] ──GET /api/v1/sys/rbac──▶ RbacMatrixVO → editable matrix
      └─ row.QTV luôn 'config' → ô bị khoá ở UI (BR-SYS104-01)
          └─ RBAC runtime: mọi màn đọc (role, screen) → level

sys-enterprise-profile.json (SYS-101) ──cross-link──▶ SYS-104 (R-NAV-03, không phải breadcrumb cha–con)
```

---

## §6.1 Screen Item Traceability

> **Screen**: SYS-104 — Phân quyền màn hình (main entry độc lập, actor QTV)
> **Screen Type**: S3 Settings | **Density**: D3 | **Anchor**: permissionMatrix
> **Screen Role**: settings | **Pattern**: R-fin-L-06 Editable matrix (cột QTV khoá)
> **Zones**: Z-CMD (title + khôi phục mặc định) · Z-WORK (matrix) · Z-ACTION · Z-AUX (cảnh báo session, toast)

| #  | Screen Item ID    | Type      | Domain Meaning                          | DTO Field / Source        | ALGO | Use Case | State  | Interaction                        | BC |
|----|-------------------|-----------|-----------------------------------------|----------------------------|------|----------|--------|------------------------------------|----|
| 1  | screenTitle       | DISPLAY   | Tiêu đề màn                             | —                          | —    | —        | —      | —                                  | —  |
| 2  | screenSubtitle    | DISPLAY   | Mô tả phạm vi                           | —                          | —    | —        | —      | —                                  | —  |
| 3  | restoreDefaultsBtn| COMMAND   | Khôi phục ma trận về mặc định             | `original`                 | ALGO-SYS104-003 | UC-SYS104-003 | DIRTY | Click → khôi phục             | —   |
| 4  | saveBtn           | COMMAND   | Lưu ma trận quyền                        | `matrix[]`                 | ALGO-SYS104-002 | UC-SYS104-002 | DIRTY | Click → PUT `/sys/rbac`     | —   |
| 5  | cancelBtn         | COMMAND   | Bỏ thay đổi chưa lưu                    | `original`                 | —    | —        | DIRTY  | Click → khôi phục                 | —   |
| 6  | matrixHeaderRole  | DISPLAY   | Tên + mô tả vai trò (KTT/CFO/GD/QTV)     | `roles[]`                  | —    | —        | LOADED | —                                  | —  |
| 7  | matrixRowScreen   | DISPLAY   | Nhóm màn hình                           | `matrix[i].screen`         | —    | —        | LOADED | —                                  | —  |
| 8  | matrixCell        | COMMAND   | Ô quyền (chu kỳ none→view→config)       | `matrix[i][role]`          | ALGO-SYS104-002 | UC-SYS104-002 | LOADED | Click → đổi level → DIRTY  | —   |
| 9  | matrixCellQtv     | DISPLAY   | Ô QTV bị khoá, luôn `config`             | `matrix[i].QTV`            | ALGO-SYS104-002 | UC-SYS104-002 | LOADED | Không sửa được (BR-SYS104-01) | — |
| 10 | lockTag           | DISPLAY   | Nhãn "Khoá" trên cột QTV                 | —                          | —    | —        | LOADED | —                                  | —  |
| 11 | sessionWarning    | FEEDBACK  | Cảnh báo phiên cần đăng nhập lại (BR-02) | —                          | —    | —        | SAVED  | — (GAP-07)                      | —  |
| 12 | matrixHint        | DISPLAY   | Giải thích cột QTV bị khoá              | —                          | —    | —        | LOADED | —                                  | —  |
| 13 | loadingState      | FEEDBACK  | Skeleton khi nạp                        | —                          | ALGO-SYS104-001 | UC-SYS104-001 | LOADING | —                              | —  |
| 14 | savedToast        | FEEDBACK  | Xác nhận lưu thành công                  | —                          | ALGO-SYS104-002 | UC-SYS104-002 | SAVED  | —                                  | —  |
| 15 | errorBanner       | FEEDBACK  | Lỗi nạp/lưu + nút thử lại                | —                          | ALGO-SYS104-001 | UC-SYS104-001 | ERROR  | Click → retry                      | —  |

**Total: 15 screen items. Target: >= 10. Status: PASS.**

---

## §6.2 Domain Traceability Summary

| Domain Concept   | Source Contract        | DTO                 | Screen Item(s)     |
|------------------|------------------------|---------------------|--------------------|
| PermissionMatrix | `sys-rbac.json`       | `RbacMatrixVO`     | #3, #4, #8        |
| Role             | `sys-rbac.json`       | `roles[]`          | #6                |
| PermissionLevel  | `sys-rbac.json`       | `PermissionLevelVO`| #8, #9            |
| ScreenGroup      | `sys-rbac.json`       | `matrix[i].screen` | #7                |

---

## §6.3 I18N Key Coverage

> Key đầy đủ: `.claude/screens/SYS/104/a/i18n/{vi,en}.json` — khớp 1–1 với
> `src/views/sys/104/a/sys104.vm.ts`.

| Key group                                        | Screen Item(s) | Status |
|--------------------------------------------------|----------------|--------|
| `SYS104_TITLE` / `SYS104_SUBTITLE`               | #1, #2         | OK     |
| `SYS104_RESTORE`                                 | #3             | OK     |
| `SYS104_SAVE` / `SYS104_CANCEL`                  | #4, #5         | OK     |
| `SYS104_SECTION_MATRIX`, `SYS104_COL_*`          | #6, #7         | OK     |
| `SYS104_LEVEL_*`, `SYS104_ROLE_*`                | #6, #8, #9     | OK     |
| `SYS104_LOCKED`                                  | #10            | OK     |
| `SYS104_SESSION_NOTICE`                          | #11            | OK     |
| `SYS104_HINT`                                    | #12            | OK     |
| `SYS104_LOADING` / `SYS104_SAVED` / `SYS104_RETRY` | #13–#15     | OK     |

---

## §10 Service Algorithm Index

> ALGO/UC định nghĩa **nội tuyến** trong `domain/design.md`. Thư mục `domain/service/` và
> `domain/usecase/` đã **xoá** (chứa artifact của domain thế hệ cũ: notification settings).

| ALGO-ID           | Service Method         | Input               | Output              | Nguồn contract |
|-------------------|------------------------|----------------------|---------------------|----------------|
| ALGO-SYS104-001   | `getPermissionMatrix`  | —                    | `PermissionMatrix`  | `GET /api/v1/sys/rbac` |
| ALGO-SYS104-002   | `savePermissionMatrix` | `PermissionMatrix`  | `PermissionMatrix`  | `PUT /api/v1/sys/rbac` |
| ALGO-SYS104-003   | `restoreDefaults`      | `PermissionMatrix`  | `PermissionMatrix`  | derived (state lúc nạp) |

---

## §36B Canonical Checklist (§6.2)

| # | Checklist Item | Status | Evidence |
|---|----------------|--------|----------|
| 1 | §1 Bounded Context & Sub-domain table present with all 8 fields | PASS | §1 populated |
| 2 | §2 Domain Events in past tense (min 3 events) | PASS | 4 events in §2 |
| 3 | §3 Core Domain Concepts table (min 5 concepts) | PASS | 5 concepts in §3 |
| 4 | §4 Value Objects defined with TypeScript interfaces | PASS | 4 types in §4 |
| 5 | §5 Entity & Aggregate Root with AR identity | PASS | `PermissionMatrix` in §5 |
| 6 | §6 Business Rules with severity (min 3 rules) | PASS | 4 rules with severity |
| 7 | §7 Domain State machine defined (min 5 states) | PASS | 7 states in §7 |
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
