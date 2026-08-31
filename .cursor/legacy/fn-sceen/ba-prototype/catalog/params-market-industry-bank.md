# Catalog — Tham số Thị trường · Ngành · Ngân hàng · Thuế

> Mọi số "thế giới bên ngoài" trên prototype phải chỉnh được từ **Setting stub**, không hard-code im lặng.

> ⚠ Vài dòng dưới đây còn gắn cột "Dùng"/"Màn" với `EXP`/`ACC-01` (module đã cắt khỏi đặc tả
> UI — [`../product/10-product-scope-boundary.md`](../product/10-product-scope-boundary.md)
> §3.3/§9). §8 dưới đây đã tự đánh dấu đúng ("Đã cắt"); các dòng lẻ khác đã sửa lại đúng màn
> hiện hành (DATA/APAR) thay vì EXP/ACC.

---

## 1. Thông số doanh nghiệp & chế độ KT — SET-SYS-01

| Mã | Nhãn VN | Kiểu | Mock mặc định | Ảnh hưởng |
|----|---------|------|---------------|-----------|
| `TenDoanhNghiep` | Tên DN | text | Công ty TNHH Demo ABC | Header |
| `MaSoThue` | MST | text | 0123456789 | |
| `NganhNghe` / `NganhMa` | Ngành | text/VSIC | G47 | Link IND |
| `LoaiHinhDN` | Lớn / vừa / siêu nhỏ | radio | Vừa | Gợi ý TT |
| `CheDoKeToan` | TT133 / 200 / 99 | radio | TT133 | CoA mock |
| `NamTaiChinhBatDau` | Tháng bắt đầu năm TC | 1–12 | 1 | Kỳ |

---

## 2. Thuế — SET-SYS-02

| Mã | Nhãn | Mock | Dùng |
|----|------|------|------|
| `ThueSuatTNDN` | Thuế TNDN | **20%** | WACC (1−T), #186+ |
| `PhuongPhapVAT` | Khấu trừ / Trực tiếp | Khấu trừ | Tham chiếu meta |
| `KyKeKhaiVAT` | Tháng / Quý | Tháng | |
| `VAT_Rates` | 0 / 5 / 8 / 10% | list | Tham chiếu meta (dropdown) |

`formula_ref` liên quan: `#186–192`, `UI:VAT`.

---

## 3. Thị trường (CAPM/WACC) — SET-CFO-01 (+ đề xuất SET-MKT-01)

| Mã | Nhãn VN | Mock VN gợi ý | series_id | #CT |
|----|---------|---------------|-----------|-----|
| `LaiSuatPhiiRuiRo` / `Rf` | Lãi suất phi rủi ro | 2,8% (TPCP 10Y — **chỉ ví dụ**) | `mkt.rf` | #81 |
| `PhanBuRuiRoTM` / `ERP` | Phần bù rủi ro TT | 6,5% (VN-Index — ví dụ) | `mkt.erp` | #81 |
| `Beta` | Beta | 1,10 | — | #81/#89–90 |
| `TyLeNoVCSH` / `D_over_V` | D/(D+E) | 40% | — | #88 |
| `ChiPhiVayTruocThue` / `Kd` | Chi phí vay | 8,5% | — | #88 |
| `ThueSuatTNDN` | T | từ SYS-02 | — | #88 |
| `Ke` | Chi phí VCSH | auto | — | #87 |
| `WACC` | WACC | auto | — | #88 |

**Công thức tooltip:**

```
Re = Rf + β × (Rm − Rf)
WACC = (E/V)×Re + (D/V)×Kd×(1 − T)
```

> Prototype: ghi rõ “số minh họa — cập nhật khi có feed thật”. **Không** copy mặc định demo Mỹ (Rf=3%, T=30%) mà không cảnh báo.

### FX (tuỳ chọn prototype đa tiền)

| Mã | Mock | series |
|----|------|--------|
| `FxUsdVnd` | 25.300 | `mkt.fx_usdvnd` |

---

## 4. Benchmark ngành — đề xuất SET-IND-01

> Benchmark ngành — tab SYS-01 / drawer CFO / SET-IND.

| Mã | Nhãn | Ví dụ mock | Dùng |
|----|------|------------|------|
| `NganhMa` | VSIC | G47 | |
| `DSO_Nganh` | Median DSO | 45 ngày | So APAR |
| `DPO_Nganh` | Median DPO | 35 | |
| `CCC_Nganh` | Median CCC | 60 | |
| `BienLN_Nganh` | Biên LN ròng | 8% | Dupont peer |
| `Beta_Nganh` | Unlevered β ngành | 0,95 | Nếu thiếu β DN |
| `DebtEbitda_Nganh` | Median | 2,5× | Covenant peer |

`series_id`: `ind.dso_median`, …

UI: hiển thị **DN vs Ngành** cạnh KPI (bar nhỏ).

---

## 5. Ngân hàng & thanh toán — SET-SYS-03 + SET-CF-01

| Mã | Nhãn | Mock | Màn |
|----|------|------|-----|
| `SoTK` | Số tài khoản | 1234567890 | CF |
| `TenNH` | Ngân hàng | VCB / TCB | CF donut |
| `LoaiTien` | VND/USD | VND | |
| `SoDuDau` | Số dư mock | 80 tỷ / 70 tỷ / 4 tỷ quỹ | CF-01 |
| `FloatNgay` | Float | 1 | Cash position |
| `PhiCK` | Phí CK | 0 | |
| `TKMacDinhChi` | TK mặc định chi | VCB… | **Đã bỏ** — ops thanh toán, xem `financial-screens/SYS/README.md` §4 |
| `HanMucCKNgay` | Hạn mức CK/ngày | 5 tỷ | **Đã bỏ** — ops thanh toán |
| `ChoPhepLenhChiHangLoat` | bool | true | **Đã bỏ** — lệnh chi hàng loạt (ops thanh toán) |
| `OpenBankingProvider` | stub | "Mock Feed" | DATA-03 (nạp số dư/sao kê) |

---

## 6. Covenant tín dụng — SET-CFO-02

| Mã | Ví dụ HĐ vay VN (mock) | #CT / UI |
|----|------------------------|----------|
| `TenNganHangVay` | VCB — HĐ 2026/01 | |
| `ICRToiThieu` | ≥ **2,0** | #128 |
| `NoTrenEBITDAToiDa` | ≤ **3,5** | #397 |
| `HeSoThanhToanToiThieu` | Current ≥ **1,2** | #399 |
| `NguongCanhBao` | 90% mục tiêu | HOME vàng |

`series_id`: `covenant.headroom`

---

## 7. Công nợ — SET-APAR-01/02

| Mã | Mock | Ảnh hưởng |
|----|------|-----------|
| `HanMucTinDung` | theo KH | highlight đỏ |
| `SoNgayChoNo` | 30 | hạn TT |
| `ChietKhauThanhToanSom` | 2% | APAR-02 KPI tiết kiệm |
| `CanhBaoDatPhanTram` | 80% | badge |
| `NhacTruocHanNgay` | 3 | |
| `ChuKyNhacQuaHan` | 7 | |
| Kênh Email/Zalo/SMS | checkbox | |

---

## 8. Đề xuất chi — SET-EXP-*

**Đã cắt khỏi đặc tả UI** (Decision Analytics). Ngân sách/duyệt chi không còn trong catalog màn hình.

---

## 9. Bảng “seed” tối thiểu cho demo toàn hệ

| Nhóm | Nội dung seed |
|------|----------------|
| 3 TK NH | VCB, TCB, Quỹ TM |
| 5 KH | aging khác bucket |
| 5 NCC | hạn TT trong 14 ngày |
| 12 tháng DSO/DPO | line chart |
| 13 tuần forecast | 3 scenario |
| 1 BCTC quý | Dupont + Z |
| 1 dự án CF 5 năm | NPV |
| 1 bộ WACC | SET-CFO-01 |
| 1 covenant | gần ngưỡng để alert HOME |

---

## 10. Checklist prototype params

- [ ] Có panel/trang sửa Rf, ERP, β, Kd, T  
- [ ] Đổi T → WACC đổi (hoặc nhãn “sẽ đổi”)  
- [ ] Có ít nhất 1 so sánh **DN vs ngành**  
- [ ] Có ít nhất 2 tài khoản NH trên donut  
- [ ] Covenant hiển thị actual vs ngưỡng  
- [ ] Không hard-code số Mỹ im lặng  

---

*Số mock trong file này là **minh họa**; SME cập nhật trước demo khách.*
