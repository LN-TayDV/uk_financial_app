# Module prototype — FORM Thư viện Công thức

| | |
|--|--|
| **Đặc tả UI** | [`../../financial-screens/06-phan-he-cong-thuc.md`](../../financial-screens/06-phan-he-cong-thuc.md) |
| **Sprint** | P9 |
| **Engine** | `FormulaCatalog` #1–510 · demo `finance-formulas` |

---

## 1. Mục tiêu prototype

1. Duyệt catalog theo **5 phase** tiếng Việt.  
2. Mở 1 CT → biểu thức + mô tả VN + param form.  
3. **Tính** ra OUT (mock hoặc REST evaluate thật).  
4. Chứng minh KPI màn khác **trỏ về #CT** (deep-link ví dụ #17, #88, #62).

---

## 2. Màn hình

| Mã | Prototype |
|----|-----------|
| MAIN-FORM-01 | Catalog + search + filter phase |
| MAIN-FORM-02 | Soạn thảo *(có thể stub: chỉ xem version)* |
| SET-FORM-01 | Biến hệ thống map BCTC/Market |
| SET-FORM-02 | Sandbox test 1 CT |

---

## 3. MAIN-FORM-01

### Tabs phase

| Tab | Range |
|-----|-------|
| Báo cáo & Ross cơ bản | #1–70 |
| Rủi ro, vốn & thuế | #71–205 |
| Danh mục & định giá | #206–405 |
| Tài chính học thuật | #406–455 |
| Cơ cấu vốn & kịch bản | #456–510 |

### Grid

`# | Tên VN | Nhóm | Trạng thái | Phiên bản | [Xem][Tính]`

Ưu tiên seed sẵn các CT: **#4, #10, #17, #19, #30, #62, #88, #236**.

### Panel chi tiết

- Biểu thức (LaTeX/text)  
- Mô tả nghiệp vụ VN  
- Badge nguồn: BCTC / TT / GĐ / …  
- `formula_ref` dùng ở màn nào (APAR-01, CFO-03…)  

---

## 4. Evaluate

### Cách A — Mock (ổn định demo)

JSON kết quả cố định theo bộ param mẫu.

### Cách B — Engine thật

Gọi API evaluate đã có trong monorepo (demo `finance-formulas`).  
Prototype ghi rõ môi trường & giới hạn.

---

## 5. SET-FORM-01 — Biến

Bảng map:

| Biến | Nguồn | Ví dụ |
|------|-------|--------|
| `EBIT` | bctc | |
| `Rf` | market | SET-CFO-01 |
| `taxRate` | assumption/SYS-02 | 0,20 |
| `cashFlows[]` | flow_array | dự án |

---

## 6. Liên kết prototype khác

Trên APAR/CFO: nút “Công thức #17” → FORM-01 focus đúng dòng.

---

## 7. Checklist

- [ ] 5 tab phase  
- [ ] Tìm theo # hoặc tên VN  
- [ ] ≥8 CT lõi có [Tính] chạy được  
- [ ] Badge taxonomy nguồn  
- [ ] Deep-link từ 1 màn vận hành  

---

## 8. Script demo

1. Search “DSO” → #17 → Tính  
2. Search “WACC” → #88 → chỉ param từ SET-CFO  
3. Từ CFO-03 bấm tooltip #62 → nhảy FORM  

---

## 9. BA Notes

```
Evaluate mode: mock | api
CT seeded:
Variable map:
Gaps:
```

---

## 10. Tham chiếu code

- `uk.fn/.../FormulaCatalog.java`  
- `uk.com/.../pages/finance-formulas/`  
- [../catalog/formulas-map.md](../catalog/formulas-map.md)  
