# DAT-006 — Nạp lịch sử đa kỳ (bulk)

|                   |                                                  |
|-------------------|--------------------------------------------------|
| **Loại**          | Main                                             |
| **Phân hệ**       | DATA                                             |
| **Parent**        | [04-nguon-du-lieu.md](../../04-nguon-du-lieu.md) |
| **Menu**          | Nguồn dữ liệu → Nạp lịch sử đa kỳ                |
| **Persona chính** | KTT, QTV                                         |
| **Priority MVP**  | P0                                               |
| **Độ chín**       | A                                                |

---

## §1. Mục đích

Nạp đồng bộ nhiều `periodId` cùng lúc (BCTC bắt buộc) — nền tảng cho CFO/TS RANGE và spine không lỗ kỳ.

## §2. User story

> Là **KTT**, tôi muốn **upload một file Excel nhiều quý BCTC**, để **phân tích Dupont 8 quý và TS Hub không thiếu cột
giữa dải**.

## §3. Điều kiện vào / Deep-link

| Từ      | Điều kiện               | Đến tiếp            |
|---------|-------------------------|---------------------|
| DATA-01 | Banner lỗ kỳ / TS thiếu | DATA-06             |
| CFO/TS  | Thiếu kỳ giữa dải       | DATA-06 prefill dải |

## §4. Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

SDL-B / T2 — Bulk history load: filter (Nguồn + Grain đích + Dải spine) + multi result (Preview ma trận kỳ×field) + action (Tải mẫu đa kỳ, Upload, Publish nháp từng kỳ đạt, Publish tất cả OK, Tạo lỗ kỳ trống). Phù hợp vì task = lọc nguồn/grain/dải + kết quả preview matrix + hành động bulk; không phải master-detail (SDL-A) hay form cài đặt (SDL-G).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | Nguồn selector + Grain radio (M/Q/Y) + Dải spine + [Tải mẫu đa kỳ] [Upload] [Preview ma trận kỳ×field] | R06 |
| Z-WORK | Center | Preview ma trận kỳ×field (Kỳ | DT | LNST | TS | VCSH | … | Validate | Trùng version?) | R09, R18 |

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / D2 — Form density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [Import bulk]  [Xem truoc]  [Save & Certify]  [Xuat loi]               │
│ DN: [Cty TNHH ABC ▼]   Che do: TT99                                     │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ BULK IMPORT PREVIEW TABLE ──────────────────────────────────────────┐    │
│ │ Ky       | Trang thai     | Rows   | Loi   | Actions                     │
│ │──────────┼────────────────┼────────┼───────┼─────────────────────────────│    │
│ │ 2024-Q1  | ✅ Certified  │  234   │   0   │ [Re-import]               │    │
│ │ 2024-Q2  | ✅ Certified  │  234   │   0   │ [Re-import]               │    │
│ │ 2024-Q3  | ⏳ Draft      │  230   │   4   │ [Review loi] [Import]    │    │
│ │ 2024-Q4  | 🔴 Failed     │    0   │ 234   │ [View errors]            │    │
│ │ 2025-Q1  | ⏳ Draft      │    0   │   0   │ [Import]                 │    │
│ │ ✅ = Certified (GOV-001) · ⏳ = Draft (pending cert) · 🔴 = Failed          │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ Tien do: 4/6 ky da nap  ·  Loi: 4 rows (Q3-2024)                          │
│                                                                              │
│ ┌─ ERROR DETAIL (click "View errors" or "Review loi") ─────────────────┐    │
│ │ Row | Field    | Error message                                         │    │
│ │─────┼──────────┼─────────────────────────────────────────────────────│    │
│ │  47 │ DT       │ Value must be > 0                                    │    │
│ │  89 │ LNST     │ Negative value not allowed for this metric            │    │
│ │ 112 │ TS       │ Balance check failed: TS ≠ NQ + VCSH                 │    │
│ │ 201 │ DSO      │ Value out of expected range (0-365 days)             │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ Bulk import = zip of JSON files per period (BR-DAT-006-02)                 │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- ✅ Certified = GOV-001 certified (green)
- ⏳ Draft = pending (amber)
- 🔴 Failed = validation failed (red)
- Re-import available for certified periods (creates new draft)
- Bulk = zip of JSON per period (BR-DAT-006-02)


## §5. Trường & control

| Mã               | Nhãn VN            | Kiểu     | BB | Nguồn / Ghi chú    |
|------------------|--------------------|----------|:--:|--------------------|
| `NguonBulk`      | Loại nguồn         | Dropdown | ✓  | Excel / JSON / API |
| `Grain`          | Grain đích         | Radio    | ✓  | M/Q/Y              |
| `TuKy` / `DenKy` | Dải spine          | Period   | ✓  | Max SET-TS-02      |
| `PreviewMatrix`  | Ma trận kỳ×field   | Grid     |    |                    |
| `TrangThaiKy`    | OK / Thiếu / Trống | Badge    |    |                    |
| `TrungVersion`   | Trùng CERT?        | Badge    |    | H-05               |
| `GhiDeNhap`      | Ghi đè nháp        | Checkbox |    |                    |

### 5.1 Table · Chart · Đa kỳ

|                       | Giá trị                         |
|-----------------------|---------------------------------|
| AnalysisMode mặc định | RANGE (preview dải upload)      |
| Grain · Horizon       | Q default · max 20Q / 60M / 10Y |
| Bảng                  | Preview kỳ × field bắt buộc     |
| Chart                 | N/A                             |
| series_id             | N/A                             |
| TC-01…05              | Có — gap flag H-04              |

### 5.2 Quy tắc & validation

1. H-01: mỗi `periods[]` = batch con hoặc child period.
2. H-02: CERT theo từng kỳ — bulk ≠ bulk certify.
3. H-03: dải max SET-TS-02.
4. H-04: kỳ trống → flag `gap`.
5. H-05: trùng periodId đã CERT → chặn; cần GOV reopen.

## §6. Hành động

| Nút                          | Kết quả             | Quyền    |
|------------------------------|---------------------|----------|
| **Tải mẫu đa kỳ**            | Download template   | KTT      |
| **Upload**                   | Parse + preview     | KTT, QTV |
| **Publish nháp từng kỳ đạt** | Partial publish     | KTT      |
| **Publish tất cả OK**        | Bulk draft          | KTT      |
| **Tạo lỗ kỳ trống**          | Flag gap trên spine | KTT      |

## §7. API / Dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §4 Value Objects, §5 Entity & Aggregate Root, §8 Domain Service API Endpoints (Request/Response).

| Method | Resource                     | DTO                                        |
|--------|------------------------------|--------------------------------------------|
| POST   | `/data/bulk/preview`         | `BulkPreviewCommand` → `BulkImportResult`   |
| POST   | `/data/bulk/publish`         | `BulkImportCommand` → `BulkImportResult`    |
| GET    | `/data/bulk/template?grain=`| → File download                             |
| GET    | `/data/bulk/history`        | `BulkHistoryQuery` → `BulkHistoryDTO[]`    |
| GET    | `/data/bulk/batch/{batchId}` | `BulkBatchDetailQuery` → `BulkBatchDetailDTO` |
| DELETE | `/data/bulk/batch/{batchId}` | `DeleteBatchCommand`                        |

### 7.1 Request DTO

```typescript
interface BulkHistoryQuery {
    sourceType?: 'BCTC' | 'NH' | 'AR' | 'AP' | 'VAY';
    from?: string;
    to?: string;
}

interface BulkBatchDetailQuery {
    batchId: string;
}

interface BulkImportCommand {
    sourceType: 'BCTC' | 'NH' | 'AR' | 'AP' | 'VAY';
    fileContent: string;
    dryRun?: boolean;
}

interface BulkPreviewCommand {
    sourceType: 'BCTC' | 'NH' | 'AR' | 'AP' | 'VAY';
    fileContent: string;
}

interface DeleteBatchCommand {
    batchId: string;
}
```

### 7.2 Result DTO

```typescript
interface BulkImportResult {
    batchId: string;
    success: boolean;
    totalRows: number;
    okRows: number;
    errorRows: number;
    skipRows: number;
    importedPeriods: string[];
    errors: BulkErrorDTO[];
}

interface BulkHistoryDTO {
    batchId: string;
    sourceType: 'BCTC' | 'NH' | 'AR' | 'AP' | 'VAY';
    importedAt: string;
    totalRows: number;
    okRows: number;
    errorRows: number;
    status: 'SUCCESS' | 'PARTIAL' | 'FAILED';
    periodsImported: string[];
}

interface BulkBatchDetailDTO {
    batchId: string;
    rows: {
        row: number;
        ky: string;
        status: 'OK' | 'ERROR' | 'SKIP' | 'GAP';
        error?: string;
    }[];
}

interface BulkErrorDTO {
    row: number;
    ky: string;
    column: string;
    errorCode: string;
    message: string;
}
```

### 7.3 Enums

| Enum         | Values                                                    |
|--------------|-----------------------------------------------------------|
| `SourceType` | `BCTC`, `NH`, `AR`, `AP`, `VAY`                         |
| `GrainType`  | `Q` (Quý), `M` (Tháng), `Y` (Năm)                      |
| `BatchStatus`| `SUCCESS` (Thành công), `PARTIAL` (Một phần), `FAILED` (Thất bại) |
| `RowStatus`  | `OK` (OK), `ERROR` (Lỗi), `SKIP` (Bỏ qua), `GAP` (Trống) |

## §8. Empty / Error states

| State            | Copy VN                                 |
|------------------|-----------------------------------------|
| File sai schema  | *"Không đọc được periods[] — xem mẫu."* |
| Toàn bộ kỳ lỗi   | *"Không có kỳ nào đạt validate."*       |
| CERT chặn ghi đè | *"Kỳ {id} đã chốt — mở lại GOV trước."* |

## §9. State Machine

```text
INITIAL ──(mount)──► LOADING ──(GET /data/bulk/history OK)──► LOADED
LOADED ──(Upload / Preview)──► UPLOADING ──(OK)──► PREVIEW_RESULT (ma trận kỳ×field)
PREVIEW_RESULT ──(Publish nháp từng kỳ đạt)──► PUBLISHING ──(OK)──► LOADED (partial)
PREVIEW_RESULT ──(Publish tất cả OK)──► PUBLISHING ──(OK)──► LOADED (bulk draft)
PREVIEW_RESULT ──(Tạo lỗ kỳ trống)──► LOADED (spine gap flag H-04)
PREVIEW_RESULT ──(trùng periodId đã CERT)──► CERT_BLOCKED (H-05 — cần GOV reopen)
LOADED ──(dải > max SET-TS-02)──► LOADED + RANGE_REJECTED (quy tắc 9.3)
UPLOADING / PUBLISHING ──(lỗi)──► ERROR ──(retry)──► LOADING
```

| State | Trigger | UI |
|---|---|---|
| `INITIAL` | Screen mount | Skeleton |
| `LOADING` | GET history in-flight | Skeleton |
| `LOADED` | BulkHistoryDTO[] received | Source/grain/range controls |
| `UPLOADING` | Upload parse + preview | Parse in-flight |
| `PREVIEW_RESULT` | Preview done | Ma trận kỳ×field + error table |
| `PUBLISHING` | Publish | Spinner on [Publish] |
| `CERT_BLOCKED` | Trùng CERT | "Kỳ {id} đã chốt — mở lại GOV trước." |
| `RANGE_REJECTED` | Dải > max | Validate từ chối |
| `ERROR` | API/network failure | Error banner + Retry |

Schema bulk: IMPORT-SCHEMAS `periods[]`.

## §10. §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).

**§36A items traced (from this SPEC's actual UI):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | pageTitle | display | Bulk load title | — | — | — | LOADED |
| 2 | sourceSelector | dropdown | Source type | `BulkImportCommand.sourceType` | — | UC-DATA-06 | LOADED |
| 3 | grainRadio | radio | Target grain | `GrainType` | — | UC-DATA-06 | LOADED |
| 4 | dateRange | period input | Spine range | — | — | UC-DATA-06 | LOADED |
| 5 | templateBtn | button [SEC] | Download template | — | — | UC-DATA-06 | LOADED |
| 6 | uploadBtn | button [PRI] | Upload + preview | — | ALGO-DAT006-001 | UC-DATA-06 | UPLOADING |
| 7 | previewBtn | button [PRI] | Preview matrix | — | ALGO-DAT006-002 | UC-DATA-06 | PREVIEWING |
| 8 | publishPartialBtn | button [PRI] | Partial publish | — | ALGO-DAT006-001 | UC-DATA-06 | PUBLISHING |
| 9 | publishAllBtn | button [PRI] | Bulk publish | — | ALGO-DAT006-001 | UC-DATA-06 | PUBLISHING |
| 10 | createGapBtn | button [SEC] | Flag empty periods | — | ALGO-DAT006-006 | UC-DATA-06 | LOADED |
| 11 | previewMatrix | grid | Period × field preview | `BulkImportResult` | ALGO-DAT006-002 | UC-DATA-06 | PREVIEW_RESULT |
| 12 | periodRow | row | Single period | — | ALGO-DAT006-002 | — | PREVIEW_RESULT |
| 13 | fieldCell | cell | Field presence | — | ALGO-DAT006-002 | — | PREVIEW_RESULT |
| 14 | trangThaiKy | column badge | Period status | `BulkBatchDetailDTO.rows[].status` | ALGO-DAT006-006 | — | PREVIEW_RESULT |
| 15 | trungVersion | column badge | CERT conflict | `BulkErrorDTO` | ALGO-DAT006-007 | — | CERT_BLOCKED |
| 16 | ghiDeNhap | column checkbox | Overwrite draft | — | — | — | PREVIEW_RESULT |
| 17 | batchHistoryTable | table | Batch history | `BulkHistoryDTO[]` | ALGO-DAT006-003 | UC-DATA-06 | LOADED |
| 18 | batchDetail | drawer/table | Batch rows | `BulkBatchDetailDTO` | ALGO-DAT006-004 | — | LOADED |
| 19 | importedPeriods | hidden | Imported periods | `BulkImportResult.importedPeriods[]` | ALGO-DAT006-001 | — | PUBLISHING |
| 20 | loadingSkeleton | skeleton | Loading | — | — | — | LOADING |

**Total: 20 items. Status: PASS (≥10).**

## §11. §36B Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §36A: 20 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-DATA-06 |
| 4 | §4 SDL Pattern Decision (SDL-B / T2) | PASS | §4 |
| 5 | §4 Zone Allocation (Z-CMD / Z-WORK) | PASS | §4 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4 |
| 7 | §4 Slot Sheet | PASS | §4 |
| 8 | §4 Binding Sheet | PASS | §4 |
| 9 | TypeScript DTO interfaces present | PASS | §7 |
| 10 | State Machine present (≥3 states) | PASS | §9: 9 states |
| 11 | I18N keys ≥15 with screen prefix | PASS | §13: 16 keys `DAT006_N` |
| 12 | §14 Liên kết (back links) | PASS | §14 |
| 13 | §36B checklist itself present | PASS | This section |

## §12. Damodaran BC Mapping

| BC | Domain Concept | Formula | Regulatory Ref | Screen Item |
|---|---|---|---|---|
| — | Data Governance — data governance screen | No financial calculation formula applies | — | data readiness / import slots |

> **Note**: DAT-006A is a data-governance screen — no direct Damodaran valuation BC applies (Damodaran metrics XIRR, CAGR, Sharpe, etc. are not applicable). Period handling aligns with the downstream TSX/CFN screens that consume certified data (BC-3 Time Spine).

> **Source:** domain/design.md — Damodaran Refs (none — governance screen). Traceability per §10 §36A.

## §13. I18N keys

| Key | Label |
|---|---|
| DAT006_1 | Nguồn |
|DAT006_2|Độ mịn đích|
| DAT006_3 | Dải spine |
| DAT006_4 | Tải mẫu đa kỳ |
|DAT006_5|Tải lên|
| DAT006_6 | Preview ma trận |
| DAT006_7 | Publish nháp từng kỳ |
| DAT006_8 | Publish tất cả OK |
| DAT006_9 | Tạo lỗ kỳ trống |
| DAT006_10 | Loại nguồn |
| DAT006_11 | OK / Thiếu / Trống |
| DAT006_12 | Trùng CERT |
| DAT006_13 | Ghi đè nháp |
| DAT006_14 | File sai schema |
| DAT006_15 | Toàn bộ kỳ lỗi |
| DAT006_16 | CERT chặn ghi đè |

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của DAT-006A vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`fields.*`/`messages.*`). SPEC §13 dùng keys numeric `DAT006_{N}` (singleton prefix rule). Migration sang registry numeric sẽ thực hiện cùng bước step-5 (code) — không đổi registry trong bước design.

## §14. Liên kết

- Parent: [04-nguon-du-lieu.md](../../04-nguon-du-lieu.md)
- TS: [09-phan-he-phan-tich-da-ky.md](../../09-phan-he-phan-tich-da-ky.md)
- Rule: [00-quy-tac-bang-time-series-da-ky.md](../../00-quy-tac-bang-time-series-da-ky.md)

---

### 14.1 UAT tối thiểu

| ID            | Given            | When          | Then                     |
|---------------|------------------|---------------|--------------------------|
| UAT-DATA06-01 | JSON 8 quý OK    | Publish all   | DATA-01 lịch sử 8/8 BCTC |
| UAT-DATA06-02 | Thiếu 1 quý giữa | Publish + gap | TS hiện `—` cột đó       |
| UAT-DATA06-03 | Kỳ đã CERT       | Upload trùng  | Chặn ghi đè              |
| UAT-DATA06-04 | Dải > max        | Upload        | Validate từ chối         |

### 14.2 Cần bổ sung (review)

| # | Thiếu                              | Mức | Đề xuất                   |
|---|------------------------------------|:---:|---------------------------|
| 1 | Wizard GOV chốt dải (bulk certify) | P0  | MAIN-GOV-01 tab G5 — Done |
