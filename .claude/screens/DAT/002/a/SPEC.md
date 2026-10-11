# DAT-002 — Bộ BCTC (B01 / B02 / B03)

|                   |                                                  |
|-------------------|--------------------------------------------------|
| **Loại**          | Main                                             |
| **Phân hệ**       | DATA                                             |
| **Parent**        | [04-nguon-du-lieu.md](../../04-nguon-du-lieu.md) |
| **Menu**          | Nguồn dữ liệu → Bộ BCTC                          |
| **Persona chính** | KTT, QTV                                         |
| **Priority MVP**  | P0                                               |
| **Độ chín**       | A                                                |

---

## §1. Mục đích

Quản lý bộ chỉ tiêu BCTC theo kỳ dùng cho mô hình phân tích — import, validate, publish nháp; không phải UX lập BCTC từ
sổ.

## §2. User story

> Là **KTT**, tôi muốn **import và xem trước BCTC theo thông tư**, để **đảm bảo đủ field cho Dupont, Z-Score và CF-03**.

## §3. Điều kiện vào / Deep-link

| Từ            | Điều kiện    | Đến tiếp                |
|---------------|--------------|-------------------------|
| DATA-01       | Ô BCTC Thiếu | DATA-02                 |
| CFO-01        | Xem BCTC gốc | DATA-02 kỳ đang chọn    |
| Explain drill | → dòng BCTC  | DATA-02 highlight field |

## §4. Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

SDL-B / T2 — BCTC data: filter (tab BCTC statement + Kỳ + TT) + multi result (grid chỉ tiêu + tab Lịch sử version + So kỳ trước) + action (Import, Xem trước, Publish nháp). Phù hợp vì task = lọc kỳ/statement + kết quả grid + hành động import/publish; không phải master-detail (SDL-A) hay form cài đặt (SDL-G).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | Tab [Bộ chỉ tiêu phẳng / B01 CDKT / B02 KQHĐ / B03 LCTT / Lịch sử version] + Kỳ + TT + [Import JSON/Excel] [Xem trước] [So với kỳ trước] [Publish nháp BCTC] | R06 |
| Z-WORK | Center | Grid: Mã | Nhãn VN | Giá trị | Đơn vị | Bắt buộc pack | Nguồn cột | Lỗi | R09, R18 |

### 4.3 Wireframe

```
┌─ Z-CMD: Tab [Bộ chỉ tiêu phẳng] [B01 CDKT] [B02 KQHĐ] [B03 LCTT] [Lịch sử version] ──┐
│ Kỳ: [2026-Q2 ▼]  TT99  [Import JSON/Excel] [Xem trước] [So với kỳ trước] [Publish nháp BCTC] │
├─ Z-WORK: Grid ──────────────────────────────────────────────────────────────────────────┤
│ Mã | Nhãn VN | Giá trị | Đơn vị | Bắt buộc pack | Nguồn cột | Lỗi                     │
│ DT | Doanh thu thuần | 180.000.000.000 | ₫ | Dupont,DSO | col_DT |                    │
└──────────────────────────────────────────────────────────────────────────────────────────┘
```

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| statementTabs | Z-CMD | tab strip | ✓ | L | Bộ chỉ tiêu phẳng default |
| periodSelector | Z-CMD | [▼] dropdown | ✓ | M | — |
| accountingStandard | Z-CMD | label | — | S | TT99/TT200/TT133 (SET-SYS-01) |
| importBtn | Z-CMD | [PRI] | — | M | KTT, QTV |
| previewBtn | Z-CMD | [SEC] | — | M | KTT |
| compareBtn | Z-CMD | [SEC] | — | M | KTT, CFO |
| publishBtn | Z-CMD | [PRI] | — | M | KTT; disabled khi có lỗi validate (quy tắc 9.2) |
| itemGrid | Z-WORK | table | — | L | rows = BCTCItemDTO[] |
| itemRow | Z-WORK | row | — | L | — |
| maChiTieu / nhanVN | Z-WORK | column text | — | M | — |
| giaTri | Z-WORK | column money/number | conditional | M | bắt buộc theo pack |
| donVi | Z-WORK | column label | — | S | ₫ |
| packBatBuoc | Z-WORK | column badge | — | M | Dupont, Z… |
| nguonCotFile | Z-WORK | column text | — | M | — |
| loiValidate | Z-WORK | column text | — | M | V-BCTC-* |
| deltaKyTruoc | Z-WORK | column % | — | S | readonly (khi So kỳ trước) |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| statementTabs | select | switch statement | — | LOADING → LOADED | DAT002_12/13/14 |
| periodSelector | change | reload | — | LOADING → LOADED | DAT002_1 |
| importBtn | click | import + validate | POST /data/bctc/import | IMPORTING → IMPORT_RESULT | DAT002_15 |
| previewBtn | click | preview | — | PREVIEWING | DAT002_16 |
| compareBtn | click | compare vs prev | GET /data/bctc/{id}/compare | COMPARING → LOADED (Δ%) | DAT002_17 |
| publishBtn | click | publish draft | POST /data/bctc/{id}/publish-draft | PUBLISHING → LOADED | DAT002_18 |
| itemGrid row (Lịch sử tab) | click | view version | — | VERSION_HISTORY | — |

### 4.6 Exceptions

| Exception | Reason | Impact | Alternative |
|-----------|--------|--------|-------------|
| No data returned | Empty dataset or API returns null | Show empty state with guidance message | Prompt user to configure data source or retry |
| Network error / timeout | API unreachable or slow response | Toast error; screen may show stale cached data | Retry button; fallback to cached data if available |
| Permission denied | User lacks role/privilege for this screen | Screen locked or shows access-denied message | Redirect to accessible screen; prompt admin |
### 4.7 ALGO Mapping

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| itemGrid | ALGO-DAT002-001 (getBCTC) | `BCTCDTO.items[]` |
| giaTri (DT, LNST, EBIT, TS, VCSH, NO…) | ALGO-DAT002-001 (getBCTC) | `BCTCItemDTO.giaTri` |
| packBatBuoc | ALGO-DAT002-001 (getBCTC) | `BCTCItemDTO.packBatBuoc[]` |
| loiValidate | ALGO-DAT002-006 (validateRow) | `BCTCItemDTO.loiValidate` |
| deltaKyTruoc | ALGO-DAT002-005 (compare) | `BCTCItemDTO.deltaKyTruoc` |
| versionHistoryTab | ALGO-DAT002-004 (getVersions) | `BCTCVersionDTO[]` |
| importErrorTable | ALGO-DAT002-002 (importBCTC) | `BCTCImportResult.errors[]` |
| importBtn action | ALGO-DAT002-002 (importBCTC) | `BCTCImportResult` |
| publishBtn action | ALGO-DAT002-003 (publishDraft) | `PublishResult` |
| compareBtn action | ALGO-DAT002-005 (compare) | `CompareDTO` |

## §5. Trường & control

| Mã             | Nhãn VN         | Kiểu     | BB | Nguồn / Ghi chú |
|----------------|-----------------|----------|:--:|-----------------|
| `KyBaoCao`     | Kỳ báo cáo      | Dropdown | ✓  |                 |
| `CheDoKeToan`  | Chế độ kế toán  | Label    |    | SET-SYS-01      |
| `MaChiTieu`    | Mã chỉ tiêu     | Text     |    | DT, LNST, TS…   |
| `NhanVN`       | Nhãn VN         | Text     |    |                 |
| `GiaTri`       | Giá trị         | Tiền/Số  | ✓* | *theo pack      |
| `DonVi`        | Đơn vị          | Label    |    | ₫               |
| `PackBatBuoc`  | Pack bắt buộc   | Badge    |    | Dupont, Z…      |
| `NguonCotFile` | Cột file import | Text     |    |                 |
| `LoiValidate`  | Lỗi             | Text     |    | V-BCTC-*        |
| `DeltaKyTruoc` | Δ% kỳ trước     | %        |    | readonly        |

**Field bắt buộc Dupont+Z:** DT, LNST, EBIT, TS, VCSH, NO, TS_NHANH, NO_NHANH, LN_GIU_LAI, WC.

### 5.1 Table · Chart · Đa kỳ

|                       | Giá trị                            |
|-----------------------|------------------------------------|
| AnalysisMode mặc định | SINGLE (kỳ chọn)                   |
| Grain · Horizon       | Q/M/Y                              |
| Bảng                  | Grid chỉ tiêu; tab Lịch sử version |
| Chart                 | N/A — So kỳ trước dạng cột Δ% (P1) |
| series_id             | N/A                                |
| TC-01…05              | N/A                                |

### 5.2 Quy tắc & validation

1. V-BCTC-01/02 từ IMPORT-SCHEMAS.
2. Mapping mã ↔ dòng TT theo SET-DATA-02.
3. Đổi TT (SYS-01) → cảnh báo remap; không tự xóa số cũ.
4. Sau publish → cập nhật ma trận DATA-01.

## §6. Hành động

| Nút                     | Kết quả               | Quyền    |
|-------------------------|-----------------------|----------|
| **Import JSON/Excel**   | Upload + validate     | KTT, QTV |
| **Xem trước**           | Preview trước publish | KTT      |
| **So với kỳ trước**     | Hiện Δ%               | KTT, CFO |
| **Publish nháp BCTC**   | Cập nhật DATA-01      | KTT      |
| **Tab Lịch sử version** | Xem version/hash      | KTT, CFO |

## §7. API / Dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §4 Value Objects, §5 Entity & Aggregate Root, §8 Domain Service API Endpoints (Request/Response).

| Method | Resource                                      | DTO                                      |
|--------|-----------------------------------------------|------------------------------------------|
| GET    | `/data/bctc/{periodId}`                       | → `BCTCDTO`                              |
| POST   | `/data/bctc/import`                           | `ImportBCTCCommand` → `BCTCImportResult`  |
| POST   | `/data/bctc/{periodId}/publish-draft`         | → `BCTCDTO`                              |
| GET    | `/data/bctc/{periodId}/versions`              | → `BCTCVersionDTO[]`                     |
| GET    | `/data/bctc/{periodId}/compare?prevPeriodId=` | → `CompareDTO`                           |

### 7.1 Request DTO

```typescript
interface BCTCQuery {
    periodId: string;
}

interface CompareQuery {
    periodId: string;
    prevPeriodId: string;
}

interface ImportBCTCCommand {
    fileContent: string;  // base64 or raw
    fileType: 'JSON' | 'EXCEL';
}
```

### 7.2 Result DTO

```typescript
interface BCTCDTO {
    periodId: string;
    accountingStandard: 'TT99' | 'TT200' | 'TT133';
    items: BCTCItemDTO[];
    version: string;
    status: 'DRAFT' | 'CERTIFIED';
    hash: string;
}

interface BCTCItemDTO {
    maChiTieu: string;
    nhanVN: string;
    giaTri: number | null;
    donVi: string;
    packBatBuoc: string[];
    nguonCotFile: string;
    loiValidate?: string;
    deltaKyTruoc?: number;
}

interface BCTCVersionDTO {
    version: string;
    hash: string;
    createdAt: string;
    createdBy: string;
}

interface BCTCImportResult {
    success: boolean;
    rowCount: number;
    errors: { row: number; field: string; message: string }[];
}

interface CompareDTO {
    periodId: string;
    prevPeriodId: string;
    items: BCTCItemDTO[];
}
```

### 7.3 Enums

| Enum                 | Values                               |
|----------------------|--------------------------------------|
| `AccountingStandard` | `TT99`, `TT200`, `TT133`            |
| `CertificationStatus`| `DRAFT` (Nháp), `CERTIFIED` (Đã chốt) |

## §8. Empty / Error states

| State        | Copy VN                                        |
|--------------|------------------------------------------------|
| Chưa import  | *"Chưa có BCTC kỳ này. [Import hoặc tải mẫu]"* |
| Lỗi validate | *"File có {n} lỗi — xem chi tiết từng dòng"*   |
| CERT đã chốt | *"Kỳ đã chốt — cần mở lại GOV để ghi đè"*      |

## §9. State Machine

```text
INITIAL ──(mount)──► LOADING ──(GET /data/bctc/{periodId} OK)──► LOADED (tab Bộ chỉ tiêu phẳng)
LOADED ──(tab B01/B02/B03)──► LOADED (statement view)
LOADED ──(tab Lịch sử version)──► VERSION_HISTORY (GET /data/bctc/{id}/versions)
LOADED ──(Import JSON/Excel)──► IMPORTING ──(OK)──► IMPORT_RESULT
IMPORT_RESULT ──(0 lỗi)──► PUBLISHING (Publish nháp) ──(OK)──► LOADED (DATA-01 cập nhật)
IMPORT_RESULT ──(n lỗi)──► LOADED (bảng lỗi V-BCTC — quy tắc 9.1)
LOADED ──(So với kỳ trước)──► COMPARING ──(OK)──► LOADED (cột Δ%)
LOADED ──(CERT đã chốt)──► CERTIFIED_LOCK (cần mở lại GOV — quy tắc 9.4)
LOADED ──(đổi TT SYS-01)──► LOADED + REMAP_WARNING (cảnh báo remap — quy tắc 9.3)
LOADING / IMPORTING / PUBLISHING ──(lỗi)──► ERROR ──(retry)──► LOADING
```

| State | Trigger | UI |
|---|---|---|
| `INITIAL` | Screen mount | Skeleton grid |
| `LOADING` | GET BCTC in-flight | Skeleton |
| `LOADED` | BCTCDTO received | Grid chỉ tiêu |
| `VERSION_HISTORY` | Tab Lịch sử version | Version/hash table |
| `IMPORTING` | Import file | Upload + validate in-flight |
| `IMPORT_RESULT` | Import done | Error table (nếu có) |
| `PUBLISHING` | Publish nháp | Spinner on [Publish nháp BCTC] |
| `COMPARING` | So kỳ trước | Δ% column |
| `CERTIFIED_LOCK` | Kỳ đã chốt | "Kỳ đã chốt — cần mở lại GOV để ghi đè" |
| `REMAP_WARNING` | Đổi TT | Cảnh báo remap |
| `ERROR` | API/network failure | Error banner + Retry |

## §10. §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).

**§36A items traced (from this SPEC's actual UI):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | pageTitle | display | BCTC data title | — | — | — | LOADED |
| 2 | statementTabs | tab strip | Statement selector | — | — | UC-DATA-02 | LOADED |
| 3 | periodSelector | dropdown | Reporting period | `BCTCQuery.periodId` | — | UC-DATA-02 | LOADED |
| 4 | accountingStandard | label | Accounting standard | `BCTCDTO.accountingStandard` | ALGO-DAT002-001 | — | LOADED |
| 5 | importBtn | button [PRI] | Import JSON/Excel | — | ALGO-DAT002-002 | UC-DATA-02 | IMPORTING |
| 6 | previewBtn | button [SEC] | Preview before publish | — | ALGO-DAT002-002 | UC-DATA-02 | PREVIEWING |
| 7 | compareBtn | button [SEC] | Compare vs prev period | — | ALGO-DAT002-005 | UC-DATA-02 | COMPARING |
| 8 | publishBtn | button [PRI] | Publish draft | — | ALGO-DAT002-003 | UC-DATA-02 | PUBLISHING |
| 9 | itemGrid | table | BCTC items | `BCTCDTO.items[]` | ALGO-DAT002-001 | UC-DATA-02 | LOADED |
| 10 | itemRow | row | Single item | `BCTCItemDTO` | ALGO-DAT002-001 | — | LOADED |
| 11 | maChiTieu | column text | Item code | `BCTCItemDTO.maChiTieu` | ALGO-DAT002-001 | — | LOADED |
| 12 | nhanVN | column text | Vietnamese label | `BCTCItemDTO.nhanVN` | ALGO-DAT002-001 | — | LOADED |
| 13 | giaTri | column money | Value | `BCTCItemDTO.giaTri` | ALGO-DAT002-001 | — | LOADED |
| 14 | donVi | column label | Unit | `BCTCItemDTO.donVi` | ALGO-DAT002-001 | — | LOADED |
| 15 | packBatBuoc | column badge | Required packs | `BCTCItemDTO.packBatBuoc[]` | ALGO-DAT002-001 | — | LOADED |
| 16 | nguonCotFile | column text | Import source column | `BCTCItemDTO.nguonCotFile` | ALGO-DAT002-001 | — | LOADED |
| 17 | loiValidate | column text | Validation error | `BCTCItemDTO.loiValidate` | ALGO-DAT002-006 | — | LOADED |
| 18 | deltaKyTruoc | column % | Δ vs prev period | `BCTCItemDTO.deltaKyTruoc` | ALGO-DAT002-005 | — | COMPARING |
| 19 | versionHistoryTab | tab | Version history | `BCTCVersionDTO[]` | ALGO-DAT002-004 | UC-DATA-02 | VERSION_HISTORY |
| 20 | importErrorTable | table | Import errors | `BCTCImportResult.errors[]` | ALGO-DAT002-002 | — | IMPORT_RESULT |
| 21 | certificationStatus | hidden | Draft/Certified | `BCTCDTO.status` | ALGO-DAT002-001 | — | LOADED |
| 22 | dataHash | hidden | Data integrity hash | `BCTCDTO.hash` | ALGO-DAT002-001 | — | LOADED |
| 23 | certifiedLockState | banner | Certified lock | — | — | — | CERTIFIED_LOCK |
| 24 | loadingSkeleton | skeleton | Loading | — | — | — | LOADING |

**Total: 24 items. Status: PASS (≥10).**

## §11. §36B Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §36A: 24 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-DATA-02 |
| 4 | §4 SDL Pattern Decision (SDL-B / T2) | PASS | §4 |
| 5 | §4 Zone Allocation (Z-CMD / Z-WORK) | PASS | §4 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4 |
| 7 | §4 Slot Sheet | PASS | §4 |
| 8 | §4 Binding Sheet | PASS | §4 |
| 9 | TypeScript DTO interfaces present | PASS | §7 |
| 10 | State Machine present (≥3 states) | PASS | §9: 11 states |
| 11 | I18N keys ≥15 with screen prefix | PASS | §13: 21 keys `DAT002_N` |
| 12 | §14 Liên kết (back links) | PASS | §14 |
| 13 | §36B checklist itself present | PASS | This section |

## §12. Damodaran BC Mapping

| BC | Domain Concept | Formula | Regulatory Ref | Screen Item |
|---|---|---|---|---|
| — | Data Governance — data governance screen | No financial calculation formula applies | — | data readiness / import slots |

> **Note**: DAT-002A is a data-governance screen — no direct Damodaran valuation BC applies (Damodaran metrics XIRR, CAGR, Sharpe, etc. are not applicable). Period handling aligns with the downstream TSX/CFN screens that consume certified data (BC-3 Time Spine).

> **Source:** domain/design.md — Damodaran Refs (none — governance screen). Traceability per §10 §36A.

## §13. I18N keys

| Key | Label |
|---|---|
| DAT002_1 | Kỳ báo cáo |
| DAT002_2 | Chế độ kế toán |
| DAT002_3 | Mã chỉ tiêu |
| DAT002_4 | Tên chỉ tiêu |
| DAT002_5 | Giá trị |
| DAT002_6 | Đơn vị |
|DAT002_7|Bộ dữ liệu bắt buộc|
| DAT002_8 | Cột file import |
| DAT002_9 | Lỗi |
| DAT002_10 | Thay đổi % kỳ trước |
| DAT002_11 | Danh mục chỉ tiêu |
| DAT002_12 | B01 |
| DAT002_13 | B02 |
| DAT002_14 | B03 |
| DAT002_15 | Nhập file |
| DAT002_16 | Xem trước |
| DAT002_17 | So với kỳ trước |
| DAT002_18 | Xuất báo cáo nháp |
| DAT002_19 | Chưa nhập |
| DAT002_20 | Lỗi dữ liệu |
| DAT002_21 | Kỳ đã chốt |

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của DAT-002A vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`fields.*`/`messages.*`). SPEC §13 dùng keys numeric `DAT002_{N}` (singleton prefix rule). Migration sang registry numeric sẽ thực hiện cùng bước step-5 (code) — không đổi registry trong bước design.

## §14. Liên kết

- Parent: [04-nguon-du-lieu.md](../../04-nguon-du-lieu.md)
- Schema §2: [../ba-prototype/mock/IMPORT-SCHEMAS.md](../../ba-prototype/mock/IMPORT-SCHEMAS.md)
- SET-DATA-02: [SET-DATA-02.md](../SET-DATA-02/)

---

### 14.1 UAT tối thiểu

| ID            | Given              | When             | Then                      |
|---------------|--------------------|------------------|---------------------------|
| UAT-DATA02-01 | File sample hợp lệ | Import + Publish | DATA-01 BCTC = Đủ         |
| UAT-DATA02-02 | Thiếu LNST         | Import           | Lỗi V-BCTC; không publish |
| UAT-DATA02-03 | 2 version          | Tab Lịch sử      | Hiện hash + thời gian     |
| UAT-DATA02-04 | So kỳ trước        | Bấm nút          | Δ% từng chỉ tiêu          |

### 14.2 Cần bổ sung (review)

| # | Thiếu              | Mức | Đề xuất          |
|---|--------------------|:---:|------------------|
| 1 | Chart Δ% waterfall | P1  | Sau grid ổn định |
