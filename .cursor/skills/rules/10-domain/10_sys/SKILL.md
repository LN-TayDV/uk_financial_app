---
name: rules-10-10_sys
description: >-
  10 — Domain SYS. Numbered rules leaf — single SKILL.md.
  Do not use for Vue CSS/layout polish.
disable-model-invocation: true

---

# 10 — Domain SYS

## Mục lục (§1…§1)

1. [Module BA](#module-ba)

## §1 Module BA

# Cài đặt Hệ thống Chung (SET-SYS)

> **Mã:** SYS · **Số màn:** 6 Setting
> Phục vụ **đọc số & mô hình** — đã gỡ HĐĐT / hạn mức duyệt chi / thao tác khóa sổ kiểu workstation KT.
> **Đọc trước:** [00-nguyen-tac-chung.md](../00-nguyen-tac-chung.md)

---

## Màn thuộc phân hệ này

| Mã | Loại | Tên màn | SPEC | Mock UI |
|----|------|---------|------|---------|
| SET-SYS-01 | Setting | Doanh nghiệp & chế độ BCTC (TT) | [SPEC.md](../../fn-screen/spa/SET-SYS-01/SPEC.md) | [index.html](../../fn-screen/spa/SET-SYS-01/index.html) |
| SET-SYS-02 | Setting | Thuế suất mô hình (TNDN / VAT tham chiếu) | [SPEC.md](../../fn-screen/spa/SET-SYS-02/SPEC.md) | [index.html](../../fn-screen/spa/SET-SYS-02/index.html) |
| SET-SYS-03 | Setting | Tài khoản ngân hàng (nguồn thanh khoản) | [SPEC.md](../../fn-screen/spa/SET-SYS-03/SPEC.md) | [index.html](../../fn-screen/spa/SET-SYS-03/index.html) |
| SET-SYS-04 | Setting | Phân quyền màn hình | [SPEC.md](../../fn-screen/spa/SET-SYS-04/SPEC.md) | [index.html](../../fn-screen/spa/SET-SYS-04/index.html) |
| SET-SYS-05 | Setting | Kỳ phân tích & báo cáo | [SPEC.md](../../fn-screen/spa/SET-SYS-05/SPEC.md) | [index.html](../../fn-screen/spa/SET-SYS-05/index.html) |
| SET-SYS-07 | Setting | Ngôn ngữ & định dạng | [SPEC.md](../../fn-screen/spa/SET-SYS-07/SPEC.md) | [index.html](../../fn-screen/spa/SET-SYS-07/index.html) |

**Đã xóa:** SET-SYS-06 Hóa đơn điện tử (phục vụ EXP).

### Thứ tự cấu hình lần đầu

```
SET-SYS-07 → SET-SYS-01 → SET-SYS-02 → SET-SYS-05 → SET-SYS-04 → SET-SYS-03
→ tiếp MAIN-DATA-01 (import)
```

---

## 2. SET-SYS-01 — Doanh nghiệp & chế độ BCTC

Thông tin DN in trên báo cáo phân tích + thông tư để **interpret** BCTC import.

| Mã | Nhãn | BB |
|----|------|:--:|
| `TenDoanhNghiep`, `MaSoThue`, `DiaChiTruSo` | DN | ✓ |
| `NganhNghe` / mã ngành | Peer IND | |
| `LoaiHinhDN` | Lớn / vừa / siêu nhỏ | ✓ |
| `CheDoKeToan` | TT200 / TT133 / TT99 | ✓ |
| `NamTaiChinhBatDau` | Tháng 1–12 | ✓ |

Không còn link wizard SET-ACC-03 (đã xóa phân hệ kế toán). Đổi TT → nhắc lại mapping ở [DATA/README.md](../DATA/README.md).

---

## 3. SET-SYS-02 — Thuế suất cho mô hình

| Mã | Nhãn | Mô tả |
|----|------|-------|
| `ThueSuatTNDN` | Thuế TNDN | Feed WACC `(1−T)` · mặc định 20% |
| `PhuongPhapVAT` | Tham chiếu | Chỉ meta — không kê khai thuế |
| `KyKeKhaiVAT` | Tham chiếu | Tuỳ chọn |

**Căn cứ tham chiếu:** Luật TNDN; TT 219/2013 (không build tờ khai).

---

## 4. SET-SYS-03 — Ngân hàng (nguồn CF)

| Mã | Nhãn | Mô tả |
|----|------|-------|
| Link | Mở SET-CF-01 | Chi tiết TK |
| `TaiKhoanHienThiMacDinh` | TK ưu tiên trên CF-01 | |

**Đã bỏ:** hạn mức CK/ngày, lệnh chi hàng loạt (ops thanh toán).

---

## 5. SET-SYS-04 — Phân quyền

Ma trận: Hàng = màn Core; Cột = Xem / Cấu hình.

| Vai trò | HOME | CFO-* | FORM | CF | APAR | DATA | SET-* |
|---------|------|-------|------|----|------|------|-------|
| KTT | Xem | Xem | Xem | Xem | Xem | Full | Một phần |
| CFO | Xem | Full | Full | Full | Full | Xem | CFO settings |
| GD | Xem | Xem | — | Xem | Xem | — | — |
| QTV | Full | Full | Full | Full | Full | Full | Full |

**Đã bỏ:** hạn mức duyệt đề xuất chi; cột EXP/ACC.

---

## 6. SET-SYS-05 — Kỳ phân tích

| Mã | Nhãn | Mô tả |
|----|------|-------|
| `KyHienTai` | Kỳ đang xem | Tháng/Quý |
| `TrangThaiDuLieuKy` | Badge | Có BCTC / Thiếu / Stale |
| `HanNopBCTCNam` | Nhắc lịch (tuỳ chọn) | Không = chức năng nộp BH |

**Đã bỏ / đổi:** Chốt–Khóa sổ bút toán (thuộc phần mềm KT ngoài). Giữ nhãn kỳ để gắn snapshot phân tích.

---

## 7. SET-SYS-07 — Ngôn ngữ & định dạng

| Mã | Giá trị |
|----|---------|
| `NgonNgu` | Tiếng Việt |
| Ngày / tiền | `dd/MM/yyyy` · `#.### ₫` — **không** cho đổi kiểu Mỹ |
| `DonViTienMacDinh` | VND |

---

## 8. Ảnh hưởng

| SET | Ảnh hưởng |
|-----|-----------|
| SYS-01 | DATA mapping, CF-03, CFO |
| SYS-02 | SET-CFO-01 WACC |
| SYS-03 | CF-01 |
| SYS-04 | Toàn bộ |
| SYS-05 | Kỳ trên mọi màn phân tích |
| SYS-07 | Hiển thị |

---

## 9. Liên kết

| | |
|--|--|
| Nguồn dữ liệu | [DATA/README.md](../DATA/README.md) |
| CFO params | [CFO/README.md](../CFO/README.md) |
| Mục lục | [README.md](../README.md) |

---

## Ghi chú BA prototype / demo

> Nguồn gốc: `ba-prototype/modules/07-cai-dat.md` (đã gộp vào đây). **Sprint:** P0.

**6 màn còn lại:** SYS-01 DN+TT · SYS-02 thuế model · SYS-03 NH · SYS-04 quyền · SYS-05 kỳ phân tích · SYS-07 locale. **Đã bỏ:** SYS-06 HĐĐT.

### Checklist

- [ ] Locale VN cố định
- [ ] 3 thông tư
- [ ] TNDN → WACC
- [ ] Không hạn mức duyệt EXP

### Tiếp

→ [DATA/README.md](../DATA/README.md) import BCTC.
