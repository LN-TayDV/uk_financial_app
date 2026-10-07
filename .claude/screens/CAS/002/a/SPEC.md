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

## 10. §36A Domain Traceability

> Trace từ domain/design.md §6.1 + §10 ALGO Index.

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State |
|---|-------------|------|----------------|-----------|------|----------|-------|
| 1 | periodSelector | SELECT | Kỳ báo cáo | ForecastRunQuery.periodId | ALGO-001 | UC-CAS-002 | Idle |
| 2 | scenarioSelector | SELECT | Kịch bản | ForecastRunQuery.scenarioId | ALGO-001 | UC-CAS-002 | Idle |
| 3 | runBtn | COMMAND | Chạy dự báo | ForecastRunCommand | ALGO-001 | UC-CAS-002 | Idle |
| 4 | saveBtn | COMMAND | Lưu phiên bản | SaveVersionCommand | — | UC-CAS-002 | Loaded |
| 5 | lockBtn | COMMAND | Khóa + push HOME | LockCommand | — | UC-CAS-002 | Loaded |
| 6 | unlockBtn | COMMAND | Mở khóa | UnlockCommand | — | UC-CAS-002 | Locked |
| 7 | compareBtn | COMMAND | So sánh 2 phiên bản | CompareQuery | — | UC-CAS-002 | Loaded |
| 8 | exportBtn | COMMAND | Xuất PDF/Excel | — | — | UC-CAS-002 | Loaded |
| 9 | settingsBtn | COMMAND | Cài đặt kịch bản | — | — | UC-CAS-002 | Loaded |
| 10 | explainBtn | COMMAND | Giải thích closing | — | — | UC-CAS-002 | Loaded |
| 11 | homeLink | NAVIGATION | Xem trên Trang chủ | HomeAlertPayload.href | — | — | Idle |
| 12 | kpiOpeningBalance | KPI | Số dư đầu kỳ | ForecastRunResult.openingBalance | ALGO-001 | — | Loaded |
| 13 | kpiTotalInflow | KPI | Tổng thu dự kiến | ForecastWeekRow[].inflow | ALGO-001 | — | Loaded |
| 14 | kpiTotalOutflow | KPI | Tổng chi dự kiến | ForecastWeekRow[].outflow | ALGO-001 | — | Loaded |
| 15 | kpiClosingBalance | KPI | Số dư cuối dự kiến | ForecastWeekRow[].closingBalance | ALGO-001 | — | Loaded |
| 16 | kpiFirstBreachDate | STATUS | Ngày chạm ngưỡng | ForecastRunResult.firstBreachDate | ALGO-001 | — | Loaded/Breach |
| 17 | kpiMaxShortfall | KPI | Thiếu hụt lớn nhất | ForecastRunResult.maxShortfall | ALGO-001 | — | Loaded/Breach |
| 18 | kpiSafetyThreshold | KPI | Ngưỡng an toàn | Money | — | — | Loaded |
| 19 | chartClosingBalance | CHART | Biểu đồ số dư + ngưỡng | ForecastWeekRow[] | ALGO-001 | — | Loaded |
| 20 | tab13W | NAVIGATION | Bảng 13 tuần | ForecastWeekRow[] | ALGO-001 | — | Idle |
| 21 | tabActual12M | NAVIGATION | Thực tế 12 tháng | — | — | UC-CAS-002 | Idle |
| 22 | tabSummary | NAVIGATION | Tóm tắt | CategoryBreakdown[] | ALGO-002 | UC-CAS-002 | Idle |
| 23 | chipFilterAll | FILTER | Tất cả | — | — | UC-CAS-002 | Idle |
| 24 | chipFilterBreach | FILTER | Có breach | isBreachWeek | ALGO-001 | UC-CAS-002 | Idle |
| 25 | table13W | TABLE | Bảng dự báo 13 tuần | ForecastWeekRow[] | ALGO-001 | — | Loaded |
| 26 | colWeek | DISPLAY | Tuần | week | ALGO-001 | — | Loaded |
| 27 | colDateRange | DISPLAY | Từ/Đến ngày | weekStart | ALGO-001 | — | Loaded |
| 28 | colInflow | DISPLAY | Thu | inflow | ALGO-001 | — | Loaded |
| 29 | colOutflow | DISPLAY | Chi | outflow | ALGO-001 | — | Loaded |
| 30 | colClosing | DISPLAY | Số dư cuối | closingBalance | ALGO-001 | — | Loaded |
| 31 | colStatus | STATUS | Trạng thái | isBreachWeek | ALGO-001 | — | Loaded |
| 32 | pagination | NAVIGATION | Phân trang | pagination | ALGO-001 | — | Loaded |
| 33 | emptyState | FEEDBACK | Chưa có dữ liệu | — | — | — | Empty |
| 34 | loadingState | FEEDBACK | Đang tải | — | — | — | Loading |
| 35 | errorState | FEEDBACK | Lỗi tải | — | — | — | Error |

**Total: 35 items. Target: >= 30. Status: PASS.**

## 11. §36B Canonical Checklist

| State          | Copy VN                                             |
|----------------|-----------------------------------------------------|
| Chưa SET-CF-02 | *"Chưa có kịch bản — [Cài đặt]"*                    |
| Thiếu AR/AP    | *"Thiếu công nợ mở — dự báo thu/chi không đầy đủ."* |
| Dưới ngưỡng    | Banner ⚠ + ngày thiếu hụt                           |

## 11. UAT tối thiểu

| ID          | Given                      | When        | Then                     |
|-------------|----------------------------|-------------|--------------------------|
| UAT-CF02-01 | AR/AP+CF-01 đủ             | Chạy dự báo | Bảng 13W + chart         |
| UAT-CF02-02 | Khóa scenario có breach    | HOME        | Alert #1 + CTA thiếu hụt |
| UAT-CF02-03 | 2 version                  | So sánh     | Overlay 2 line           |
| UAT-CF02-04 | ? closing tuần 8           | Explain     | Lineage AR/AP            |
| UAT-CF02-05 | Breach nhưng **chưa** khóa | HOME        | Không alert CF           |
| UAT-CF02-06 | Mở khóa sau khi đã phát    | HOME        | Alert biến mất ngay      |

## 12. Cần bổ sung? (review)

| # | Thiếu                               | Mức | Đề xuất     |
|---|-------------------------------------|:---:|-------------|
| 1 | Layout Actual 12M cạnh 13W chi tiết | P1  | Wire refine |

**Đã đóng E2:** Khóa → `home-alert` · Feed APAR badge · unlock cắt HOME.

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
