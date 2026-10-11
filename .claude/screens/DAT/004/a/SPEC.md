# DAT-004 — Công nợ mở (Phải thu / Phải trả)

|                   |                                                  |
|-------------------|--------------------------------------------------|
| **Loại**          | Main                                             |
| **Phân hệ**       | DATA                                             |
| **Parent**        | [04-nguon-du-lieu.md](../../04-nguon-du-lieu.md) |
| **Menu**          | Nguồn dữ liệu → Công nợ mở                       |
| **Persona chính** | KTT, QTV                                         |
| **Priority MVP**  | P0                                               |
| **Độ chín**       | B                                                |

---

## §1. Mục đích

Nạp open items AR/AP chi tiết cho aging, DSO/DPO và feed thu/chi chắc vào CF-02 — không ghi nhận thu/chi kế toán.

## §2. User story

> Là **KTT**, tôi muốn **import danh sách hóa đơn phải thu/trả còn mở**, để **APAR phân tích và CF dự báo dùng lịch
thu/chi thực**.

## §3. Điều kiện vào / Deep-link

| Từ         | Điều kiện   | Đến tiếp              |
|------------|-------------|-----------------------|
| DATA-01    | AR/AP Thiếu | DATA-04 tab tương ứng |
| APAR-01/02 | Mở nguồn    | DATA-04               |

## §4. Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

SDL-B / T2 — Open items data: filter (tab Phải thu / Phải trả + asOf) + multi result (tóm tắt + grid open items + bucket preview) + action (Import, Xem trước, Publish nháp, Xuất lỗi dòng, Mở APAR insight). Phù hợp vì task = lọc AR/AP + kết quả grid + hành động nạp; không phải master-detail (SDL-A) hay form cài đặt (SDL-G).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | Tab [Phải thu / Phải trả] + asOf + [Import] [Xem trước] [Publish nháp AR/AP] [Xuất lỗi dòng] | R06 |
| Z-SUB | Below Z-CMD | KPI: Tổng mở · Số dòng · Lỗi validate | R07 |
| Z-WORK | Center | Grid open items (Mã HĐ | Đối tác | Ngày PH | Hạn TT | Gốc | Còn nợ | Quá hạn) | R09, R18 |

### 4.3 Wireframe

```
┌─ Z-CMD: Tab: [Phải thu] [Phải trả]  asOf: [30/06/2026] ────────────────────────────────┐
│ [Import] [Xem trước] [Publish nháp AR/AP] [Xuất lỗi dòng]                                │
├─ Z-SUB: Tóm tắt: Tổng mở | Số dòng | Lỗi validate ────────────────────────────────────────┤
├─ Z-WORK: Grid: Mã HĐ | Đối tác | Ngày PH | Hạn TT | Gốc | Còn nợ | Quá hạn (ngày) ───────┤
├─ Z-CMD (actions) ───────────────────────────────────────────────────────────────────────────┤
│ [Mở APAR insight] (sau khi Đủ)                                                              │
└──────────────────────────────────────────────────────────────────────────────────────────────┘
```

*Wire §4 — **đã khóa**: 2 tab AR/AP + Import → Preview → Publish nháp; cột dpd + bucket preview trước khi đẩy APAR.*

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| arTab / apTab | Z-CMD | tab strip | ✓ | M | Phải thu default |
| asOfSelector | Z-CMD | [__] date | ✓ | S | EOM khuyến nghị |
| importBtn | Z-CMD | [PRI] | — | M | KTT, QTV |
| previewBtn | Z-CMD | [SEC] | — | M | KTT |
| publishBtn | Z-CMD | [PRI] | — | M | KTT |
| exportErrorBtn | Z-CMD | [SEC] | — | M | KTT |
| openAparBtn | Z-CMD | [NAV] | — | M | CFO, KTT; enabled khi Đủ (UAT-03) |
| totalOpen | Z-SUB | KPI money | — | M | readonly |
| itemCount | Z-SUB | KPI số | — | S | readonly |
| errorCount | Z-SUB | KPI số | — | S | readonly |
| openItemGrid | Z-WORK | table | — | L | rows = OpenItemDTO[] |
| itemRow | Z-WORK | row | — | L | — |
| invoiceId / doiTac | Z-WORK | column text | — | M | — |
| ngayPhatHanh / hanThanhToan | Z-WORK | column date | — | S | — |
| soTienGoc / soTienConNo | Z-WORK | column money | — | M | — |
| quaHanNgay | Z-WORK | column số | — | S | `max(0, asOf−Hạn)` |
| bucketBadge | Z-WORK | column badge | — | S | CURRENT…PD90P preview |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| arTab / apTab | select | switch type | — | LOADING → LOADED | DAT004_1/2 |
| asOfSelector | change | reload | — | LOADING → LOADED | DAT004_3 |
| importBtn | click | import + validate | POST /data/arap/import | IMPORTING → IMPORT_RESULT | DAT004_4 |
| previewBtn | click | preview buckets | GET /data/arap/summary-by-bucket | PREVIEWING | DAT004_5 |
| publishBtn | click | publish draft | POST /data/arap/publish-draft | PUBLISHING → LOADED | DAT004_6 |
| exportErrorBtn | click | export errors | GET /data/arap/validation-errors | — | DAT004_7 |
| openAparBtn | click | navigate | — | → APAR-01/02 (khi Đủ) | — |

### 4.6 Exceptions

| Exception | Reason | Impact | Alternative |
|-----------|--------|--------|-------------|
| No data returned | Empty dataset or API returns null | Show empty state with guidance message | Prompt user to configure data source or retry |
| Network error / timeout | API unreachable or slow response | Toast error; screen may show stale cached data | Retry button; fallback to cached data if available |
| Permission denied | User lacks role/privilege for this screen | Screen locked or shows access-denied message | Redirect to accessible screen; prompt admin |
### 4.7 ALGO Mapping

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| openItemGrid | ALGO-DAT004-001 (getOpenItems) | `OpenItemDTO[]` |
| totalOpen / itemCount | ALGO-DAT004-006 (getSummaryByBucket) | `ARAPSummaryDTO.totalOutstanding / itemCount` |
| bucketBadge | ALGO-DAT004-007 (computeAgingBucket) | `OpenItemDTO.bucket` |
| quaHanNgay | ALGO-DAT004-007 (computeAgingBucket) | `OpenItemDTO.soNgayQuaHan` |
| preview buckets | ALGO-DAT004-006 (getSummaryByBucket) | `ARAPSummaryDTO.bucketBreakdown[]` |
| import errors | ALGO-DAT004-004 (importARAP) | `ARAPValidationErrorDTO[]` |
| importBtn action | ALGO-DAT004-004 (importARAP) | `ImportResult` |
| publishBtn action | ALGO-DAT004-005 (publishDraft) | `PublishResult` |

## §5. Trường & control

| Mã             | Nhãn VN             | Kiểu | BB | Nguồn / Ghi chú                            |
|----------------|---------------------|------|:--:|--------------------------------------------|
| `invoiceId`    | Mã hóa đơn          | Text | ✓  |                                            |
| `DoiTac`       | Đối tác (KH/NCC)    | Text | ✓  |                                            |
| `NgayPhatHanh` | Ngày phát hành      | Date | ✓  |                                            |
| `HanThanhToan` | Hạn thanh toán      | Date | ✓  |                                            |
| `SoTienGoc`    | Số tiền gốc         | Tiền | ✓  |                                            |
| `SoTienConNo`  | Còn nợ              | Tiền | ✓  |                                            |
| `QuaHanNgay`   | Quá hạn (ngày)      | Số   |    | `max(0, asOf−Hạn)` — preview map bucket G3 |
| `bucket_id`    | Bucket              | Enum |    | Preview theo chuẩn APAR (CURRENT…PD90P)    |
| `Loai`         | Phải thu / Phải trả | Tab  | ✓  | SRC_AR / SRC_AP                            |
| `asOf`         | Ngày snapshot       | Date | ✓  | EOM khuyến nghị                            |

### 5.1 Table · Chart · Đa kỳ

|                       | Giá trị                   |
|-----------------------|---------------------------|
| AnalysisMode mặc định | SINGLE snapshot asOf      |
| Grain · Horizon       | Snapshot theo kỳ EOM      |
| Bảng                  | Grid open items           |
| Chart                 | N/A (APAR có aging chart) |
| series_id             | N/A                       |
| TC-01…05              | N/A                       |

### 5.2 Quy tắc & validation

1. V-AR-01/02 từ schemas.
2. Không UX ghi nhận thu/chi — chỉ refresh file/API.
3. Hạn mức SET-APAR-01 dùng trên APAR (master có thể setting).

## §6. Hành động

| Nút                    | Kết quả          | Quyền    |
|------------------------|------------------|----------|
| **Import**             | Validate V-AR/AP | KTT, QTV |
| **Xem trước**          | Preview          | KTT      |
| **Publish nháp AR/AP** | DATA-01 cập nhật | KTT      |
| **Xuất lỗi dòng**      | Excel lỗi        | KTT      |
| **Mở APAR insight**    | → APAR-01/02     | CFO, KTT |

## §7. API / Dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §4 Value Objects, §5 Entity & Aggregate Root, §8 Domain Service API Endpoints (Request/Response).

| Method | Resource                       | DTO                                          |
|--------|--------------------------------|----------------------------------------------|
| GET    | `/data/arap?type=AR&asOf=`     | `ARAPQuery` → `OpenItemDTO[]`               |
| GET    | `/data/arap?type=AP&asOf=`     | `ARAPQuery` → `OpenItemDTO[]`               |
| GET    | `/data/arap/summary-by-bucket` | `SummaryQuery` → `ARAPSummaryDTO`            |
| POST   | `/data/arap/import`            | `ImportARAPCommand` → `ARAPValidationErrorDTO[]` |
| POST   | `/data/arap/publish-draft`      | `PublishDraftCommand`                        |
| GET    | `/data/arap/validation-errors`  | → `ARAPValidationErrorDTO[]`                |

### 7.1 Request DTO

```typescript
interface ARAPQuery {
    type: 'AR' | 'AP';
    asOf: string;
}

interface SummaryQuery {
    type: 'AR' | 'AP';
}

interface ImportARAPCommand {
    type: 'AR' | 'AP';
    fileContent: string;
    fileType: 'JSON' | 'EXCEL';
}

interface PublishDraftCommand {
    type: 'AR' | 'AP';
    asOf: string;
}
```

### 7.2 Result DTO

```typescript
interface OpenItemDTO {
    openItemId: string;
    loaiCongNo: 'AR' | 'AP';
    maKhachHang: string;
    tenDoiTuong: string;
    soTienConNo: number;
    hanTra: string;
    soNgayQuaHan: number;
    bucket: 'CURRENT' | 'BUCKET_1_30' | 'BUCKET_31_60' | 'BUCKET_61_90' | 'BUCKET_90P';
    earTag: 'ON_TIME' | 'WARNING' | 'OVERDUE';
    nguonLoai: 'Invoice' | 'Manual' | 'Import';
}

interface ARAPSummaryDTO {
    loaiCongNo: 'AR' | 'AP';
    itemCount: number;
    totalOutstanding: number;
    bucketBreakdown: BucketSummaryDTO[];
}

interface BucketSummaryDTO {
    loaiCongNo: 'AR' | 'AP';
    bucket: string;
    totalOutstanding: number;
    itemCount: number;
}

interface ARAPValidationErrorDTO {
    row: number;
    field: string;
    errorCode: string;
    message: string;
}
```

### 7.3 Enums

| Enum        | Values                                                                          |
|-------------|---------------------------------------------------------------------------------|
| `LoaiCongNo`| `AR` (Phải thu), `AP` (Phải trả)                                               |
| `AgingBucket`| `CURRENT` (Đúng hạn), `BUCKET_1_30`, `BUCKET_31_60`, `BUCKET_61_90`, `BUCKET_90P` |
| `EARTag`    | `ON_TIME` (Đúng hạn), `WARNING` (Cảnh báo), `OVERDUE` (Quá hạn)              |
| `NguonLoai` | `Invoice`, `Manual`, `Import`                                                   |
| `CertificationStatus` | `DRAFT` (Nháp), `CERTIFIED` (Đã chốt)                               |

## §8. Empty / Error states

| State       | Copy VN                                  |
|-------------|------------------------------------------|
| Chưa import | *"Chưa có dữ liệu công nợ mở. [Import]"* |
| Dòng lỗi    | *"{n} dòng không hợp lệ — [Xuất lỗi]"*   |
| Stale asOf  | Badge *Stale* theo SET-DATA-03           |

## §9. State Machine

```text
INITIAL ──(mount)──► LOADING ──(GET /data/arap?type=AR&asOf= OK)──► LOADED (tab Phải thu)
LOADED ──(tab Phải trả)──► LOADED (AP view)
LOADED ──(Import)──► IMPORTING ──(OK)──► IMPORT_RESULT
IMPORT_RESULT ──(0 lỗi)──► PUBLISHING (Publish nháp AR/AP) ──(OK)──► LOADED (DATA-01 cập nhật)
IMPORT_RESULT ──(n lỗi)──► LOADED (bảng lỗi V-AR/AP — quy tắc 9.1)
LOADED ──(Xem trước)──► PREVIEWING (bucket preview theo chuẩn APAR)
LOADED ──(Đủ AR/AP)──► LOADED ([Mở APAR insight] enabled — UAT-03)
LOADED ──(asOf stale)──► LOADED + STALE badge (SET-DATA-03)
LOADING / IMPORTING / PUBLISHING ──(lỗi)──► ERROR ──(retry)──► LOADING
```

| State | Trigger | UI |
|---|---|---|
| `INITIAL` | Screen mount | Skeleton grid |
| `LOADING` | GET open items in-flight | Skeleton |
| `LOADED` | OpenItemDTO[] received | Summary + grid |
| `IMPORTING` | Import file | Upload + validate in-flight |
| `IMPORT_RESULT` | Import done | Error table (nếu có) |
| `PREVIEWING` | Xem trước | Bucket breakdown (CURRENT…PD90P) |
| `PUBLISHING` | Publish nháp | Spinner on [Publish nháp AR/AP] |
| `STALE` | asOf stale | Badge *Stale* |
| `ERROR` | API/network failure | Error banner + Retry |

Schema §3–§4: `ar_open_items.json`, `ap_open_items.json`.

## §10. §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).

**§36A items traced (from this SPEC's actual UI):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | pageTitle | display | Open items title | — | — | — | LOADED |
| 2 | arTab / apTab | tab strip | AR/AP selector | `ARAPQuery.type` | — | UC-DATA-04 | LOADED |
| 3 | asOfSelector | date input | Snapshot date | `ARAPQuery.asOf` | — | UC-DATA-04 | LOADED |
| 4 | importBtn | button [PRI] | Import | — | ALGO-DAT004-004 | UC-DATA-04 | IMPORTING |
| 5 | previewBtn | button [SEC] | Preview buckets | — | ALGO-DAT004-006 | UC-DATA-04 | PREVIEWING |
| 6 | publishBtn | button [PRI] | Publish draft | — | ALGO-DAT004-005 | UC-DATA-04 | PUBLISHING |
| 7 | exportErrorBtn | button [SEC] | Export error rows | — | ALGO-DAT004-004 | UC-DATA-04 | LOADED |
| 8 | openAparBtn | button [NAV] | Open APAR insight | — | — | — | LOADED (Đủ) |
| 9 | totalOpen | KPI money | Total outstanding | `ARAPSummaryDTO.totalOutstanding` | ALGO-DAT004-006 | UC-DATA-04 | LOADED |
| 10 | itemCount | KPI số | Item count | `ARAPSummaryDTO.itemCount` | ALGO-DAT004-006 | UC-DATA-04 | LOADED |
| 11 | errorCount | KPI số | Validation errors | — | ALGO-DAT004-004 | — | LOADED |
| 12 | openItemGrid | table | Open items | `OpenItemDTO[]` | ALGO-DAT004-001 | UC-DATA-04 | LOADED |
| 13 | itemRow | row | Single item | `OpenItemDTO` | ALGO-DAT004-001 | — | LOADED |
| 14 | invoiceId | column text | Invoice ID | `OpenItemDTO.openItemId` | ALGO-DAT004-001 | — | LOADED |
| 15 | doiTac | column text | Counterparty | `OpenItemDTO.tenDoiTuong` | ALGO-DAT004-001 | — | LOADED |
| 16 | ngayPhatHanh | column date | Issue date | `OpenItemDTO` (input map) | ALGO-DAT004-001 | — | LOADED |
| 17 | hanThanhToan | column date | Due date | `OpenItemDTO.hanTra` | ALGO-DAT004-001 | — | LOADED |
| 18 | soTienGoc | column money | Original amount | — | — | — | LOADED |
| 19 | soTienConNo | column money | Outstanding | `OpenItemDTO.soTienConNo` | ALGO-DAT004-001 | — | LOADED |
| 20 | quaHanNgay | column số | Days overdue | `OpenItemDTO.soNgayQuaHan` | ALGO-DAT004-007 | — | LOADED |
| 21 | bucketBadge | column badge | Aging bucket | `OpenItemDTO.bucket` | ALGO-DAT004-007 | — | LOADED |
| 22 | earTag | hidden | EAR tag | `OpenItemDTO.earTag` | ALGO-DAT004-008 | — | LOADED |
| 23 | loadingSkeleton | skeleton | Loading | — | — | — | LOADING |

**Total: 23 items. Status: PASS (≥10).**

## §11. §36B Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §36A: 23 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-DATA-04 |
| 4 | §4 SDL Pattern Decision (SDL-B / T2) | PASS | §4 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK) | PASS | §4 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4 |
| 7 | §4 Slot Sheet | PASS | §4 |
| 8 | §4 Binding Sheet | PASS | §4 |
| 9 | TypeScript DTO interfaces present | PASS | §7 |
| 10 | State Machine present (≥3 states) | PASS | §9: 9 states |
| 11 | I18N keys ≥15 with screen prefix | PASS | §13: 18 keys `DAT004_N` |
| 12 | §14 Liên kết (back links) | PASS | §14 |
| 13 | §36B checklist itself present | PASS | This section |

## §12. Damodaran BC Mapping

| BC | Domain Concept | Formula | Regulatory Ref | Screen Item |
|---|---|---|---|---|
| — | Data Governance — data governance screen | No financial calculation formula applies | — | data readiness / import slots |

> **Note**: DAT-004A is a data-governance screen — no direct Damodaran valuation BC applies (Damodaran metrics XIRR, CAGR, Sharpe, etc. are not applicable). Period handling aligns with the downstream TSX/CFN screens that consume certified data (BC-3 Time Spine).

> **Source:** domain/design.md — Damodaran Refs (none — governance screen). Traceability per §10 §36A.

## §13. I18N keys

| Key | Label |
|---|---|
| DAT004_1 | Phải thu |
| DAT004_2 | Phải trả |
| DAT004_3 | Ngày snapshot |
|DAT004_4|Nhập|
| DAT004_5 | Xem trước |
| DAT004_6 | Publish nháp |
| DAT004_7 | Xuất lỗi dòng |
| DAT004_8 | Mã hóa đơn |
| DAT004_9 | Đối tác (KH/NCC) |
| DAT004_10 | Ngày phát hành |
| DAT004_11 | Hạn thanh toán |
| DAT004_12 | Số tiền gốc |
| DAT004_13 | Còn nợ |
| DAT004_14 | Quá hạn (ngày) |
| DAT004_15 | Tóm tắt |
| DAT004_16 | Chưa import |
| DAT004_17 | Dòng lỗi |
|DAT004_18|Lỗi thời asOf|

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của DAT-004A vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`fields.*`/`messages.*`). SPEC §13 dùng keys numeric `DAT004_{N}` (singleton prefix rule). Migration sang registry numeric sẽ thực hiện cùng bước step-5 (code) — không đổi registry trong bước design.

## §14. Liên kết

- Parent: [04-nguon-du-lieu.md](../../04-nguon-du-lieu.md)
- APAR: [03-phan-he-cong-no.md](../../03-phan-he-cong-no.md)

---

### 14.1 UAT tối thiểu

| ID            | Given            | When    | Then                   |
|---------------|------------------|---------|------------------------|
| UAT-DATA04-01 | Sample AR hợp lệ | Publish | DATA-01 AR = Đủ        |
| UAT-DATA04-02 | Còn nợ > gốc     | Import  | Lỗi validate           |
| UAT-DATA04-03 | Đủ AR            | Mở APAR | Link APAR-01 hoạt động |

### 14.2 Cần bổ sung (review)

| # | Thiếu                         | Mức | Đề xuất  |
|---|-------------------------------|:---:|----------|
| 1 | Import master hạn mức đối tác | P1  | SET-APAR |

**Đã đóng:** Layout Import/Publish + preview bucket (G2/G3 liên kết).
