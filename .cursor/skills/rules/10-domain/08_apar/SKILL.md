---
name: rules-10-08_apar
description: >-
  10 — Domain APAR. Numbered rules leaf — single SKILL.md.
  Do not use for Vue CSS/layout polish.
disable-model-invocation: true

---

# 10 — Domain APAR

## Mục lục (§1…§1)

1. [Module BA](#module-ba)

## §1 Module BA

# Phân hệ 3 — Công nợ Insight (Phải thu / Phải trả)

> **Mã:** APAR · **Số màn:** 2 Main + 1 Setting
> **Định vị:** Phân tích WC (aging, DSO/DPO, hạn mức) — **đã gỡ** nhắc nợ tự động & lệnh chi / đề xuất duyệt.
> **Đọc trước:** [00-nguyen-tac-chung.md](../00-nguyen-tac-chung.md) · [00-quy-tac-bang…](../00-quy-tac-bang-time-series-da-ky.md)

---

## Màn thuộc phân hệ này

| Mã | Loại | Tên màn | SPEC | Mock UI |
|----|------|---------|------|---------|
| MAIN-APAR-01 | Main | Phân tích Phải thu & Tuổi nợ | [SPEC.md](../../fn-screen/spa/MAIN-APAR-01/SPEC.md) | [index.html](../../fn-screen/spa/MAIN-APAR-01/index.html) |
| MAIN-APAR-02 | Main | Phân tích Phải trả & Lịch đến hạn | [SPEC.md](../../fn-screen/spa/MAIN-APAR-02/SPEC.md) | [index.html](../../fn-screen/spa/MAIN-APAR-02/index.html) |
| SET-APAR-01 | Setting | Hạn mức tín dụng & kỳ hạn | [SPEC.md](../../fn-screen/spa/SET-APAR-01/SPEC.md) | [index.html](../../fn-screen/spa/SET-APAR-01/index.html) |

**Đã xóa:** SET-APAR-02 Nhắc nợ Email/Zalo/SMS.

---

## 1. Tổng quan

| Hạng mục | Nội dung |
|----------|----------|
| **Mục tiêu** | Hiểu cấu trúc nợ, tuổi nợ, DSO/DPO **theo nhiều tháng** phục vụ quyết định thanh khoản & tín dụng |
| **Người dùng** | CFO, KTT, GD (xem) |
| **Nguồn số** | Import open AR/AP từ [DATA/README.md](../DATA/README.md); series DSO/DPO từ lịch sử tính toán |
| **UI rule** | Aging = snapshot bảng; DSO/DPO = **bảng 24M + line** (RANGE) |
| **Căn cứ** | TT 202/2014 (tham chiếu quản lý nợ); TK 131/331 trên BCTC |

### 1.2 Luồng

```mermaid
flowchart LR
  DATA[MAIN-DATA-01] --> AR[APAR-01]
  DATA --> AP[APAR-02]
  SET01[SET-APAR-01] --> AR
  SET01 --> AP
  AR --> CF[CF-02 thu]
  AP --> CF2[CF-02 chi]
  AR --> CFO[CFO-04 DSO]
  AP --> CFO
```

---

## 2. MAIN-APAR-01 — Phải thu & tuổi nợ

### KPI

| Mã | Nhãn | formula_ref |
|----|------|-------------|
| `TongPhaiThu` | Tổng phải thu | sum |
| `TyLeNoXau` | Tỷ lệ quá hạn | UI |
| `DSO` | Kỳ thu tiền bình quân | **#17** |

### Chart & bảng đa kỳ

| Khối | Nội dung |
|------|----------|
| Grid aging | Snapshot kỳ `asOf` (TOP KH, buckets) |
| **Bảng DSO 24M** | Kỳ tháng \| DSO \| Δ \| YoY \| CERT |
| Chart | Stacked aging · **Line `ar.dso` 24M** · peer IND nếu có |

Mode mặc định RANGE 24M; deep-link TS Hub metric DSO.

### Grid aging

`KH | Số HĐ | Ngày PH | Hạn TT | Còn nợ | Quá hạn (ngày) | Bucket | % hạn mức`

### Bucket aging chuẩn (G3 — chốt 15/07/2026)

**Định nghĩa:** `days_past_due (dpd) = asOf − HanThanhToan` (ngày dương lịch).
Áp dụng **giống nhau** cho AR (APAR-01) và AP (APAR-02 stacked). Không đếm từ ngày phát hành.

| `bucket_id` | Nhãn VN | Điều kiện | Vai trò insight |
|-------------|---------|-----------|-----------------|
| `CURRENT` | Trong hạn | dpd ≤ 0 | Thanh khoản / WC bình thường |
| `PD1_30` | Quá hạn 1–30 ngày | 1 ≤ dpd ≤ 30 | Cảnh báo vận hành sớm |
| `PD31_60` | Quá hạn 31–60 ngày | 31 ≤ dpd ≤ 60 | Rủi ro tín dụng tăng |
| `PD61_90` | Quá hạn 61–90 ngày | 61 ≤ dpd ≤ 90 | Cần hành động thu/đàm phán |
| `PD90P` | Quá hạn >90 ngày | dpd > 90 | Nợ xấu tiềm năng (analytics) |

| Quy tắc | Chi tiết |
|---------|----------|
| Toán tử | Biên dưới inclusive, biên trên inclusive trừ `PD90P` (mở) |
| Σ bucket | = tổng còn nợ snapshot (±1₫) — assert UAT |
| "Quá hạn" KPI | Σ(`PD1_30`…`PD90P`) / Tổng |
| Lọc UI | Chip 5 bucket; mặc định All; "Lọc quá hạn" = 4 bucket PD* |
| Cấu hình cắt | **Cố định MVP** — không chỉnh trên UI; Out đổi cutoffs (P2) |
| Copy VN chart | Dùng đúng nhãn cột trên |

### Hành động

| Nút | Mô tả |
|-----|-------|
| **Xuất Excel** | Danh sách aging (+ cột bucket) |
| **Lọc quá hạn** | Filter 4 bucket PD* |
| **Mở nguồn dữ liệu** | MAIN-DATA-04 |

**Đã bỏ:** Gửi nhắc nợ, ghi nhận thu → sổ KT.

### Quy tắc

- Σ bucket = tổng còn nợ (±1₫)
- Vượt hạn mức SET-APAR-01 → đỏ
- DSO tooltip `#17`
- Bucket theo bảng chuẩn phía trên (không còn 3-cột 0–30 / 31–60 / >60)

---

## 3. MAIN-APAR-02 — Phải trả & lịch đến hạn

### KPI

Tổng AP · DPO **#19** · Tiết kiệm CK sớm *(mô phỏng nếu trả trước — insight)*.

### Views

| Khối | Nội dung |
|------|----------|
| Danh sách NCC / lịch tuần | Snapshot — feed CF-02 |
| **Bảng DPO 24M** | Tháng \| DPO \| Δ \| YoY |
| Chart | Line `ap.dpo` · stacked AP aging |

Mode RANGE 24M; không tạo lệnh chi.

### Hành động

| Nút | Mô tả |
|-----|-------|
| **Xuất lịch thanh toán** | Excel/PDF cho CFO |
| **Đưa vào giả định CF-02** | Deep-link / đánh dấu feed dự báo |

**Đã bỏ:** Đề xuất TT (EXP), lệnh chi NH.

---

## 4. SET-APAR-01 — Hạn mức & kỳ hạn

| Mã | Nhãn | Mô tả |
|----|------|-------|
| `DoiTac` / `LoaiDoiTac` | KH hoặc NCC | |
| `HanMucTinDung` | Hạn mức | Cảnh báo analytics |
| `SoNgayChoNo` | Số ngày nợ | Mặc định 30 |
| `ChietKhauThanhToanSom` | % CK sớm | Tính "tiết kiệm nếu…" |
| `CanhBaoDatPhanTram` | % cảnh báo | 80% |

---

## 5. Phân quyền

| Màn | KTT | CFO | GD | QTV |
|-----|:---:|:---:|:--:|:---:|
| MAIN-APAR-01/02 | ✓ | ✓ | ✓ | ✓ |
| SET-APAR-01 | ✓ | ✓ | — | ✓ |

---

## 6. Liên kết

| | |
|--|--|
| Dự báo CF | [CF/README.md](../CF/README.md) |
| Import | [DATA/README.md](../DATA/README.md) |
| CFO Command | [CFO/README.md](../CFO/README.md) |

---

## Ghi chú BA prototype / demo

> Nguồn gốc: `ba-prototype/modules/03-cong-no.md` (đã gộp vào đây). **Sprint:** Sau CFO/CF hoặc song song DATA.

**Mục tiêu:** Aging + DSO/DPO cho quyết định — **không** nhắc nợ / lệnh chi.

**Màn:** MAIN-APAR-01, MAIN-APAR-02, SET-APAR-01 only.

### Checklist

- [ ] Stacked aging + assert Σ bucket
- [ ] Tooltip #17 / #19
- [ ] Feed CF-02
- [ ] Không nút nhắc nợ / EXP

### BA Notes

```
Gaps:
```
