---
name: rules-10-05_data
description: >-
  10 — Domain DATA. Numbered rules leaf — single SKILL.md.
  Do not use for Vue CSS/layout polish.
disable-model-invocation: true

---

# 10 — Domain DATA

## Mục lục (§1…§1)

1. [Module BA](#module-ba)

## §1 Module BA

# Phân hệ 4 — Nguồn dữ liệu đầu vào phân tích (DATA)

> **Mã phân hệ:** DATA
> **Vai trò:** **Nền tảng bắt buộc** của toàn bộ Decision Analytics — không có DATA đúng/đủ thì CFO/CF/APAR/HOME **không được coi là số để quyết định**.
> **Không phải:** phần mềm kế toán viên (không nhật ký, không đối chiếu sổ NH kiểu workstation).
> **Đọc trước:** [00-nguyen-tac-chung.md](../00-nguyen-tac-chung.md) · [Định vị](../../09-product-ba/product/17-dinh-vi-decision-analytics.md) · [Schemas & samples](../../09-product-ba/mock/IMPORT-SCHEMAS.md) · [Chốt số / Explain](../GOV/README.md)

---

## Màn thuộc phân hệ này

| Mã | Loại | Tên màn | SPEC | Mock UI |
|----|------|---------|------|---------|
| MAIN-DATA-01 | Main | Trung tâm & Ma trận sẵn sàng dữ liệu | [SPEC.md](../../fn-screen/spa/MAIN-DATA-01/SPEC.md) | [index.html](../../fn-screen/spa/MAIN-DATA-01/index.html) |
| MAIN-DATA-02 | Main | Bộ BCTC (B01 / B02 / B03) | [SPEC.md](../../fn-screen/spa/MAIN-DATA-02/SPEC.md) | [index.html](../../fn-screen/spa/MAIN-DATA-02/index.html) |
| MAIN-DATA-03 | Main | Tiền mặt & Sao kê ngân hàng | [SPEC.md](../../fn-screen/spa/MAIN-DATA-03/SPEC.md) | [index.html](../../fn-screen/spa/MAIN-DATA-03/index.html) |
| MAIN-DATA-04 | Main | Công nợ mở (Phải thu / Phải trả) | [SPEC.md](../../fn-screen/spa/MAIN-DATA-04/SPEC.md) | [index.html](../../fn-screen/spa/MAIN-DATA-04/index.html) |
| MAIN-DATA-05 | Main | Giả định vận hành phục vụ dự báo (vay, định kỳ) | [SPEC.md](../../fn-screen/spa/MAIN-DATA-05/SPEC.md) | [index.html](../../fn-screen/spa/MAIN-DATA-05/index.html) |
| MAIN-DATA-06 | Main | **Nạp lịch sử đa kỳ** (bulk nhiều tháng/quý/năm) | [SPEC.md](../../fn-screen/spa/MAIN-DATA-06/SPEC.md) | [index.html](../../fn-screen/spa/MAIN-DATA-06/index.html) |
| SET-DATA-01 | Setting | Kết nối nguồn & lịch nạp | [SPEC.md](../../fn-screen/spa/SET-DATA-01/SPEC.md) | [index.html](../../fn-screen/spa/SET-DATA-01/index.html) |
| SET-DATA-02 | Setting | Mapping chỉ tiêu & quy tắc validate | [SPEC.md](../../fn-screen/spa/SET-DATA-02/SPEC.md) | [index.html](../../fn-screen/spa/SET-DATA-02/index.html) |
| SET-DATA-03 | Setting | Ngưỡng stale / cảnh báo thiếu field | [SPEC.md](../../fn-screen/spa/SET-DATA-03/SPEC.md) | [index.html](../../fn-screen/spa/SET-DATA-03/index.html) |

---

## 0. Vì sao phân hệ này cực kỳ quan trọng

```text
Nguồn ngoài (KT / NH / Excel / thị trường)
        ↓
   DATA — thu thập · chuẩn hóa · validate · version
        ↓
   GOV — chốt số kỳ (certify)
        ↓
   FORM / CFO / CF / APAR / HOME — phân tích & quyết định
```

| Nguyên tắc | Ý nghĩa |
|------------|---------|
| **Single intake** | Mọi tín hiệu vào hệ thống analytics đi qua DATA (hoặc Setting được DATA chứng nhận) |
| **Typed sources** | Mỗi loại nguồn có schema, màn, trạng thái, owner riêng |
| **Readiness before insight** | Ma trận "đủ chưa?" theo từng pack phân tích |
| **Versioned** | Mỗi lần nạp có `version`; phân tích gắn version + CERT |
| **No silent defaults** | Cấm hard-code Rf/BCTC giả trên CFO mà không ghi nguồn |

---

## 1. Tổng quan phân hệ

| Hạng mục | Nội dung |
|----------|----------|
| **Tên** | Nguồn dữ liệu đầu vào phân tích |
| **Mục tiêu** | Cung cấp **bộ tín hiệu đầy đủ, đúng kỳ, có chất lượng** cho mọi mô hình quyết định |
| **Người dùng** | KTT (nạp & xác nhận), QTV (kết nối), CFO (theo dõi sẵn sàng & stale) |
| **Đầu ra** | ImportBatch đã publish (nháp) → sau GOV thành actuals đã chốt |
| **Căn cứ** | TT133/200/99 (interpret BCTC); TT47 (feed NH); không thay tờ khai/VAT ops |

**Số màn:** 6 Main + 3 Setting.
**Rule đa kỳ:** [00-quy-tac-bang-time-series-da-ky.md](../00-quy-tac-bang-time-series-da-ky.md) · Hub [TS/README.md](../TS/README.md).

### 1.2 Bản đồ nguồn → phân hệ tiêu thụ

```mermaid
flowchart TB
  subgraph SRC[Nguồn bên ngoài]
    ERP[PM kế toán / Excel BCTC]
    BANK[NH / Open Banking / CSV]
    ARAP[Open AR/AP export]
    MKT[Rf ERP FX thủ công/feed]
    LOAN[Lịch vay / chi định kỳ]
  end
  subgraph DATA[Phân hệ DATA]
    D01[DATA-01 Ready]
    D02[DATA-02 BCTC]
    D03[DATA-03 NH]
    D04[DATA-04 AR/AP]
    D05[DATA-05 Forecast drivers]
  end
  subgraph CONSUME[Phân tích]
    GOV[GOV Chốt số]
    CFO[CFO pack]
    CF[CF liquidity]
    APAR[APAR insight]
    FORM[FORM #CT]
    HOME[HOME]
  end
  ERP --> D02
  BANK --> D03
  ARAP --> D04
  LOAN --> D05
  MKT --> SETCFO[SET-CFO-01 / SET-MKT]
  D02 & D03 & D04 & D05 --> D01
  SETCFO --> D01
  D01 --> GOV --> CFO & CF & APAR & FORM & HOME
```

---

## 2. Ma trận sẵn sàng — Pack phân tích ↔ Input bắt buộc

> Đây là **SSOT nghiệp vụ**: thiếu ô ✓ bắt buộc → không **Chốt số kỳ** cho pack đó; màn phân tích hiện banner.

| Pack phân tích | BCTC kỳ | BCTC kỳ trước | NH số dư | AR open | AP open | WACC params | Vay/Định kỳ | Ghi chú |
|----------------|:-------:|:-------------:|:--------:|:-------:|:-------:|:-----------:|:-----------:|---------|
| HOME KPI cơ bản | ✓ | | ✓ | ✓* | ✓* | | | *cho widget nợ |
| Dupont CFO-01 | ✓ | ✓ khuyến nghị | | | | | | Cần DT, LNST, TS, VCSH |
| Z-Score CFO-02 | ✓ | | | | | | | EBIT, WC, RE, TS, NO, DT |
| Current / covenant soft | ✓ | | | | | | | TS_NHANH, NO_NHANH |
| WACC / NPV CFO-03 | | | | | | ✓ | | + CF dự án nhập tay |
| Command CFO-04 | ✓ | | | ✓ | ✓ | ✓ | | DSO/DPO + FCFE |
| CF-01 Position | | | ✓ | | | | | |
| CF-02 Forecast 13W | | | ✓ | ✓ | ✓ | | ✓ 1.1 | Thu/chi chắc |
| CF-03 LCTT insight | ✓ (B03) | ✓ | ✓ | | | | | |
| APAR DSO/DPO | ✓ (DT) | | | ✓ | ✓ | | | |
| FORM evaluate lõi | theo `#CT` | | | | | theo `#CT` | | |
| **TS Hub / CFO RANGE** | ✓ dải ≥8Q hoặc 24M | | | | | | | Thiếu kỳ giữa → warn trên DATA-01 & TS |
| CF-03 5Y | ✓ B03 nhiều năm | ✓ | | | | | | |

**Trạng thái ô trên DATA-01:** `Đủ` · `Thiếu` · `Stale` · `Lỗi` · **`Thiếu kỳ`** (lỗ trên period spine).

### 2.1 Ma trận sẵn sàng theo **dải kỳ** (bổ sung)

Ngoài kỳ hiện tại, DATA-01 có tab **Lịch sử**:

| Cột | Ý nghĩa |
|-----|---------|
| `periodId` | Từng kỳ trên spine (M/Q/Y) |
| BCTC | Đủ / Thiếu / Nháp / CERT |
| AR/AP snapshot | Có/Không (theo kỳ EOM nếu có) |
| % pack Đủ | Tỷ lệ pack đạt trên kỳ đó |

Thiếu ≥1 kỳ trong dải đang mở trên CFO/TS → banner: "Dải phân tích có lỗ dữ liệu — [Mở DATA-06]".

---

## 3. Phân loại nguồn dữ liệu (catalog)

| Nhóm nguồn | Mã loại | Màn | Schema SSOT | Sample |
|------------|---------|-----|-------------|--------|
| BCTC tổng hợp | `SRC_BCTC` | DATA-02 | IMPORT-SCHEMAS §2 | `bctc_q2_2026.json` |
| Tiền / sao kê | `SRC_BANK` | DATA-03 | §5 | `bank_cash.json` |
| Phải thu mở | `SRC_AR` | DATA-04 | §3 | `ar_open_items.json` |
| Phải trả mở | `SRC_AP` | DATA-04 | §4 | `ap_open_items.json` |
| Thị trường | `SRC_MKT` | SET-CFO-01 (+ SET-MKT) | params catalog | — |
| Ngành peer | `SRC_IND` | SET-IND / SYS | params catalog | — |
| Drivers dự báo | `SRC_DRV` | DATA-05 | § dưới | — |
| Covenant HĐ vay | `SRC_COV` | SET-CFO-02 | — | — |

Mỗi artifact lưu: `sourceSystem`, `exportedAt`, `schemaVersion`, `periodId`, `contentHash`, `status`.

---

## 4. MAIN-DATA-01 — Trung tâm & Ma trận sẵn sàng

### 4.1 Mục đích

Một màn để KTT/CFO trả lời: **"Kỳ này đã đủ dữ liệu để quyết định pack X chưa?"**

### 4.2 Bố cục

```
┌─ Kỳ / Dải: [2026-Q2 ▼] hoặc [2023-Q1→2026-Q2]  TT133  CERT: … ─────────────────┐
│ Tab: [Kỳ hiện tại] [Lịch sử đa kỳ]                                              │
│ Sẵn sàng: 6/8 pack Đủ · Lịch sử BCTC: 18/20 quý · 2 lỗ kỳ                       │
├─ Ma trận Pack × Nguồn ─────────────────────────┬─ Việc cần làm ────────────────┤
│ Dupont    BCTC✓  Kỳtrước⚠                      │ • Nạp BCTC kỳ trước           │
│ TS RANGE  Lỗ 2024-Q3 ✗                         │ • [DATA-06] nạp bulk lịch sử  │
│ CF-02     NH✓ AR✓ AP✓ Vay✗                     │ • [DATA-05] lịch vay          │
├─ [BCTC] [NH] [AR/AP] [Drivers] [Nạp lịch sử] [Chốt số kỳ] [Tải mẫu] ───────────┤
└──────────────────────────────────────────────────────────────────────────────────┘
```

### 4.3 Trường

| Mã | Nhãn | Mô tả |
|----|------|-------|
| `KyPhanTich` | Kỳ | |
| `BangSanSang` | Matrix pack×source | |
| `TyLeSanSang` | % pack Đủ | |
| `DanhSachViecThieu` | List hành động | Deep-link màn DATA-* |
| `CertificationBadge` | Nháp / Đã chốt | Từ GOV |

### 4.4 Hành động

| Nút | Kết quả |
|-----|---------|
| **Làm mới ma trận** | Re-validate |
| **Nạp / mở nguồn…** | → DATA-02/03/04/05 |
| **Publish nháp tổng** | Gắn kỳ — chưa CERT |
| **Chốt số kỳ** | → MAIN-GOV-01 (chỉ khi pack bắt buộc Đủ) |
| **Tải bộ mẫu** | Link `mock/samples` |

### 4.5 Quy tắc

1. Pack có ô bắt buộc `Thiếu`/`Lỗi` → nút Chốt **disable** + tooltip.
2. `Stale` vẫn cho chốt nhưng bắt buộc xác nhận ("chấp nhận stale").
3. CFO mở Dupont khi Thiếu BCTC → redirect soft về DATA-01 với pack highlight.

---

## 5. MAIN-DATA-02 — Bộ BCTC (B01 / B02 / B03)

### 5.1 Mục đích

Quản lý bộ chỉ tiêu báo cáo tài chính **theo kỳ** dùng cho mô hình (không phải UX lập BCTC từ sổ).

### 5.2 Bố cục

```
┌─ Tab: [Bộ chỉ tiêu phẳng] [B01 CDKT] [B02 KQHĐ] [B03 LCTT] [Lịch sử version] ──┐
│ [Import JSON/Excel] [Xem trước] [So với kỳ trước] [Publish nháp BCTC]            │
├─ Grid: Mã | Nhãn VN | Giá trị | Đơn vị | Bắt buộc pack | Nguồn cột file | Lỗi ─┤
│ DT | Doanh thu thuần | 180.000.000.000 | ₫ | Dupont,DSO | col_DT |            │
└──────────────────────────────────────────────────────────────────────────────────┘
```

### 5.3 Field tối thiểu (Decision pack)

Đầy đủ bảng trong [IMPORT-SCHEMAS §2](../../09-product-ba/mock/IMPORT-SCHEMAS.md).
**Bắt buộc publish Dupont+Z:** `DT, LNST, EBIT, TS, VCSH, NO, TS_NHANH, NO_NHANH, LN_GIU_LAI, WC` (WC có thể tính từ TS_NHANH−NO_NHANH nếu thiếu).

### 5.4 Mapping thông tư

| UI | Mô tả |
|----|-------|
| `CheDoKeToan` | Từ SET-SYS-01 |
| Bảng map mã nội bộ ↔ mã dòng BCTC theo TT | SET-DATA-02 |
| Đổi TT | Cảnh báo remap + không tự xóa số cũ |

### 5.5 Hành động / quy tắc

- So sánh kỳ trước: Δ% từng chỉ tiêu (phục vụ waterfall Dupont).
- V-BCTC-01/02 từ schemas.
- Sau publish → cập nhật ma trận DATA-01.

---

## 6. MAIN-DATA-03 — Tiền mặt & Sao kê ngân hàng

### 6.1 Mục đích

Input thanh khoản thực cho CF-01/02 và đối chiếu mềm với `TIEN` trên BCTC (cảnh báo lệch, **không** ép bank-rec kế toán).

### 6.2 Khối dữ liệu

| Khối | Nội dung |
|------|----------|
| Danh sách TK | accountId, NH, số TK, số dư, asOf |
| Giao dịch (tuỳ chọn) | txnDate, in/out, diễn giải — chart CF-01 |
| Tổng khả dụng | Σ balance |

Schema: IMPORT-SCHEMAS §5 · Sample: `bank_cash.json`.

### 6.3 Liên kết Setting

- SET-SYS-03 / SET-CF-01: danh mục TK hiển thị.
- DATA là nơi **nạp số**; CF-01 là nơi **xem insight**.

### 6.4 Quy tắc

- V-BANK-01: Σ TK = totalAvailable.
- Lệch `|TIEN_BCTC − Tổng NH|` > ngưỡng SET-DATA-03 → warn trên DATA-01 & CF.
- Stale theo `asOf`.

---

## 7. MAIN-DATA-04 — Công nợ mở (AR / AP)

### 7.1 Mục đích

Open items chi tiết để: aging, DSO/DPO, feed thu/chi **chắc** vào CF-02.

### 7.2 Hai tab

| Tab | Nguồn | Đầu ra |
|-----|-------|--------|
| Phải thu | `SRC_AR` | aging AR, `#17`, CF thu |
| Phải trả | `SRC_AP` | aging AP, `#19`, CF chi |

### 7.3 Cột bắt buộc

Xem IMPORT-SCHEMAS §3–§4 (`invoiceId`, đối tác, issue/due, original/open amount).

### 7.4 Hành động

Import · Preview · Publish nháp AR/AP · Xuất lỗi dòng · Mở APAR (insight) sau khi Đủ.

### 7.5 Quy tắc

- V-AR-01/02.
- Không có màn "ghi nhận thu/chi" kế toán — chỉ refresh từ file/API.
- Hạn mức tín dụng (SET-APAR-01) dùng trên APAR; master hạn mức có thể import phụ (phase sau) hoặc nhập setting.

---

## 8. MAIN-DATA-05 — Giả định vận hành cho dự báo (drivers)

> Phase 1.1 nên có sớm nếu CF-02 là sản phẩm bán hàng — **mô tả đủ trong phân hệ DATA**, không giấu vào CF.

### 8.1 Mục đích

Nguồn `Chi chắc / Thu chắc` bổ sung ngoài AR/AP: **lịch trả nợ vay**, **chi định kỳ** (lương, thuê…).

### 8.2 Lưới dữ liệu

**A. Lịch vay**

| Mã | Nhãn | Mô tả |
|----|------|-------|
| `loanId` | HĐ vay | |
| `bankName` | NH | |
| `dueDate` | Ngày đến hạn | |
| `principal` / `interest` | Gốc / lãi | |
| `status` | Due/Paid | |

**B. Chi định kỳ**

| Mã | Nhãn | Mô tả |
|----|------|-------|
| `name` | Tên khoản | Lương kỳ 1… |
| `amount` | Số tiền | |
| `dayOfMonth` | Ngày trong tháng | |
| `active` | Bật/tắt | |

### 8.3 Feed & schema

→ MAIN-CF-02 cột Chi chắc / Chi ước.
→ SET-CFO Kd / Debt metrics (số dư vay — optional field).

**SSOT import:** [IMPORT-SCHEMAS §6](../../09-product-ba/mock/IMPORT-SCHEMAS.md) · sample [`cf_drivers.json`](../../09-product-ba/mock/samples/cf_drivers.json).
**Màn:** [`screens/MAIN-DATA-05/SPEC.md`](../../fn-screen/spa/MAIN-DATA-05/SPEC.md).

| Validate | Rule |
|----------|------|
| V-DRV-01 | Unique loanId+dueDate |
| V-DRV-02 | principal > 0 |
| V-DRV-03 | dayOfMonth 1–28 |
| V-DRV-04 | Due quá khứ → warn |

---

## 8b. MAIN-DATA-06 — Nạp lịch sử đa kỳ (bulk)

> Bắt buộc cho định hướng **table + time-series nhiều tháng/năm**. Một lần import 1 quý **không đủ**.

### 8b.1 Mục đích

Nạp / đồng bộ **nhiều `periodId`** cùng lúc (BCTC bắt buộc; AR/AP/NH snapshot theo khả năng nguồn).

### 8b.2 Bố cục

```
┌─ Nguồn: [File Excel đa sheet / JSON periods[] / API kéo dải] ───────────────────┐
│ Grain đích: ( ) M (•) Q ( ) Y   Dải spine: 2021-Q1 → 2026-Q2                     │
│ [Tải mẫu đa kỳ] [Upload] [Preview ma trận kỳ×field]                              │
├─ Kết quả preview ────────────────────────────────────────────────────────────────┤
│ Kỳ      | DT | LNST | TS | VCSH | … | Validate | Trùng version?                  │
│ 2026-Q2 | ✓  | ✓    | ✓  | ✓    |   | OK       | Ghi đè nháp?                    │
│ 2026-Q1 | ✓  | ✗    | ✓  | ✓    |   | Thiếu LNST| —                              │
│ 2024-Q3 | —  | —    | —  | —    |   | Trống    | Bỏ qua / đánh dấu lỗ            │
├─ [Publish nháp từng kỳ đạt] [Publish tất cả OK] [Tạo lỗ kỳ trống trên spine] ───┤
└──────────────────────────────────────────────────────────────────────────────────┘
```

### 8b.3 Schema bulk

Xem [IMPORT-SCHEMAS — bulk periods](../../09-product-ba/mock/IMPORT-SCHEMAS.md). Tóm tắt:

```json
{
  "schemaVersion": "1.1",
  "sourceSystem": "Excel-Historical",
  "grain": "Q",
  "periods": [
    { "periodId": "2026-Q2", "statements": { "DT": 1.8e11, "LNST": 2.0e10, "...": "..." } },
    { "periodId": "2026-Q1", "statements": { "DT": 1.7e11, "LNST": 1.9e10 } }
  ]
}
```

### 8b.4 Quy tắc

| ID | Quy tắc |
|----|---------|
| H-01 | Mỗi phần tử `periods[]` = 1 ImportBatch con (version riêng) hoặc 1 batch cha + child period |
| H-02 | CERT vẫn **theo từng kỳ** — bulk publish ≠ bulk certify |
| H-03 | Dải tối đa = MaxHistory hệ thống (MAIN-DATA-06 tự quản, không còn SET-TS-02; 60M / 20Q / 10Y) |
| H-04 | Kỳ trống giữa dải được phép nhưng gắn flag `gap` → TS/CFO hiện `—` |
| H-05 | Trùng `periodId` đã CERT → chặn ghi đè; phải Mở lại GOV trước |

### 8b.5 Liên kết

→ DATA-01 tab Lịch sử · → HOME-00 `#home00-multiseries`/CFO RANGE · → GOV chọn nhiều kỳ chốt tuần tự (hoặc wizard "chốt dải" có xác nhận từng kỳ).

---

## 9. Setting

### 9.1 SET-DATA-01 — Kết nối & lịch nạp

| Mã | Nhãn | Mô tả |
|----|------|-------|
| `KenhNap` | File / API stub / Email inbox | |
| `LichNhac` | Cron gợi ý nạp | |
| `OwnerKTT` | Người nhận cảnh báo | |
| `AllowedSourceSystems` | MISA, Excel, … | |

### 9.2 SET-DATA-02 — Mapping & validate

| Mã | Nhãn | Mô tả |
|----|------|-------|
| `BangMapBCTC` | Grid mã nội bộ ↔ cột file / mã dòng TT | Theo CheDoKeToan |
| `PackFieldRules` | Field bắt buộc theo pack | Copy từ ma trận §2 |
| `ChoPhepTinhWCTuCA_CL` | Checkbox | Auto WC |

### 9.3 SET-DATA-03 — Stale & cảnh báo

| Mã | Nhãn | Mặc định gợi ý |
|----|------|----------------|
| `SoNgayStale_BCTC` | | 30 (quý) / 7 (tháng) |
| `SoNgayStale_BANK` | | 2 |
| `SoNgayStale_ARAP` | | 3 |
| `NguongLechTienBctcNh` | % hoặc tiền | Warn |
| `EmailCanhBao` | | |

---

## 10. Vòng đời dữ liệu (trạng thái)

```mermaid
stateDiagram-v2
  [*] --> Received: Upload/API
  Received --> Validating: Schema check
  Validating --> Failed: Lỗi
  Validating --> DraftOK: Pass
  DraftOK --> PublishedDraft: Publish nháp
  PublishedDraft --> Certified: GOV Chốt số kỳ
  Certified --> Reopened: Mở lại + lý do
  Reopened --> PublishedDraft: Nạp lại / publish
  Failed --> Received: Sửa file
```

| Status | Ai thấy trên CFO |
|--------|------------------|
| DraftOK / PublishedDraft | Badge **Nháp** (có thể xem nếu bật) |
| Certified | **Mặc định quyết định** |
| Failed / Thiếu | Banner chặn pack |

---

## 11. Phân quyền

| Màn | KTT | CFO | GD | QTV |
|-----|:---:|:---:|:--:|:---:|
| DATA-01 | Full | Xem + drill | Xem | Full |
| DATA-02/03/04/05/06 | Full | Xem (06: KTT nạp) | — | Full |
| SET-DATA-* | Full | — | — | Full |

---

## 12. Liên kết phân hệ khác (bắt buộc ghi trên mọi màn phân tích)

| Phân hệ | Input lấy từ DATA | Ghi chú |
|---------|-------------------|---------|
| [GOV](../GOV/README.md) | Versions đã publish | Chốt |
| [CFO](../CFO/README.md) | BCTC ± kỳ trước, WACC | Explain → file version |
| [CF](../CF/README.md) | BANK + AR/AP + DATA-05 | |
| [APAR](../APAR/README.md) | AR/AP | Không ops thu/chi |
| [FORM](../FORM/README.md) | Biến bind BCTC/MKT | |
| [HOME](../HOME/README.md) | Ma trận sẵn sàng + CERT | |
| [TS](../TS/README.md) | Dải kỳ từ DATA-06 | Lỗ kỳ |
| [SYS](../SYS/README.md) | TT, TNDN, locale | Không thay DATA |

**Schemas kỹ thuật:** [`../../ba-prototype/mock/IMPORT-SCHEMAS.md`](../../09-product-ba/mock/IMPORT-SCHEMAS.md)
**Integrations:** [`../../ba-prototype/product/14-integrations.md`](../../09-product-ba/product/14-integrations.md)
**Table / time-series:** [`00-quy-tac-bang-time-series-da-ky.md`](../00-quy-tac-bang-time-series-da-ky.md)

---

## 13. Definition of Done — phân hệ DATA

- [ ] Đủ **6** Main + 3 Setting như §1.1 (gồm DATA-06)
- [ ] Ma trận §2 + tab Lịch sử / lỗ kỳ
- [ ] Import thành công 4 file sample **và** 1 file bulk `periods[]`
- [ ] Version + hash lưu; Explain đọc được nguồn
- [ ] Không có UX hạch toán / bank-rec 2 cột
- [ ] CFO/CF/APAR/TS không hard-code số ngoài DATA/GOV/SET-CFO
- [ ] Horizon lưu tối thiểu 5 năm M/Q/Y

---

*Phân hệ DATA = cổng vào duy nhất của sự thật số liệu cho sản phẩm phân tích & ra quyết định.*

---

## Ghi chú BA prototype / demo

> Nguồn gốc: `ba-prototype/modules/04-nguon-du-lieu.md` (đã gộp vào đây). **Sprint: P0 bắt buộc** — trước CFO thật.

### Vì sao làm trước

Không có ma trận sẵn sàng + 4 nguồn (BCTC/NH/AR/AP) → mọi chart CFO là số giả không governance.

### Màn prototype tối thiểu

| Ưu tiên | Màn |
|:-------:|-----|
| 1 | MAIN-DATA-01 ma trận Pack × Nguồn |
| 2 | MAIN-DATA-02 import BCTC sample |
| 3 | MAIN-DATA-03 bank sample |
| 4 | MAIN-DATA-04 AR/AP sample |
| 5 | SET-DATA-03 stale |
| 6 | MAIN-DATA-05 (vay/định kỳ) — có thể sprint kế |

### Checklist

- [ ] Matrix §2 đổi màu Thiếu/Đủ/Stale
- [ ] Import 4 JSON sample thành công
- [ ] Publish nháp ↔ Chốt GOV phân biệt
- [ ] Chặn Chốt khi Dupont thiếu field
- [ ] Deep-link từ CFO khi thiếu dữ liệu
- [ ] Không UI nhật ký / bank-rec

### Script demo 3 phút

1. DATA-01 — chỉ pack Thiếu
2. Import BCTC → Dupont Đủ
3. Import NH + AR/AP → CF-02 Đủ
4. Thử Chốt khi còn stale NH → confirm
5. Mở Explain trên HOME sau CERT

### BA Notes

```
Samples path:
Owner KTT:
Gaps:
```
