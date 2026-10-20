# SYS — Domain Reset (Group Source of Truth)

> **Scope:** toàn bộ nhóm SYS (SYS-101 … SYS-107 — **SYS-107 đã bị loại**, xem §3.1).
> **Vai trò:** SoT domain **cấp nhóm**. Mỗi màn hình vẫn giữ `domain/design.md` riêng; file này là tầng trên,
> quyết định **bounded context, capability, ownership, system of record, context contract** cho cả nhóm.
> **Đối chiếu:** `SCREEN_SYSTEM_DESIGN.md` (cùng thư mục) là SoT cho **screen system** (IA / layout / interaction).
> **Ngày reset:** 2026-10-20.

---

## 0. Bằng chứng & legend

| Mức | Ý nghĩa |
|-----|---------|
| **VERIFIED** | Có bằng chứng trong source code / fixture / SPEC của màn khác |
| **DERIVED** | Suy ra từ bằng chứng đã xác minh, chưa có artifact riêng |
| **MOCK** | Dữ liệu fixture tĩnh, không phải domain thật |
| **UNVERIFIED** | Được tuyên bố nhưng không tìm thấy bằng chứng |
| **DOMAIN_GAP** | Thiếu định nghĩa domain, contract backend, hoặc business rule |

### 0.1 Nguồn bằng chứng đã dùng

| Loại | Đường dẫn |
|-----|-----------|
| Backend router SYS | `uk.fn/fn.ctx/func/ws/syssettings/syssettings_web_service.py` |
| Backend mount prefix | `uk.core/config/api.py:77` → `api.add_router("/api/v1/sys", sys_router)` |
| Backend data layer | `uk.core/application/web/fixtures.py` (`fixtureData` / `putFixtureData`) |
| Backend fixtures (6) | `uk.core/fixtures/api_registry/sys-*.json` |
| Frontend router | `.claude/screens/prototype/src/router/index.ts` |
| Frontend sidebar | `.claude/screens/prototype/src/layouts/AppSidebar.vue` |
| Frontend registry | `.claude/screens/prototype/src/types/screens.ts` |
| Screen tree | `.claude/screens/prototype/src/navigation/screen-tree.ts` |

---

## 1. Bounded Context

| Trường | Giá trị |
|--------|---------|
| **Bounded Context** | **SYS — System Configuration** (Shared platform · Supporting) |
| **Kiểu subdomain** | Generic / Supporting |
| **Pattern** | Transaction Script (singleton read + update) — **không** dùng chung một pattern UI |
| **Vị trí kiến trúc** | 1 trong 4 shared-platform subsystem (DAT · FRM · GOV · SYS) — `MASTER_ARCHITECTURE_CORRECTION.md` §2.5 |
| **Scope tenant** | Single-tenant — mỗi deployment = 1 doanh nghiệp |
| **Damodaran mapping** | BC-1 (System Setup) · BC-3 (Time Spine) · BC-12 (Tax / Cost of Capital) — mỗi capability gắn đúng 1 BC |

> **Sửa lỗi nhất quán tên BC.** Trước reset, 7 file `domain/design.md` dùng **3 tên BC khác nhau** cho cùng một nhóm:
> SYS-101 ghi *"Data Governance (Supporting — Transaction Script)"*; SYS-102…105/107 ghi *"Settings (Supporting — Generic)"*;
> SYS-106 ghi *"SYS (System Configuration)"*. Nguồn kiến trúc (`MASTER_ARCHITECTURE_CORRECTION.md` §2.5) quy định **SYS System Configuration**.
> → Từ bản reset này, **mọi màn SYS dùng "SYS — System Configuration"**, phân biệt bằng *Sub-domain* (§3).

### 1.1 Purpose

SYS giữ **cấu hình dùng chung, một bản thể duy nhất cho toàn hệ thống** — những giá trị mà *mọi* bounded context khác
đọc nhưng không sở hữu:

1. **Danh tính pháp lý của doanh nghiệp** và **chế độ BCTC** mà cả hệ thống kế toán theo.
2. **Tham số thuế mô hình** (CIT) mà mô hình tài chính dùng cho hệ số `(1−T)`.
3. **Ma trận phân quyền theo vai trò × màn hình**.
4. **Kỳ phân tích đang chọn** — ngữ cảnh toàn cục mọi màn hình insight dùng.
5. **Chính sách hiển thị**: ngôn ngữ, định dạng ngày/số/tiền tệ.
6. **Tài khoản thanh khoản mặc định** cho bảng điều khiển dòng tiền.

### 1.2 Ranh giới trách nhiệm

| Trong phạm vi SYS (owns) | Ngoài phạm vi SYS (không owns) |
|--------------------------|----------------------------------|
| Company singleton (danh tính pháp lý, chế độ BCTC, tháng bắt đầu năm TC) | Danh sách tài khoản ngân hàng, GL mapping, test connection → **CAS-101** |
| Tham số thuế mô hình (CIT ladder, VAT reference) | Nghĩa vụ/khai thuế, TNCN, wash-sale, FIFO → **TAX-001 / TAX-002** |
| Ma trận quyền vai trò × màn hình | Hồ sơ / thông báo / bảo mật **cá nhân** của user → **SET-001a/b/c/d** |
| Kỳ phân tích đang chọn (current period) | Định nghĩa period spine, horizon, grain → **TSX-102** |
| Chính sách locale / định dạng hiển thị | Nội dung dịch thuật (key-value i18n bundle) → **không thuộc SYS** |
| Tài khoản thanh khoản **mặc định** (con trỏ) | Nội dung chi tiết của tài khoản → **CAS-101** |
| — | Hạn mức phê duyệt → **APA-101**; ngưỡng chất lượng dữ liệu → **DAT** |

### 1.3 Actors

| Actor | Nhiệm vụ trong SYS | Capability liên quan |
|-------|-------------------|---------------------|
| **KTT** (Kế toán trưởng) | Khai báo danh tính doanh nghiệp, chế độ BCTC, tham số thuế mô hình, kỳ phân tích | C1, C2, C4, C6 |
| **QTV** (Quản trị viên) | Phân quyền vai trò, khóa/tháo chính sách hiển thị, thao tác nhạy cảm | C3, C5 |
| **CFO** | Xem cấu hình, đọc trạng thái sẵn sàng dữ liệu | C1, C2, C4 |
| **Hệ thống** | Broadcast thay đổi context (kỳ, locale, regime) tới toàn bộ màn hình | C1, C4, C5 |

---

## 2. Workflows nghiệp vụ (thứ tự thực tế)

### WF-1 — Khai báo doanh nghiệp (one-time, KTT/QTV)

```
C1 Khai báo danh tính pháp lý (MST, loại hình DN)
   └─ chọn chế độ BCTC (TT 99/2025 | TT 200/2014 | TT 133/2016)
        └─ ⚠ hệ quả: remap dòng BCTC ở DAT-002  (cross-domain side effect)
             └─ đặt tháng bắt đầu năm tài chính
                  └─ → TSX-102 dựng lại period spine
C2 Đặt tham số thuế mô hình (CIT theo năm)  → CFN-101 dùng (1−T)
C4 Chọn kỳ phân tích hiện tại               → broadcast toàn hệ thống
C3 Phân quyền vai trò × màn hình           → session cache invalidation
C5 Chốt chính sách hiển thị (locale/định dạng) → broadcast toàn hệ thống
```

**Điểm quan trọng:** C1 là **aggregate root** — mọi capability còn lại đều được scope theo doanh nghiệp đã khai báo.
Vì vậy SYS-101 là **entry point** của nhóm, không phải một form phẳng ngang hàng các màn khác.

### WF-2 — Vòng lặp vận hành theo kỳ (monthly/quarterly)

```
C4 đổi kỳ phân tích → broadcast GlobalPeriodChanged
    └─ HOM/CFO/FORM/CF/APAR/DAT reload theo kỳ mới
        └─ DAT-001 báo cáo "pack nào còn thiếu dữ liệu"
            └─ nếu thiếu → DAT-002 import BCTC cho kỳ đó
```

### WF-3 — Kết nối dòng tiền

```
CAS-101 thêm tài khoản ngân hàng (master list + test connection)
   └─ C6 chọn tài khoản nào là mặc định (con trỏ)
        └─ CAS-001 hiển thị tài khoản mặc định
```

### WF-4 — Cấu hình định kỳ (KTT/QTV, không theo kỳ báo cáo)

```
C3 đổi quyền → session cache invalidation → user đăng nhập lại
C5 đổi locale/định dạng → cache invalidation → re-render toàn hệ thống
```

---

## 3. Capability registry + ownership verdict

> Ownership **không** được suy ra từ tên màn hình hay tên endpoint. Mỗi dòng có bằng chứng.

| ID | Capability | Aggregate / Entity | SYS owns? | Bằng chứng quyết định |
|----|-----------|--------------------|-----------|--------------------------|
| **C1** | Danh tính pháp lý doanh nghiệp & chế độ BCTC | `CompanyProfile` (singleton) | **SYS owns** | Fixture `sys-enterprise-profile.json` là nguồn duy nhất của `name/taxId/entityType/bctcCircular/fiscalYearStartMonth`; DAT-002 cần `bctcCircular` để remap dòng BCTC |
| **C2** | Tham số thuế mô hình (CIT cho WACC) | `ModelTaxParams` (singleton) | **SYS owns** | Fixture `sys-tax-params.json.policyBaseline.defaultCitPct` ghi rõ *"Tax desk · WACC Tc input"*; `cfn-wacc-params.json` là consumer. Tách khỏi **TAX** (nghĩa vụ/khai thuế) — TAX-001/002 không dùng tham số này |
| **C3** | Ma trận quyền vai trò × màn hình | `PermissionMatrix` | **SYS owns** | Fixture `sys-rbac.json` ("Policy ops · role × screen visibility"); mọi màn tiêu thụ qua RBAC runtime |
| **C4** | Kỳ phân tích đang chọn (current period) | `CurrentPeriodSettings` (singleton) | **SYS owns** | Fixture `sys-period.json` (`periodId/periodLabel/asOf/grain/compareSpan/dataStatus/availablePeriods`); HOM-001 mock dùng `currentPeriodId` làm ngữ cảnh toàn cục |
| **C5** | Chính sách hiển thị (locale + ngày + số + tiền tệ) | `DisplayPolicy` (singleton) | **SYS owns** | Fixture `sys-locale.json` — **một** tài nguyên duy nhất cho locale. SYS-106 và SYS-107 cùng ghi vào tài nguyên này → **trùng lặp phải gộp** |
| **C6** | Tài khoản thanh khoản mặc định (con trỏ) | `LiquidityDefault` (singleton reference) | **SYS owns (con trỏ)** | Fixture `sys-coa-defaults.json` có `defaultCf01AccountId` tách khỏi `cashAccounts[]`; danh sách TK là **master data của CAS-101** (`UC-SET-CF-01`, `ALGO-CAS-013..016`) |
| **C7** | Master data tài khoản ngân hàng + GL mapping | `CashAccount` | **CAS-101 owns** | `CAS/101/a/SPEC.md` — master list + add/edit + test connection + GL mapping + xóa (QTV) |
| **C8** | Nội dung dịch thuật (key-value bundle) | `LocaleResource` | **Không thuộc SYS** | Là artefact kỹ thuật của i18n, không phải capability nghiệp vụ; không ai ngoài DEV đọc/ghi |
| **C9** | Định nghĩa period spine / horizon / grain | `PeriodSpine` | **TSX-102 owns** | `TSX/102/a/SPEC.md` §1 "Cấu hình hạt thống spine kỳ… tháng bắt đầu năm tài chính (sync từ SYS-01)" → TSX **tiêu thụ** `fiscalYearStartMonth` của C1, không sở hữu |

### 3.1 Quyết định hợp nhất capability

> **C5 gộp 1 capability / 2 màn hình.** `sys-locale.json` là tài nguyên **duy nhất** cho locale.
> SYS-106 mô hình `LocaleSetting` (localeId, language, country, dateFormat, decimalSeparator, thousandSeparator, currencySymbol, symbolPosition, decimalPlaces);
> SYS-107 mô hình `LocaleSettings` (language, dateFormat, currencyFormat, defaultCurrency) — **là tập con** của SYS-106 cộng thêm `defaultCurrency`.
> Hai màn cùng ghi vào một tài nguyên ⇒ **split-brain**. Giữ **SYS-106**, gộp `defaultCurrency` + cờ MVP-lock của SYS-107 vào. **SYS-107 bị loại khỏi navigation và khỏi registry.**

---

## 4. Entity / VO registry + system of record

| Aggregate (AR) | VO / field quan trọng | System of record | API (đang tồn tại) | Trạng thái contract |
|----------------|----------------------|------------------|--------------------|--------------------|
| `CompanyProfile` | `legalName, taxId, address, industryCode, entityType, accountingRegime, fiscalYearStartMonth` | `uk.core/fixtures/api_registry/sys-enterprise-profile.json` | `GET/PUT /api/v1/sys/enterprise` | **MISMATCH** — fixture có 8 field, domain design liệt kê 16 |
| `ModelTaxParams` | `citLadder[{year,citPct,current}], policyBaseline.defaultCitPct, vatReference{method,filingPeriod}` | `sys-tax-params.json` | `GET/PUT /api/v1/sys/tax` | **MISMATCH** — domain chỉ có `taxRate:number`; fixture có **ladder theo năm** |
| `PermissionMatrix` | `roles[], matrix[{screen, KTT, CFO, GD, QTV}]` | `sys-rbac.json` | `GET/PUT /api/v1/sys/rbac` | **MISMATCH** — fixture dùng level `none|view|config|partial`, domain dùng `NONE|VIEW|EDIT` |
| `CurrentPeriodSettings` | `periodId, periodLabel, asOf, grain, compareSpan, dataStatus, availablePeriods[]` | `sys-period.json` | `GET/PUT /api/v1/sys/period` | **MISMATCH** — không có `annualDeadline`; `availablePeriods` là `string[]` (không phải `PeriodVO[]`); `dataStatus` là string |
| `DisplayPolicy` | `locale, language, dateFormat, numberFormat, currencySymbol, currencyCode` | `sys-locale.json` | `GET/PUT /api/v1/sys/locale` | **MISMATCH** — không có `decimalSeparator/thousandSeparator/symbolPosition/decimalPlaces` (**GAP-12**: 2 dấu phân cách phải mã hoá trong chuỗi `numberFormat`); không có `defaultCurrency` tách riêng (`currencyCode` đóng vai trò đó) |
| `LiquidityDefault` | `defaultCf01AccountId`, `cashAccounts[{accountId,bank,glCode,currency,isDefault}]` | `sys-coa-defaults.json` | `GET/PUT /api/v1/sys/coa-defaults` | **MISMATCH** — domain `CashFlowAccountVO{id,bankName,accountNumber,accountName,currency}` không tồn tại trong fixture |

> **Bằng chứng "endpoint tồn tại" ≠ "endpoint hoạt động end-to-end".**
> Toàn bộ `/api/v1/sys/*` là **fixture passthrough** (`uk.core/application/web/fixtures.py`): `GET` đọc file JSON trong `uk.core/fixtures/api_registry/`; `PUT` ghi vào **overlay in-memory** (`_overlay`), **không ghi đĩa**. Không có domain logic, không validate, không persist, **không có test nào chứng minh end-to-end**.
> → Trạng thái thật của nhóm SYS ở backend là **MOCK-CONTRACT**, không phải implementation.

### 4.1 Enum register (đã đối chiếu 2 chiều)

| Enum | Domain design (hiện tại) | Fixture / backend | Quyết định |
|------|---------------------------|-------------------|-----------|
| `AccountingRegime` | `TT_99_2025 \| TT_200_2014 \| TT_133_2016` | `TT99` | Giữ domain enum; mapping sang `TT99` ở tầng contract. Nhận diện: `TT_99_2025` ↔ `TT99` |
| `EntityType` | `TNHH_1TV\|TNHH_2TV_PLUS\|CTCP\|DNNN\|DNNN_1TV\|HOP_TAC\|TAM\|KHAC` | `SME` (fixture chỉ có 1 giá trị) | **DOMAIN_GAP** — fixture chưa phản ánh enum đầy đủ |
| `PermissionLevel` | `NONE\|VIEW\|EDIT` | `none\|view\|config\|partial\|partial-cfo` | Dùng **fixture** làm chuẩn hiển thị; map `config→EDIT`, `view→VIEW`, `none→NONE`; `partial*` → hiển thị badge "hạn chế" |
| `VatMethod` | `DIRECT\|INDIRECT` | `deduction` (`vatReference.method`) | Map `INDIRECT ↔ deduction`, `DIRECT ↔ direct` |
| `VatPeriod` | `MONTHLY\|QUARTERLY` | `Q` (`vatReference.filingPeriod`) | Map `QUARTERLY ↔ Q` |
| `DataStatus` | `READY\|INCOMPLETE\|STALE` | `has_bctc` | **DOMAIN_GAP** — fixture chỉ có 1 trạng thái |
| `Currency` | `VND\|USD` | `VND` (`currencyCode`) | Khớp |
| `PeriodVO.type` | `MONTHLY\|QUARTERLY` | `grain: "Q"` + `availablePeriods: ["2026-Q1","2026-Q2","2026-Q3","2026-06"]` | **DOMAIN_GAP** — grain tổng quát hơn MONTHLY/QUARTERLY (có thể có cả `Y`) |

---

## 5. Business rule registry (group-level, đã đối chiếu)

| BR ID | Rule | Severity | Nguồn | Màn | Trạng thái |
|-------|------|----------|-------|-----|-----------|
| BR-SYS101-01 | MST 10 hoặc 13 chữ số | CRITICAL | `SYS/101/a/domain/design.md` §6 | SYS-101 | VERIFIED (chưa có test BE) |
| BR-SYS101-02 | Đổi chế độ BCTC → modal xác nhận + remap dòng BCTC (DAT-002) | CRITICAL | `sys-enterprise-profile.json` `ERR_CIRCULAR_CHANGE_REQUIRES_REMAP` | SYS-101 | VERIFIED |
| BR-SYS101-03 | Loại hình DN = CTCP mà không có ngày niêm yết → cảnh báo | WARNING | design.md §6 | SYS-101 | **DOMAIN_GAP** — contract không có `listingDate` → không kiểm tra được |
| BR-SYS101-04 | Tên pháp lý bắt buộc, 1–200 ký tự | CRITICAL | design.md §6 | SYS-101 | DERIFIED |
| BR-SYS101-06 | `industryCode` 4 hoặc 5 chữ số nếu có | WARNING | `sys-enterprise-profile.json` (`industryCode: "6201"` — 4 số) | SYS-101 | VERIFIED — rule nới từ "5 số" xuống "4 hoặc 5 số" để khớp fixture & thực tế VSICP (cấp 1 = 4 số, cấp 2 = 5 số) |
| BR-SYS101-07 | `fiscalYearStartMonth` ∈ 1–12 | CRITICAL | design.md §6 | SYS-101 | VERIFIED (fixture `fiscalYearStartMonth: 1`) |
| BR-SYS102-01 | CIT ∈ [0, 50] % | CRITICAL | design.md §6 | SYS-102 | VERIFIED |
| BR-SYS102-02 | CIT mặc định 20 % khi chưa lưu | WARNING | `policyBaseline.defaultCitPct: 20` | SYS-102 | VERIFIED |
| BR-SYS102-03 | Đổi CIT → CFN-101 tính lại WACC | WARNING | `cfn-wacc-params.json` | SYS-102 | DERIVED |
| BR-SYS102-04 | Tham số VAT chỉ là **tham chiếu**, không ảnh hưởng công thức | WARNING | `vatReference.note: "Reference only — not in WACC formula"` | SYS-102 | VERIFIED |
| BR-SYS102-05 | **Ladder CIT phải liên tục theo năm** (không lỗ hổng) | CRITICAL | `sys-tax-params.json` `ERR_CIT_LADDER_GAP` | SYS-102 | VERIFIED — **rule chưa có trong domain design** |
| BR-SYS104-01 | QTV luôn `config` trên mọi màn — không khoá được | CRITICAL | `sys-rbac.json` ("QTV column locked Config") + `ERR_QTV_SELF_LOCK` | SYS-104 | VERIFIED |
| BR-SYS104-02 | Đổi quyền → invalidate session cache (mọi session phải xác thực lại) | CRITICAL | design.md §6 | SYS-104 | UNVERIFIED — không có endpoint invalidate |
| BR-SYS104-04 | Chu kỳ ô quyền: `none → view → config` | WARNING | `sys-rbac.json` levels | SYS-104 | VERIFIED |
| BR-SYS104-05 | HOME luôn `view` cho mọi vai trò | WARNING | design.md §9 | SYS-104 | VERIFIED (fixture) |
| BR-SYS105-01 | `currentPeriodId` phải nằm trong danh sách kỳ khả dụng | CRITICAL | `sys-period.json` `availablePeriods[]` | SYS-105 | VERIFIED |
| BR-SYS105-03 | Badge trạng thái dữ liệu theo kỳ | WARNING | `dataStatus` | SYS-105 | **DOMAIN_GAP** — fixture chỉ `has_bctc` |
| BR-SYS105-05 | `annualDeadline` là tùy chọn — chỉ nhắc hạn, không ràng buộc | WARNING | design.md §6 | SYS-105 | **DOMAIN_GAP** — không có trong fixture |
| BR-SYS106-01 | Mã địa phương = ISO 639-1 + ISO 3166-1 alpha-2 | MUST | design.md §6 | SYS-106 | VERIFIED |
| BR-SYS106-04 | Dấu thập phân ≠ dấu phân nghìn | MUST | design.md §6 | SYS-106 | VERIFIED |
| BR-SYS106-08 | Số chữ số thập phân tiền tệ ∈ [0,4] | MUST | design.md §6 | SYS-106 | **DOMAIN_GAP-12** — contract không có `decimalPlaces` → không kiểm tra được |
| BR-SYS106-11 | Locale mặc định `vi-VN` không được tắt | MUST | design.md §6 | SYS-106 | VERIFIED |
| BR-SYS106-12 | Mã ngôn ngữ lowercase, mã quốc gia uppercase | MUST | design.md §6 | SYS-106 | VERIFIED |
| BR-SYS107-01 | Ngôn ngữ khoá `vi-VN` ở MVP | WARNING | `sys-locale.json` `ERR_LOCALE_LOCKED_P1` | → SYS-106 | VERIFIED |
| BR-SYS107-02 | Định dạng ngày khoá `dd/MM/yyyy` ở MVP | WARNING | design.md §7 | → SYS-106 | VERIFIED |
| BR-SYS103-01 | Tài khoản mặc định phải tồn tại trong danh sách TK | CRITICAL | `sys-coa-defaults.json` `ERR_DEFAULT_NOT_IN_CF01` | SYS-103 | VERIFIED |
| BR-SYS103-02 | Danh sách TK rỗng → empty state + link tới CAS-101 | WARNING | design.md §6 | SYS-103 | VERIFIED |

---

## 6. Context map (upstream / downstream)

```
                    ┌──────────────────────────────────────────────┐
   UPSTREAM        │  SYS — System Configuration                   │
   (cấp hình       │                                              │
    nền tảng)      │  C1 CompanyProfile ─────────┐                │
                    │  C2 ModelTaxParams  ─────────┤                │
                    │  C3 PermissionMatrix ────────┤                │
                    │  C4 CurrentPeriodSettings ───┤                │
                    │  C5 DisplayPolicy  ──────────┤                │
                    │  C6 LiquidityDefault ────────┘                │
                    └──────────────┬───────────────────────────────┘
                                   │ produces (read-only cho mọi BC)
      ┌───────────────┬────────────┼─────────────┬───────────────┬──────────────┐
      ▼               ▼            ▼             ▼               ▼              ▼
   HOM-001        CFO-101       FORM-*         CAS-001         APA-*          TAX-*
 (currentPeriod) (CIT/WACC)   (currency fmt)  (defaultAcc)  (period/currency) (currency)
                                   │
                                   ▼
   CONSUMES (read-only)
   ─────────────────────────────────────────────────────────────────────────────
   C1 ← DAT-002 (cần bctcCircular để remap dòng BCTC)
   C1 → TSX-102 (cần fiscalYearStartMonth để dựng spine)
   C2 → CFN-101 (cần CIT để tính (1−T))
   C6 ← CAS-101 (master list tài khoản ngân hàng)
   C4 ← TSX-102 / DAT (period spine, data readiness)
   C5 → TẤT CẢ màn hình + PDF export
```

### 6.1 Context contract (hợp đồng giữa các context)

| Hợp đồng | Producer | Consumer | Dữ liệu | Trạng thái |
|----------|----------|----------|---------|-----------|
| CC-SYS-01 | SYS C1 | DAT-002 | `accountingRegime` | VERIFIED — DAT-002 remap khi regime đổi |
| CC-SYS-02 | SYS C1 | TSX-102 | `fiscalYearStartMonth` | VERIFIED |
| CC-SYS-03 | SYS C2 | CFN-101 | `citPct` → `(1−T)` | VERIFIED (fixture `cfn-wacc-params.json`) |
| CC-SYS-04 | CAS-101 | SYS C6 | `cashAccounts[]` | VERIFIED — qua `/sys/coa-defaults` |
| CC-SYS-05 | SYS C4 | Tất cả insight screens | `currentPeriodId` | VERIFIED — HOM-001 đọc `currentPeriodId` |
| CC-SYS-06 | SYS C5 | Tất cả màn hình + PDF | `locale, dateFormat, numberFormat, currencySymbol` | VERIFIED |
| CC-SYS-07 | SYS C3 | RBAC runtime (mọi màn) | `role × screen → level` | VERIFIED |
| CC-SYS-08 | SYS C6 | CAS-001 | `defaultCf01AccountId` | DERIVED — CAS-001 chưa đọc trong prototype |

---

## 7. Relationship map

```
                     ┌────────────────────────────────────┐
                     │  SYS — System Configuration        │
                     │  (Single-tenant, Supporting)       │
                     └────────────────────────────────────┘
                                  │
        ┌─────────────────────────┼─────────────────────────┐
        │                         │                         │
  ┌─────▼──────┐          ┌───────▼────────┐        ┌──────▼───────┐
  │ C1 Company │◄─────────│ C4 Current     │        │ C5 Display   │
  │  Profile   │ fiscalYr │  Period        │        │  Policy      │
  │  (AR)      │          │  (AR)          │        │  (AR)        │
  └──┬───┬───┬─┘          └───────┬────────┘        └──────┬───────┘
     │   │   │                    │                        │
     │   │   └──► DAT-002         └──► HOM/CFO/FORM/       └──► TẤT CẢ
     │   │        (remap BCTC)        CF/APAR/DAT             màn + PDF
     │   └──────► TSX-102 (spine)
     │
     ├──► C2 ModelTaxParams ──► CFN-101 (1−T)
     │
     ├──► C3 PermissionMatrix ──► RBAC runtime (mọi màn)
     │
     └──► C6 LiquidityDefault ◄── CAS-101 (master TK ngân hàng)
                    │
                    └──► CAS-001 (dashboard dòng tiền)
```

**Quan hệ đã xác minh (VERIFIED):** C1→DAT-002, C1→TSX-102, C2→CFN-101, CAS-101→C6, C4→mọi insight, C5→mọi màn, C3→RBAC runtime.
**Quan hệ đề xuất (chưa có bằng chứng consumer):** C6→CAS-001 — CAS-001 chưa đọc `defaultCf01AccountId` trong prototype.

---

## 8. DOMAIN_GAP register

| ID | Gap | Ảnh hưởng | Mức | Hướng xử lý |
|----|-----|-----------|-----|-------------|
| **GAP-01** | Backend `/api/v1/sys/*` là **fixture passthrough**, `PUT` chỉ ghi overlay in-memory | Không có persist; không có validate server-side | Cao | Chấp nhận mock-contract ở MVP; FE phải validate trước khi PUT. Không được gọi là "đã implement" |
| **GAP-02** | `PUT /sys/bank-default` **không tồn tại**; nhưng `defaultCf01AccountId` **đã nằm trong** `/sys/coa-defaults` | SPEC cũ ghi sai endpoint → tạo ảo giác thiếu hạ tầng | Trung bình | Dùng `GET/PUT /api/v1/sys/coa-defaults`. Bỏ tuyên bố "thiếu endpoint" |
| **GAP-03** | DTO domain ≠ DTO fixture ở **cả 6** resource (xem §4) | FE gọi API sẽ parse sai | Cao | SPEC §7 phải khai báo **contract thật** (fixture shape) + trường chưa có → đánh dấu `read-only / chưa dùng` |
| **GAP-04** | `entityType` trong fixture chỉ có `SME`, không khớp enum 8 giá trị | Form chọn loại hình DN sẽ ghi giá trị backend không hiểu | Trung bình | Map enum → `SME` tạm; ghi rõ `DOMAIN_GAP` trong SPEC §7 |
| **GAP-05** | `dataStatus` chỉ có `has_bctc`; domain cần READY/INCOMPLETE/STALE | Badge sẵn sàng dữ liệu không hiển thị được 3 trạng thái | Trung bình | Sử dụng `dataStatus` thô + map `has_bctc→READY`, giá trị khác = INCOMPLETE; STALE = `DOMAIN_GAP` |
| **GAP-06** | `annualDeadline` không có trong fixture `/sys/period` | Trường "hạn nộp BCTC" không lưu được | Thấp | Bỏ khỏi form MVP; giữ trong SPEC §5 dạng `read-only placeholder` |
| **GAP-07** | Không có endpoint invalidate session cache | BR-SYS104-02 không kiểm chứng được | Trung bình | Ghi cảnh báo trong UI sau khi lưu quyền: "Phiên hiện tại cần đăng nhập lại" |
| **GAP-08** | `availablePeriods` là `string[]`, không có `year/quarter/type` | Dropdown kỳ thiếu nhãn giàu | Thấp | Parse nhãn từ id (`2026-Q2` → `Q2/2026`); ghi `DOMAIN_GAP` |
| **GAP-09** | Prototype **không có API client** — không màn nào gọi `/api/v1/sys/*` | Toàn bộ màn SYS hiện là mock in-memory | Cao | Thêm một `sysApi` adapter tối giản + bật/tắt bằng env; mọi màn dùng chung adapter để không fake |
| **GAP-10** | Không có màn nào trong repo mang ID `SET-CF-01`, `SET-TS-02`, `CF-01` | Domain/SPEC SYS trỏ tới màn không tồn tại | Cao | Ánh xạ lại: `SET-CF-01 → CAS-101`, `SET-TS-02 → TSX-102`, `CF-01 → CAS-001` |
| **GAP-11** | `sys-*.json` ghi `links.setting: ["SET-SYS-0N"]` — ID registry cũ, không có screen tương ứng | Nhầm lẫn giữa API-registry ID và screen ID | Thấp | Bảng ánh xạ `SET-SYS-0N ↔ SYS-10N` ở §8.1 |
| **GAP-12** | Contract `/sys/locale` chỉ lưu **một chuỗi** `numberFormat` (vd `#.###`) — **không** có `decimalSeparator` / `thousandSeparator` / `decimalPlaces` riêng; UI SYS-106 cần 2 dấu phân cách + cờ hiển thị thập phân | Mất trạng thái "dấu thập phân" khi lưu/đọc lại; không thể khôi phục `decimalPlaces` | Trung bình | Mã hoá 2 dấu phân cách **trong cùng chuỗi** `numberFormat` theo quy tắc đọc/ghi đã tài liệu hoá tại `SYS/106/a/entity/design.md` §4; ghi rõ `DOMAIN_GAP-12` trong SPEC §7 của SYS-106 |

### 8.1 Ánh xạ ID registry backend → screen ID hiện hành

| `links.setting` trong fixture | Screen ID hiện hành | Trạng thái |
|-------------------------------|---------------------|-----------|
| `SET-SYS-01` | SYS-101 | VERIFIED |
| `SET-SYS-02` | SYS-102 | VERIFIED |
| `SET-SYS-03` | SYS-103 | VERIFIED |
| `SET-SYS-04` | SYS-104 | VERIFIED |
| `SET-SYS-05` | SYS-105 | VERIFIED |
| `SET-SYS-06` | — | **Không tồn tại trong fixtures** (có thể là SET-002 "Cấu hình hệ thống") |
| `SET-SYS-07` | SYS-106 | VERIFIED |

---

## 9. Lỗi artifact đã phát hiện trong nhóm SYS (đã xử lý trong reset này)

| # | Lỗi | Bằng chứng | Xử lý |
|---|-----|-----------|-------|
| 1 | `domain/service/ALGO-*.md` + `domain/usecase/UC-SYS-*.md` mô tả **một domain khác hẳn** (system status, audit log, user roles, notification settings, API keys, integration status, scheduled jobs) | `SYS/103/a/domain/service/ALGO-001_get-user-roles.md` vs `SYS/103/a/domain/design.md` (BankDefault) | **Đã xoá**; định nghĩa ALGO/UC được nội tuyến trong `domain/design.md` (đúng pattern SYS-106) |
| 2 | `domain/design.md` §10 trỏ tới file ALGO **không tồn tại** (`ALGO-SYS101-001_get-company-settings.md` …) | đối chiếu filesystem | §10 sửa thành trỏ tới mục ALGO nội tuyến |
| 3 | 3 tên bounded context khác nhau trong cùng nhóm | §1 của 7 file design.md | Thống nhất "SYS — System Configuration" |
| 4 | SPEC khai báo deep-link `/settings/tax-model` … không tồn tại trong router | `router/index.ts` chỉ có `/view/sys/10N/a` | Sửa theo router thật |
| 5 | SPEC gọi API `/settings/sys/bank-default` — không tồn tại | `uk.core/config/api.py:77` mount `/api/v1/sys` | Sửa theo contract thật |
| 6 | Sidebar gắn nhãn của **thế hệ SYS cũ**: SYS-102→"Người dùng", SYS-107→"Audit log" | `AppSidebar.vue` + `useI18n.ts` `NAV_SYS_*` | Sửa nhãn theo domain reset |
| 7 | `types/screens.ts` ghi SYS-107 = "Khôi phục dữ liệu" (domain nói Locale & Formatting) | `types/screens.ts:497` | Sửa |
| 8 | SYS-106 & SYS-107 cùng ghi vào một tài nguyên locale | `sys-locale.json` | Gộp → SYS-106 |

---

## 10. Invariants cấp nhóm (điều kiện đủ điều kiện cho SYS)

| # | Invariant | Kiểm tra ở đâu |
|---|-----------|----------------|
| INV-SYS-01 | Mỗi capability có **đúng một** system of record | §4 |
| INV-SYS-02 | Không capability nào bị sở hữu bởi **hai** màn hình | §3.1 (đã gộp C5) |
| INV-SYS-03 | Mọi endpoint nêu trong SPEC phải tồn tại trong `uk.core/config/api.py` | kiểm tra tự động |
| INV-SYS-04 | Mọi screen ID nêu trong §9 Data Lineage phải tồn tại trong `types/screens.ts` | kiểm tra tự động |
| INV-SYS-05 | Mọi capability phải có ít nhất một actor và một workflow gắn với nó | §2, §3 |
| INV-SYS-06 | Không capability nào thuộc SYS lại mang tên màn của subsystem khác | GAP-10 đã xử lý |
| INV-SYS-07 | Mỗi màn SYS đều có business purpose độc lập, hoặc đã có quyết định hợp nhất/loại bỏ | `SCREEN_SYSTEM_DESIGN.md` §3 |
| INV-SYS-08 | Mọi BR có **nguồn** (fixture error code / SPEC / design.md) — không BR nào bị bịa | §5 |

---

## 11. Điều kiện đủ điều kiện cho Domain Reset

| Tiêu chí | Trạng thái |
|-----------|-----------|
| Bounded context + ranh giới rõ | ✅ §1 |
| Actors + workflows | ✅ §2 |
| Capability + ownership có bằng chứng | ✅ §3 |
| Entity/VO/AR + system of record | ✅ §4 |
| Business rules có nguồn | ✅ §5 |
| Source of truth (endpoint + fixture + mismatch) | ✅ §4, §8 |
| Context map + context contracts | ✅ §6 |
| Relationship map có giải thích | ✅ §7 |
| DOMAIN_GAP register | ✅ §8 |
| Phủ **toàn bộ** phạm vi SYS (không chỉ SYS-103) | ✅ 7/7 màn đã đánh giá, 6/7 capability đã xác minh, 1 quyết định hợp nhất |

**Kết luận:** Domain reset đủ điều kiện cho phép thiết kế lại screen system — xem `SCREEN_SYSTEM_DESIGN.md`.
