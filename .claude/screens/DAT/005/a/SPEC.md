# DAT-005 — Giả định vận hành phục vụ dự báo

|                   |                                                  |
|-------------------|--------------------------------------------------|
| **Loại**          | Main                                             |
| **Phân hệ**       | DATA                                             |
| **Parent**        | [04-nguon-du-lieu.md](../../04-nguon-du-lieu.md) |
| **Menu**          | Nguồn dữ liệu → Drivers dự báo                   |
| **Persona chính** | KTT, CFO                                         |
| **Priority MVP**  | P1                                               |
| **Độ chín**       | B                                                |

---

## §1. Mục đích

Nguồn *Chi chắc / Thu chắc* bổ sung ngoài AR/AP: lịch trả nợ vay và chi định kỳ — feed MAIN-CF-02 theo schema import
SSOT.

## §2. User story

> Là **CFO**, tôi muốn **import/nhập lịch vay và chi cố định**, để **dự báo dòng tiền 13 tuần không chỉ dựa trên công nợ
mở**.

## §3. Điều kiện vào / Deep-link

| Từ      | Điều kiện            | Đến tiếp |
|---------|----------------------|----------|
| DATA-01 | CF-02 pack thiếu Vay | DATA-05  |
| CF-02   | Thiếu driver         | DATA-05  |

## §4. Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

SDL-B / T2 — Forecast drivers: filter (tab Lịch vay / Chi định kỳ) + multi result (grid theo tab + Preview 13W bar) + action (Tải mẫu, Import, Thêm dòng, Publish, Xem trên CF-02). Phù hợp vì task = lọc loại driver + kết quả grid + hành động nạp; không phải master-detail (SDL-A) hay form cài đặt (SDL-G).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | Tab [Lịch vay / Chi định kỳ] + [Tải mẫu JSON] [Import] [Thêm dòng] [Publish] | R06 |
| Z-SUB | Below Z-CMD | Validate: V-DRV-01…04 · số dòng lỗi | R07 |
| Z-WORK | Center | Grid theo tab + Preview 13W (Tổng chi chắc | Từ vay | Từ định kỳ | bar theo tuần) | R09, R18 |

### 4.3 Wireframe

```
┌─ Z-CMD: Tab: [Lịch vay] [Chi định kỳ]  [Tải mẫu JSON] [Import] [Thêm dòng] [Publish] ─┐
├─ Z-SUB: Validate: V-DRV-01…04 · số dòng lỗi ──────────────────────────────────────────────┤
├─ Z-WORK: Grid theo tab ──────────────────────────────────────────────────────────────────────┤
├─ Z-WORK: Preview 13W: Tổng chi chắc | Từ vay | Từ định kỳ | bar theo tuần ──────────────────┤
├─ Z-CMD (actions) ──────────────────────────────────────────────────────────────────────────────┤
│ [Xem trên CF-02]                                                                                │
└──────────────────────────────────────────────────────────────────────────────────────────────────┘
```

*Wire khóa theo mock HTML + schema IMPORT §6.*

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| driverTabs | Z-CMD | tab strip | ✓ | M | Lịch vay default |
| templateBtn | Z-CMD | [SEC] | — | M | KTT |
| importBtn | Z-CMD | [PRI] | — | M | KTT, QTV |
| addRowBtn | Z-CMD | [PRI] | — | M | KTT, CFO |
| publishBtn | Z-CMD | [PRI] | — | M | KTT |
| viewOnCf02Btn | Z-CMD | [NAV] | — | M | CFO |
| validationSummary | Z-SUB | text | — | L | V-DRV-01…04 + lỗi count |
| loanGrid | Z-WORK | table | — | L | tab Lịch vay; rows = LoanDriverDTO[] |
| loanRow | Z-WORK | row | — | L | — |
| loanId / bankName / dueDate / principal / interest / status | Z-WORK | columns | ✓ | M/S | — |
| recurringGrid | Z-WORK | table | — | L | tab Chi định kỳ; rows = RecurringDriverDTO[] |
| recurringRow | Z-WORK | row | — | L | — |
| name / amount / dayOfMonth / active | Z-WORK | columns | ✓ | M/S | — |
| preview13w | Z-WORK | chart bar | — | L | grain W |
| totalChiChan / tuVay / tuDinhKy | Z-WORK | KPI | — | M | readonly |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| driverTabs | select | switch tab | — | LOADED (tab view) | DAT005_1/2 |
| templateBtn | click | download | GET template | — | DAT005_3 |
| importBtn | click | import + validate | POST /data/drivers/import | IMPORTING → IMPORT_RESULT | DAT005_4 |
| addRowBtn | click | add row | — | EDITING (new row) | DAT005_5 |
| publishBtn | click | publish draft | POST /data/drivers/publish-draft | PUBLISHING → LOADED | DAT005_6 |
| viewOnCf02Btn | click | navigate | — | → MAIN-CF-02 | — |
| preview13w | mount/change | preview | GET /data/drivers/preview-13w | PREVIEWING | DAT005_18/19/20 |

### 4.6 Exceptions

| Exception | Reason | Impact | Alternative |
|-----------|--------|--------|-------------|
| No data returned | Empty dataset or API returns null | Show empty state with guidance message | Prompt user to configure data source or retry |
| Network error / timeout | API unreachable or slow response | Toast error; screen may show stale cached data | Retry button; fallback to cached data if available |
| Permission denied | User lacks role/privilege for this screen | Screen locked or shows access-denied message | Redirect to accessible screen; prompt admin |
### 4.7 ALGO Mapping

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| loanGrid | ALGO-DAT005-001 (getDrivers) | `LoanDriverDTO[]` |
| recurringGrid | ALGO-DAT005-001 (getDrivers) | `RecurringDriverDTO[]` |
| preview13w bars | ALGO-DAT005-001 (getDrivers) | `Preview13WDTO.weeks[]` |
| totalChiChan / tuVay / tuDinhKy | ALGO-DAT005-001 (getDrivers) | `Preview13WDTO.totalChiChan / tuVay / tuDinhKy` |
| statusBadge | ALGO-DAT005-001 (getDrivers) | `LoanDriverDTO.status` (Due/Paid; Paid không vào preview 13W — quy tắc 9.5) |
| importBtn action | ALGO-DAT005-003 (importDrivers) | `DriverImportResult` |
| publishBtn action | ALGO-DAT005-004 (publishDraft) | `PublishResult` |
| addRowBtn action | ALGO-DAT005-002 (updateDriver) | `ForecastDriverDTO` |

## §5. Trường & control

| Mã           | Nhãn VN          | Kiểu | BB | Nguồn / Ghi chú            |
|--------------|------------------|------|:--:|----------------------------|
| `loanId`     | Hợp đồng vay     | Text | ✓  | Tab A · unique với dueDate |
| `bankName`   | Ngân hàng        | Text | ✓  |                            |
| `dueDate`    | Ngày đến hạn     | Date | ✓  | `yyyy-MM-dd`               |
| `principal`  | Gốc              | Tiền | ✓  | VND                        |
| `interest`   | Lãi              | Tiền | ✓  | Có thể 0                   |
| `status`     | Trạng thái       | Enum | ✓  | `Due` \| `Paid`            |
| `name`       | Tên khoản chi    | Text | ✓  | Tab B                      |
| `amount`     | Số tiền          | Tiền | ✓  |                            |
| `dayOfMonth` | Ngày trong tháng | Số   | ✓  | 1–28                       |
| `active`     | Bật/tắt          | Bool | ✓  |                            |
| `currency`   | Tiền tệ          | Text | ✓  | VND (meta)                 |

### 5.1 Table · Chart · Đa kỳ

|                 | Giá trị                                   |
|-----------------|-------------------------------------------|
| AnalysisMode    | Preview calendar 13W (grain W)            |
| Grain · Horizon | D theo dueDate; M cho recurring           |
| Bảng            | 2 grid tab                                |
| Chart           | Bar chi chắc 13 tuần                      |
| series_id       | `cf.forecast.committed_out` (sau publish) |
| TC-01…05        | N/A trên DATA; CF-02 sau feed             |

### 5.2 Quy tắc & validation

1. `dueDate` quá khứ + `status=Due` → **warn** (không block publish).
2. `dayOfMonth` ∈ [1, 28].
3. Unique (`loanId`, `dueDate`); unique `name` trong recurring active.
4. Feed → CF-02 cột Chi chắc (gốc+lãi Due trong horizon + recurring active).
5. `Paid` không đưa vào preview 13W.

## §6. Hành động

| Nút                      | Kết quả            | Quyền    |
|--------------------------|--------------------|----------|
| **Tải mẫu**              | `cf_drivers.json`  | KTT      |
| **Import**               | Validate V-DRV-*   | KTT, QTV |
| **Thêm dòng**            | Row mới            | KTT, CFO |
| **Publish nháp drivers** | DATA-01 pack CF-02 | KTT      |
| **Xem trên CF-02**       | Deep-link forecast | CFO      |

## §7. API / Dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §4 Value Objects, §5 Entity & Aggregate Root, §8 Domain Service API Endpoints (Request/Response).

| Method | Resource                          | DTO                                      |
|--------|-----------------------------------|------------------------------------------|
| GET    | `/data/drivers/loans`             | → `LoanDriverDTO[]`                      |
| GET    | `/data/drivers/recurring`         | → `RecurringDriverDTO[]`                 |
| POST   | `/data/drivers/import`            | `ImportDriverCommand`                    |
| PUT    | `/data/drivers/loans`             | `UpdateLoanCommand`                      |
| PUT    | `/data/drivers/recurring`         | `UpdateRecurringCommand`                 |
| POST   | `/data/drivers/publish-draft`     | `PublishDraftCommand`                    |
| GET    | `/data/drivers/preview-13w?asOf=` | → `Preview13WDTO`                        |

### 7.1 Request DTO

```typescript
interface DriverQuery {
    type: 'LOAN' | 'RECURRING';
}

interface Preview13WQuery {
    asOf: string;
}

interface ImportDriverCommand {
    fileContent: string;
    fileType: 'JSON' | 'EXCEL';
}

interface UpdateLoanCommand {
    loanId: string;
    status: 'Due' | 'Paid';
}

interface UpdateRecurringCommand {
    name: string;
    active: boolean;
}

interface PublishDraftCommand {
    driverId?: string;
}
```

### 7.2 Result DTO

```typescript
interface LoanDriverDTO {
    loanId: string;
    bankName: string;
    dueDate: string;
    principal: number;
    interest: number;
    status: 'Due' | 'Paid';
}

interface RecurringDriverDTO {
    name: string;
    amount: number;
    dayOfMonth: number;
    active: boolean;
}

interface Preview13WDTO {
    weeks: { week: string; totalChiChan: number; tuVay: number; tuDinhKy: number }[];
    totalChiChan: number;
    tuVay: number;
    tuDinhKy: number;
}

interface DriverSummaryDTO {
    driverId: string;
    type: 'LOAN' | 'RECURRING';
    itemCount: number;
    preview13w: Preview13WDTO;
}
```

### 7.3 Enums

| Enum          | Values                          |
|---------------|---------------------------------|
| `DriverType`  | `LOAN` (Lịch vay), `RECURRING` (Chi định kỳ) |
| `LoanStatus`  | `Due`, `Paid`                   |
| `CertificationStatus` | `DRAFT` (Nháp), `CERTIFIED` (Đã chốt) |

## §8. Empty / Error states

| State                | Copy VN                                                         |
|----------------------|-----------------------------------------------------------------|
| Chưa có driver       | *"Chưa có lịch vay/chi định kỳ — CF-02 có thể thiếu chi chắc."* |
| Import lỗi           | *"{n} dòng lỗi — [Xuất lỗi] / xem V-DRV."*                      |
| Trùng loanId+dueDate | *"Dòng trùng — kiểm tra lại."*                                  |

## §9. State Machine

```text
INITIAL ──(mount)──► LOADING ──(GET /data/drivers/{tab} OK)──► LOADED (tab Lịch vay)
LOADED ──(tab Chi định kỳ)──► LOADED (recurring view)
LOADED ──(Import)──► IMPORTING ──(OK)──► IMPORT_RESULT
IMPORT_RESULT ──(0 lỗi)──► PUBLISHING (Publish) ──(OK)──► LOADED (DATA-01 pack CF-02 cập nhật)
IMPORT_RESULT ──(n lỗi)──► LOADED (bảng lỗi V-DRV)
LOADED ──(Thêm dòng)──► EDITING ──(save)──► LOADED
LOADED ──(Preview 13W)──► PREVIEWING ──(OK)──► LOADED (bar chart)
LOADED ──(dueDate quá khứ + status=Due)──► LOADED + OVERDUE_WARN (warn, không block — quy tắc 9.1)
LOADING / IMPORTING / PUBLISHING ──(lỗi)──► ERROR ──(retry)──► LOADING
```

| State | Trigger | UI |
|---|---|---|
| `INITIAL` | Screen mount | Skeleton grids |
| `LOADING` | GET drivers in-flight | Skeleton |
| `LOADED` | DriverDTO[] received | Grid + preview 13W |
| `IMPORTING` | Import file | Upload + validate in-flight |
| `IMPORT_RESULT` | Import done | Error table (nếu có) |
| `EDITING` | Thêm dòng | New row editor |
| `PUBLISHING` | Publish nháp | Spinner on [Publish] |
| `PREVIEWING` | Preview 13W | Bar chart loading |
| `OVERDUE_WARN` | Due date in past | Warn banner |
| `ERROR` | API/network failure | Error banner + Retry |

Schema + sample: [IMPORT-SCHEMAS §6](../../../ba-prototype/mock/IMPORT-SCHEMAS.md) · [
`cf_drivers.json`](../../../ba-prototype/mock/samples/cf_drivers.json).

## §10. §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).

**§36A items traced (from this SPEC's actual UI):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | pageTitle | display | Drivers title | — | — | — | LOADED |
| 2 | driverTabs | tab strip | Driver type tabs | `DriverQuery.type` | — | UC-DATA-05 | LOADED |
| 3 | templateBtn | button [SEC] | Download template | — | — | UC-DATA-05 | LOADED |
| 4 | importBtn | button [PRI] | Import | — | ALGO-DAT005-003 | UC-DATA-05 | IMPORTING |
| 5 | addRowBtn | button [PRI] | Add row | — | ALGO-DAT005-002 | UC-DATA-05 | EDITING |
| 6 | publishBtn | button [PRI] | Publish draft | — | ALGO-DAT005-004 | UC-DATA-05 | PUBLISHING |
| 7 | viewOnCf02Btn | button [NAV] | Open CF-02 | — | — | — | LOADED |
| 8 | validationSummary | text | V-DRV validation | — | ALGO-DAT005-006 | — | IMPORT_RESULT |
| 9 | loanGrid | table | Loan schedule drivers | `LoanDriverDTO[]` | ALGO-DAT005-001 | UC-DATA-05 | LOADED |
| 10 | loanRow | row | Single loan driver | `LoanDriverDTO` | ALGO-DAT005-001 | — | LOADED |
| 11 | loanId | column text | Loan contract ID | `LoanDriverDTO.loanId` | ALGO-DAT005-001 | — | LOADED |
| 12 | bankName | column text | Bank name | `LoanDriverDTO.bankName` | ALGO-DAT005-001 | — | LOADED |
| 13 | dueDate | column date | Due date | `LoanDriverDTO.dueDate` | ALGO-DAT005-001 | — | LOADED |
| 14 | principal | column money | Principal | `LoanDriverDTO.principal` | ALGO-DAT005-001 | — | LOADED |
| 15 | interest | column money | Interest | `LoanDriverDTO.interest` | ALGO-DAT005-001 | — | LOADED |
| 16 | statusEnum | column enum | Due/Paid | `LoanDriverDTO.status` | ALGO-DAT005-001 | — | LOADED |
| 17 | recurringGrid | table | Recurring drivers | `RecurringDriverDTO[]` | ALGO-DAT005-001 | UC-DATA-05 | LOADED |
| 18 | recurringRow | row | Single recurring driver | `RecurringDriverDTO` | ALGO-DAT005-001 | — | LOADED |
| 19 | name / amount / dayOfMonth / active | columns | Recurring details | `RecurringDriverDTO.*` | ALGO-DAT005-001 | — | LOADED |
| 20 | preview13w | chart bar | 13-week committed outflow | `Preview13WDTO.weeks[]` | ALGO-DAT005-001 | UC-DATA-05 | PREVIEWING |
| 21 | totalChiChan / tuVay / tuDinhKy | KPI | Preview totals | `Preview13WDTO` | ALGO-DAT005-001 | UC-DATA-05 | PREVIEWING |
| 22 | loadingSkeleton | skeleton | Loading | — | — | — | LOADING |

**Total: 22 items. Status: PASS (≥10).**

## §11. §36B Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §36A: 22 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-DATA-05 |
| 4 | §4 SDL Pattern Decision (SDL-B / T2) | PASS | §4 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK) | PASS | §4 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4 |
| 7 | §4 Slot Sheet | PASS | §4 |
| 8 | §4 Binding Sheet | PASS | §4 |
| 9 | TypeScript DTO interfaces present | PASS | §7 |
| 10 | State Machine present (≥3 states) | PASS | §9: 10 states |
| 11 | I18N keys ≥15 with screen prefix | PASS | §13: 23 keys `DAT005_N` |
| 12 | §14 Liên kết (back links) | PASS | §14 |
| 13 | §36B checklist itself present | PASS | This section |

## §12. Damodaran BC Mapping

| BC | Domain Concept | Formula | Regulatory Ref | Screen Item |
|---|---|---|---|---|
| — | Data Governance — data governance screen | No financial calculation formula applies | — | data readiness / import slots |

> **Note**: DAT-005A is a data-governance screen — no direct Damodaran valuation BC applies (Damodaran metrics XIRR, CAGR, Sharpe, etc. are not applicable). Period handling aligns with the downstream TSX/CFN screens that consume certified data (BC-3 Time Spine).

> **Source:** domain/design.md — Damodaran Refs (none — governance screen). Traceability per §10 §36A.

## §13. I18N keys

| Key | Label |
|---|---|
| DAT005_1 | Lịch vay |
| DAT005_2 | Chi định kỳ |
| DAT005_3 | Tải mẫu JSON |
|DAT005_4|Nhập|
| DAT005_5 | Thêm dòng |
| DAT005_6 | Publish |
| DAT005_7 | Hợp đồng vay |
| DAT005_8 | Ngân hàng |
| DAT005_9 | Ngày đến hạn |
| DAT005_10 | Gốc |
| DAT005_11 | Lãi |
| DAT005_12 | Trạng thái |
| DAT005_13 | Tên khoản chi |
| DAT005_14 | Số tiền |
| DAT005_15 | Ngày trong tháng |
| DAT005_16 | Bật/tắt |
| DAT005_17 | Tiền tệ |
| DAT005_18 | Tổng chi chắc |
| DAT005_19 | Từ vay |
| DAT005_20 | Từ định kỳ |
| DAT005_21 | Chưa có driver |
|DAT005_22|Nhập lỗi|
| DAT005_23 | Trùng loanId |

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của DAT-005A vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`fields.*`/`messages.*`). SPEC §13 dùng keys numeric `DAT005_{N}` (singleton prefix rule). Migration sang registry numeric sẽ thực hiện cùng bước step-5 (code) — không đổi registry trong bước design.

## §14. Liên kết

- Parent: [04-nguon-du-lieu.md](../../04-nguon-du-lieu.md)
- CF-02: [MAIN-CF-02](../MAIN-CF-02/)
- Schema: [IMPORT-SCHEMAS](../../../ba-prototype/mock/IMPORT-SCHEMAS.md)

---

### 14.1 UAT tối thiểu

| ID            | Given                    | When             | Then                     |
|---------------|--------------------------|------------------|--------------------------|
| UAT-DATA05-01 | Sample `cf_drivers.json` | Import + Publish | DATA-01 CF-02 Vay = Đủ   |
| UAT-DATA05-02 | Chi lương ngày 5         | CF-02            | Xuất hiện tuần tương ứng |
| UAT-DATA05-03 | status=Paid              | Preview 13W      | Không cộng vào tổng      |
| UAT-DATA05-04 | dayOfMonth=31            | Import           | Lỗi V-DRV-03             |

### 14.2 Cần bổ sung (review)

| # | Thiếu                        | Mức | Đề xuất                    |
|---|------------------------------|:---:|----------------------------|
| 1 | Thu chắc / lịch thu ngoài AR | P1  | Mở rộng schema `inflows[]` |
| 2 | Multi-currency drivers       | Out | MVP VND only               |

**Đã đóng:** Schema import + sample + wire preview 13W (G2 dư).
