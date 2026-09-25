---
name: rules-10-09_form
description: >-
  10 — Domain FORM. Numbered rules leaf — single SKILL.md.
  Do not use for Vue CSS/layout polish.
disable-model-invocation: true

---

# 10 — Domain FORM

## Mục lục (§1…§1)

1. [Module BA](#module-ba)

## §1 Module BA

# Phân hệ 6 — Thư viện Công thức Tài chính

> **Mã phân hệ:** FORM · **Số màn:** 2 Main + 2 Setting
> **Đọc trước:** [00-nguyen-tac-chung.md](../00-nguyen-tac-chung.md)

---

## Màn thuộc phân hệ này

| Mã | Loại | Tên màn | SPEC | Mock UI |
|----|------|---------|------|---------|
| MAIN-FORM-01 | Main | Thư viện Công thức | [SPEC.md](../../fn-screen/spa/MAIN-FORM-01/SPEC.md) | [index.html](../../fn-screen/spa/MAIN-FORM-01/index.html) |
| MAIN-FORM-02 | Main | Soạn thảo Công thức | [SPEC.md](../../fn-screen/spa/MAIN-FORM-02/SPEC.md) | [index.html](../../fn-screen/spa/MAIN-FORM-02/index.html) |
| SET-FORM-01 | Setting | Quản lý Biến số Hệ thống | [SPEC.md](../../fn-screen/spa/SET-FORM-01/SPEC.md) | [index.html](../../fn-screen/spa/SET-FORM-01/index.html) |
| SET-FORM-02 | Setting | Môi trường Kiểm thử Công thức | [SPEC.md](../../fn-screen/spa/SET-FORM-02/SPEC.md) | [index.html](../../fn-screen/spa/SET-FORM-02/index.html) |

---

## 1. Tổng quan phân hệ

| Hạng mục | Nội dung |
|----------|----------|
| **Tên phân hệ** | Thư viện & Quản lý Công thức Tài chính |
| **Mục tiêu** | Tra cứu, tính toán, tùy chỉnh 510+ công thức phục vụ phân tích CFO |
| **Người dùng** | CFO, KTT (xem); QTV (soạn/sửa công thức) |
| **Phạm vi** | BCTC, tỷ số, TVM, WACC, NPV, danh mục, APV (Ross / RWJ) |

### 1.2 Nhóm công thức (tab tra cứu)

| Tab (tiếng Việt) | Phạm vi | Ví dụ |
|------------------|---------|-------|
| Báo cáo & Ross cơ bản | #1–70 | OCF, FCF, tỷ số, NPV |
| Rủi ro, vốn & thuế | #71–205 | CAPM, WACC, thuế DN |
| Danh mục & định giá | #206–405 | DCF, APV, portfolio |
| Tài chính học thuật | #406–455 | MM, Fisher, binomial |
| Cơ cấu vốn & kịch bản | #456–510 | EBIT-EPS, scenario |

### 1.3 Insight pack vs thư viện đầy đủ

| | Insight màn (HOME/CFO/CF/APAR) | FORM-01 thư viện |
|--|-------------------------------|------------------|
| Mục tiêu | Quyết định | Tra cứu / evaluate / customize |
| Số CT | **Decision pack** ~40–60 (xem [formulas-map §8](../../09-product-ba/catalog/formulas-map.md)) | ~494 evaluate-ready |
| Không đưa lên insight | Options, Hull, ESG, Markowitz… | Vẫn giữ trong FORM |

**Tận dụng P0 đã chốt vào SPEC:** CCC `#97`, ROIC `#234`, headroom covenant, Phase5 tab CFO-04.

---

## 2. MAIN-FORM-01 — Thư viện Công thức

### 2.1 Thông tin chung

| Hạng mục | Giá trị |
|----------|---------|
| **Menu** | Công thức → Thư viện |
| **Setting** | SET-FORM-01 |

### 2.2 Bố cục

```
┌─ Tab nhóm: [Danh mục đầy đủ] [BCTC & Ross] [Rủi ro & vốn] ... [Lộ trình] ────────┐
├─ [Tìm kiếm: tên hoặc mã #___] [Lọc trạng thái ▼] ─────────────────────────────────┤
├─ Grid công thức ────────────────────────────────────────────────────────────────────┤
│ # | Tên công thức (VN)        | Nhóm      | Trạng thái | Phiên bản | Thao tác      │
│ 1 | Vốn lưu động ròng (NWC)   | BCTC      | ● Hoạt động| v1.0      | [Xem][Tính]  │
│ 4 | OCF (gián tiếp Ross)     | BCTC      | ● Hoạt động| v1.0      | [Xem][Tính]  │
│ ...                                                                                │
└────────────────────────────────────────────────────────────────────────────────────┘
```

### 2.3 Bảng trường (grid)

| Mã | Nhãn VN | Kiểu | Mô tả |
|----|---------|------|-------|
| `BoLocNhom` | Nhóm công thức | Tab | 5 phase + danh mục đầy đủ |
| `TuKhoa` | Tìm kiếm | Text | Tên hoặc # |
| `MaCongThuc` | Mã | Text | #1 – #510 |
| `TenCongThuc` | Tên công thức | Text | Tiếng Việt |
| `NhomCongThuc` | Nhóm | Text | |
| `TrangThai` | Trạng thái | Badge | Hoạt động / Đóng băng |
| `PhienBan` | Phiên bản | Text | v1.0 |

### 2.4 Panel chi tiết (khi chọn 1 dòng)

| Mã | Nhãn VN | Mô tả |
|----|---------|-------|
| `CongThucToan` | Biểu thức | Hiển thị LaTeX / công thức |
| `MoTaNghiepVu` | Mô tả | Giải thích tiếng Việt |
| `ThamChieuSach` | Tham chiếu | VD: Ross Ch.2 |
| `BienDauVao` | Biến đầu vào | Danh sách + nguồn BCTC |
| `ViDuSo` | Ví dụ số | Tính mẫu |

### 2.5 Hành động

| Nút VN | Quyền | Mô tả |
|--------|-------|-------|
| **Tính thử** | CFO+ | Modal nhập biến → kết quả |
| **Xem lộ trình** | Tất cả | Sơ đồ phụ thuộc công thức |
| **Nhân bản** | QTV | → MAIN-FORM-02 |
| **Đóng băng** | QTV | Không cho sửa/xóa |

---

## 3. MAIN-FORM-02 — Soạn thảo Công thức

### 3.1 Bố cục

```
┌─ Header: Tên công thức * | Mã (auto) | Nhóm * | Trạng thái ──────────────────────┐
├─ Trái: Thư viện biến (kéo thả) ────┬─ Phải: Trình soạn biểu thức ────────────────┤
│ {DoanhThu}                          │  ROE = (LNST / DoanhThu) × (DoanhThu / TS) × … │
│ {TaiSanBinhQuan}                    │                                                 │
│ {VCSH} ...                          │  [Kiểm tra cú pháp]                             │
├─ Mô tả nghiệp vụ (textarea) ────────┴───────────────────────────────────────────────┤
└─ [Hủy] [Lưu nháp] [Lưu & Kích hoạt] [Chạy thử → SET-FORM-02] ──────────────────────┘
```

### 3.2 Bảng trường

| Mã | Nhãn VN | Kiểu | BB | Mô tả |
|----|---------|------|:--:|-------|
| `TenCongThuc` | Tên công thức | Text | ✓ | Tiếng Việt |
| `MaCongThuc` | Mã | Text | | Auto hoặc custom |
| `NhomCongThuc` | Nhóm | Dropdown | ✓ | |
| `BieuThuc` | Biểu thức | Editor | ✓ | Cú pháp engine |
| `BienSuDung` | Biến sử dụng | List | | Từ SET-FORM-01 |
| `MoTa` | Mô tả nghiệp vụ | Textarea | | |
| `TrangThai` | Trạng thái | Dropdown | | Nháp / Hoạt động |

### 3.3 Hành động

| Nút VN | Mô tả |
|--------|-------|
| **Kiểm tra cú pháp** | Báo lỗi ngoặc, biến không tồn tại |
| **Lưu nháp** | Chưa dùng trên MAIN |
| **Lưu & Kích hoạt** | Hiện trên MAIN-FORM-01 |
| **Chạy thử** | → SET-FORM-02 |

---

## 4. SET-FORM-01 — Quản lý Biến số Hệ thống

| Mã | Nhãn VN | Kiểu | BB | Mô tả |
|----|---------|------|:--:|-------|
| `MaBien` | Mã biến | Text | ✓ | `{DoanhThu}` — unique |
| `TenBien` | Tên hiển thị | Text | ✓ | Doanh thu thuần |
| `KieuDuLieu` | Kiểu dữ liệu | Dropdown | ✓ | Số / Tiền / % / Ngày |
| `NguonDuLieu` | Nguồn | Dropdown | ✓ | BCTC / Nhập tay / API |
| `DuongDanBCTC` | Chỉ tiêu BCTC | Text | | B02 dòng 01 |
| `MoTa` | Mô tả | Text | | |

**Ví dụ biến chuẩn VN:**

| Mã biến | Tên VN | Nguồn BCTC |
|---------|--------|------------|
| `{DoanhThu}` | Doanh thu thuần | B02 — DT bán hàng |
| `{CA}` | Tài sản ngắn hạn | B01 |
| `{CL}` | Nợ ngắn hạn | B01 |
| `{LNST}` | Lợi nhuận sau thuế | B02 |

---

## 5. SET-FORM-02 — Môi trường Kiểm thử Công thức

### 5.1 Bố cục

```
┌─ Chọn công thức: [#4 OCF ▼] ──────────────────────────────────────────────────────┐
├─ Nhập giá trị biến (dynamic form theo công thức) ─────────────────────────────────┤
│ CA = [________]  CL = [________]  LNST = [________]  ...                         │
├─ Kết quả ──────────────────────────────────────────────────────────────────────────┤
│ Thực tế: 1.250.000.000 ₫    Kỳ vọng: 1.250.000.000 ₫    ● PASS                     │
├─ Log từng bước tính ───────────────────────────────────────────────────────────────┤
│ Bước 1: NWC = CA − CL = ...                                                        │
│ Bước 2: OCF = ...                                                                  │
└─ [Chạy thử] [Lưu test case] ───────────────────────────────────────────────────────┘
```

| Mã | Nhãn VN | Kiểu | Mô tả |
|----|---------|------|-------|
| `CongThucChon` | Công thức | Dropdown | |
| `GiaTriBien` | Giá trị biến | Dynamic form | Theo công thức |
| `KetQuaThucTe` | Kết quả thực tế | Số out | |
| `KetQuaKyVong` | Kết quả kỳ vọng | Số | So sánh PASS/FAIL |
| `LogTungBuoc` | Nhật ký từng bước | Text out | Debug |

---

## 6. Ma trận phân quyền

| Màn | NV | KT | KTT | CFO | GD | QTV |
|-----|:--:|:--:|:---:|:---:|:--:|:---:|
| MAIN-FORM-01 | — | — | ✓ | ✓ | — | ✓ |
| MAIN-FORM-02 | — | — | — | ✓ | — | ✓ |
| SET-FORM-01 | — | — | — | ✓ | — | ✓ |
| SET-FORM-02 | — | — | ✓ | ✓ | — | ✓ |

---

## 7. Liên kết

| Phân hệ | File |
|---------|------|
| Phân tích CFO (dùng kết quả) | [CFO/README.md](../CFO/README.md) |
| BCTC (nguồn biến) | [DATA/README.md](../DATA/README.md) |

---

## Ghi chú BA prototype / demo

> Nguồn gốc: `ba-prototype/modules/06-cong-thuc.md` (đã gộp vào đây). **Sprint:** P9. **Engine:** `FormulaCatalog` #1–510 · demo `finance-formulas`.

### Mục tiêu prototype

1. Duyệt catalog theo **5 phase** tiếng Việt.
2. Mở 1 CT → biểu thức + mô tả VN + param form.
3. **Tính** ra OUT (mock hoặc REST evaluate thật).
4. Chứng minh KPI màn khác **trỏ về #CT** (deep-link ví dụ #17, #88, #62).

Ưu tiên seed sẵn các CT: **#4, #10, #17, #19, #30, #62, #88, #236**.

### Evaluate

- **Cách A — Mock (ổn định demo):** JSON kết quả cố định theo bộ param mẫu.
- **Cách B — Engine thật:** Gọi API evaluate đã có trong monorepo (demo `finance-formulas`). Prototype ghi rõ môi trường & giới hạn.

### Liên kết prototype khác

Trên APAR/CFO: nút "Công thức #17" → FORM-01 focus đúng dòng.

### Checklist

- [ ] 5 tab phase
- [ ] Tìm theo # hoặc tên VN
- [ ] ≥8 CT lõi có [Tính] chạy được
- [ ] Badge taxonomy nguồn
- [ ] Deep-link từ 1 màn vận hành

### Script demo

1. Search "DSO" → #17 → Tính
2. Search "WACC" → #88 → chỉ param từ SET-CFO
3. Từ CFO-03 bấm tooltip #62 → nhảy FORM

### Tham chiếu code

- `uk.fn/.../FormulaCatalog.java`
- `uk.com/.../pages/finance-formulas/`
- [../../ba-prototype/catalog/formulas-map.md](../../09-product-ba/catalog/formulas-map.md)

### BA Notes

```
Evaluate mode: mock | api
CT seeded:
Variable map:
Gaps:
```
