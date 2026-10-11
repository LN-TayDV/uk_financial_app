# DAT-003 — Tiền mặt & Sao kê ngân hàng

|                   |                                                  |
|-------------------|--------------------------------------------------|
| **Loại**          | Main                                             |
| **Phân hệ**       | DATA                                             |
| **Parent**        | [04-nguon-du-lieu.md](../../04-nguon-du-lieu.md) |
| **Menu**          | Nguồn dữ liệu → Tiền mặt & Sao kê                |
| **Persona chính** | KTT, QTV                                         |
| **Priority MVP**  | P0                                               |
| **Độ chín**       | B                                                |

---

## §1. Mục đích

Nạp số dư và giao dịch ngân hàng phục vụ thanh khoản thực (CF-01/02) — đối chiếu mềm với TIEN trên BCTC, không bank-rec
kế toán.

## §2. User story

> Là **KTT**, tôi muốn **import sao kê và xem tổng khả dụng theo tài khoản**, để **CF dashboard và dự báo dùng số thực
**.

## §3. Điều kiện vào / Deep-link

| Từ        | Điều kiện        | Đến tiếp             |
|-----------|------------------|----------------------|
| DATA-01   | Ô NH Thiếu/Stale | DATA-03              |
| SET-CF-01 | Cấu hình TK      | DATA-03 danh sách TK |
| CF-01     | Nguồn dữ liệu    | DATA-03              |

## §4. Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

SDL-B / T2 — Bank data: filter (asOf + tab Danh sách TK / Giao dịch / Lịch sử import) + multi result (KPI tổng khả dụng + lệch BCTC + 2 grid) + action (Import, Feed NH, Publish nháp, Xuất lỗi, Mở SET-CF-01, Mở CF-01). Phù hợp vì task = lọc asOf + nhiều dạng kết quả + hành động nạp dữ liệu; không phải master-detail (SDL-A) hay form cài đặt (SDL-G).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | Kỳ asOf + [Import CSV/JSON] [Feed NH] [Publish nháp] | R06 |
| Z-SUB | Below Z-CMD | KPI: Tổng khả dụng · Lệch BCTC | R07 |
| Z-WORK | Center | Tab [Danh sách TK / Giao dịch / Lịch sử import] + grid TK + grid GD | R09, R18 |

### 4.3 Wireframe

```
┌─ Z-CMD: Kỳ asOf: [11/07/2026]  [Import CSV/JSON] [Feed NH] [Publish nháp] ─────────────┐
├─ Z-SUB: Tổng khả dụng: 154.230.000.000 ₫   Lệch BCTC: 0,2% ⚠ ─────────────────────────┤
├─ Z-WORK: Tab: [Danh sách TK] [Giao dịch] [Lịch sử import] ────────────────────────────────┤
│ Grid TK: NH | Số TK | Số dư | asOf | Nguồn | Trạng thái                                │
│ (Tab GD) Bộ lọc ngày · Grid: Ngày | Nội dung | Thu | Chi | Số dư | TK                   │
├─ Z-CMD (actions) ──────────────────────────────────────────────────────────────────────────┤
│ [Xuất lỗi] [Mở SET-CF-01] [Mở CF-01 insight]                                              │
└──────────────────────────────────────────────────────────────────────────────────────────────┘
```

*Wire §4 — **đã khóa** theo mock HTML (tab TK / GD / lịch sử + Import / Feed / Publish).*

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| asOfSelector | Z-CMD | [__] date | ✓ | S | Stale rule (SET-DATA-03) |
| importBtn | Z-CMD | [PRI] | — | M | KTT, QTV |
| feedBtn | Z-CMD | [SEC] | — | M | QTV |
| publishBtn | Z-CMD | [PRI] | — | M | KTT |
| totalAvailable | Z-SUB | KPI money | — | L | Σ TK (quy tắc 9.1) |
| lechBctcNh | Z-SUB | KPI % | — | M | warn > ngưỡng SET-DATA-03 (quy tắc 9.2) |
| accountTab / txnTab / importHistoryTab | Z-WORK | tab strip | ✓ | M | Danh sách TK default |
| dateFilter | Z-WORK | [__]→[__] date | — | M | tab Giao dịch |
| accountGrid | Z-WORK | table | — | L | rows = BankBalanceDTO[] |
| accountRow | Z-WORK | row | — | L | — |
| tenNganHang / soTaiKhoan / soDu / asOf / nguonSo | Z-WORK | column | — | M/S | — |
| txnGrid | Z-WORK | table | — | L | rows = BankTransactionDTO[] (tab GD) |
| txnRow | Z-WORK | row | — | L | — |
| exportErrorBtn | Z-CMD | [SEC] | — | M | KTT |
| openSetCf01Btn | Z-CMD | [NAV] | — | M | KTT, QTV |
| openCf01Btn | Z-CMD | [NAV] | — | M | CFO, KTT |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| asOfSelector | change | reload | — | LOADING → LOADED | DAT003_1 |
| accountTab / txnTab / importHistoryTab | select | switch tab | — | LOADED / TXN_VIEW / IMPORT_HISTORY | DAT003_6/7/8 |
| importBtn | click | import + validate | POST /data/bank/import | IMPORTING → LOADED | DAT003_2 |
| feedBtn | click | sync API | POST /data/bank/sync | SYNCING → LOADED | DAT003_3 |
| publishBtn | click | publish draft | POST /data/bank/publish-draft | PUBLISHING → LOADED | DAT003_4 |
| exportErrorBtn | click | export errors | — | — | DAT003_19 |
| openSetCf01Btn | click | navigate | — | → SET-CF-01 | — |
| openCf01Btn | click | navigate | — | → CF-01 | — |

### 4.6 Exceptions

| Exception | Reason | Impact | Alternative |
|-----------|--------|--------|-------------|
| No data returned | Empty dataset or API returns null | Show empty state with guidance message | Prompt user to configure data source or retry |
| Network error / timeout | API unreachable or slow response | Toast error; screen may show stale cached data | Retry button; fallback to cached data if available |
| Permission denied | User lacks role/privilege for this screen | Screen locked or shows access-denied message | Redirect to accessible screen; prompt admin |
### 4.7 ALGO Mapping

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| accountGrid | ALGO-DAT003-001 (getBalances) | `BankBalanceDTO[]` |
| totalAvailable | ALGO-DAT003-006 (reconcileWithBCTC) | `BankBalanceSummaryDTO.totalAvailable` |
| lechBctcNh | ALGO-DAT003-006 (reconcileWithBCTC) | `BankBalanceSummaryDTO.lechBctcNh` |
| txnGrid | ALGO-DAT003-002 (getTransactions) | `BankTransactionDTO[]` |
| nguonSo | ALGO-DAT003-001 (getBalances) | `BankBalanceDTO.nguonSo` |
| importBtn action | ALGO-DAT003-003 (importBank) | `ImportResult` |
| feedBtn action | ALGO-DAT003-004 (syncBank) | `SyncResult` |
| publishBtn action | ALGO-DAT003-005 (publishDraft) | `PublishResult` |

## §5. Trường & control

| Mã               | Nhãn VN        | Kiểu  | BB | Nguồn / Ghi chú |
|------------------|----------------|-------|:--:|-----------------|
| `accountId`      | Mã tài khoản   | Text  | ✓  |                 |
| `TenNganHang`    | Ngân hàng      | Text  | ✓  | SET-CF-01       |
| `SoTaiKhoan`     | Số tài khoản   | Text  | ✓  |                 |
| `SoDu`           | Số dư          | Tiền  | ✓  |                 |
| `asOf`           | Cập nhật đến   | Date  | ✓  | Stale rule      |
| `totalAvailable` | Tổng khả dụng  | Tiền  |    | Σ TK            |
| `txnDate`        | Ngày giao dịch | Date  |    | Tab GD          |
| `NoiDung`        | Nội dung       | Text  |    |                 |
| `SoTienThu`      | Thu            | Tiền  |    |                 |
| `SoTienChi`      | Chi            | Tiền  |    |                 |
| `SoDuSauGD`      | Số dư sau GD   | Tiền  |    |                 |
| `NguonSo`        | Nguồn          | Badge |    | Import / Feed   |
| `LechBctcNh`     | Lệch BCTC–NH   | %     |    | SET-DATA-03     |

### 5.1 Table · Chart · Đa kỳ

|                       | Giá trị                            |
|-----------------------|------------------------------------|
| AnalysisMode mặc định | SINGLE (asOf snapshot)             |
| Grain · Horizon       | D cho GD; M cho tổng               |
| Bảng                  | TK + GD grid                       |
| Chart                 | N/A trên màn DATA (CF-01 có chart) |
| series_id             | N/A                                |
| TC-01…05              | N/A                                |

### 5.2 Quy tắc & validation

1. V-BANK-01: Σ TK = totalAvailable.
2. Lệch `|TIEN_BCTC − Tổng NH|` > ngưỡng SET-DATA-03 → warn DATA-01 & CF.
3. Stale theo `asOf` và SET-DATA-03.
4. DATA nạp số; CF-01 xem insight.

## §6. Hành động

| Nút                 | Kết quả            | Quyền    |
|---------------------|--------------------|----------|
| **Import CSV/JSON** | Validate V-BANK-01 | KTT, QTV |
| **Feed NH**         | Đồng bộ API        | QTV      |
| **Publish nháp**    | Cập nhật DATA-01   | KTT      |
| **Mở SET-CF-01**    | Cấu hình TK        | KTT, QTV |
| **Mở CF-01**        | Xem insight        | CFO, KTT |

## §7. API / Dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §4 Value Objects, §5 Entity & Aggregate Root, §8 Domain Service API Endpoints (Request/Response).

| Method | Resource                            | DTO                                      |
|--------|-------------------------------------|------------------------------------------|
| GET    | `/data/bank/balances?asOf=`         | → `BankBalanceDTO[]`                     |
| GET    | `/data/bank/transactions?from=&to=` | → `BankTransactionDTO[]`                 |
| POST   | `/data/bank/import`                 | `ImportBankCommand` → `BankBalanceSummaryDTO` |
| POST   | `/data/bank/sync`                   | `SyncCommand` → `BankBalanceDTO[]`        |
| POST   | `/data/bank/publish-draft`          | `PublishDraftCommand`                     |

### 7.1 Request DTO

```typescript
interface BankBalanceQuery {
    asOf: string;
    currency?: 'VND' | 'USD';
}

interface TransactionQuery {
    accountId?: string;
    from: string;
    to: string;
}

interface ImportBankCommand {
    fileContent: string;
    fileType: 'CSV' | 'JSON';
}

interface SyncCommand {
    accountIds: string[];
}

interface PublishDraftCommand {
    accountIds: string[];
}
```

### 7.2 Result DTO

```typescript
interface BankBalanceDTO {
    accountId: string;
    tenNganHang: string;
    soTaiKhoan: string;
    soDu: number;
    asOf: string;
    totalAvailable: number;
    nguonSo: 'IMPORT' | 'FEED';
}

interface BankTransactionDTO {
    accountId: string;
    txnDate: string;
    noiDung: string;
    soTienThu: number;
    soTienChi: number;
    soDuSauGD: number;
}

interface BankBalanceSummaryDTO {
    totalAvailable: number;
    lechBctcNh: number;
    accountCount: number;
    asOf: string;
}
```

### 7.3 Enums

| Enum          | Values                               |
|---------------|--------------------------------------|
| `CurrencyCode`| `VND`, `USD`                         |
| `ChannelStatus`| `ACTIVE`, `DISABLED`, `ERROR`       |
| `SourceType`  | `IMPORT`, `FEED`                     |

## §8. Empty / Error states

| State            | Copy VN                                      |
|------------------|----------------------------------------------|
| Chưa liên kết TK | *"Chưa cấu hình tài khoản. [Cấu hình ngay]"* |
| Stale            | *"Số dư chưa cập nhật {n} ngày."*            |
| Import lỗi       | *"File không đúng schema — xem mẫu."*        |

## §9. State Machine

```text
INITIAL ──(mount)──► LOADING ──(GET /data/bank/balances OK)──► LOADED (tab Danh sách TK)
LOADED ──(tab Giao dịch)──► TXN_VIEW (GET /data/bank/transactions)
LOADED ──(tab Lịch sử import)──► IMPORT_HISTORY
LOADED ──(Import CSV/JSON)──► IMPORTING ──(OK)──► LOADED (validate V-BANK-01)
LOADED ──(Feed NH)──► SYNCING ──(OK)──► LOADED (đồng bộ API)
LOADED ──(Publish nháp)──► PUBLISHING ──(OK)──► LOADED (DATA-01 cập nhật)
LOADED ──(asOf > ngưỡng SET-DATA-03)──► LOADED + STALE badge (quy tắc 9.3)
LOADED ──(lệch BCTC > ngưỡng)──► LOADED + LECH_WARNING (warn DATA-01 & CF — quy tắc 9.2)
LOADING / IMPORTING / SYNCING / PUBLISHING ──(lỗi)──► ERROR ──(retry)──► LOADING
```

| State | Trigger | UI |
|---|---|---|
| `INITIAL` | Screen mount | Skeleton grids |
| `LOADING` | GET balances in-flight | Skeleton |
| `LOADED` | BankBalanceDTO[] received | KPI + account grid |
| `TXN_VIEW` | Tab Giao dịch | Transaction grid + date filter |
| `IMPORT_HISTORY` | Tab Lịch sử import | Import log |
| `IMPORTING` | Import file | Upload + validate in-flight |
| `SYNCING` | Feed NH | Spinner on [Feed NH] |
| `PUBLISHING` | Publish nháp | Spinner on [Publish nháp] |
| `STALE` | asOf stale | Badge *Stale* + "Số dư chưa cập nhật {n} ngày." |
| `LECH_WARNING` | Lệch BCTC | Warn trên DATA-01 & CF |
| `ERROR` | API/network failure | Error banner + Retry |

Schema: IMPORT-SCHEMAS §5 · `bank_cash.json`.

## §10. §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).

**§36A items traced (from this SPEC's actual UI):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | pageTitle | display | Bank data title | — | — | — | LOADED |
| 2 | asOfSelector | date input | Snapshot date | `BankBalanceQuery.asOf` | — | UC-DATA-03 | LOADED |
| 3 | importBtn | button [PRI] | Import CSV/JSON | — | ALGO-DAT003-003 | UC-DATA-03 | IMPORTING |
| 4 | feedBtn | button [SEC] | Bank feed sync | — | ALGO-DAT003-004 | UC-DATA-03 | SYNCING |
| 5 | publishBtn | button [PRI] | Publish draft | — | ALGO-DAT003-005 | UC-DATA-03 | PUBLISHING |
| 6 | totalAvailable | KPI money | Total available | `BankBalanceSummaryDTO.totalAvailable` | ALGO-DAT003-006 | UC-DATA-03 | LOADED |
| 7 | lechBctcNh | KPI % | BCTC–NH variance | `BankBalanceSummaryDTO.lechBctcNh` | ALGO-DAT003-006 | UC-DATA-03 | LOADED |
| 8 | accountTab / txnTab / importHistoryTab | tab strip | View mode | — | — | UC-DATA-03 | LOADED |
| 9 | dateFilter | date range | Transaction filter | `TransactionQuery.from / to` | — | UC-DATA-03 | TXN_VIEW |
| 10 | accountGrid | table | Bank accounts | `BankBalanceDTO[]` | ALGO-DAT003-001 | UC-DATA-03 | LOADED |
| 11 | accountRow | row | Single account | `BankBalanceDTO` | ALGO-DAT003-001 | — | LOADED |
| 12 | tenNganHang | column text | Bank name | `BankBalanceDTO.tenNganHang` | ALGO-DAT003-001 | — | LOADED |
| 13 | soTaiKhoan | column text | Account number | `BankBalanceDTO.soTaiKhoan` | ALGO-DAT003-001 | — | LOADED |
| 14 | soDu | column money | Balance | `BankBalanceDTO.soDu` | ALGO-DAT003-001 | — | LOADED |
| 15 | asOfCol | column date | As-of | `BankBalanceDTO.asOf` | ALGO-DAT003-001 | — | LOADED |
| 16 | nguonSo | column badge | Source type | `BankBalanceDTO.nguonSo` | ALGO-DAT003-001 | — | LOADED |
| 17 | txnGrid | table | Transactions | `BankTransactionDTO[]` | ALGO-DAT003-002 | UC-DATA-03 | TXN_VIEW |
| 18 | txnRow | row | Single transaction | `BankTransactionDTO` | ALGO-DAT003-002 | — | TXN_VIEW |
| 19 | txnDate / noiDung | column | Date / description | `BankTransactionDTO.txnDate / noiDung` | ALGO-DAT003-002 | — | TXN_VIEW |
| 20 | soTienThu / soTienChi | column money | Inflow / outflow | `BankTransactionDTO.soTienThu / soTienChi` | ALGO-DAT003-002 | — | TXN_VIEW |
| 21 | soDuSauGD | column money | Balance after txn | `BankTransactionDTO.soDuSauGD` | ALGO-DAT003-002 | — | TXN_VIEW |
| 22 | exportErrorBtn | button [SEC] | Export errors | — | — | UC-DATA-03 | LOADED |
| 23 | openSetCf01Btn | button [NAV] | Open SET-CF-01 | — | — | — | LOADED |
| 24 | openCf01Btn | button [NAV] | Open CF-01 | — | — | — | LOADED |
| 25 | loadingSkeleton | skeleton | Loading | — | — | — | LOADING |

**Total: 25 items. Status: PASS (≥10).**

## §11. §36B Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §36A: 25 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-DATA-03 |
| 4 | §4 SDL Pattern Decision (SDL-B / T2) | PASS | §4 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK) | PASS | §4 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4 |
| 7 | §4 Slot Sheet | PASS | §4 |
| 8 | §4 Binding Sheet | PASS | §4 |
| 9 | TypeScript DTO interfaces present | PASS | §7 |
| 10 | State Machine present (≥3 states) | PASS | §9: 11 states |
| 11 | I18N keys ≥15 with screen prefix | PASS | §13: 22 keys `DAT003_N` |
| 12 | §14 Liên kết (back links) | PASS | §14 |
| 13 | §36B checklist itself present | PASS | This section |

## §12. Damodaran BC Mapping

| BC | Domain Concept | Formula | Regulatory Ref | Screen Item |
|---|---|---|---|---|
| — | Data Governance — data governance screen | No financial calculation formula applies | — | data readiness / import slots |

> **Note**: DAT-003A is a data-governance screen — no direct Damodaran valuation BC applies (Damodaran metrics XIRR, CAGR, Sharpe, etc. are not applicable). Period handling aligns with the downstream TSX/CFN screens that consume certified data (BC-3 Time Spine).

> **Source:** domain/design.md — Damodaran Refs (none — governance screen). Traceability per §10 §36A.

## §13. I18N keys

| Key | Label |
|---|---|
| DAT003_1 | Cập nhật đến |
|DAT003_2|Nhập CSV/JSON|
| DAT003_3 | Feed NH |
| DAT003_4 | Tổng khả dụng |
| DAT003_5 | Lệch BCTC |
| DAT003_6 | Danh sách TK |
| DAT003_7 | Giao dịch |
| DAT003_8 | Lịch sử import |
| DAT003_9 | Mã tài khoản |
| DAT003_10 | Ngân hàng |
| DAT003_11 | Số tài khoản |
| DAT003_12 | Số dư |
| DAT003_13 | Nguồn |
| DAT003_14 | Ngày giao dịch |
| DAT003_15 | Nội dung |
| DAT003_16 | Thu |
| DAT003_17 | Chi |
| DAT003_18 | Số dư sau GD |
| DAT003_19 | Xuất lỗi |
| DAT003_20 | Chưa liên kết TK |
|DAT003_21|Lỗi thời|
|DAT003_22|Nhập lỗi|

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của DAT-003A vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`fields.*`/`messages.*`). SPEC §13 dùng keys numeric `DAT003_{N}` (singleton prefix rule). Migration sang registry numeric sẽ thực hiện cùng bước step-5 (code) — không đổi registry trong bước design.

## §14. Liên kết

- Parent: [04-nguon-du-lieu.md](../../04-nguon-du-lieu.md)
- CF: [01-phan-he-dong-tien.md](../../01-phan-he-dong-tien.md)
- SET-CF-01: [SET-CF-01.md](../SET-CF-01/)

---

### 14.1 UAT tối thiểu

| ID            | Given                 | When       | Then              |
|---------------|-----------------------|------------|-------------------|
| UAT-DATA03-01 | Sample bank_cash.json | Import     | Tổng = Σ TK       |
| UAT-DATA03-02 | Lệch BCTC > ngưỡng    | Publish    | Warn trên DATA-01 |
| UAT-DATA03-03 | asOf > 2 ngày         | Mở ma trận | Ô NH = Stale      |

### 14.2 Cần bổ sung (review)

| # | Thiếu                        | Mức | Đề xuất                 |
|---|------------------------------|:---:|-------------------------|
| 1 | Luồng Feed NH vs Import file | P1  | product/14 integrations |
| 2 | UAT thêm feed lỗi            | P1  |                         |

**Đã đóng:** Wire layout tab + Import/Publish (G2 một phần).
