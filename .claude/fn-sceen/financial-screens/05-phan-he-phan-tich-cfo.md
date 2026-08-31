# Phân hệ 5 — Phân tích & Ra quyết định (CFO)

> **File:** `05-phan-he-phan-tich-cfo.md`  
> **Mã phân hệ:** CFO  
> **Số màn:** 4 Main + 2 Setting

**Đọc trước:** [00-nguyen-tac-chung.md](./00-nguyen-tac-chung.md) · [00-quy-tac-bang-time-series-da-ky.md](./00-quy-tac-bang-time-series-da-ky.md)

---

## 1. Tổng quan phân hệ

| Hạng mục | Nội dung |
|----------|----------|
| **Tên phân hệ** | Phân tích & Ra quyết định Tài chính (CFO) |
| **Mục tiêu** | Phân tích hiệu quả, rủi ro, thẩm định đầu tư, mô phỏng chiến lược — **theo dải nhiều kỳ** |
| **Người dùng** | CFO, KTT (xem), GD (xem dashboard) |
| **Căn cứ lý thuyết** | Ross Ch.3 (tỷ số), Ch.9–11 (NPV), Ch.12–14 (WACC), Ch.16–17 (cơ cấu vốn) |
| **UI rule** | Mỗi Main: KPI kỳ cuối + **bảng cột=kỳ** + chart time-series (mặc định RANGE) |

### 1.1 Danh sách màn hình

| Mã | Loại | Tên màn |
|----|------|---------|
| MAIN-CFO-01 | Main | Phân tích Dupont (ROE) **+ tab ROIC/Kinh tế** |
| MAIN-CFO-02 | Main | Z-Score **+ tab Covenant headroom** |
| MAIN-CFO-03 | Main | Thẩm định Dự án Đầu tư |
| MAIN-CFO-04 | Main | Buồng Chỉ huy **+ tab Cơ cấu vốn/APV Phase5** |
| SET-CFO-01 | Setting | Tham số WACC & CAPM |
| SET-CFO-02 | Setting | Cam kết Tín dụng (Covenant) |

### 1.2 Luồng dữ liệu

```mermaid
flowchart TB
    BCTC[MAIN-DATA-01 BCTC] --> CFO01[MAIN-CFO-01 Dupont]
    BCTC --> CFO02[MAIN-CFO-02 Z-Score]
    SET01[SET-CFO-01 WACC] --> CFO03[MAIN-CFO-03 NPV]
    SET01 --> CFO04[MAIN-CFO-04 Command]
    SET02[SET-CFO-02 Covenant] --> HOME[HOME-00 cảnh báo]
    APAR[MAIN-APAR DSO/DPO] --> CFO04
    CF[MAIN-CF-02] --> CFO04
```

---

## 2. MAIN-CFO-01 — Phân tích Dupont (ROE)

### 2.1 Thông tin chung

| Hạng mục | Giá trị |
|----------|---------|
| **Menu** | Phân tích CFO → Dupont |
| **Input** | BCTC dải kỳ từ DATA-02 / DATA-06 (không chỉ 1 quý) |
| **Mode mặc định** | `RANGE` 8 quý (grain Q) — có COMPARE_2 / YOY |

### 2.2 Bố cục

```
┌─ Grain: Quý  Dải: [2024-Q3] → [2026-Q2]  Mode: RANGE ▼  Chỉ CERT: ☑ ──────────┐
│ ROE kỳ cuối 18,5%  | ΔQoQ +2,1đ%  | ΔYoY +1,4đ%  | CAGR 8Q: …                  │
│ Tree Dupont (kỳ đang chọn trên bảng/chart)                                       │
├─ BẢNG đa kỳ (scroll ngang) ─────────────────────────────────────────────────────┤
│ Chỉ tiêu     | … | 25Q3 | 25Q4 | 26Q1 | 26Q2 | Δ% | YoY% | CERT                 │
│ ROE          |   | …    | …    | …    | 18,5 | …  | …    | ✓                    │
│ Biên LN ròng |   |      |      |      | 12,3 |    |      |                      │
│ Vòng quay TS |   |      |      |      | 1,8  |    |      |                      │
│ Đòn bẩy      |   |      |      |      | 2,1  |    |      |                      │
├─ CHART: Line ROE + 3 nhân tố (cùng dải) · Waterfall ΔROE khi chọn 2 kỳ ─────────┤
│ [→ TS Hub cùng dải] [Xuất Excel] [? Explain ô] [→ BCTC kỳ]                      │
└──────────────────────────────────────────────────────────────────────────────────┘
```

### 2.3 Bảng trường (output KPI)

| Mã | Nhãn VN | Kiểu | Công thức (mô tả) |
|----|---------|------|-------------------|
| `TuKy` / `DenKy` | Dải kỳ | Period | Mặc định 8Q |
| `Grain` | Grain | Q/M | |
| `AnalysisMode` | Mode | Enum | |
| `ROE` | ROE (theo kỳ / kỳ cuối) | % | LNST / VCSH bình quân · `#30` |
| `BienLoiNhuanRong` | Biên lợi nhuận ròng | % | LNST / Doanh thu thuần |
| `VongQuayTaiSan` | Vòng quay tổng tài sản | Lần | DT / TS bình quân |
| `HeSoDonBay` | Hệ số đòn bẩy tài chính | Lần | TS / VCSH |
| `DeltaQoQ` / `DeltaYoY` / `CAGR` | Biến động | % | Trên dải |
| `DoanhThuThuan` / `LNST` | Fact | Tiền | Drill → DATA |

### 2.4 Hành động

| Nút VN | Mô tả |
|--------|-------|
| **Xuất Excel** | Đúng bảng đa kỳ |
| **Xem BCTC gốc** | → DATA-02 kỳ đang chọn |
| **Mở Phân tích đa kỳ** | → TS-01 cùng metric/dải |
| **Giải thích số (? )** | Panel [UI-EXPLAIN](./08-quan-tri-so-lieu-va-giai-thich.md) — `#30` |

**Quy tắc:** thiếu kỳ giữa dải → cột `—`; TC-01…05; không mặc định chỉ SINGLE.

---

## 3. MAIN-CFO-02 — Đánh giá Sức khỏe Tài chính (Z-Score)

### 3.1 Bố cục

```
┌─ Dải quý: [12Q ▼] Mode RANGE · Z kỳ cuối + gauge vùng ─────────────────────────┐
│ Bảng: Kỳ | Z | X1…X5 | Vùng | CERT · Chart: Line Z + band An toàn/Xám/Nguy hiểm │
│ Click kỳ → cập nhật gauge & bảng thành phần Altman                              │
└──────────────────────────────────────────────────────────────────────────────────┘
```

**Mode mặc định:** RANGE 12Q. Link TS Hub `cfo.zscore`. Gauge = kỳ đang chọn trên bảng/chart.

### 3.2 Bảng trường

| Mã | Nhãn VN | Kiểu | Mô tả |
|----|---------|------|-------|
| `TuKy` / `DenKy` | Dải | Period | Mặc định 12Q |
| `ZScore` | Điểm Z (theo kỳ / cuối) | Số | Line + gauge kỳ chọn |
| `VungRuiRo` | Vùng rủi ro | Label màu | An toàn / Cảnh báo / Nguy hiểm |
| `X1_WC_TA` | Vốn lưu động / Tổng TS | Số | |
| `X2_RE_TA` | LN giữ lại / Tổng TS | Số | |
| `X3_EBIT_TA` | EBIT / Tổng TS | Số | |
| `X4_VCSH_No` | VCSH / Tổng nợ | Số | |
| `X5_DT_TA` | Doanh thu / Tổng TS | Số | |
| `BoTrongSo` | Bộ trọng số | Dropdown | Altman gốc / Điều chỉnh VN |

### 3.3 Quy tắc hiển thị VN

- Mặc định bộ trọng số **điều chỉnh cho DN Việt Nam chưa niêm yết** (chính xác hơn Altman Mỹ).
- Tooltip giải thích từng X1–X5 bằng tiếng Việt, không dùng tên tiếng Anh trên UI.

---

## 4. MAIN-CFO-03 — Thẩm định Dự án Đầu tư

### 4.1 Bố cục (form + kết quả)

```
┌─ Thông tin dự án ────────────────────┬─ Kết quả ──────────────────────────────┐
│ Tên dự án *                          │ NPV:  +3,2 tỷ ₫  ✓ Khả thi             │
│ Chi phí đầu tư ban đầu *             │ IRR:  22,5%                             │
│ Lãi suất chiết khấu * [WACC 12% ▼]   │ Thời gian hoàn vốn: 3,2 năm            │
│                                      │ Khuyến nghị: NÊN ĐẦU TƯ                 │
├─ Dòng tiền dự kiến (grid) ───────────┴────────────────────────────────────────┤
│ Năm | Dòng tiền ròng (₫)                                                         │
│  1  | 800.000.000                                                                 │
│  2  | 1.200.000.000                                                               │
│ ...                                                                               │
└─ [Tính toán] [Lưu dự án] [So sánh dự án] ────────────────────────────────────────┘
```

### 4.2 Bảng trường

| Mã | Nhãn VN | Kiểu | BB | Mô tả |
|----|---------|------|:--:|-------|
| `TenDuAn` | Tên dự án | Text | ✓ | |
| `MoTaDuAn` | Mô tả | Textarea | | |
| `ChiPhiDauTu` | Chi phí đầu tư ban đầu | Tiền | ✓ | CapEx |
| `LaiSuatChietKhau` | Lãi suất chiết khấu | % | ✓ | Mặc định WACC (SET-CFO-01) |
| `DongTienNamN` | Dòng tiền từng năm | Grid | ✓ | N ≥ 1 |
| `NPV` | Giá trị hiện tại ròng | Tiền out | | Xanh nếu > 0 |
| `IRR` | Tỷ suất hoàn vốn nội bộ | % out | | |
| `ThoiGianHoanVon` | Thời gian hoàn vốn | Năm out | | |
| `KetLuan` | Khuyến nghị | Label | | *Nên đầu tư* / *Không nên* |

### 4.3 Quy tắc

- NPV > 0 và IRR > WACC → *Nên đầu tư* (xanh).
- Lãi suất chiết khấu lấy từ SET-CFO-01; CFO có thể override từng dự án.

---

## 5. MAIN-CFO-04 — Buồng Chỉ huy Chiến lược

### 5.1 Thông tin chung

| Hạng mục | Giá trị |
|----------|---------|
| **Menu** | Phân tích CFO → Buồng chỉ huy |
| **Mục đích** | Mô phỏng what-if: DSO, DPO, tỷ lệ vay → ROE, WACC, dòng tiền |

### 5.2 Bố cục (4 khối)

```
┌─ Khối 1: Thanh trượt giả định ────┬─ Khối 2: Biểu đồ FCFE ────────────────────┐
│ Kỳ thu nợ (DSO):    [====●===] 45 │     (so sánh Cơ sở vs Mô phỏng)           │
│ Kỳ trả nợ (DPO):    [===●====] 30 │                                           │
│ Tỷ lệ nợ/vốn:       [====●===] 60%│                                           │
├─ Khối 3: Bản đồ nhiệt nhạy ──────┴─ Khối 4: Gợi ý chiến lược ────────────────┤
│ Biến số × ±10% → ROE/WACC         │ • Kéo dài DPO 5 ngày → giảm thiếu hụt CF  │
│                                   │ • Giảm D/E 10% → WACC -0,3%               │
└─ [Chạy mô phỏng] [Lưu thành kế hoạch] ─────────────────────────────────────────┘
```

### 5.3 Bảng trường

| Mã | Nhãn VN | Kiểu | Mô tả |
|----|---------|------|-------|
| `GiaDinhDSO` | Giả định kỳ thu nợ (ngày) | Slider | ±30 so với thực tế |
| `GiaDinhDPO` | Giả định kỳ trả nợ (ngày) | Slider | |
| `GiaDinhTyLeVay` | Tỷ lệ nợ / (nợ + VCSH) | Slider | % |
| `ROEMoPhong` | ROE mô phỏng | % out | |
| `WACCMoPhong` | WACC mô phỏng | % out | |
| `FCFEMoPhong` | Dòng tiền FCFE | Chart out | |
| `DeXuatChienLuoc` | Gợi ý chiến lược | Text out | Tiếng Việt, bullet |

### 5.4 Hành động

| Nút VN | Mô tả |
|--------|-------|
| **Chạy mô phỏng** | Tính lại toàn bộ KPI |
| **Lưu thành kế hoạch** | Khóa kịch bản làm chỉ tiêu kế hoạch |
| **So sánh kịch bản** | Tab Cơ sở / Mô phỏng / Đã lưu |

---

## 6. SET-CFO-01 — Tham số WACC & CAPM

| Mã | Nhãn VN | Kiểu | BB | Mô tả |
|----|---------|------|:--:|-------|
| `LaiSuatPhiiRuiRo` | Lãi suất phi rủi ro (Rf) | % | ✓ | Trái CP VN 10 năm |
| `PhanBuRuiRoTM` | Phần bù rủi ro thị trường (Rm−Rf) | % | ✓ | VN-Index |
| `Beta` | Hệ số beta | Số | ✓ | |
| `TyLeNoVCSH` | Tỷ lệ nợ / (nợ + VCSH) | % | ✓ | |
| `ChiPhiVayTruocThue` | Chi phí vay trước thuế | % | ✓ | |
| `ThueSuatTNDN` | Thuế suất TNDN | % | | Từ SET-SYS-02 |
| `ChiPhiVaySauThue` | Chi phí vay sau thuế | % | | Auto |
| `WACC` | WACC | % | | Auto — readonly |

**Công thức hiển thị (tooltip):**  
Re = Rf + β × (Rm − Rf); WACC = E/V × Re + D/V × Rd × (1 − T)

---

## 7. SET-CFO-02 — Cam kết Tín dụng (Covenant)

| Mã | Nhãn VN | Kiểu | BB | Mô tả |
|----|---------|------|:--:|-------|
| `TenNganHangVay` | Ngân hàng cho vay | Dropdown | ✓ | |
| `ICRToiThieu` | ICR tối thiểu | Số | ✓ | Interest Coverage |
| `NoTrenEBITDAToiDa` | Nợ / EBITDA tối đa | Số | ✓ | |
| `HeSoThanhToanToiThieu` | Hệ số thanh toán tối thiểu | Số | ✓ | |
| `NguongCanhBao` | Ngưỡng cảnh báo (% mục tiêu) | % | | 90% → vàng HOME-00 |

**Ví dụ hợp đồng vay VN:** ICR ≥ 2,0; Nợ/EBITDA ≤ 3,5; Current Ratio ≥ 1,2

---

## 8. Ma trận phân quyền

| Màn | NV | KT | KTT | CFO | GD | QTV |
|-----|:--:|:--:|:---:|:---:|:--:|:---:|
| MAIN-CFO-01 | — | — | ✓ | ✓ | ✓ | ✓ |
| MAIN-CFO-02 | — | — | ✓ | ✓ | ✓ | ✓ |
| MAIN-CFO-03 | — | — | ✓ | ✓ | ✓ | ✓ |
| MAIN-CFO-04 | — | — | ✓ | ✓ | ✓ | ✓ |
| SET-CFO-01 | — | — | — | ✓ | — | ✓ |
| SET-CFO-02 | — | — | ✓ | ✓ | — | ✓ |

---

## 9. Liên kết

| Phân hệ | File |
|---------|------|
| Công thức (510+) | [06-phan-he-cong-thuc.md](./06-phan-he-cong-thuc.md) |
| Nguồn BCTC / NH / AR-AP | [04-nguon-du-lieu.md](./04-nguon-du-lieu.md) ★ |
| Dòng tiền | [01-phan-he-dong-tien.md](./01-phan-he-dong-tien.md) |
| Công nợ | [03-phan-he-cong-no.md](./03-phan-he-cong-no.md) |
