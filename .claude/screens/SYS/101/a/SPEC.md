# SYS-101 — Doanh nghiệp & chế độ BCTC (Company & Accounting Standards)

|              |                                                      |
|--------------|------------------------------------------------------|
| **Loại**     | Setting                                              |
| **Phân hệ**  | SYS                                                  |
| **Menu**     | Cài đặt → Doanh nghiệp & BCTC                    |
| **Priority**  | P0                                                   |
| **Độ chín**  | A                                                     |
| **Screen Type** | S1 Main — Company & BCTC Configuration (density D2, anchor: companyForm) |
| **Pattern**   | FB-15 Configuration Workspace (SDL-G — Form with Sections / PATTERN-006) |
| **Bounded Context** | Data Governance (Supporting — Transaction Script) |

---

## §1 Mục đích (1–2 câu)

Thông tin pháp lý doanh nghiệp (theo TT 99/2025/TT-BTC Điều 4) + chọn thông tư BCTC để interpret import BCTC — singleton config, không wizard kế toán.

## §2 User story

> Là **KTT**, tôi muốn **nhập thông tin DN và chọn TT 99/2025**, để **import BCTC map đúng dòng và header PDF đúng pháp lý**.

## §3 Điều kiện vào / Deep-link

| Từ | Điều kiện | Đến tiếp |
|-----|-----------|-----------|
| Menu | Cài đặt → Doanh nghiệp & BCTC | SYS-101 |
| Triển khai | Bước 2 sau setup | SYS-101 |
| Deep-link | `goToScreen('sys-101')` / `?section=accounting` | SYS-101 (prefill tab) |

## §4 Bố cục (wireframe — SDL-G: Form with Sections)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: **SDL-G — Form with Sections** (domain §6.1: PATTERN-006; anchor: companyForm; density D2). Phù hợp vì task = singleton config form 3 sections, không có table list, không có master-detail.

### 4.1 SDL Pattern Decision

- **Pattern**: FB-15 Configuration Workspace (SDL-G — Form with Sections)
- **Type**: Main config screen (singleton — chỉ 1 Company trong hệ thống, domain §5)
- **Primary Task**: Xem/cập nhật thông tin pháp lý DN + chọn thông tư BCTC + thông tin liên hệ
- **Why this pattern**: Form-centric (companyForm anchor). D2 density. Singleton read + update (không có CRUD list).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | Page title + subtitle + [Lưu thay đổi] [Hủy bỏ] | R06 |
| Z-WORK | Center | Alert Đổi thông tư + Section 1: Thông tin pháp lý \| Section 2: Thông tư BCTC \| Section 3: Thông tin liên hệ | R07 |
| Z-AUX | — | Không dùng | — |

### 4.3 ASCII Wireframe (SDL glyphs)

```text
┌─ Z-CMD ────────────────────────────────────────────────────────────┐
│ Doanh nghiệp & chế độ BCTC                                                  │
│ Thông tin pháp lý và thông tư BCTC — theo TT 99/2025        [Lưu thay đổi] [Hủy bỏ] │
├─ Z-WORK ────────────────────────────────────────────────────────────┤
│ ⚠ Đổi thông tư → nhắc remap SET-DATA-02. Số liệu cũ không bị xóa.        │
│                                                                                 │
│ ▸ Section 1: Thông tin pháp lý                                                  │
│   Tên DN * [Theo ĐKKD — ví dụ: Công ty TNHH ABC          ]                    │
│   MST *    [10 hoặc 13 chữ số                              ]                    │
│   Địa chỉ trụ sở * [Địa chỉ đầy đủ theo ĐKKD              ]                    │
│   Quận/Thành phố * [▼]   Mã ngành KTQD [5 chữ số VSICP 2018]                │
│   Loại hình DN * [▼ TNHH/CTCP/DNNN...]  Số ĐKKD/GP [Số đăng ký kinh doanh]   │
│                                                                                 │
│ ▸ Section 2: Thông tư BCTC                                                      │
│   Thông tư * [TT 99/2025/TT-BTC ▼]   Tháng bắt đầu năm TC * [Tháng 1 ▼]       │
│   Ngày niêm yết [__/__/_____] (công ty CK — tùy chọn)                          │
│                                                                                 │
│ ▸ Section 3: Thông tin liên hệ                                                  │
│   Email KTT [ktt@company.vn]   Điện thoại [Số điện thoại liên hệ]                │
│   Đại diện pháp luật [Họ và tên theo ĐKKD]                                       │
└──────────────────────────────────────────────────────────────────────────────────────┘

MIGRATING (modal — BR-SYS101-02):
   "Đổi thông tư sẽ ảnh hưởng mapping dòng BCTC trên DAT-002. Tiếp tục?" [Hủy] [Đổi & Remap]
DIRTY: [Lưu thay đổi] enabled + "Bạn có thay đổi chưa lưu. Hủy bỏ?" (cancel confirm)
ERROR: "Không tải được thông tin doanh nghiệp. [Thử lại]"
SAVED: "Đã lưu thông tin doanh nghiệp."
```

**Nguồn field (regulatory mapping):**
- TT 99/2025/TT-BTC (Điều 4–5): Tên, MST, Địa chỉ, Loại hình, Đại diện PL
- TT 200/2014/TT-BTC (Điều 3, 6): Ngành nghề, Đại diện PL
- TT 133/2016/TT-BTC: tương tự TT 200
- Mã ngành KTQD: Thông tư 65/2020/TT-BTC (VSICP 2018) + QD 27/2018/QD-TTg


### Domain Alignment Notes (§4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| Company name | Company.companyName | Legal entity name |
| Ma so thue | Company.taxId | Tax identification number |
| Dia chi | Company.address | Registered address (Street, Ward, District, City) |
| Nganh nghe | Company.industry | Industry classification |
| Loai hinh DN | LoaiHinhDN enum | 8 types: TNHH, CTCPH, Co phieu, Trai phieu, Nha nuoc, FDI, Cong ty, Ca nhan |
| Che do ke toan | CheDoKeToan enum | TT 99/2025 (default), TT 200/2014, TT 133/2016 |
| Migration confirmation modal | BR-SYS101-02 | Shown when CheDoKeToan changes; requires user confirmation |
| DIRTY/SAVED/ERROR states | UI state | DIRTY when form modified, SAVED after save, ERROR on failure |

### §4.3 --> §5 field mapping:
| §4.3 Zone | §5 Field | Domain Source |
|---|---|---|
| Company name | companyName | Company.companyName |
| Ma so thue | taxId | Company.taxId |
| Dia chi | address | Company.address |
| Loai hinh DN | loaiHinhDN | LoaiHinhDN enum |
| Che do ke toan | cheDoKeToan | CheDoKeToan enum |

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| pageTitle | Z-CMD | display | — | L | LOADED |
| pageSubtitle | Z-CMD | display | — | L | LOADED |
| saveBtn | Z-CMD | [Primary] | — | S | DIRTY |
| cancelBtn | Z-CMD | [Secondary] | — | S | DIRTY |
| regimeChangeAlert | Z-WORK | alert | — | L | LOADED (always visible) |
| companyForm | Z-WORK | form | — | XL | LOADED |
| legalSection | Z-WORK | section | — | L | LOADED |
| legalNameInput | Z-WORK | text | required | L | LOADED |
| taxIdInput | Z-WORK | text | required | M | LOADED |
| taxIdError | Z-WORK | error text | — | M | LOADED (invalid MST) |
| addressInput | Z-WORK | text | required | L | LOADED |
| districtCityInput | Z-WORK | dropdown | required | M | LOADED |
| industryCodeInput | Z-WORK | text | — | M | LOADED (P1) |
| entityTypeSelect | Z-WORK | dropdown | required | M | LOADED |
| businessRegNumberInput | Z-WORK | text | — | M | LOADED |
| accountingSection | Z-WORK | section | — | L | LOADED |
| accountingRegimeSelect | Z-WORK | dropdown | required | M | LOADED |
| regimeMigrationWarning | Z-WORK | warning | — | L | DIRTY (regime changed) |
| fiscalYearStartSelect | Z-WORK | dropdown | required | S | LOADED |
| listingDateInput | Z-WORK | date | — | S | LOADED |
| ctcpNoListingWarning | Z-WORK | warning badge | — | S | LOADED (CTCP && !listingDate) |
| contactSection | Z-WORK | section | — | L | LOADED |
| kttEmailInput | Z-WORK | email | — | M | LOADED |
| phoneInput | Z-WORK | text | — | M | LOADED |
| legalRepInput | Z-WORK | text | — | M | LOADED |
| migrateConfirmDialog | dialog | dialog | — | M | MIGRATING |
| loadingSkeleton | Z-WORK | skeleton | — | — | LOADING |
| savedIndicator | Z-WORK | indicator | — | — | SAVED |
| errorState | Z-WORK | banner | — | — | ERROR |
| retryBtn | Z-WORK | [Retry] | — | S | ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| legalNameInput | change | bind + validate | CompanyUpdateDTO.legalName (BR-SYS101-04) | DIRTY | — |
| taxIdInput | change | bind + validate 10/13 digits | BR-SYS101-01 | DIRTY | `taxIdError` if invalid |
| addressInput | change | bind | CompanyUpdateDTO.address | DIRTY | — |
| districtCityInput | change | bind | CompanyUpdateDTO.districtCity | DIRTY | — |
| industryCodeInput | change | bind + validate 5 digits | BR-SYS101-06 | DIRTY | — |
| entityTypeSelect | change | bind | CompanyUpdateDTO.entityType | DIRTY | — |
| businessRegNumberInput | change | bind | CompanyUpdateDTO.businessRegNumber | DIRTY | — |
| accountingRegimeSelect | change | bind + show warning | CompanyUpdateDTO.accountingRegime (BR-SYS101-02) | DIRTY | `regimeMigrationWarning` |
| fiscalYearStartSelect | change | bind | CompanyUpdateDTO.fiscalYearStartMonth (BR-SYS101-07, BC-3) | DIRTY | — |
| listingDateInput | change | bind | CompanyUpdateDTO.listingDate | DIRTY | `ctcpNoListingWarning` if CTCP && null |
| kttEmailInput | change | bind + validate email | CompanyUpdateDTO.kttEmail | DIRTY | — |
| phoneInput | change | bind | CompanyUpdateDTO.phone | DIRTY | — |
| legalRepInput | change | bind | CompanyUpdateDTO.legalRepresentative | DIRTY | — |
| saveBtn | click | PUT settings | UC-SYS101-002 updateCompanySettings | SAVING → SAVED | `CompanySettingsUpdated` |
| saveBtn (regime changed) | click | confirm → migrate | UC-SYS101-003 migrateAccountingRegime | MIGRATING → SAVED | `AccountingRegimeMigrated` |
| cancelBtn | click | confirm unsaved → discard | — | LOADED | `confirm.unsavedChanges` |
| retryBtn | click | refetch | UC-SYS101-001 getCompanySettings | LOADING | `CompanySettingsLoaded` |

### 4.6 Exceptions


### 4.7 ALGO Mapping

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| companyForm (load) | ALGO-SYS101-001 getCompanySettings | `CompanySettingsDTO` |
| saveBtn (save) | ALGO-SYS101-002 updateCompanySettings | `CompanyUpdateDTO` → `CompanySettingsDTO` |
| accountingRegimeSelect change → modal | ALGO-SYS101-003 migrateAccountingRegime | `MigrateRegimeDTO { companyId, from, to }` → `CompanySettingsDTO` |
| regimeChangeAlert | BR-SYS101-02 | — |
| fiscalYearStartSelect | BC-3 (period spine → SYS-105) | `CompanySettingsDTO.fiscalYearStartMonth` |





## §5 Trường & control

| Mã | Nhãn VN | Kiểu | Rule | Validation | DTO Field |
|---------------------------|------------------|----------|:--:|--------------------------------------|----------------------------------------------|
| `legalName` | Tên doanh nghiệp | Text | ✓ | BR-SYS101-04: required, 1–200 chars | `CompanySettingsDTO.legalName` |
| `taxId` | Mã số thuế | Text | ✓ | BR-SYS101-01: 10 hoặc 13 chữ số | `CompanySettingsDTO.taxId` |
| `address` | Địa chỉ trụ sở | Text | ✓ | Địa chỉ đầy đủ theo ĐKKD | `CompanySettingsDTO.address.street` (AddressVO) |
| `districtCity` | Quận/Thành phố | Dropdown | ✓ | VN administrative units | `CompanySettingsDTO.districtCity` |
| `industryCode` | Mã ngành KTQD | Text | | BR-SYS101-06: 5 chữ số (VSICP 2018) | `CompanySettingsDTO.industryCode` |
| `entityType` | Loại hình DN | Dropdown | ✓ | Enum LoaiHinhDN (§5.1) | `CompanySettingsDTO.entityType` |
| `businessRegNumber` | Số ĐKKD/GP | Text | | Số đăng ký kinh doanh | `CompanySettingsDTO.businessRegNumber` |
| `accountingRegime` | Thông tư áp dụng | Dropdown | ✓ | BR-SYS101-02: đổi → modal remap; Enum CheDoKeToan (§5.2) | `CompanySettingsDTO.accountingRegime` |
| `fiscalYearStartMonth` | Tháng bắt đầu năm TC | Dropdown | ✓ | BR-SYS101-07: 1–12; options 1/4/7/10 (i18n enum) | `CompanySettingsDTO.fiscalYearStartMonth` |
| `listingDate` | Ngày niêm yết | Date | | BR-SYS101-03: CTCP bắt buộc nhập | `CompanySettingsDTO.listingDate` |
| `kttEmail` | Email KTT | Email | | Valid email | `CompanySettingsDTO.kttEmail` |
| `phone` | Điện thoại | Text | | | `CompanySettingsDTO.phone` |
| `legalRepresentative` | Đại diện pháp luật | Text | | TT 99/2025 Điều 4 | `CompanySettingsDTO.legalRepresentative` |
| `taxIdError` | MST không hợp lệ | Error text | | BR-SYS101-01 | — |
| `regimeMigrationWarning` | Đổi thông tư → remap DAT-002 | Warning banner | | BR-SYS101-02 | — |
| `ctcpNoListingWarning` | CTCP không có ngày niêm yết | Warning badge | | BR-SYS101-03 | — |

### 5.1 Enum — Loại hình DN (`LoaiHinhDN`)

| Value | Label VN | Ghi chú |
|-------|---------|---------|
| `TNHH_1TV` | Công ty TNHH 1 thành viên | |
| `TNHH_2TV_PLUS` | Công ty TNHH 2 thành viên trở lên | |
| `CTCP` | Công ty cổ phần | BR-SYS101-03: cần NgayNiemYet |
| `DNNN` | Doanh nghiệp nhà nước | |
| `DNNN_1TV` | DN nhà nước 1 thành viên | |
| `HOP_TAC` | Doanh nghiệp hợp tác xã | |
| `TAM` | Doanh nghiệp tư nhân | |
| `KHAC` | Khác | |

### 5.2 Enum — Thông tư (`CheDoKeToan`)

| Value | Label VN | Áp dụng |
|-------|---------|---------|
| `TT_99_2025` | TT 99/2025/TT-BTC | DN đại chúng, OTC (từ 2025) |
| `TT_200_2014` | TT 200/2014/TT-BTC | DN đại chúng trước 2025 |
| `TT_133_2016` | TT 133/2016/TT-BTC | DN nhỏ, siêu nhỏ |

## §6 Hành động

| Nút | Kết quả | Quyền | Use Case | Domain Event |
|------------------|----------------------------------|-------|--------------|-------------------|
| **Lưu thay đổi** | PUT /settings/sys/company | QTV, KTT | UC-SYS101-002 | `CompanySettingsUpdated` |
| **Đổi thông tư (trong Lưu)** | Modal xác nhận → remap BCTC dong | QTV, KTT | UC-SYS101-003 | `AccountingRegimeMigrated` |
| **Hủy bỏ** | Discard changes (confirm unsaved) | QTV | — | — |

## §7 API / dữ liệu

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.
### 7.1 Request DTO
### 7.2 Result DTO

| Method | Resource | DTO |
|--------|-------------------------------|------------------------------------------------|
| GET | `/settings/sys/company` | `CompanySettingsDTO` (UC-SYS101-001 — singleton) |
| PUT | `/settings/sys/company` | `CompanyUpdateDTO` → `CompanySettingsDTO` (UC-SYS101-002) |
| POST | `/settings/sys/company/migrate-regime` | `MigrateRegimeDTO` → `CompanySettingsDTO` (UC-SYS101-003) |

### 7.1 DTOs (per domain §4 CompanyVO)

```typescript
// CompanySettingsDTO (CompanyVO)
interface CompanySettingsDTO {
    companyId: string;
    legalName: string;              // BR-SYS101-04: 1–200 chars
    taxId: string;                  // BR-SYS101-01: 10 or 13 digits
    address: AddressVO;             // { street, district, city, country: 'VN' }
    districtCity: string;
    industryCode?: string;          // BR-SYS101-06: 5 digits (VSICP 2018)
    entityType: LoaiHinhDN;         // Enum §5.1
    businessRegNumber?: string;
    accountingRegime: CheDoKeToan;  // Enum §5.2 — BR-SYS101-02 on change
    fiscalYearStartMonth: number;   // BR-SYS101-07: 1–12 (BC-3 period spine → SYS-105)
    listingDate?: string;           // ISO date, công ty CK
    kttEmail?: string;
    phone?: string;
    legalRepresentative?: string;
    updatedAt: string;
    updatedBy: string;
}

// CompanyUpdateDTO (request — CompanyUpdateVO)
interface CompanyUpdateDTO {
    legalName: string;
    taxId: string;
    address: AddressVO;
    districtCity: string;
    industryCode?: string;
    entityType: LoaiHinhDN;
    businessRegNumber?: string;
    accountingRegime: CheDoKeToan;
    fiscalYearStartMonth: number;
    listingDate?: string;
    kttEmail?: string;
    phone?: string;
    legalRepresentative?: string;
}

// Regime migration request (UC-SYS101-003)
interface MigrateRegimeDTO {
    companyId: string;
    from: CheDoKeToan;
    to: CheDoKeToan;
}

type LoaiHinhDN = 'TNHH_1TV' | 'TNHH_2TV_PLUS' | 'CTCP' | 'DNNN' | 'DNNN_1TV' | 'HOP_TAC' | 'TAM' | 'KHAC';
type CheDoKeToan = 'TT_99_2025' | 'TT_200_2014' | 'TT_133_2016';
interface AddressVO { street: string; district: string; city: string; country: string; }
```

## §8 Empty / Error / Stale

| State | Copy | Domain Meaning |
|---------------|--------------------------------------|----------------------|
| Chưa cấu hình | "Thiết lập thông tin doanh nghiệp trước khi import BCTC." | Empty (first run) |
| Lỗi MST | "MST phải là 10 hoặc 13 chữ số." | BR-SYS101-01 |
| Tên DN required | "Tên doanh nghiệp bắt buộc." | BR-SYS101-04 |
| Địa chỉ required | "Địa chỉ bắt buộc." | Required |
| Loại hình required | "Loại hình doanh nghiệp bắt buộc." | Required |
| Thông tư required | "Thông tư bắt buộc." | Required |
| Tháng bắt đầu required | "Tháng bắt đầu năm tài chính bắt buộc." | BR-SYS101-07 |
| Email invalid | "Email không đúng định dạng." | Validation |
| Load failed | "Không tải được thông tin doanh nghiệp." | ERROR |
| Save failed | "Không lưu được. Vui lòng thử lại." | ERROR |
| Stale | Badge "Stale" kèm thời điểm cập nhật | updatedAt display |
| Loading | "Đang tải thông tin doanh nghiệp..." | LOADING |
| Saved | "Đã lưu thông tin doanh nghiệp." | SAVED |

## §9 State Machine

> Canonical: `./domain/design.md` §7 Domain State (8 states).

```text
INITIAL ──(page load)──► LOADING ──(GET ok)──► LOADED
LOADING ──(API fail)──► ERROR ──(retry)──► LOADING
LOADED ──(edit field)──► DIRTY ──(click Lưu)──► SAVING ──(PUT ok)──► SAVED
DIRTY ──(click Hủy)──► LOADED (discard — confirm unsavedChanges)
DIRTY ──(đổi CheDoKeToan + Lưu)──► MIGRATING ──(confirm + remap ok)──► SAVED
SAVING / MIGRATING ──(API fail)──► ERROR
```

| State | Trigger | UI |
|---------------|------------------------------|-----------------------------------------|
| `INITIAL` | Page loaded, settings not yet fetched | — |
| `LOADING` | GET company settings in-flight | Form skeleton |
| `LOADED` | CompanySettingsDTO received | Form displayed with current values |
| `DIRTY` | User changed fields, save available | Save button enabled |
| `SAVING` | PUT company settings in-flight | Save button → spinner |
| `SAVED` | Save confirmed | savedIndicator + toast |
| `MIGRATING` | Accounting regime migration modal open (BR-SYS101-02) | Confirm modal [Hủy] [Đổi & Remap] |
| `ERROR` | API error | Error banner + Retry |

---

## §10 §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `./domain/design.md` §6.1 Screen Item Traceability (22 items).
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `./domain/design.md` §6.1 Screen Item Traceability (canonical).

**§36A items traced (22 items — mirror of domain §6.1):**

| # | Screen Item | Type | Domain Meaning | DTO Field | Use Case | State | BC |
|----|------------------------|------------|-------------------------|----------------------------------------------|--------------|----------|-----|
| 1 | companyForm | FORM | CompanyVO — form cấu hình | `CompanySettingsDTO` | UC-SYS101-001 | LOADED | — |
| 2 | legalNameInput | INPUT | Company.legalName — tên pháp nhân | `CompanySettingsDTO.legalName` | UC-SYS101-002 | LOADED | — |
| 3 | taxIdInput | INPUT | Company.taxId — mã số thuế | `CompanySettingsDTO.taxId` | UC-SYS101-002 | LOADED | — |
| 4 | taxIdError | STATUS | MST không hợp lệ (10/13 số) | — | UC-SYS101-002 | LOADED | — |
| 5 | addressInput | INPUT | Company.address — địa chỉ | `CompanySettingsDTO.address` | UC-SYS101-002 | LOADED | — |
| 6 | districtCityInput | INPUT | Company.districtCity — quận/huyện | `CompanySettingsDTO.districtCity` | UC-SYS101-002 | LOADED | — |
| 7 | industryCodeInput | INPUT | Company.industryCode — mã ngành 5 số | `CompanySettingsDTO.industryCode` | UC-SYS101-002 | LOADED | — |
| 8 | entityTypeSelect | SELECT | Company.entityType — loại hình DN | `CompanySettingsDTO.entityType` | UC-SYS101-002 | LOADED | — |
| 9 | businessRegNumberInput | INPUT | Company.businessRegNumber — ĐKKD | `CompanySettingsDTO.businessRegNumber` | UC-SYS101-002 | LOADED | — |
| 10 | accountingRegimeSelect | SELECT | Company.accountingRegime — chế độ KT | `CompanySettingsDTO.accountingRegime` | UC-SYS101-002 | LOADED | — |
| 11 | regimeMigrationWarning | FEEDBACK | BR-SYS101-02 — chế độ thay đổi | — | UC-SYS101-003 | DIRTY | — |
| 12 | fiscalYearStartSelect | SELECT | Company.fiscalYearStartMonth — tháng bắt đầu | `CompanySettingsDTO.fiscalYearStartMonth` | UC-SYS101-002 | LOADED | BC-3 |
| 13 | listingDateInput | INPUT | Company.listingDate — ngày niêm yết | `CompanySettingsDTO.listingDate` | UC-SYS101-002 | LOADED | — |
| 14 | ctcpNoListingWarning | STATUS | CTCP không có ngày niêm yết | — | UC-SYS101-002 | LOADED | — |
| 15 | kttEmailInput | INPUT | Company.kttEmail — email KTT | `CompanySettingsDTO.kttEmail` | UC-SYS101-002 | LOADED | — |
| 16 | phoneInput | INPUT | Company.phone — số điện thoại | `CompanySettingsDTO.phone` | UC-SYS101-002 | LOADED | — |
| 17 | legalRepInput | INPUT | Company.legalRepresentative — đại diện PL | `CompanySettingsDTO.legalRepresentative` | UC-SYS101-002 | LOADED | — |
| 18 | saveBtn | COMMAND | UpdateCompanySettings command | — | UC-SYS101-002 | DIRTY | — |
| 19 | cancelBtn | COMMAND | DiscardChanges command | — | UC-SYS101-002 | DIRTY | — |
| 20 | loadingSkeleton | FEEDBACK | Form skeleton | — | UC-SYS101-001 | LOADING | — |
| 21 | savedIndicator | FEEDBACK | Save confirmed | — | UC-SYS101-002 | SAVED | — |
| 22 | errorState | FEEDBACK | Error message | — | UC-SYS101-002 | ERROR | — + retry |

**Total: 22 items. Target: >= 10. Status: PASS.**

## §11 §36B — Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 22 rows (mirror domain §6.1) |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO field or — |
| 3 | §36A Use Case column filled | PASS | UC-SYS101-001..003 |
| 4 | §4 SDL Pattern Decision (SDL-G Form with Sections) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-WORK) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 (3 sections + MIGRATING modal + 5 states) |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | §4 ALGO Mapping in Wireframe | PASS | §4.6 (ALGO-SYS101-001..003) |
| 10 | TypeScript DTO interfaces present | PASS | §7.1 (CompanySettingsDTO, CompanyUpdateDTO, MigrateRegimeDTO, LoaiHinhDN, CheDoKeToan, AddressVO) |
| 11 | State Machine present (≥3 states) | PASS | §9: 8 states (canonical domain §7) |
| 12 | §36D Damodaran / Regulatory BC Mapping | PASS | §12: 7 rows (BC-3 + 6 regulatory/internal-policy rows) |
| 13 | I18N keys ≥15 with screen prefix | PASS | §13: 91 keys vi/en paired (matches actual ./i18n/vi.json + en.json) |
| 14 | §14 Liên kết (back links) | PASS | §14: domain, entity, UC-SYS-001/002, siblings SYS-102..107, downstream DAT-002/SYS-105 |

**Checklist Result: 14/14 PASS**

---

## §12 §36D — Damodaran BC Mapping

> Domain §1: **Damodaran BC: None (pure data governance)** — ngoại trừ ThangBatDau → BC-3 (period spine). Mappings là regulatory (TT-BTC) + internal policy, mỗi row trace về real §36A item.

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item |
|----|----------------|------------------|------------------|-------------|
| BC-3 | Time Spine | fiscalYearStartMonth → period spine (gắn trên SYS-105) | Damodaran BC-3 (Time Spine) + domain §3 ThangBatDau | fiscalYearStartSelect #12 |
| — | Company legal identity | legalName + taxId + entityType per TT 99/2025/TT-BTC Điều 4 — legal entity identity on BCTC header | Regulatory: TT 99/2025/TT-BTC Điều 4 | legalNameInput #2, taxIdInput #3, entityTypeSelect #8 |
| — | Accounting regime | CheDoKeToan TT 99/200/133 → BCTC line mapping matrix (DAT-002); đổi → remap, không xóa số cũ | Regulatory: TT 99/2025, TT 200/2014, TT 133/2016 + BR-SYS101-02 | accountingRegimeSelect #10, regimeMigrationWarning #11 |
| — | Industry classification | industryCode 5-digit VSICP 2018 (mã ngành KTQD) | Regulatory: Thông tư 65/2020/TT-BTC + QD 27/2018/QD-TTg | industryCodeInput #7 |
| — | Business registration | businessRegNumber + address + districtCity per ĐKKD | Regulatory: Đăng ký kinh doanh | businessRegNumberInput #9, addressInput #5, districtCityInput #6 |
| — | Listing date | listingDate cho công ty CK (CTCP bắt buộc nhập) | Regulatory: công ty chứng khoán + BR-SYS101-03 | listingDateInput #13, ctcpNoListingWarning #14 |
| — | Migration side effect | CheDoKeToan change → remap BCTC line mappings (DAT-002), old data preserved | Internal policy (BR-SYS101-02, domain §2 AccountingRegimeMigrated) | regimeMigrationWarning #11, accountingRegimeSelect #10 |

**Total: 7 BC mappings (1 × BC-3 + 6 regulatory/internal-policy). Target: >= 5. Status: PASS.**

---

## §13 I18N Keys

```json
"SYS101_1": "title"
```


> **SoT:** `./i18n/vi.json` + `./i18n/en.json` (actual — 91 keys each, parity confirmed). Domain §6.3 canonical namespace: `SYS.company.*`.

### vi.json / en.json (actual — side by side)

| Key | Vietnamese | English |
|-----|------------|---------|
| `screenName` | SYS-101 — Doanh nghiệp & chế độ BCTC | SYS-101 — Company & Accounting Standards |
| `page.title` | Doanh nghiệp & chế độ BCTC | Company & Accounting Standards |
| `page.subtitle` | Thông tin pháp lý và thông tư BCTC — theo TT 99/2025 | Legal information and BCTC accounting standards — per TT 99/2025 |
| `alert.ttChange` | Đổi thông tư → nhắc remap SET-DATA-02. Số liệu cũ không bị xóa. | Changing accounting standard → prompts DAT-002 remap. Old data is not deleted. |
| `section.legal` | Thông tin pháp lý | Legal Information |
| `section.accounting` | Thông tư BCTC | Accounting Standards |
| `section.contact` | Thông tin liên hệ | Contact Information |
| `field.tenDoanhNghiep` | Tên doanh nghiệp | Company Name |
| `field.maSoThue` | Mã số thuế | Tax ID |
| `field.diaChiTruSo` | Địa chỉ trụ sở | Registered Address |
| `field.quanThanhPho` | Quận / Thành phố | District / City |
| `field.maNganhKtqd` | Mã ngành KTQD (VSICP 2018) | Industry Code (VSICP 2018) |
| `field.loaiHinhDN` | Loại hình doanh nghiệp | Business Entity Type |
| `field.soDkkd` | Số ĐKKD / Giấy phép | Business Registration No. |
| `field.cheDoKeToan` | Thông tư áp dụng | Accounting Standard |
| `field.thangBatDau` | Tháng bắt đầu năm tài chính | Fiscal Year Start Month |
| `field.ngayNiemYet` | Ngày niêm yết | Listing Date |
| `field.emailKtt` | Email KTT | CFO Email |
| `field.dienThoai` | Điện thoại | Phone |
| `field.daiDienPhapLuat` | Đại diện pháp luật | Legal Representative |
| `placeholder.tenDoanhNghiep` | Theo ĐKKD — ví dụ: Công ty TNHH ABC | As per business registration — e.g., ABC Co., Ltd |
| `placeholder.maSoThue` | 10 hoặc 13 chữ số | 10 or 13 digits |
| `placeholder.diaChiTruSo` | Địa chỉ đầy đủ theo ĐKKD | Full address as per business registration |
| `placeholder.soDkkd` | Số đăng ký kinh doanh | Business registration number |
| `placeholder.maNganhKtqd` | 5 chữ số VSICP 2018 — ví dụ: 46100 | 5-digit VSICP 2018 code — e.g., 46100 |
| `placeholder.ngayNiemYet` | __/__/_____ | __/__/_____ |
| `placeholder.emailKtt` | ktt@company.vn | cfo@company.vn |
| `placeholder.dienThoai` | Số điện thoại liên hệ | Contact phone number |
| `placeholder.daiDienPhapLuat` | Họ và tên theo ĐKKD | Name as per business registration |
| `hint.tenDoanhNghiep` | Theo ĐKKD — TT 99/2025 Điều 4 | Per business registration — TT 99/2025 Article 4 |
| `hint.maSoThue` | 10 hoặc 13 chữ số | 10 or 13 digits |
| `hint.diaChiTruSo` | Địa chỉ trụ sở chính theo ĐKKD | Head office address per business registration |
| `hint.quanThanhPho` | Quận / Thành phố nơi đặt trụ sở | District / City of registered head office |
| `hint.maNganhKtqd` | 5 chữ số — P1: peer lookup từ Damodaran | 5 digits — P1: peer lookup from Damodaran |
| `hint.soDkkd` | Số đăng ký kinh doanh | Business registration number |
| `hint.loaiHinhDN` | Phân loại pháp lý theo Nghị định 01/2021/NĐ-CP | Legal classification per Decree 01/2021/NĐ-CP |
| `hint.cheDoKeToan` | Ảnh hưởng mapping dòng BCTC trên DAT-002 | Affects BCTC line mapping on DAT-002 |
| `hint.thangBatDau` | → Gắn period spine trên SYS-105 | → Attaches period spine on SYS-105 |
| `hint.ngayNiemYet` | Công ty chứng khoán bắt buộc nhập | Mandatory for listed companies |
| `hint.emailKtt` | Email Kế toán trưởng | Chief Financial Officer's email |
| `hint.dienThoai` | Điện thoại liên hệ | Contact phone |
| `hint.daiDienPhapLuat` | Theo ĐKKD — TT 99/2025 Điều 4 | Per business registration — TT 99/2025 Article 4 |
| `badge.p1` | P1 | P1 |
| `badge.optional` | tùy chọn | optional |
| `badge.required` | BB | Req |
| `enum.loaiHinhDN.TNHH_1TV` | Công ty TNHH 1 thành viên | Single-member LLC |
| `enum.loaiHinhDN.TNHH_2TV_PLUS` | Công ty TNHH 2 thành viên trở lên | Multi-member LLC |
| `enum.loaiHinhDN.CTCP` | Công ty cổ phần | Joint-stock company |
| `enum.loaiHinhDN.DNNN` | Doanh nghiệp nhà nước | State-owned enterprise |
| `enum.loaiHinhDN.DNNN_1TV` | DN nhà nước 1 thành viên | Single-member SOE |
| `enum.loaiHinhDN.HOP_TAC` | Doanh nghiệp hợp tác xã | Cooperative |
| `enum.loaiHinhDN.TAM` | Doanh nghiệp tư nhân | Sole proprietorship |
| `enum.loaiHinhDN.KHAC` | Khác | Other |
| `enum.cheDoKeToan.TT_99_2025` | TT 99/2025/TT-BTC (DN đại chúng từ 2025) | TT 99/2025/TT-BTC (Public companies from 2025) |
| `enum.cheDoKeToan.TT_200_2014` | TT 200/2014/TT-BTC (DN đại chúng trước 2025) | TT 200/2014/TT-BTC (Public companies before 2025) |
| `enum.cheDoKeToan.TT_133_2016` | TT 133/2016/TT-BTC (DN nhỏ, siêu nhỏ) | TT 133/2016/TT-BTC (Small/micro enterprises) |
| `enum.thangBatDau.1` | Tháng 1 | January |
| `enum.thangBatDau.4` | Tháng 4 | April |
| `enum.thangBatDau.7` | Tháng 7 | July |
| `enum.thangBatDau.10` | Tháng 10 | October |
| `btn.save` | Lưu thay đổi | Save Changes |
| `btn.cancel` | Hủy bỏ | Cancel |
| `validation.mstRequired` | Mã số thuế bắt buộc. | Tax ID is required. |
| `validation.mstFormat` | MST phải là 10 hoặc 13 chữ số. | Tax ID must be 10 or 13 digits. |
| `validation.tenDnbRequired` | Tên doanh nghiệp bắt buộc. | Company name is required. |
| `validation.diaChiRequired` | Địa chỉ bắt buộc. | Address is required. |
| `validation.loaiHinhRequired` | Loại hình doanh nghiệp bắt buộc. | Business entity type is required. |
| `validation.cheDoRequired` | Thông tư bắt buộc. | Accounting standard is required. |
| `validation.thangRequired` | Tháng bắt đầu năm tài chính bắt buộc. | Fiscal year start month is required. |
| `validation.emailInvalid` | Email không đúng định dạng. | Invalid email format. |
| `confirm.ttChange` | Đổi thông tư sẽ ảnh hưởng mapping dòng BCTC trên DAT-002. Tiếp tục? | Changing accounting standard will affect BCTC line mapping on DAT-002. Continue? |
| `confirm.unsavedChanges` | Bạn có thay đổi chưa lưu. Hủy bỏ? | You have unsaved changes. Cancel? |
| `error.loadFailed` | Không tải được thông tin doanh nghiệp. | Failed to load company information. |
| `error.saveFailed` | Không lưu được. Vui lòng thử lại. | Failed to save. Please try again. |
| `state.loading` | Đang tải thông tin doanh nghiệp... | Loading company information... |
| `state.saved` | Đã lưu thông tin doanh nghiệp. | Company information saved. |
| `messages.loading` | Đang tải... | Loading... |
| `messages.error` | Đã xảy ra lỗi | An error occurred |
| `messages.noData` | Không có dữ liệu | No data |
| `messages.save` | Lưu | Save |
| `messages.cancel` | Hủy | Cancel |
| `messages.delete` | Xóa | Delete |
| `messages.edit` | Sửa | Edit |
| `messages.add` | Thêm | Add |
| `messages.export` | Xuất Excel | Export Excel |
| `messages.refresh` | Làm mới | Refresh |
| `messages.search` | Tìm kiếm | Search |
| `messages.filter` | Lọc | Filter |
| `messages.confirm` | Xác nhận | Confirm |
| `messages.success` | Thành công | Success |
| `messages.required` | Bắt buộc | Required |
| `messages.invalid` | Không hợp lệ | Invalid |

**Total: 91 I18N keys (vi/en paired, identical key sets — parity confirmed). Target: >= 15. Status: PASS.**

---

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của SYS-101A vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`fields.*`/`messages.*`). SPEC §13 dùng keys numeric `SYS101_{N}` (singleton prefix rule). Migration sang registry numeric sẽ thực hiện cùng bước step-5 (code) — không đổi registry trong bước design.

## §14 Liên kết

- Menu: Cài đặt → Doanh nghiệp & BCTC (không có hub SPEC trong repo)
- Domain: [./domain/design.md](./domain/design.md) (canonical §6.1: 22 items, §7: 8 states, §8: CompanySettingsService UC-SYS101-001..003, §10: ALGO index ALGO-SYS101-001..003)
- Entity: [./entity/design.md](./entity/design.md)
- Use cases: [UC-SYS-001](./domain/usecase/UC-SYS-001.md), [UC-SYS-002](./domain/usecase/UC-SYS-002.md) (UC-SYS101-003 migrateAccountingRegime tài liệu hóa trong domain §8)
- I18n: [./i18n/vi.json](./i18n/vi.json) + [./i18n/en.json](./i18n/en.json) (actual — 91 keys each)
- Siblings: [SYS-102](../102/a/SPEC.md) — Thuế suất mô hình · [SYS-103](../103/a/SPEC.md) — Ngân hàng · [SYS-104](../104/a/SPEC.md) — Phân quyền · [SYS-105](../105/a/SPEC.md) — Kỳ phân tích · [SYS-106](../106/a/SPEC.md) — Locale · [SYS-107](../107/a/SPEC.md) — Ngôn ngữ & định dạng
- Downstream: [DAT-002](../../DAT/002/a/SPEC.md) — BCTC import, phụ thuộc `accountingRegime` (BR-SYS101-02 remap)
- Downstream: [SYS-105](../105/a/SPEC.md) — dùng `fiscalYearStartMonth` cho period spine (BC-3)
- P1: industryCode → peer lookup từ Damodaran (hint.maNganhKtqd)
- ALGO: domain/design.md §10 Service Algorithm Index (ALGO-SYS101-001 getCompanySettings, ALGO-SYS101-002 updateCompanySettings, ALGO-SYS101-003 migrateAccountingRegime — service files sinh tại step-5)
