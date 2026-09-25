---
name: rules-10-06_cfo
description: >-
  10 — Domain CFO. Numbered rules leaf — single SKILL.md.
  Do not use for Vue CSS/layout polish.
disable-model-invocation: true

---

# 10 — Domain CFO

## Mục lục (§1…§1)

1. [Module BA](#module-ba)

## §1 Module BA

# Phân hệ 5 — Phân tích & Ra quyết định (CFO)

> **Mã phân hệ:** CFO · **Số màn:** 9 Main + 4 Setting (cập nhật 2026-07-18)
> **Đọc trước:** [00-nguyen-tac-chung.md](../00-nguyen-tac-chung.md) · [00-quy-tac-bang-time-series-da-ky.md](../00-quy-tac-bang-time-series-da-ky.md)
> **⚠ File này là snapshot đơn giản hoá, một số phần (§2-§7) chưa cập nhật theo tab/field mới nhất —
> `{screenId}/SPEC.md` của từng màn luôn là nguồn xác thực (SSOT), không phải file này. Bảng màn hình
> và ma trận phân quyền dưới đây đã đồng bộ đủ 2026-07-18; các mini-spec §2-§7 vẫn giữ nguyên bản
> cũ hơn (trước khi có CFO-07/08/09, SET-CFO-04, và các tab/enhancement thêm 2026-07-18).

---

## Màn thuộc phân hệ này

| Mã | Loại | Tên màn | SPEC | Mock UI |
|----|------|---------|------|---------|
| MAIN-CFO-01 | Main | Phân tích Dupont (ROE) + tab ROIC/Kinh tế | [SPEC.md](../../fn-screen/spa/MAIN-CFO-01/SPEC.md) | [index.html](../../fn-screen/spa/MAIN-CFO-01/index.html) |
| MAIN-CFO-02 | Main | Z-Score + tab Covenant headroom | [SPEC.md](../../fn-screen/spa/MAIN-CFO-02/SPEC.md) | [index.html](../../fn-screen/spa/MAIN-CFO-02/index.html) |
| MAIN-CFO-03 | Main | Thẩm định Dự án Đầu tư | [SPEC.md](../../fn-screen/spa/MAIN-CFO-03/SPEC.md) | [index.html](../../fn-screen/spa/MAIN-CFO-03/index.html) |
| MAIN-CFO-04 | Main | Buồng Chỉ huy + tab Cơ cấu vốn/APV Phase5 | [SPEC.md](../../fn-screen/spa/MAIN-CFO-04/SPEC.md) | [index.html](../../fn-screen/spa/MAIN-CFO-04/index.html) |
| MAIN-CFO-05 | Main | Huy động vốn & Hạn mức tín dụng Ngân hàng (VB-11) | [SPEC.md](../../fn-screen/spa/MAIN-CFO-05/SPEC.md) | [index.html](../../fn-screen/spa/MAIN-CFO-05/index.html) |
| MAIN-CFO-06 | Main | Thẩm định M&A (VB-15) | [SPEC.md](../../fn-screen/spa/MAIN-CFO-06/SPEC.md) | [index.html](../../fn-screen/spa/MAIN-CFO-06/index.html) |
| MAIN-CFO-07 | Main | So sánh ngành & Benchmark đối thủ | [SPEC.md](../../fn-screen/spa/MAIN-CFO-07/SPEC.md) | [index.html](../../fn-screen/spa/MAIN-CFO-07/index.html) |
| MAIN-CFO-08 | Main | Hoạch định tăng trưởng & Dự phóng (EFN/Pro forma) | [SPEC.md](../../fn-screen/spa/MAIN-CFO-08/SPEC.md) | [index.html](../../fn-screen/spa/MAIN-CFO-08/index.html) |
| MAIN-CFO-09 | Main | Cổ tức, Mua lại cổ phần & Phát hành chứng khoán | [SPEC.md](../../fn-screen/spa/MAIN-CFO-09/SPEC.md) | [index.html](../../fn-screen/spa/MAIN-CFO-09/index.html) |
| SET-CFO-01 | Setting | Tham số WACC & CAPM + Trần lãi vay NĐ 132/2020 + Hamada | [SPEC.md](../../fn-screen/spa/SET-CFO-01/SPEC.md) | [index.html](../../fn-screen/spa/SET-CFO-01/index.html) |
| SET-CFO-02 | Setting | Cam kết Tín dụng (Covenant) + tham chiếu D/E≤3 VB-10 | [SPEC.md](../../fn-screen/spa/SET-CFO-02/SPEC.md) | [index.html](../../fn-screen/spa/SET-CFO-02/index.html) |
| SET-CFO-03 | Setting | Danh sách TCTD & Hạn mức tín dụng (lộ trình đa năm) | [SPEC.md](../../fn-screen/spa/SET-CFO-03/SPEC.md) | [index.html](../../fn-screen/spa/SET-CFO-03/index.html) |
| SET-CFO-04 | Setting | Ngưỡng tập trung kinh tế (VB-15) | [SPEC.md](../../fn-screen/spa/SET-CFO-04/SPEC.md) | [index.html](../../fn-screen/spa/SET-CFO-04/index.html) |

**2026-07-16:** Bổ sung MAIN-CFO-05/06 + SET-CFO-03 — đóng 2/4 gap "nhóm nghiệp vụ thiếu" đã ghi ở `rules/10-domain (legacy MASTER retired)` (huy động vốn & hạn mức NH, M&A). Trần lãi vay NĐ 132/2020 đã gắn vào SET-CFO-01 (không tách màn riêng — chỉ là 1 thẻ tham số bổ sung).

**2026-07-18:** Bổ sung MAIN-CFO-07 (Benchmark ngành, từ đánh giá kiến trúc ERP). **Screen Ecosystem Design** (rà soát nghiệp vụ toàn Module CFO đối chiếu trực tiếp Skill/legacy docs): thêm MAIN-CFO-08 (EFN/Pro forma + Dự phóng), MAIN-CFO-09 (Cổ tức/Mua lại/Phát hành), SET-CFO-04 (ngưỡng VB-15); thêm Tab3/Tab4 vào MAIN-CFO-03 (Kịch bản&Hòa vốn, Cây quyết định); enhancement (KPI/banner/panel) trên CFO-02/04/05/06 và SET-CFO-01/02/03 — chi tiết xem `financial-screens/screens/README.md`.

---

## 1. Tổng quan phân hệ

| Hạng mục | Nội dung |
|----------|----------|
| **Tên phân hệ** | Phân tích & Ra quyết định Tài chính (CFO) |
| **Mục tiêu** | Phân tích hiệu quả, rủi ro, thẩm định đầu tư, mô phỏng chiến lược — **theo dải nhiều kỳ** |
| **Người dùng** | CFO, KTT (xem), GD (xem dashboard) |
| **Căn cứ lý thuyết** | Ross Ch.3 (tỷ số), Ch.9–11 (NPV), Ch.12–14 (WACC), Ch.16–17 (cơ cấu vốn) |
| **UI rule** | Mỗi Main: KPI kỳ cuối + **bảng cột=kỳ** + chart time-series (mặc định RANGE) |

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
| **Giải thích số (? )** | Panel [UI-EXPLAIN](../GOV/README.md) — `#30` |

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
| `ICRToiThieu` | ICR tối thiểu | Số | ✓ | Interest Coverage — `#128` |
| `NoTrenEBITDAToiDa` | Nợ / EBITDA tối đa | Số | ✓ | `#397` |
| `DSCRToiThieu` | DSCR tối thiểu | Số | ✓ | **Sửa 2026-07-18** — bảng này từng ghi nhầm "Hệ số thanh toán tối thiểu" (Current ratio `#11`), thực tế `index.html`/`SPEC.md` dùng DSCR `#399` |
| `TyLeTonThatVoNo` (LGD) | Tỷ lệ tổn thất khi vỡ nợ | % | | Feed EL `#262` trên MAIN-CFO-02 — thiếu ở bảng cũ |
| `NguongCanhBao` | Ngưỡng cảnh báo (% mục tiêu) | % | | 90% → vàng HOME-00 |
| `NguongPhapLyDE` | Ngưỡng pháp lý D/E tham chiếu | Số readonly | | **Mới 2026-07-18** — 3,0 (VB-10 QĐ13/2018), tách biệt khỏi covenant hợp đồng |

**Ví dụ hợp đồng vay VN:** ICR ≥ 2,0; Nợ/EBITDA ≤ 3,5; DSCR ≥ 1,25 (không phải Current Ratio — xem sửa ở trên)

---

## 8. Ma trận phân quyền

| Màn | NV | KT | KTT | CFO | GD | QTV |
|-----|:--:|:--:|:---:|:---:|:--:|:---:|
| MAIN-CFO-01 | — | — | ✓ | ✓ | ✓ | ✓ |
| MAIN-CFO-02 | — | — | ✓ | ✓ | ✓ | ✓ |
| MAIN-CFO-03 | — | — | ✓ | ✓ | ✓ | ✓ |
| MAIN-CFO-04 | — | — | ✓ | ✓ | ✓ | ✓ |
| MAIN-CFO-05 | — | — | ✓ | ✓ | ✓ | ✓ |
| MAIN-CFO-06 | — | — | — | ✓ | ✓ | ✓ |
| MAIN-CFO-07 | — | — | ✓ | ✓ | ✓ | ✓ |
| MAIN-CFO-08 | — | — | ✓ | ✓ | ✓ | ✓ |
| MAIN-CFO-09 | — | — | — | ✓ | ✓ | ✓ |
| SET-CFO-01 | — | — | — | ✓ | — | ✓ |
| SET-CFO-02 | — | — | ✓ | ✓ | — | ✓ |
| SET-CFO-03 | — | — | — | ✓ | — | ✓ |
| SET-CFO-04 | — | — | — | ✓ | — | ✓ |

---

## 9. Liên kết

| Phân hệ | File |
|---------|------|
| Công thức (510+) | [FORM/README.md](../FORM/README.md) |
| Nguồn BCTC / NH / AR-AP | [DATA/README.md](../DATA/README.md) ★ |
| Dòng tiền | [CF/README.md](../CF/README.md) |
| Công nợ | [APAR/README.md](../APAR/README.md) |

---

## Ghi chú BA prototype / demo

> Nguồn gốc: `ba-prototype/modules/05-cfo.md` (đã gộp vào đây). **Sprint:** P6 (Dupont+Z) → P7 (NPV+WACC) → P10 (Command). **Ross:** Ch.3 ratios; Ch.9–11 NPV; Ch.12–14 WACC; WC what-if.

### Mục tiêu prototype

Thể hiện **cột sống Ross**: BCTC → tỷ số/Dupont/Z → WACC → NPV → what-if DSO/DPO/cấu trúc vốn.

### Màn hình theo sprint

| Mã | Sprint | #CT |
|----|--------|-----|
| MAIN-CFO-01 Dupont | P6 | #22–25, #30 |
| MAIN-CFO-02 Z-Score | P6 | #236 / #256+ |
| SET-CFO-01 WACC | P7 | #81, #87, #88 |
| MAIN-CFO-03 NPV | P7 | #62–67 |
| SET-CFO-02 Covenant | P7/P8 | #128, #397, #399 (sửa 2026-07-18, không phải #11) |
| MAIN-CFO-04 Command | P10 | #17, #19, #88, #166 |

### Ghi chú demo theo màn

- **Dupont:** ROE lớn giữa + Biên/Vòng quay/Đòn bẩy; charts tree/cascade + waterfall ΔROE; quy tắc hiển thị kiểm tra `ROE ≈ Biên × Vòng quay × Đòn bẩy` (sai số làm tròn).
- **Z-Score:** Gauge + vùng An toàn/Cảnh báo/Nguy hiểm; dropdown bộ trọng số mặc định **Điều chỉnh VN chưa niêm yết**; tooltip X1–X5 tiếng Việt.
- **SET-CFO-01 WACC:** Re = Rf + β×ERP; WACC = E/V×Re + D/V×Kd×(1−T). Prototype AC: đổi Rf +0,5% → WACC đổi ngay trên panel. Params seed: [../ba-prototype/catalog/params-market-industry-bank.md](../../09-product-ba/catalog/params-market-industry-bank.md).
- **NPV:** Form Tên·CapEx·discount mặc định=WACC·grid CF năm 1…N; NPV>0 và IRR>WACC → *Nên đầu tư*; charts Bar/profile NPV · Tornado (± WACC 1%, ± CF 10%); series `cfo.project_cf`.
- **Command:** 4 khối — slider DSO/DPO/D÷(D+E); Area FCFE Base vs Simulation (#166); Heatmap nhạy ±10%→ROE/WACC; bullet gợi ý chiến lược tiếng Việt.

### Data phụ thuộc

| Nguồn | File / module |
|-------|----------------|
| BCTC quý | fixture từ ACC |
| DSO/DPO thực | APAR series |
| WACC | SET-CFO-01 |
| FCFE bridge | CF mock |

### Checklist

- [ ] Dupont identity hold
- [ ] Z mặc định bộ VN
- [ ] WACC live từ params VN (không Rf=3% im lặng)
- [ ] NPV kết luận đúng rule
- [ ] Command: slider → chart đổi
- [ ] Covenant → HOME

### Script demo (P6+P7 gộp 4 phút)

1. Dupont — chỉ thành phần kéo ROE
2. Z — đổi bộ trọng số — vùng đổi
3. WACC panel — Rf
4. NPV dự án mẫu — Nên đầu tư
5. (P10) Kéo DSO giảm 5 ngày — FCFE tăng

### BA Notes

```
BCTC period:
Z weight set:
WACC inputs:
Project seeded:
Gaps:
```
