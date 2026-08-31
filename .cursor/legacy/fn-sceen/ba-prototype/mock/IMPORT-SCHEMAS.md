# Import Schemas & File mẫu (P0)

> Màn UI: phân hệ **[DATA/README.md](../../financial-screens/DATA/README.md)** (DATA-01…**06**).  
> File này = **hợp đồng kỹ thuật schema**; đặc tả nghiệp vụ & ma trận sẵn sàng nằm ở phân hệ DATA.  
> Đa kỳ: [00-quy-tac-bang…](../../financial-screens/00-quy-tac-bang-time-series-da-ky.md) · DATA-06.

---

## 1. Quy ước chung

| Field meta (mọi file) | Kiểu | Bắt buộc | Mô tả |
|-----------------------|------|:--------:|-------|
| `schemaVersion` | string | ✓ | VD `1.0` / bulk `1.1` |
| `orgTaxId` | string | ✓ | MST |
| `periodId` | string | ✓* | `2026-Q2` / `2026-07` / `2026` — *bulk: từng phần tử `periods[]` |
| `currency` | string | ✓ | `VND` |
| `cheDoKeToan` | enum | ✓ | `TT133` \| `TT200` \| `TT99` |
| `exportedAt` | ISO datetime | ✓ | |
| `sourceSystem` | string | | MISA / Excel / … |
| `grain` | enum | bulk | `M` \| `Q` \| `Y` |

**Publish gate (MAIN-DATA-01):** thiếu field bắt buộc cho pack đang chọn (Dupont/Z/CF) → không **Dùng cho phân tích**.

---

## 2. BCTC — `samples/bctc_q2_2026.json`

### 2.1 Schema logic (chỉ tiêu tối thiểu Decision pack)

| code | Nhãn VN | Dùng cho |
|------|---------|----------|
| `DT` | Doanh thu thuần | Dupont, DSO, Z X5 |
| `LNST` | Lợi nhuận sau thuế | Dupont ROE |
| `EBIT` | EBIT / LN trước lãi thuế | Z X3, WACC context |
| `TS` | Tổng tài sản | Dupont, Z |
| `VCSH` | Vốn chủ sở hữu | Dupont, Z X4 |
| `NO` | Tổng nợ phải trả | Z X4 |
| `TS_NHANH` | Tài sản ngắn hạn | Current #11 |
| `NO_NHANH` | Nợ ngắn hạn | Current #11 |
| `AR` | Phải thu KH | WC |
| `AP` | Phải trả NCC | WC |
| `TIEN` | Tiền & TĐT | CF |
| `LN_GIU_LAI` | LN giữ lại (hoặc proxy) | Z X2 |
| `WC` | Vốn lưu động ròng | Z X1 · #1 |
| `B03_OCF` | LCTT HĐKD (nếu có) | CF-03 · #4 |
| `B03_FCF` | FCF / tương đương | optional |

Đơn vị: **VND số nguyên** (không dấu).

### 2.1b Cấu trúc B01 (CĐKT) / B03 (LCTT) đầy đủ (19/07/2026, mock UI `MAIN-DATA-02`)

Bổ sung theo mẫu chuẩn **TT99/2025/TT-BTC** (thay TT200/2014, xem `VB-22` ở `00-khung-phap-ly.md`) —
dùng cho tab "B01 CDKT"/"B03 LCTT" ở `MAIN-DATA-02`, **không thay thế** schema flat §2.1 (Decision
pack vẫn đọc field phẳng `TS`/`VCSH`/`NO`... để tính Dupont/Z nhanh, không parse lại B01/B03 mỗi lần).

**B01 — nhóm dòng chính** (mock giá trị tham khảo, khớp §2.1 flat field cùng kỳ):

| Nhóm | Dòng | Field phẳng tương ứng |
|------|------|------------------------|
| A. TS ngắn hạn | Tiền, Phải thu KH, Hàng tồn kho, TS ngắn hạn khác | `TIEN`, `AR`, (—), tổng = `TS_NHANH` |
| B. TS dài hạn | TSCĐ (nguyên giá − hao mòn), TS dài hạn khác | tổng = `TS − TS_NHANH` |
| C. Nợ phải trả | Vay NH/DH, Phải trả người bán (`AP`), thuế, lương, khác | tổng = `NO`; phần ngắn hạn = `NO_NHANH` |
| D. Vốn chủ sở hữu | Vốn góp, thặng dư, quỹ ĐTPT, LN chưa phân phối (`LN_GIU_LAI`) | tổng = `VCSH` |

Ràng buộc bắt buộc: `TS = VCSH + NO` (2 vế B01 phải bằng nhau), `TS_NHANH − NO_NHANH = WC` (field #1 NWC).

**B03 — 3 nhóm dòng chính (phương pháp gián tiếp):**

| Nhóm | Điểm neo bắt buộc |
|------|---------------------|
| I. HĐKD | Bắt đầu từ LNTT (`LNST` chia ngược thuế suất 20% — VB-05), cộng khấu hao/lãi vay, trừ thay đổi vốn lưu động → ra `B03_OCF` |
| II. HĐĐT | Capex, thu lãi tiền gửi/cổ tức |
| III. HĐTC | Vay nhận/trả nợ gốc, cổ tức trả chủ sở hữu |

Ràng buộc bắt buộc: **Tiền cuối kỳ (Tiền đầu kỳ + LCTT thuần 3 hoạt động) phải khớp đúng field
`TIEN`** — đây là field dùng chung với `MAIN-CF-01`/`MAIN-DATA-03`, sai số ở đây sẽ làm lệch số dư
tiền hiển thị trên toàn bộ nhóm màn CF.

*Quyết định BA 19/07/2026: chọn hướng "mở rộng đủ B01/B03" thay vì rút gọn UI — xem
`MAIN-DATA-02/SPEC.md §12`.*

### 2.2 Sample một kỳ

Xem [`samples/bctc_q2_2026.json`](./samples/bctc_q2_2026.json).

### 2.3 Bulk đa kỳ — `schemaVersion: 1.1` (MAIN-DATA-06)

Dùng khi nạp lịch sử nhiều tháng/quý/năm (table & time-series).

```json
{
  "schemaVersion": "1.1",
  "orgTaxId": "0123456789",
  "currency": "VND",
  "cheDoKeToan": "TT133",
  "sourceSystem": "Excel-Historical",
  "exportedAt": "2026-07-15T08:00:00+07:00",
  "grain": "Q",
  "periods": [
    {
      "periodId": "2026-Q2",
      "statements": {
        "DT": 180000000000,
        "LNST": 20000000000,
        "EBIT": 28000000000,
        "TS": 500000000000,
        "VCSH": 220000000000,
        "NO": 280000000000,
        "TS_NHANH": 180000000000,
        "NO_NHANH": 120000000000,
        "LN_GIU_LAI": 80000000000,
        "WC": 60000000000,
        "TIEN": 45000000000
      }
    },
    {
      "periodId": "2026-Q1",
      "statements": {
        "DT": 170000000000,
        "LNST": 19000000000,
        "EBIT": 26000000000,
        "TS": 490000000000,
        "VCSH": 215000000000,
        "NO": 275000000000,
        "TS_NHANH": 175000000000,
        "NO_NHANH": 118000000000,
        "LN_GIU_LAI": 78000000000,
        "WC": 57000000000,
        "TIEN": 42000000000
      }
    }
  ]
}
```

| Rule | Nội dung |
|------|----------|
| B-01 | `periods[]` ≥1; mỗi phần tử có `periodId` unique trong file |
| B-02 | `statements` cùng mã §2.1 — kỳ thiếu field → Failed kỳ đó, kỳ khác vẫn publish được |
| B-03 | Kỳ không có trong file nhưng nằm giữa min–max `periodId` → hệ thống đánh dấu **gap** (không tự điền) |
| B-04 | Hard max: 60M / 20Q / 10Y theo SET-TS-02 |
| B-05 | CERT không đi kèm bulk — chỉ Publish nháp từng kỳ |

Sample: [`samples/bctc_history_q_2025_2026.json`](./samples/bctc_history_q_2025_2026.json).

### 2.4 Adapter PMKT — `BctcBatchFeed` (G11-A)

> Hợp đồng đầy đủ: [`product/14-integrations.md`](../product/14-integrations.md) §7.4.  
> Mục này chỉ khóa **payload sau transform** = đúng schema §2.1 / §2.3.

| | |
|--|--|
| Adapter | `BctcBatchFeed` — In only |
| `sourceSystem` | `MISA` \| `FAST` \| `BRAVO` \| `SAP_B1` \| `EXCEL_MANUAL` |
| Single | 1 object meta + `statements{}` (§2.2) |
| Bulk | `schemaVersion: 1.1` + `periods[]` (§2.3) |
| Sau import | Publish nháp DATA-01/06 — **không** CERT |
| Hash | `contentHash` trên statements đã chuẩn hóa |

**Map tối thiểu → canonical** (`DT`, `LNST`, `EBIT`, `TS`, `VCSH`, `NO`, `TS_NHANH`, `NO_NHANH`, `TIEN`, `WC` derive, `B03_OCF` optional) — dictionary vendor ở SET-DATA.

---

## 3. AR open — `samples/ar_open_items.json`

| Cột | Kiểu | BB | Mô tả |
|-----|------|:--:|-------|
| `invoiceId` | string | ✓ | |
| `customerId` / `customerName` | string | ✓ | |
| `issueDate` | date | ✓ | `yyyy-MM-dd` |
| `dueDate` | date | ✓ | |
| `originalAmount` | number | ✓ | |
| `openAmount` | number | ✓ | Còn nợ |
| `currency` | string | ✓ | VND |

→ Sinh `ar.aging_snapshot` (5 bucket chuẩn), DSO `#17`.

**Aging snapshot (derive, không import tay):**

| Field | Quy tắc |
|-------|---------|
| `asOf` | Param snapshot |
| `days_past_due` | `asOf − dueDate` (ngày dương lịch) |
| `bucket_id` | `CURRENT` (≤0) · `PD1_30` (1–30) · `PD31_60` (31–60) · `PD61_90` (61–90) · `PD90P` (>90) |
| Assert | Σ bucket amounts = Σ `openAmount` (±1) |

SSOT UI/copy: [`APAR/README.md`](../../financial-screens/APAR/README.md) · APAR-01 SPEC.

Sample: [`samples/ar_open_items.json`](./samples/ar_open_items.json).

---

## 4. AP open — `samples/ap_open_items.json`

Cùng cấu trúc AR; `vendorId` / `vendorName` thay customer.

→ `ap.aging_snapshot` (cùng 5 bucket như AR), DPO `#19`, feed CF-02 chi chắc.

Sample: [`samples/ap_open_items.json`](./samples/ap_open_items.json).

---

## 5. Ngân hàng — `samples/bank_cash.json`

### 5.1 accounts[]

| Cột | BB | Mô tả |
|-----|:--:|-------|
| `accountId` | ✓ | |
| `bankName` | ✓ | VCB/TCB/… |
| `accountNo` | ✓ | |
| `balance` | ✓ | Số dư khả dụng |
| `asOf` | ✓ | |

### 5.2 transactions[] (optional cho CF-01 chart)

| Cột | BB | Mô tả |
|-----|:--:|-------|
| `txnId` | ✓ | |
| `accountId` | ✓ | |
| `txnDate` | ✓ | |
| `description` | | |
| `inAmount` / `outAmount` | ✓ | Một phía > 0 |

Sample: [`samples/bank_cash.json`](./samples/bank_cash.json).

---

## 6. Drivers dự báo — `samples/cf_drivers.json` (MAIN-DATA-05)

> Chi chắc ngoài AR/AP: lịch trả nợ vay + chi định kỳ → feed CF-02.

### 6.1 Meta

| Field | BB | Mô tả |
|-------|:--:|-------|
| `schemaVersion` | ✓ | `1.0` |
| `orgTaxId` · `currency` · `exportedAt` | ✓ | Giống §1 |
| `asOf` | ✓ | Neo timeline preview 13W |
| `horizonWeeks` | | Mặc định 13 |
| `loans[]` | ✓* | *≥0; rỗng → pack Vay = Thiếu |
| `recurring[]` | ✓* | *≥0 |

### 6.2 loans[]

| Cột | Kiểu | BB | Mô tả |
|-----|------|:--:|-------|
| `loanId` | string | ✓ | |
| `bankName` | string | ✓ | |
| `dueDate` | date | ✓ | `yyyy-MM-dd` |
| `principal` | number | ✓ | VND |
| `interest` | number | ✓ | ≥ 0 |
| `status` | enum | ✓ | `Due` \| `Paid` |

### 6.3 recurring[]

| Cột | Kiểu | BB | Mô tả |
|-----|------|:--:|-------|
| `name` | string | ✓ | Unique khi `active` |
| `amount` | number | ✓ | VND / tháng |
| `dayOfMonth` | number | ✓ | 1–28 |
| `active` | boolean | ✓ | |

### 6.4 Validate

| ID | Rule |
|----|------|
| V-DRV-01 | Unique (`loanId`,`dueDate`) |
| V-DRV-02 | `principal` > 0; `interest` ≥ 0 |
| V-DRV-03 | `dayOfMonth` ∈ [1, 28] |
| V-DRV-04 | `status=Due` ∧ `dueDate` < `asOf` → **warn** (không fail) |

→ Publish: `cf.forecast.committed_out` · DATA-01 ô Vay/Drivers.

Sample: [`samples/cf_drivers.json`](./samples/cf_drivers.json).

---

## 7. Validate rules (engine import)

| ID | Rule |
|----|------|
| V-BCTC-01 | `TS` ≈ cấu trúc kiểm tra mềm: TS ≥ VCSH (warn nếu ngược) |
| V-BCTC-02 | Đủ `DT, LNST, EBIT, TS, VCSH, NO` để publish Dupont+Z |
| V-AR-01 | `openAmount` ≤ `originalAmount` |
| V-AR-02 | `dueDate` ≥ `issueDate` |
| V-BANK-01 | Σ balance accounts = header `totalAvailable` nếu có |
| V-META-01 | `cheDoKeToan` khớp SET-SYS-01 hoặc warn |
| V-DRV-01…04 | Xem §6.4 |

---

## 8. Mapping sang series / KPI

| Import | series / KPI |
|--------|----------------|
| BCTC | `cfo.*`, Dupont, Z, #11–30 |
| AR | `ar.aging_snapshot`, `#17` |
| AP | `ap.aging_snapshot`, `#19` |
| Bank | `cash.balance`, `cash.in_out` |
| Drivers | `cf.forecast.committed_out` → CF-02 Chi chắc |

Sau **Chốt số kỳ** (GOV): snapshot đóng băng theo `periodId` + `certificationId`.
