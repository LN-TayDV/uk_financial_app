# Cài đặt Hệ thống Chung (SET-SYS)

> **File:** `07-cai-dat-he-thong.md`  
> **Mã:** SYS · **Số màn:** 6 Setting  
> Phục vụ **đọc số & mô hình** — đã gỡ HĐĐT / hạn mức duyệt chi / thao tác khóa sổ kiểu workstation KT.

**Đọc trước:** [00-nguyen-tac-chung.md](./00-nguyen-tac-chung.md)

---

## 1. Danh sách màn

| Mã | Tên | Ai cấu hình |
|----|-----|-------------|
| SYS-101 | Doanh nghiệp & chế độ BCTC (TT) | QTV, KTT |
| SYS-102 | Thuế suất mô hình (TNDN / VAT tham chiếu) | KTT, QTV |
| SYS-103 | Tài khoản ngân hàng (nguồn thanh khoản) | KTT, QTV |
| SYS-104 | Phân quyền màn hình | QTV |
| SYS-105 | Kỳ phân tích & báo cáo | KTT |
| SYS-107 | Ngôn ngữ & định dạng | QTV |

**Đã xóa:** SET-SYS-06 Hóa đơn điện tử (phục vụ EXP).

### Thứ tự cấu hình lần đầu

```
SYS-107 → SYS-101 → SYS-102 → SYS-105 → SYS-104 → SYS-103
→ tiếp DAT-001 (import)
```

---

## 2. SYS-101 — Doanh nghiệp & chế độ BCTC

Thông tin DN in trên báo cáo phân tích + thông tư để **interpret** BCTC import.

| Mã | Nhãn | BB |
|----|------|:--:|
| `TenDoanhNghiep`, `MaSoThue`, `DiaChiTruSo` | DN | ✓ |
| `NganhNghe` / mã ngành | Peer IND | |
| `LoaiHinhDN` | Lớn / vừa / siêu nhỏ | ✓ |
| `CheDoKeToan` | TT200 / TT133 / TT99 | ✓ |
| `NamTaiChinhBatDau` | Tháng 1–12 | ✓ |

Không còn link wizard SET-ACC-03 (đã xóa phân hệ kế toán). Đổi TT → nhắc lại mapping ở [04-nguon-du-lieu.md](./04-nguon-du-lieu.md).

---

## 3. SYS-102 — Thuế suất cho mô hình

| Mã | Nhãn | Mô tả |
|----|------|-------|
| `ThueSuatTNDN` | Thuế TNDN | Feed WACC `(1−T)` · mặc định 20% |
| `PhuongPhapVAT` | Tham chiếu | Chỉ meta — không kê khai thuế |
| `KyKeKhaiVAT` | Tham chiếu | Tuỳ chọn |

**Căn cứ tham chiếu:** Luật TNDN; TT 219/2013 (không build tờ khai).

---

## 4. SYS-103 — Ngân hàng (nguồn CF)

| Mã | Nhãn | Mô tả |
|----|------|-------|
| Link | Mở CAS-101 | Chi tiết TK |
| `TaiKhoanHienThiMacDinh` | TK ưu tiên trên CF-01 | |

**Đã bỏ:** hạn mức CK/ngày, lệnh chi hàng loạt (ops thanh toán).

---

## 5. SYS-104 — Phân quyền

Ma trận: Hàng = màn Core; Cột = Xem / Cấu hình.

| Vai trò | HOME | CFO-* | FORM | CF | APAR | DATA | SET-* |
|---------|------|-------|------|----|------|------|-------|
| KTT | Xem | Xem | Xem | Xem | Xem | Full | Một phần |
| CFO | Xem | Full | Full | Full | Full | Xem | CFO settings |
| GD | Xem | Xem | — | Xem | Xem | — | — |
| QTV | Full | Full | Full | Full | Full | Full | Full |

**Đã bỏ:** hạn mức duyệt đề xuất chi; cột EXP/ACC.

---

## 6. SYS-105 — Kỳ phân tích

| Mã | Nhãn | Mô tả |
|----|------|-------|
| `KyHienTai` | Kỳ đang xem | Tháng/Quý |
| `TrangThaiDuLieuKy` | Badge | Có BCTC / Thiếu / Stale |
| `HanNopBCTCNam` | Nhắc lịch (tuỳ chọn) | Không = chức năng nộp BH |

**Đã bỏ / đổi:** Chốt–Khóa sổ bút toán (thuộc phần mềm KT ngoài). Giữ nhãn kỳ để gắn snapshot phân tích.

---

## 7. SYS-107 — Ngôn ngữ & định dạng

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
| SYS-02 | CFN-101 WACC |
| SYS-03 | CF-01 |
| SYS-04 | Toàn bộ |
| SYS-05 | Kỳ trên mọi màn phân tích |
| SYS-07 | Hiển thị |

---

## 9. Liên kết

| | |
|--|--|
| Nguồn dữ liệu | [04-nguon-du-lieu.md](./04-nguon-du-lieu.md) |
| CFO params | [05-phan-he-phan-tich-cfo.md](./05-phan-he-phan-tich-cfo.md) |
| Mục lục | [README.md](./README.md) |
