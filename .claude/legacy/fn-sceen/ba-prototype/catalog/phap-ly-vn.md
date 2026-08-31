# Catalog — Gói pháp lý Việt Nam (Decision Analytics)

> Căn cứ cần hiện trên sản phẩm **phân tích** — không phải tuân thủ sổ KT đầy đủ.

---

## 1. Đọc BCTC đúng chế độ

| Văn bản | Trên UI | Màn |
|---------|---------|-----|
| TT 133 / 200 / 99 | Chọn thông tư | SET-SYS-01 |
| VAS / mẫu B01–B03 | Import & hiển thị | MAIN-DATA-01, CF-03 |

---

## 2. Thuế trong mô hình (không tờ khai)

| Văn bản | UI |
|---------|-----|
| Luật TNDN | `ThueSuatTNDN` → WACC |
| TT 219 VAT | Tham chiếu meta (không EXP/HĐĐT) |
| TT 78 HĐĐT | **Out** sản phẩm này |

---

## 3. Thanh khoản & nợ (insight)

| Văn bản | UI |
|---------|-----|
| TT 47 NHNN | Feed/import sao kê (stub) |
| TT 202/2014 | Hạn mức / aging APAR (không nhắc nợ ops) |
| NĐ 05/2019 | Phân quyền xem phân tích |

---

## 4. Kỳ phân tích

Badge kỳ trên SYS-05 = **kỳ số liệu phân tích** (có/ thiếu / stale BCTC) — không khóa bút toán trong app.

---

## 5. Định dạng VN

`dd/MM/yyyy` · `###.### ₫` · thuật ngữ VN — [`00-nguyen-tac-chung.md`](../../financial-screens/00-nguyen-tac-chung.md)

---

## 6. Checklist

- [ ] Chọn TT  
- [ ] TNDN cho WACC  
- [ ] Vai trò CFO/GD/KTT  
- [ ] Stale dữ liệu  
- [ ] Copy tiếng Việt  

---

*Không thay thế tư vấn pháp lý.*
