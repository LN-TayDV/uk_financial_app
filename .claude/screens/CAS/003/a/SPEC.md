# CAS-003 — Báo cáo Lưu chuyển Tiền tệ (B03)

|                   |                                                          |
|-------------------|----------------------------------------------------------|
| **Loại**          | Main                                                     |
| **Phân hệ**       | CF                                                       |
| **Parent**        | [01-phan-he-dong-tien.md](../../01-phan-he-dong-tien.md) |
| **Menu**          | Dòng tiền → Báo cáo LCTT                                 |
| **Persona chính** | CFO, KTT                                                 |
| **Priority MVP**  | P1                                                       |
| **Độ chín**       | A                                                        |

---

## 1. Mục đích (1–2 câu)

Lập/xem B03 theo VAS 24 (QĐ 100/2005/QĐ-BTC); **dual view**: nộp 2 cột + insight **RANGE 5 năm** (bảng × năm + line tiền cuối kỳ).

> ⚠️ CORRECTION 2026-10-06: Previous "VAS 03 (TT200/99)" was WRONG.
> - VAS 03 = Tài sản cố định hữu hình (QĐ 149/2001) — WRONG standard
> - TT200/99 does not exist (no such circular)
> - Cash flow statement standard = VAS 24 (QĐ 100/2005/QĐ-BTC)
> - Accounting guidance: TT 133/2016/TT-BTC (active) or TT 200/2014/TT-BTC (superseded)

## 2. User story

> Là **KTT/CFO**, tôi muốn **xem B03 5 năm cạnh nhau và xuất PDF 2 cột chuẩn**, để **phân tích xu hướng LCTT và nộp/nội
bộ đúng mẫu**.

## 3. Điều kiện vào / Deep-link

| Từ              | Điều kiện                     | Đến tiếp                  |
|-----------------|-------------------------------|---------------------------|
| Menu CF         | —                             | CF-03 `ViewMode=RANGE_5Y` |
| DATA-02 tab B03 | —                             | CF-03 prefill             |
| Deep-link       | `?view=FILING_2COL&periodId=` | Chế độ nộp                |

## 4. Bố cục (wire)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Chọn pattern phù hợp từ §VII (SDL-A…I) dựa trên task.

```
┌─ UI-PERIOD-BAR (grain Y) + [Phương pháp TT|GT] + ViewMode [RANGE 5Y ▼|2 cột] ────┐
│ Chế độ KT: TT 99/2025 (readonly)                                                │
├─ RANGE_5Y: bảng dòng B03 × 5 cột năm | Line cf.b03.cash_end | Waterfall kỳ neo ─┤
├─ FILING_2COL: bảng dòng × (Năm nay | Năm trước) — layout mẫu B03                 │
└─ [Tạo báo cáo] [Xuất PDF → luôn FILING_2COL của KyBaoCao] [Đối chiếu CF-01] ───┘
```

## 5. Trường & control

| Mã                         | Nhãn VN         | Kiểu   | BB | Nguồn / Ghi chú                                 |
|----------------------------|-----------------|--------|:--:|-------------------------------------------------|
| `KyBaoCao`                 | Kỳ neo / kỳ nộp | Period | ✓  | Quý hoặc Năm — neo waterfall + PDF              |
| `PhuongPhap`               | Phương pháp     | Radio  | ✓  | TT / Gián tiếp                                  |
| `CheDoKeToan`              | Chế độ KT       | Label  |    | SET-SYS-01                                      |
| `DongTienKD` / `DT` / `TC` | Nhóm I–III      | Nhóm   |    | Mã B03                                          |
| `TienDauKy` / `TienCuoiKy` | Tiền đầu/cuối   | Tiền   |    | 111+112                                         |
| `ViewMode`                 | Hiển thị        | Enum   | ✓  | **`RANGE_5Y`** (default mở) · **`FILING_2COL`** |

### 5.1 Chốt G4 — Dual view (không bỏ 5Y, không chỉ 2 cột)

| ViewMode      | Dùng khi                   | Cột bảng                                                          | Chart                                        |
|---------------|----------------------------|-------------------------------------------------------------------|----------------------------------------------|
| `RANGE_5Y`    | Insight Decision (default) | Đúng **5** năm `Y` kết thúc tại năm của `KyBaoCao` (vd 2022…2026) | Line `cf.b03.cash_end` 5Y + waterfall kỳ neo |
| `FILING_2COL` | Đọc mẫu nộp / trước PDF    | Năm nay \| Năm trước (cùng grain kỳ)                              | Waterfall kỳ neo only                        |

**PDF / Xuất:** luôn render `FILING_2COL` cho `KyBaoCao` đang chọn — kể cả UI đang ở `RANGE_5Y`.

**Thiếu năm trong dải 5Y:** cột trống + badge *Thiếu* → deep-link DATA-02/06.

## 6. Table · Chart · Đa kỳ

|                       | Giá trị                                 |
|-----------------------|-----------------------------------------|
| AnalysisMode mặc định | RANGE (5Y)                              |
| Grain · Horizon       | **Y · 5 năm** (khóa claim)              |
| Bảng                  | Dòng B03 × năm (5) hoặc 2 cột filing    |
| Chart                 | Line tiền cuối kỳ 5Y + waterfall kỳ neo |
| series_id             | `cf.b03.cash_end`                       |
| TC-01…05              | Có trên RANGE_5Y                        |
| Period bar            | UI-PERIOD-BAR grain `Y` + preset `5Y`   |

## 7. Hành động

| Nút                   | Kết quả                         | Quyền    |
|-----------------------|---------------------------------|----------|
| **Tạo / tải báo cáo** | Từ DATA B03 hoặc tính GT        | KTT, CFO |
| **Xuất PDF**          | Mẫu B03 FILING_2COL + header DN | KTT, CFO |
| **Đổi ViewMode**      | Không mất `KyBaoCao`            | Xem      |
| **Đối chiếu CF-01**   | Deep-link                       | CFO, KTT |

## 7b. API / DTO

### 7b.1 Query DTO

```typescript
// GET /cf/b03?periodId=&method=
interface B03Query {
    periodId: string;       // e.g. '2026-Q3'
    method: B03Method;      // 'DIRECT' | 'INDIRECT'
}

// GET /cf/b03/range?toYear=&years=5&method=
interface B03RangeQuery {
    toYear: number;
    years?: number;         // default 5
    method: B03Method;
}

// GET /cf/b03/export/pdf?periodId=
interface B03ExportQuery {
    periodId: string;
}

type B03Method = 'DIRECT' | 'INDIRECT';
```

### 7b.2 Result DTO

```typescript
// B03RowDTO — one line item in the B03 filing
interface B03RowDTO {
    group: B03Group;        // 'OPERATING' | 'INVESTING' | 'FINANCING'
    code: string;            // e.g. '01', '02'
    label: string;           // Vietnamese label
    currentYear: Money | null;
    priorYear: Money | null;
    isTotal: boolean;
}

type B03Group = 'OPERATING' | 'INVESTING' | 'FINANCING';

// B03FilingDTO — single period filing (2-column)
interface B03FilingDTO {
    periodId: string;
    method: B03Method;
    accountingStandard: string; // 'VAS' | 'IFRS'
    header: {
        companyName: string;
        taxId: string;
        periodLabel: string;
    };
    rows: B03RowDTO[];
    cashBeginning: Money;    // Tiền đầu kỳ
    cashEnding: Money;      // Tiền cuối kỳ
    priorYear: Money;        // Tiền cuối kỳ prior year
}

// B03RangeDTO — 5-year matrix view
interface B03RangeDTO {
    anchorYear: number;
    years: number[];        // e.g. [2022, 2023, 2024, 2025, 2026]
    rows: B03RowDTO[];
}

// B03GenerateResult — result of GT method computation
interface B03GenerateResult {
    rows: B03RowDTO[];
    cashBeginning: Money;
    cashEnding: Money;
}

// CrossCheckResult — reconciliation vs CF-01
interface CrossCheckResult {
    b03Ending: Money;
    cf01Ending: Money;
    delta: Money;
    status: 'MATCH' | 'MISMATCH';
}
```

### 7b.3 Command DTO

```typescript
// POST /cf/b03/generate
interface B03GenerateCommand {
    periodId: string;
    method: B03Method;
}

// POST /cf/b03/import
interface B03ImportCommand {
    periodId: string;
    rows: B03RowDTO[];
    source: string;   // 'DATA-02' | 'MANUAL'
}
```

## 8. Quy tắc & validation

1. Tiền cuối kỳ B03 (kỳ neo) = tổng CF-01 cùng kỳ; lệch → cảnh báo đỏ.
2. Nguồn ưu tiên: B03 import DATA-02; bulk DATA-06 cho đủ 5Y.
3. Header DN từ SET-SYS-01.
4. `RANGE_5Y` luôn 5 cột năm (không rút thành 2 cột rồi gọi là 5Y).

## 9. API / dữ liệu

| Method | Resource                                                    |
|--------|-------------------------------------------------------------|
| GET    | `/cf/b03?periodId=&method=` → FILING_2COL payload           |
| GET    | `/cf/b03/range?toYear=&years=5&method=` → matrix dòng × năm |
| POST   | `/cf/b03/generate`                                          |
| GET    | `/cf/b03/export/pdf?periodId=` — luôn 2 cột                 |

## 10. Empty / Error / Stale

| State              | Copy VN                                               |
|--------------------|-------------------------------------------------------|
| Chưa B03           | *"Chưa có B03 — import BCTC hoặc tạo gián tiếp."*     |
| Thiếu năm trong 5Y | *"Thiếu B03 năm {yyyy} — [Nạp DATA-06]."*             |
| Lệch CF-01         | *"Tiền cuối kỳ lệch số dư ngân hàng {x} — kiểm tra."* |

## 11. UAT tối thiểu

| ID          | Given             | When        | Then                      |
|-------------|-------------------|-------------|---------------------------|
| UAT-CF03-01 | B03 import Q2     | Tải FILING  | Đủ nhóm I–III 2 cột       |
| UAT-CF03-02 | Tiền cuối ≠ CF-01 | Hiển thị    | Cảnh báo đỏ               |
| UAT-CF03-03 | Đủ 5 năm B03      | Mở mặc định | Bảng **5 cột năm** + line |
| UAT-CF03-04 | UI RANGE_5Y       | Xuất PDF    | File = 2 cột kỳ neo       |
| UAT-CF03-05 | Thiếu 2023        | RANGE_5Y    | Cột 2023 *Thiếu*          |

## 12. Cần bổ sung? (review)

| # | Thiếu                        | Mức | Đề xuất    |
|---|------------------------------|:---:|------------|
| 1 | Tính gián tiếp khi thiếu B03 | P1  | FORM rules |

**Đã đóng:** G4 — dual view `RANGE_5Y` (default) + `FILING_2COL` (PDF).

## 14. Liên kết

- Parent: [01-phan-he-dong-tien.md](../../01-phan-he-dong-tien.md)
- Period bar: [UI-PERIOD-BAR](../UI-PERIOD-BAR/)
- DATA-02 / 06: [MAIN-DATA-02](../MAIN-DATA-02/) · [MAIN-DATA-06](../MAIN-DATA-06/)

## §13 I18N Keys

| Key | Label |
|---|---|
| CAS003_1 | Kỳ neo / kỳ nộp |
| CAS003_2 | Phương pháp |
| CAS003_3 | Chế độ KT |
| CAS003_4 | Dải 5 năm |
| CAS003_5 | 2 cột kỳ neo |
| CAS003_6 | Năm nay |
| CAS003_7 | Năm trước |
| CAS003_8 | Xuất PDF |
| CAS003_9 | Tạo báo cáo |
|CAS003_10|Đối chiếu Dòng tiền-01|
| CAS003_11 | Báo cáo LCTT |
| CAS003_12 | Bảng dòng B03 |
| CAS003_13 | Nhóm I |
| CAS003_14 | Nhóm II |
| CAS003_15 | Nhóm III |
| CAS003_16 | Tiền đầu kỳ |
| CAS003_17 | Tiền cuối kỳ |
| CAS003_18 | Phương pháp trực tiếp |
| CAS003_19 | Phương pháp gián tiếp |
|CAS003_20|Line tiền cuối kỳ 5 năm|
| CAS003_21 | Waterfall kỳ neo |
| CAS003_22 | Chưa có B03 |
| CAS003_23 | Thiếu năm |
|CAS003_24|Lệch Dòng tiền-01|
