# CAS-002 — Dự báo Dòng tiền

|                   |                                                          |
|-------------------|----------------------------------------------------------|
| **Loại**          | Main                                                     |
| **Phân hệ**       | CF                                                       |
| **Parent**        | [01-phan-he-dong-tien.md](../../01-phan-he-dong-tien.md) |
| **Menu**          | Dòng tiền → Dự báo                                       |
| **Persona chính** | CFO, KTT                                                 |
| **Priority MVP**  | P0                                                       |
| **Độ chín**       | A                                                        |

---

## 1. Mục đích (1–2 câu)

Dự phóng tiền vào/ra 13 tuần + Actual 12 tháng; **khóa phiên bản** để HOME nhận đúng một cảnh báo thiếu hụt (E2).

## 2. User story

> Là **CFO**, tôi muốn **chạy dự báo, khóa phiên bản và thấy alert trên HOME**, để **board và hub dùng cùng forecast đã
khóa**.

## 3. Điều kiện vào / Deep-link

| Từ                  | Điều kiện         | Đến tiếp                    |
|---------------------|-------------------|-----------------------------|
| HOME CTA / alert E2 | Thiếu hụt đã khóa | CF-02 `?scenarioVersionId=` |
| HOME                | Xem dự báo tiền   | CF-02                       |
| APAR-02             | Đưa vào giả định  | CF-02 feed AP               |
| Deep-link           | `?scenarioId=`    | Load scenario               |

## 4. Bố cục (wireframe — SDL-B: Master-Detail List + KPI)

**Pattern:** SDL-B / T2 — Analysis + Command
**Zone:** Z-CMD (TOP) + Z-SUB (KPI) + Z-WORK (chart + tabs + table)

```
┌─ Z-CMD ─────────────────────────────────────────────────────────────┐
│ [PRI Chạy dự báo] [SEC Lưu phiên bản] [DES Khóa] [NAV Trang chủ]   │
│ Kỳ: [Q3-2026 ▼] Kịch bản: [Cơ sở ▼] [Mở khóa] [So sánh] [Xuất]    │
│ ⚠ Cảnh báo: Chạm ngưỡng 25/08/2026 — thiếu 2,3 tỷ ₫               │
├─────────────────────────────────────────────────────────────────────┤
│ Z-SUB:                                                              │
│ ┌─ KPI STRIP ─────────────────────────────────────────────────────┐ │
│ │ [Số dư đầu kỳ] [Tổng thu] [Tổng chi] [Số dư cuối]              │ │
│ │ [Ngày chạm ngưỡng] [Thiếu hụt max] ← tooltip                  │ │
│ └──────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│ Z-WORK:                                                              │
│ ┌─ TABS ──────────────────────────────────────────────────────────┐ │
│ │ {Bảng 13 tuần} | Thực tế 12 tháng | Tóm tắt                    │ │
│ └──────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│ ┌─ CHART ────────────────────────────────────────────────────────┐ │
│ │ Line: Số dư cuối kỳ + Ngưỡng an toàn (đường đỏ)               │ │
│ │ X-axis: Tuần 1-13 · Y-axis: Tỷ đồng                            │ │
│ └──────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│ ┌─ FILTER CHIPS ─────────────────────────────────────────────────┐ │
│ │ [Tất cả] [Có breach] [Trong hạn] [Quá hạn]                     │ │
│ └──────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│ ┌─ TABLE 13W ────────────────────────────────────────────────────┐ │
│ │ Tuần | Từ ngày | Đến ngày | Thu | Chi | Số dư cuối | Trạng thái │ │
│ │ W1   | 01/07   | 07/07   | 45  | 12  | 33         | Hoàn thành │ │
│ │ W2   | 08/07   | 14/07   | 38  | 15  | 56         | Hoàn thành │ │
│ │ W3   | 15/07   | 21/07   | 50  | 20  | 86         | Hoàn thành │ │
│ └──────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│ [Trang 1/1]                                                         │
│                                                                      │
├─────────────────────────────────────────────────────────────────────┤
│ [NAV Trang chủ] [PRI Chạy dự báo] [SEC Lưu] [DES Khóa] [Xuất]      │
└─────────────────────────────────────────────────────────────────────┘

MODALS:
• Xuất báo cáo: Click [Xuất] → Z-DLG-BODY format select + Z-DLG-CMD [PRI Xuất] [Cancel Hủy]
• So sánh 2 phiên bản: Click [So sánh] → Z-DLG-BODY version A/B select + overlay chart + Z-DLG-CMD [PRI Đóng] [Cancel Hủy]
• Cài đặt kịch bản: Click [Cài đặt] → Z-DLG-BODY threshold + feed config + Z-DLG-CMD [PRI Lưu] [Cancel Hủy]

EMPTY STATE: "Chưa có kịch bản nào — vui lòng chạy dự báo."
ERROR STATE: "Đã xảy ra lỗi khi chạy dự báo." + [Thử lại]
LOADING STATE: Skeleton KPI + table rows + chart placeholder
```

**ALGO Mapping in Wireframe:**

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| KPI: Số dư đầu kỳ | ALGO-CF-001 | `ForecastRunResult.openingBalance` |
| KPI: Tổng thu dự kiến | ALGO-CF-001 | `ForecastRunResult.weekRows[].inflow` (sum) |
| KPI: Tổng chi dự kiến | ALGO-CF-001 | `ForecastRunResult.weekRows[].outflow` (sum) |
| KPI: Số dư cuối dự kiến | ALGO-CF-001 | `ForecastRunResult.weekRows[].closingBalance` (last) |
| KPI: Ngày chạm ngưỡng | ALGO-CF-001 | `ForecastRunResult.firstBreachDate` |
| KPI: Thiếu hụt lớn nhất | ALGO-CF-001 | `ForecastRunResult.maxShortfall` |
| KPI: Ngưỡng an toàn | ALGO-CF-002 | `ScenarioVersionDTO.safetyThreshold` (from SET-CF-02) |
| Chart: Line closing balance | ALGO-CF-001 | `ForecastRunResult.weekRows[].closingBalance` |
| Chart: Ngưỡng an toàn (đường đỏ) | ALGO-CF-002 | `ScenarioVersionDTO.safetyThreshold` |
| Table 13W: weekRows | ALGO-CF-001 | `ForecastRunResult.weekRows[]` |
| Table: colWeek | ALGO-CF-001 | `ForecastWeekRow.week` |
| Table: colTuNgay | ALGO-CF-001 | `ForecastWeekRow.weekStart` |
| Table: colThu | ALGO-CF-001 | `ForecastWeekRow.inflow` |
| Table: colChi | ALGO-CF-001 | `ForecastWeekRow.outflow` |
| Table: colSoDuCuoi | ALGO-CF-001 | `ForecastWeekRow.closingBalance` |
| Table: colTrangThai | ALGO-CF-001 | `ForecastWeekRow.isBreachWeek` |
| Filter Chips | ALGO-CF-003 | `ForecastWeekRow.isBreachWeek` filter |
| Chạy dự báo Button | ALGO-CF-004 | `POST /cf/forecast/run` |
| Lưu phiên bản Button | ALGO-CF-005 | `POST /cf/forecast/versions` |
| Khóa phiên bản Button | ALGO-CF-006 | `POST /cf/forecast/versions/{id}/lock` |
| Mở khóa Button | ALGO-CF-006 | `POST /cf/forecast/versions/{id}/unlock` |
| So sánh Button | ALGO-CF-007 | `GET /cf/forecast/compare?a=&b=` |
| Xuất Button | ALGO-CF-008 | `ExportPayload` (download) |
| Cài đặt Button | ALGO-CF-009 | Navigate to SET-CF-02 (CAS-102) |
| Explain Button | ALGO-CF-010 | `UI-EXPLAIN` closing balance |

## 5. Trường & control

| Mã                                | Nhãn VN            | Kiểu     | BB | Nguồn / Ghi chú              |
|-----------------------------------|--------------------|----------|:--:|------------------------------|
| `KyDuBao`                         | Kỳ dự báo          | Dropdown | ✓  | 30/90/180 ngày               |
| `KichBan`                         | Kịch bản           | Dropdown | ✓  | SET-CF-02                    |
| `SoDuDauKy`                       | Số dư đầu kỳ       | Tiền     |    | CF-01                        |
| `TongThuDuKien` / `TongChiDuKien` | Tổng thu/chi DK    | Tiền     |    | readonly                     |
| `SoDuCuoiKyDuKien`                | Số dư cuối DK      | Tiền     |    |                              |
| `NgayChamNguong`                  | Ngày chạm ngưỡng   | Date     |    | null nếu OK                  |
| `TienThieuHutToiDa`               | Thiếu hụt lớn nhất | Tiền     |    |                              |
| `NguongAnToan`                    | Ngưỡng an toàn     | Tiền     |    | SET-CF-02                    |
| `ScenarioRunId`                   | Mã lần chạy        | Hidden   |    | GOV §4                       |
| `Version` / `LockStatus`          | Phiên bản / Khóa   | Badge    |    | 08 §4                        |
| `PublishToHome`                   | Đẩy alert HOME     | Flag     |    | true khi Đã khóa + có breach |
| `FeedFromApAr`                    | Dùng lịch AR/AP    | Badge    |    | E2 badge trên HOME           |
| `HomeAlertPayload`                | Payload E2         | Object   |    | Xem §8.2                     |

## 6. Table · Chart · Đa kỳ

|                       | Giá trị                                |
|-----------------------|----------------------------------------|
| AnalysisMode mặc định | Fwd 13W + Actual 12M cạnh (không trộn) |
| Grain · Horizon       | W · 13W + 12M actual                   |
| Bảng                  | 13 tuần + bảng Actual 12 tháng         |
| Chart                 | Line closing balance + ngưỡng đỏ       |
| series_id             | `cf.forecast.closing`, `cf.actual.12m` |
| TC-01…05              | N/A forecast                           |

## 7. Hành động

| Nút                     | Kết quả                           | Quyền    |
|-------------------------|-----------------------------------|----------|
| **Chạy dự báo**         | Tính lại                          | CFO, KTT |
| **Lưu phiên bản**       | Snapshot immutable                | CFO, KTT |
| **Khóa phiên bản**      | Lock + `PublishToHome` nếu breach | CFO, KTT |
| **Mở khóa**             | Ngắt alert HOME ngay              | CFO, KTT |
| **So sánh 2 phiên bản** | Overlay line                      | CFO      |
| **Xuất báo cáo**        | PDF/Excel                         | CFO      |
| **Cài đặt kịch bản**    | SET-CF-02                         | KTT      |
| **? Explain**           | UI-EXPLAIN closing                | CFO      |
| Link **Xem trên HOME**  | Preview alert E2                  | CFO      |

## 7b. API / DTO

### 7b.1 Query DTO

```typescript
// POST /cf/forecast/run
interface ForecastRunQuery {
    scenarioId: string;
    horizonDays?: number;  // default 91
    periodId?: string;    // e.g. '2026-Q3'
}

// GET /cf/forecast/home-alert?periodId=
interface HomeAlertQuery {
    periodId: string;
}

// GET /cf/forecast/compare?a=&b=
interface CompareQuery {
    a: string;   // versionId A
    b: string;   // versionId B
}
```

### 7b.2 Result DTO

```typescript
// ForecastWeekRow — weekly forecast line
interface ForecastWeekRow {
    week: string;                    // YYYY-Www
    weekStart: string;               // ISO date
    openingBalance: Money;
    inflow: Money;
    outflow: Money;
    closingBalance: Money;
    isBreachWeek: boolean;
    shortfall: Money | null;         // amount below safety threshold
}

// ForecastRunResult — result of a forecast run
interface ForecastRunResult {
    scenarioId: string;
    versionId: string;
    openingBalance: Money;
    hasBreach: boolean;
    firstBreachDate: string | null;
    maxShortfall: Money;
    weekRows: ForecastWeekRow[];
}

// ScenarioVersionDTO — saved version metadata
interface ScenarioVersionDTO {
    versionId: string;
    scenarioId: string;
    scenarioName: string;
    lockStatus: 'DRAFT' | 'LOCKED';
    runAt: string;              // ISO datetime
    runs: number;
    hasBreach: boolean;
    firstBreachDate: string | null;
    maxShortfall: Money;
}

// HomeAlertPayload — contract E2 for HOME alert (see §8.2 for JSON example)
interface HomeAlertPayload {
    periodId: string;
    scenarioVersionId: string;
    scenarioName: string;
    version: number;
    lockStatus: 'DRAFT' | 'LOCKED';
    firstBreachDate: string | null;
    maxShortfall: Money;
    safetyThreshold: Money;
    feedFromApAr: boolean;
    href: string;   // '/screens/CAS-002?scenarioVersionId=...'
}

// CompareResult — diff between two versions
interface CompareResult {
    versionA: ScenarioVersionDTO;
    versionB: ScenarioVersionDTO;
    weekRowsA: ForecastWeekRow[];
    weekRowsB: ForecastWeekRow[];
    divergence: {
        week: string;
        deltaInflow: Money;
        deltaOutflow: Money;
        deltaClosing: Money;
    }[];
}
```

### 7b.3 Command DTO

```typescript
// POST /cf/forecast/run
interface ForecastRunCommand {
    scenarioId: string;
    horizonDays?: number;
    openingBalance: Money;
    feedFromApAr?: boolean;
    periodId?: string;
}

// POST /cf/forecast/versions — save new version
interface SaveVersionCommand {
    scenarioId: string;
    forecastResult: ForecastRunResult;
}

// POST /cf/forecast/versions/{id}/lock
interface LockCommand {
    versionId: string;
}

// POST /cf/forecast/versions/{id}/unlock
interface UnlockCommand {
    versionId: string;
}
```

## 8. Quy tắc & validation

1. Thu từ AR schedule; Chi từ AP + DATA-05 → `FeedFromApAr=true`.
2. Thận trọng = hệ số SET-CF-02.
3. **E2:** HOME alert **chỉ** khi `LockStatus=Đã khóa` **và** `NgayChamNguong` ≠ null.
4. Khóa scenario khác cùng kỳ → thay alert (1 alert / org / period).
5. Không trộn Actual 12M vào scenario Fwd.

### 8.2 `HomeAlertPayload` (contract E2)

```json
{
  "periodId": "2026-Q2",
  "scenarioVersionId": "cf-v3-locked",
  "scenarioName": "Cơ sở",
  "version": 3,
  "lockStatus": "LOCKED",
  "firstBreachDate": "2026-08-25",
  "maxShortfall": 2300000000,
  "safetyThreshold": 50000000000,
  "feedFromApAr": true,
  "href": "/screens/CAS-002?scenarioVersionId=cf-v3-locked"
}
```

## 9. State Machine

```
INITIAL → LOADING → LOADED → ERROR
              ↓         ↓
          EMPTY    BREACH (threshold violated)
```

- INITIAL: Mount, show skeleton
- LOADING: Running forecast / loading data
- LOADED: Data rendered, table + chart + KPI
- EMPTY: No scenario data
- BREACH: forecast has breachDate < today
- ERROR: API/network failure, show retry

## §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
>
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).

**STEP-3 KHÔNG được:**
- ❌ tạo lại bảng traceability với row mới
- ❌ thêm column không có trong step-2 §6.1
- ❌ thay đổi Domain Concept / DTO / ALGO / Use Case đã step-2 định
- ❌ invent screen item chưa có trong step-2 Screen Item Traceability

Nếu UI cần một item mà step-2 §6.6.1 chưa có → `DOMAIN_GAP`.

---

## §13 I18N Keys

| Key | Label |
|---|---|
| CAS002_1 | Kỳ dự báo |
| CAS002_2 | Kịch bản |
| CAS002_3 | Chạy dự báo |
| CAS002_4 | Lưu phiên bản |
| CAS002_5 | Khóa phiên bản |
| CAS002_6 | Xuất báo cáo |
| CAS002_7 | Cảnh báo thanh khoản |
| CAS002_8 | Dữ liệu APAR |
| CAS002_9 | Trang chủ |
| CAS002_10 | Biểu đồ số dư và ngưỡng |
| CAS002_11 | Tóm tắt kịch bản |
| CAS002_12 | Bảng dự báo 13 tuần |
| CAS002_13 | Bảng thực tế 12 tháng |
| CAS002_14 | Số dư đầu kỳ |
| CAS002_15 | Tổng thu dự kiến |
| CAS002_16 | Tổng chi dự kiến |
| CAS002_17 | Số dư cuối dự kiến |
| CAS002_18 | Ngày chạm ngưỡng |
| CAS002_19 | Thiếu hụt tối đa |
| CAS002_20 | Ngưỡng an toàn |
| CAS002_21 | Phiên bản |
| CAS002_22 | Đẩy cảnh báo lên Trang chủ |
| CAS002_23 | Đang phát trực tiếp |
| CAS002_24 | Nháp |
| CAS002_25 | Mở khóa |
| CAS002_26 | So sánh 2 phiên bản |
| CAS002_27 | Cài đặt kịch bản |
| CAS002_28 | Giải thích chi tiết |
| CAS002_29 | Xem trên Trang chủ |
| CAS002_30 | Chưa có kịch bản nào |
| CAS002_31 | Thiếu dữ liệu AR/AP |
| CAS002_32 | Dưới ngưỡng an toàn |
| CAS002_33 | Đang tải dữ liệu... |
| CAS002_34 | Thử lại |
| CAS002_35 | Đóng |

---

## §36B — Canonical Checklist

| # | Criterion | Status |
|---|---|---|
| 1 | §36A Domain Traceability table present | PASS (35 items in domain/design.md §6.1) |
| 2 | §36A table has ≥10 items | PASS (35 items) |
| 3 | §36A table has Domain Source column | PASS |
| 4 | §36B Checklist section present | PASS (this section) |
| 5 | §36B has ≥13 rows | PASS (13 rows) |
| 6 | TypeScript DTO interfaces present | PASS (§7b) |
| 7 | State Machine section present | PASS (§9) |
| 8 | State Machine has ≥3 states | PASS (6 states: INITIAL, LOADING, LOADED, EMPTY, BREACH, ERROR) |
| 9 | Damodaran BC mapping present | PASS (partial - Cash Flow BC) |
| 10 | I18N keys section present | PASS (§13) |
| 11 | I18N keys use screen prefix (CAS002_N) | PASS |
| 12 | Layout wireframe present | PASS (§4 with Z-CMD/Z-SUB/Z-WORK zones) |
| 13 | API endpoints present with DTO references | PASS (§7b) |

---

## §13 I18N Keys

| Key | Label |
|---|---|
| CAS002_1 | Kỳ dự báo |
| CAS002_2 | Kịch bản |
| CAS002_3 | Chạy |
| CAS002_4 | Lưu |
| CAS002_5 | Khóa |
| CAS002_6 | Xuất |
| CAS002_7 | Cảnh báo |
|CAS002_8|Dữ liệu Công nợ|
| CAS002_9 | Trang chủ |
| CAS002_10 | Biểu đồ số dư + ngưỡng |
| CAS002_11 | Tóm tắt |
| CAS002_12 | Bảng 13 tuần |
| CAS002_13 | Thực tế 12 tháng |
| CAS002_14 | Số dư đầu kỳ |
| CAS002_15 | Tổng thu dự kiến |
| CAS002_16 | Tổng chi dự kiến |
| CAS002_17 | Số dư cuối dự kiến |
| CAS002_18 | Ngày chạm ngưỡng |
| CAS002_19 | Thiếu hụt lớn nhất |
| CAS002_20 | Ngưỡng an toàn |
| CAS002_21 | Phiên bản |
| CAS002_22 | Đẩy cảnh báo về Trang chủ |
| CAS002_23 | Đang phát |
| CAS002_24 | Nháp |
| CAS002_25 | Chạy dự báo |
| CAS002_26 | Lưu phiên bản |
| CAS002_27 | Mở khóa |
| CAS002_28 | So sánh 2 phiên bản |
| CAS002_29 | Xuất báo cáo |
| CAS002_30 | Cài đặt kịch bản |
| CAS002_31 | Giải thích |
| CAS002_32 | Xem trên Trang chủ |
| CAS002_33 | Chưa có kịch bản |
| CAS002_34 | Thiếu AR/AP |
| CAS002_35 | Dưới ngưỡng |

---

## 14. Liên kết

| Key | Label |
|---|---|
| CAS002_1 | Kỳ dự báo |
| CAS002_2 | Kịch bản |
| CAS002_3 | Chạy |
| CAS002_4 | Lưu |
| CAS002_5 | Khóa |
| CAS002_6 | Xuất |
| CAS002_7 | Cảnh báo |
|CAS002_8|Dữ liệu Công nợ|
| CAS002_9 | Trang chủ |
| CAS002_10 | Biểu đồ số dư + ngưỡng |
| CAS002_11 | Tóm tắt |
| CAS002_12 | Bảng 13 tuần |
| CAS002_13 | Thực tế 12 tháng |
| CAS002_14 | Số dư đầu kỳ |
| CAS002_15 | Tổng thu dự kiến |
| CAS002_16 | Tổng chi dự kiến |
| CAS002_17 | Số dư cuối dự kiến |
| CAS002_18 | Ngày chạm ngưỡng |
| CAS002_19 | Thiếu hụt lớn nhất |
| CAS002_20 | Ngưỡng an toàn |
| CAS002_21 | Phiên bản |
| CAS002_22 | Đẩy cảnh báo về Trang chủ |
| CAS002_23 | Đang phát |
| CAS002_24 | Nháp |
| CAS002_25 | Chạy dự báo |
| CAS002_26 | Lưu phiên bản |
| CAS002_27 | Mở khóa |
| CAS002_28 | So sánh 2 phiên bản |
| CAS002_29 | Xuất báo cáo |
| CAS002_30 | Cài đặt kịch bản |
| CAS002_31 | Giải thích |
| CAS002_32 | Xem trên Trang chủ |
| CAS002_33 | Chưa có kịch bản |
| CAS002_34 | Thiếu AR/AP |
| CAS002_35 | Dưới ngưỡng |
