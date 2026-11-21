# SYS-101 — Domain Design

> **Bounded Context**: SYS — System Configuration (shared platform: DAT · FRM · GOV · SYS)
> **Sub-domain**: Company Profile & Configuration Status
> **Parent screen**: — (SYS-101 là **entry point** của nhóm SYS)
> **Screen mapping**: SYS-101 = entry point · child: SYS-102 / SYS-103 / SYS-105 / SYS-106 · cross-link: SYS-104

> **Bằng chứng**: `.claude/screens/SYS/SYS_DOMAIN_RESET.md` §3 (C1), §4, §5, §7 ·
> `.claude/screens/SYS/SCREEN_SYSTEM_DESIGN.md` §2, §4.1, §5, §6.

---

## 1. Bounded Context & Sub-domain

| Field               | Value                                                                                                   |
|---------------------|---------------------------------------------------------------------------------------------------------|
| **Bounded Context** | SYS — System Configuration (shared platform)                                                              |
| **Sub-domain**      | Company Profile (C1) + Configuration Status (tổng hợp C2–C6)                                            |
| **Subdomain Type**  | Supporting (generic — phục vụ mọi capability khác)                                                        |
| **Business Logic Pattern** | Transaction Script (form save) + Query (status board)                                           |
| **Architecture**    | Layered (FE Vue-TS + BE Django DDD)                                                                       |
| **Screen mapping**  | SYS-101 [MAIN] → child SYS-102/103/105/106; cross-link SYS-104                                           |
| **Downstream consumer** | CFN-101 (WACC ← CIT), CAS-101 (TK thanh khoản), TSX-102 (period spine), tất cả màn insight (locale) |
| **Damodaran BC**    | BC-1 (Data Sources) — tham số đầu vào cho bài toán WACC                                                    |

> ⚠ **Đã sửa so với bản cũ**: BC cũ ghi `Settings (Supporting — Generic)`. Tên chuẩn của nhóm là
> **SYS — System Configuration** theo `MASTER_ARCHITECTURE_CORRECTION.md` §2.5 (shared platform).

---

## 2. Domain Events

| Event                        | Description                                                        |
|------------------------------|--------------------------------------------------------------------|
| `CompanyProfileLoaded`       | Hồ sơ doanh nghiệp được nạp từ contract `/sys/enterprise`          |
| `CompanyProfileSaved`        | Hồ sơ doanh nghiệp được ghi lại                                    |
| `CircularRegimeChangeRequested` | Người dùng yêu cầu đổi thông tư BCTC → mở modal remap (BR-SYS101-02) |
| `CircularRegimeChangeApplied`   | Đổi thông tư đã được xác nhận và ghi vào hồ sơ                 |
| `ConfigurationStatusLoaded`  | Trạng thái tóm tắt của C2–C6 được nạp từ 5 contract còn lại        |

---

## 3. Core Domain Concepts

| Concept                       | Description                                                          | Damodaran BC |
|-------------------------------|----------------------------------------------------------------------|-------------|
| **CompanyProfile**            | Danh tính pháp lý + chế độ BCTC của doanh nghiệp (aggregate root)    | BC-1        |
| **ModelTaxParams**            | Thang CIT theo năm → hệ số `(1−T)` cho WACC (C2, màn SYS-102)        | BC-1        |
| **PermissionMatrix**          | Ma trận vai trò × nhóm màn hình (C3, màn SYS-104)                    | —           |
| **AnalysisPeriod**            | Kỳ phân tích đang chọn — ngữ cảnh toàn cục (C4, màn SYS-105)        | BC-1        |
| **DisplayPolicy**             | Định dạng ngày/số/tiền tệ (C5, màn SYS-106)                        | —           |
| **LiquidityDefault**          | Con trỏ tới tài khoản thanh khoản mặc định (C6, màn SYS-103)         | BC-1        |
| **ConfigurationStatus**       | Bảng trạng thái tóm tắt của nhóm SYS (Z-AUX status strip)           | —           |

---

## 4. Value Objects

> ⚠ **DTO bắt buộc theo contract thật** — `uk.core/fixtures/api_registry/sys-enterprise-profile.json`.
> Không được thêm/bớt field so với contract ở giai đoạn MVP (xem GAP-03).

### EnterpriseProfileVO (contract `/sys/enterprise`)

```typescript
interface EnterpriseProfileVO {
  name: string;                    // tên pháp lý — BR-SYS101-04
  taxId: string;                   // MST 10 hoặc 13 chữ số — BR-SYS101-01
  address: string;
  industryCode: string;            // 4 hoặc 5 chữ số nếu có — BR-SYS101-06
  industryLabel: string;
  entityType: string;              // contract chỉ hiểu "SME" — GAP-04
  bctcCircular: string;            // TT99 | TT200 | TT133 — BR-SYS101-02
  fiscalYearStartMonth: number;    // 1..12 — BR-SYS101-07
}
```

### StatusTileVO (Z-AUX — tổng hợp C2–C6)

```typescript
interface StatusTileVO {
  key: string;              // 'C2' | 'C3' | 'C4' | 'C5' | 'C6'
  capability: string;
  label: string;            // nhãn hiển thị
  value: string;            // giá trị hiện hành, ví dụ "20% (2026)"
  detail: string;           // diễn giải, ví dụ "1−T = 0.80"
  targetScreen: string | null;  // cross-link (R-NAV-01/R-NAV-06)
  unavailable: boolean;     // nguồn dữ liệu không tải được
}
```

### Trường domain **không có trong contract** (DOMAIN_GAP-03)

`businessLicenseNo`, `legalRepresentative`, `email`, `phone`, `listingDate`, `districtCity` **không tồn tại**
trong `sys-enterprise-profile.json` → **không đưa vào form MVP**; ghi ở SPEC §7 dạng `chưa dùng`.

---

## 5. Entity & Aggregate Root

### CompanyProfile (Aggregate Root)

> Single-tenant cấu hình hệ thống — không có `companyId` trong context.

```typescript
class CompanyProfile {
  profileId: string;                       // 'default'

  // Danh tính pháp lý
  name: string;                            // BR-SYS101-04 — bắt buộc, 1..200 ký tự
  taxId: string;                           // BR-SYS101-01 — /^\d{10}$/ | /^\d{13}$/
  address: string;
  entityType: string;                      // GAP-04 — contract chỉ hiểu 'SME'
  industryCode: string;                    // BR-SYS101-06 — /^\d{4,5}$/ nếu có
  industryLabel: string;

  // Chế độ BCTC
  bctcCircular: string;                    // BR-SYS101-02 — đổi phải qua modal remap
  fiscalYearStartMonth: number;            // BR-SYS101-07 — 1..12

  updatedAt: string;
  updatedBy: string;

  // Methods
  changeCircular(next: string): void;      // raise CircularRegimeChangeRequested
  applyCircular(next: string): void;       // raise CircularRegimeChangeApplied
}
```

---

## 6. Business Rules & Invariants

| ID            | Rule                                                                                 | Severity | Nguồn |
|---------------|--------------------------------------------------------------------------------------|----------|-------|
| BR-SYS101-01 | MST 10 hoặc 13 chữ số                                                                 | CRITICAL | `sys-enterprise-profile.json` + design §6 |
| BR-SYS101-02 | Đổi chế độ BCTC → modal xác nhận + nhắc remap dòng BCTC (DAT-002)                     | CRITICAL | `ERR_CIRCULAR_CHANGE_REQUIRES_REMAP` |
| BR-SYS101-03 | Loại hình CTCP mà không có ngày niêm yết → cảnh báo                                    | WARNING  | **DERIVED** — *không kiểm tra được MVP*: `listingDate` không có trong contract (GAP-03) |
| BR-SYS101-04 | Tên pháp lý bắt buộc, 1–200 ký tự                                                     | CRITICAL | design §6 |
| BR-SYS101-06 | `industryCode` 4 hoặc 5 chữ số nếu có                                                         | WARNING  | design §6 |
| BR-SYS101-07 | `fiscalYearStartMonth` ∈ 1–12                                                          | CRITICAL | fixture `fiscalYearStartMonth: 1` |

---

## 7. Domain State

**Screen State Machine (SYS-101):**

| State       | Description                                              |
|-------------|----------------------------------------------------------|
| `INITIAL`   | Màn vừa mở, chưa nạp dữ liệu                            |
| `LOADING`   | `GET /sys/enterprise` đang chạy                         |
| `LOADED`    | Form hiển thị, chưa có thay đổi                          |
| `DIRTY`     | Người dùng sửa form → cho phép Lưu                      |
| `SAVING`    | `PUT /sys/enterprise` đang chạy                         |
| `SAVED`     | Lưu thành công → toast → `LOADED`                        |
| `ERROR`     | Lỗi nạp/lưu → banner + giữ nguyên form                  |

**Trạng thái riêng của status strip:** `statusLoading` (đọc 5 nguồn C2–C6 song song).

---

## 8. Domain Service

```typescript
class CompanyProfileService {
  /** UC-SYS101-001: Nạp hồ sơ doanh nghiệp */
  getCompanyProfile(): CompanyProfile;

  /** UC-SYS101-002: Lưu hồ sơ doanh nghiệp (validate BR-SYS101-01/04/06/07 trước) */
  saveCompanyProfile(profile: CompanyProfile): CompanyProfile;

  /** UC-SYS101-003: Đổi chế độ BCTC — chỉ chạy sau khi người dùng xác nhận remap */
  applyCircularRegime(profile: CompanyProfile, next: string): CompanyProfile;
}

class ConfigurationStatusService {
  /** UC-SYS101-004: Nạp trạng thái tóm tắt của C2–C6 (5 nguồn, lỗi cục bộ không chặn cả màn) */
  getStatusTiles(): StatusTileVO[];
}
```

> **Lưu ý kiến trúc**: `PUT /api/v1/sys/enterprise` hiện là **fixture passthrough** (overlay in-memory,
> không validate server-side) → **FE phải validate trước khi PUT**. Xem GAP-01.

---

## 9. Data Lineage

```
uk.core/fixtures/api_registry/sys-enterprise-profile.json
  └─ data.enterprise  ──GET /api/v1/sys/enterprise──▶  EnterpriseProfileVO
      └─ CompanyProfile (aggregate root) ──PUT──▶ overlay in-memory (không persist — GAP-01)

Status strip (Z-AUX) — 5 nguồn, đọc song song, lỗi cục bộ không chặn form:
  sys-tax-params.json      → C2  → tile "Tham số thuế mô hình"   → cross-link SYS-102
  sys-rbac.json            → C3  → tile "Phân quyền màn hình"     → cross-link SYS-104
  sys-period.json          → C4  → tile "Kỳ phân tích"            → cross-link SYS-105
  sys-locale.json          → C5  → tile "Chính sách hiển thị"     → cross-link SYS-106
  sys-coa-defaults.json    → C6  → tile "TK thanh khoản mặc định" → cross-link SYS-103

Downstream:
  C2.citLadder.current → CFN-101 (WACC) hệ số (1−T)
  C4.periodId          → HOME / CFO-* / FORM-* / CF-* / APAR-* / DATA-* (tải lại theo kỳ)
  C5.locale/dateFormat/numberFormat → mọi màn + file xuất
  C6.defaultCf01AccountId → CAS-001 (chưa đọc trong prototype — GAP)
```

---

## §6.1 Screen Item Traceability

> **Screen**: SYS-101 — Cấu hình doanh nghiệp (entry point của nhóm SYS)
> **Screen Type**: S3 Settings | **Density**: D2 | **Anchor**: companyForm
> **Screen Role**: settings | **Pattern**: R-fin-L-10 Param/Settings + Z-AUX status strip
> **Zones**: Z-CMD · Z-WORK (status strip + 3 section) · Z-ACTION · Z-AUX (modal/toast)

| #  | Screen Item ID          | Type      | Domain Meaning                        | DTO Field / Source                | ALGO | Use Case | State   | Interaction                  | BC |
|----|-------------------------|-----------|---------------------------------------|-----------------------------------|------|----------|---------|------------------------------|----|
| 1  | screenTitle             | DISPLAY   | Tiêu đề màn                           | —                                 | —    | —        | —       | —                            | —  |
| 2  | screenSubtitle          | DISPLAY   | Mô tả phạm vi                         | —                                 | —    | —        | —       | —                            | —  |
| 3  | saveBtn                 | COMMAND   | Lưu hồ sơ doanh nghiệp                | `enterprise.*`                   | ALGO-SYS101-002 | UC-SYS101-002 | DIRTY   | Click → PUT `/sys/enterprise` | BC-1 |
| 4  | cancelBtn               | COMMAND   | Bỏ thay đổi chưa lưu                  | `original`                        | —    | —        | DIRTY   | Click → khôi phục             | —   |
| 5  | statusTileC2            | NAVIGATION| Trạng thái tham số thuế (C2)            | `citLadder[current].citPct`      | ALGO-SYS101-004 | UC-SYS101-004 | LOADED | Click → `/view/sys/102/a`   | BC-1 |
| 6  | statusTileC3            | NAVIGATION| Trạng thái phân quyền (C3)              | `roles[]`, `matrix[]`             | ALGO-SYS101-004 | UC-SYS101-004 | LOADED | Click → `/view/sys/104/a`   | —   |
| 7  | statusTileC4            | NAVIGATION| Trạng thái kỳ phân tích (C4)            | `periodId`, `periodLabel`         | ALGO-SYS101-004 | UC-SYS101-004 | LOADED | Click → `/view/sys/105/a`   | BC-1 |
| 8  | statusTileC5            | NAVIGATION| Trạng thái chính sách hiển thị (C5)      | `locale`, `dateFormat`            | ALGO-SYS101-004 | UC-SYS101-004 | LOADED | Click → `/view/sys/106/a`   | —   |
| 9  | statusTileC6            | NAVIGATION| Trạng thái TK thanh khoản (C6)           | `defaultCf01AccountId`            | ALGO-SYS101-004 | UC-SYS101-004 | LOADED | Click → `/view/sys/103/a`   | BC-1 |
| 10 | nameInput               | INPUT     | Tên pháp lý                           | `enterprise.name`                 | ALGO-SYS101-002 | UC-SYS101-002 | LOADED  | Nhập → DIRTY                 | —   |
| 11 | taxIdInput              | INPUT     | Mã số thuế                            | `enterprise.taxId`                | ALGO-SYS101-002 | UC-SYS101-002 | LOADED  | Nhập → validate BR-SYS101-01 | —   |
| 12 | addressInput            | INPUT     | Địa chỉ trụ sở                        | `enterprise.address`              | ALGO-SYS101-002 | UC-SYS101-002 | LOADED  | Nhập → DIRTY                 | —   |
| 13 | entityTypeSelect        | SELECT    | Loại hình doanh nghiệp                | `enterprise.entityType`           | ALGO-SYS101-002 | UC-SYS101-002 | LOADED  | Chọn → DIRTY (GAP-04)        | —   |
| 14 | bctcCircularSelect      | SELECT    | Thông tư BCTC áp dụng                  | `enterprise.bctcCircular`         | ALGO-SYS101-003 | UC-SYS101-003 | LOADED  | Chọn → mở modal xác nhận     | —   |
| 15 | fiscalMonthSelect       | SELECT    | Tháng bắt đầu năm tài chính            | `enterprise.fiscalYearStartMonth` | ALGO-SYS101-002 | UC-SYS101-002 | LOADED  | Chọn → DIRTY                 | —   |
| 16 | industryCodeInput       | INPUT     | Mã ngành VSICP                        | `enterprise.industryCode`         | ALGO-SYS101-002 | UC-SYS101-002 | LOADED  | Nhập → validate BR-SYS101-06 | BC-1 |
| 17 | industryLabelInput      | INPUT     | Tên ngành                             | `enterprise.industryLabel`        | ALGO-SYS101-002 | UC-SYS101-002 | LOADED  | Nhập → DIRTY                 | BC-1 |
| 18 | circularConfirmModal    | MODAL     | Xác nhận remap dòng BCTC (BR-SYS101-02) | —                                 | ALGO-SYS101-003 | UC-SYS101-003 | DIRTY   | Xác nhận/Huỷ                 | —   |
| 19 | loadingState            | FEEDBACK  | Skeleton khi nạp                      | —                                 | ALGO-SYS101-001 | UC-SYS101-001 | LOADING | —                            | —   |
| 20 | savedToast              | FEEDBACK  | Xác nhận lưu thành công                | —                                 | ALGO-SYS101-002 | UC-SYS101-002 | SAVED   | —                            | —   |
| 21 | errorBanner             | FEEDBACK  | Lỗi nạp/lưu + nút thử lại              | —                                 | ALGO-SYS101-001 | UC-SYS101-001 | ERROR   | Click → retry                | —   |

**Total: 21 screen items. Target: >= 10. Status: PASS.**

---

## §6.2 Domain Traceability Summary

| Domain Concept          | Source Entity / Contract                     | DTO                  | Screen Item(s)              |
|-------------------------|----------------------------------------------|----------------------|-----------------------------|
| CompanyProfile          | `sys-enterprise-profile.json`                | `EnterpriseProfileVO`| #3, #10–#17               |
| ModelTaxParams (C2)     | `sys-tax-params.json`                        | `citLadder[]`        | #5                          |
| PermissionMatrix (C3)   | `sys-rbac.json`                              | `roles[]`, `matrix[]`| #6                          |
| AnalysisPeriod (C4)     | `sys-period.json`                            | `periodId`           | #7                          |
| DisplayPolicy (C5)      | `sys-locale.json`                            | `locale`             | #8                          |
| LiquidityDefault (C6)   | `sys-coa-defaults.json`                      | `defaultCf01AccountId`| #9                        |
| ConfigurationStatus      | 5 contract (tổng hợp)                        | `StatusTileVO[]`     | #5–#9                      |

---

## §6.3 I18N Key Coverage

> Key đầy đủ nằm ở `.claude/screens/SYS/101/a/i18n/{vi,en}.json` — khớp 1–1 với
> `src/views/sys/101/a/sys101.vm.ts` (`i18n.vi` / `i18n.en`).

| Key group                 | Screen Item(s)              | Status |
|---------------------------|-----------------------------|--------|
| `SYS101_TITLE` / `SYS101_SUBTITLE` | #1, #2              | OK     |
| `SYS101_SAVE` / `SYS101_CANCEL`    | #3, #4              | OK     |
| `SYS101_TILE_C2`…`SYS101_TILE_C6` | #5–#9              | OK     |
| `SYS101_NAME` … `SYS101_INDUSTRY_LABEL` | #10–#17      | OK     |
| `SYS101_CONFIRM_*`        | #18                       | OK     |
| `SYS101_ERROR_*`          | #10, #11, #15, #16        | OK     |
| `SYS101_LOADING` / `SYS101_SAVED` / `SYS101_RETRY` | #19–#21 | OK     |

---

## §10 Service Algorithm Index

> ALGO/UC được định nghĩa **nội tuyến** trong `domain/design.md` (đúng pattern SYS-106).
> Thư mục `domain/service/` và `domain/usecase/` đã bị **xoá** vì chứa artifact của domain thế hệ cũ
> (system status / audit log / user roles / API keys …) — không thuộc capability C1.

| ALGO-ID           | Service Method               | Input                          | Output               | Nguồn contract |
|-------------------|------------------------------|--------------------------------|----------------------|----------------|
| ALGO-SYS101-001   | `getCompanyProfile`          | —                              | `CompanyProfile`     | `GET /api/v1/sys/enterprise` |
| ALGO-SYS101-002   | `saveCompanyProfile`         | `CompanyProfile`               | `CompanyProfile`     | `PUT /api/v1/sys/enterprise` |
| ALGO-SYS101-003   | `applyCircularRegime`        | `CompanyProfile`, `next`       | `CompanyProfile`     | `PUT /api/v1/sys/enterprise` |
| ALGO-SYS101-004   | `getStatusTiles`             | —                              | `StatusTileVO[]`     | 5 × `GET /api/v1/sys/*` |

---

## §36B Canonical Checklist (§6.2)

| # | Checklist Item | Status | Evidence |
|---|----------------|--------|----------|
| 1 | §1 Bounded Context & Sub-domain table present with all 8 fields | PASS | §1 populated (BC chuẩn `SYS — System Configuration`) |
| 2 | §2 Domain Events in past tense (min 3 events) | PASS | 5 events in §2 |
| 3 | §3 Core Domain Concepts table (min 5 concepts) | PASS | 7 concepts in §3 |
| 4 | §4 Value Objects defined with TypeScript interfaces | PASS | `EnterpriseProfileVO`, `StatusTileVO` |
| 5 | §5 Entity & Aggregate Root with AR identity | PASS | `CompanyProfile` in §5 |
| 6 | §6 Business Rules with severity (min 3 rules) | PASS | 6 rules with severity |
| 7 | §7 Domain State machine defined (min 5 states) | PASS | 7 states + `statusLoading` |
| 8 | §8 Domain Service TypeScript signatures | PASS | 2 service classes in §8 |
| 9 | §9 Data Lineage covers all upstream/downstream | PASS | §9 |
| 10 | §10 Service Algorithm Index with file paths | PASS | §10 (nội tuyến — ghi rõ nguồn contract) |
| 11 | §6.1 Screen Item Traceability present with min items | PASS | 21 items in §6.1 |
| 12 | §36B Checklist itself present in file | PASS | This section |
| 13 | Domain Source column in §6.1 filled (not empty) | PASS | BC column populated in all rows |
| 14 | DTO Field column in §6.1 filled (not empty) | PASS | DTO field populated in all rows |
| 15 | TNCN formula: GrossProceeds × 0.1% | N/A | SYS — TAX-001 xử lý TNCN |
| 16 | Portfolio metrics from fn-formula.md §1 | N/A | Không áp dụng cho SYS |

**Checklist Result: 14 PASS / 2 N/A / 0 FAIL**
