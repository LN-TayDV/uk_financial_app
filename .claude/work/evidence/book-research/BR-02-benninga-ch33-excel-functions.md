# BR-02 — Chapter Evidence: Financial Modeling Ch33 Excel Functions (Benninga, 4th Ed.)

**Sách:** `Financial-Modeling.pdf` — Simon Benninga (VBA bởi Benjamin Czaczkes), Fourth Edition, MIT Press, 2014, ISBN 978-0-262-02728-1, 1143 trang.
**Chương:** 33 — Excel Functions (financial, date, statistical, conditional; XIRR/XNPV)
**Mục:** 33.1 Overview → 33.4 XIRR/XNPV (+ 33.3 Datedif; conditional/lookup đọc lướt)
**Số trang gốc (in sách):** 855–874 (đã xác minh trực tiếp từ marker trang in 856–874 trong extract PDF 883–905; offset ~+31 so với trang PDF vật lý)
**Trạng thái artifact:** COMPLETE (core) — §33.1 overview, §33.2 NPV (Excel vs finance bug) + IRR (multiple, guess), §33.3 Datedif, §33.4 XIRR/XNPV. Conditional/Lookup/Offset đọc lướt. Tooling chapter.

---

## 1. Khái niệm và định nghĩa

- **Excel NPV:** assumes first cash flow after 1 period; standard finance NPV = `NPV(r,{C1..Cn}) + C0`.
- **NPV bug:** differentiates blank cells vs zeros.
- **IRR:** `IRR(cash flows, guess)`; multiple IRRs → guess matters.
- **DATEDIF:** difference between 2 dates ("y"/"m"/"d"/"md"/"ym"/"yd").
- **XIRR/XNPV:** unevenly spaced cash flows; XIRR = annualized IRR via daily rate.
- **Functions surveyed:** Financial (NPV, IRR, PV, PMT, XIRR, XNPV), Date (Now, Today, Date, Weekday, Month, Datedif), Statistical (Average, Var, Varp, Stdev, Stdevp, Correl, Covar), Regression (Slope, Intercept, Rsq, Linest), Conditional (If, VLookup, HLookup), Large/Rank/Percentile, Count/CountA/CountIf, Offset.

---

## 2. Công thức và ý nghĩa từng biến

**Excel NPV (trang 855–856):**
```
Finance NPV = C0 + Σ_{t=1}^n Ct/(1+r)^t
Excel NPV(r, {C1..Cn}) assumes first CF after 1 period
→ standard = NPV(r,{C1..Cn}) + C0
```

**IRR (trang 857):** `IRR(cash flows, guess)`; guess optional.

**DATEDIF (trang 869):**
```
=DATEDIF(B2,B3,"y")  → years
=DATEDIF(B2,B3,"m")  → months
=DATEDIF(B2,B3,"d")  → days
```

**XIRR (trang 870):** `=XIRR(B3:B14, A3:A14)` → annualized IRR, daily-rate discounting.

---

## 3. Đơn vị, quy ước dấu, giả định, điều kiện áp dụng

- Đơn vị: r, IRR %; CF currency; dates.
- Excel NPV offset by 1 period vs finance NPV.
- IRR multiple roots → guess-dependent.
- XIRR for uneven spacing.
- DATEDIF unit codes y/m/d/md/ym/yd.

---

## 4. Phương pháp, thuật toán, quy trình và ví dụ

- **NPV (trang 856):** r=10%, CF [-100,35,33,34,25,16] → PV future 111.65, NPV=−100+111.65=11.65; =NPV(B2,B6:B10)=111.65; =B5+NPV=11.65.
- **NPV bug (trang 856):** B5:B7 → 65.75 (blank vs zero).
- **IRR (trang 858):** CF → =IRR(B3:B8)=15.00%.
- **Multiple IRR (trang 860):** =IRR(...,0)=1.86%, =IRR(...,2)=135.99%.
- **DATEDIF (trang 869):** 65y/789m/24029d.
- **XIRR (trang 870):** =XIRR=21.97%, daily-rate.

---

## 5. Bảng / dataset / kết quả số then chốt

**NPV (trang 856):** r=10%, CF [-100,35,33,34,25,16] → NPV 11.65, PV future 111.65.
**IRR (trang 858):** 15.00%.
**Multiple IRR (trang 860):** 1.86% & 135.99%.
**DATEDIF (trang 869):** 65y/789m/24029d/12/9/287.
**XIRR (trang 870):** 21.97%.

---

## 6. Giới hạn / tranh luận / điểm chưa chắc chắn

- Tooling chapter; survey of functions.
- Excel NPV ≠ finance NPV (offset); blank vs zero bug.
- Multiple IRR → guess matters.
- VLOOKUP/HLOOKUP/CountIf/Offset/If đọc lướt (later pages).

---

## 7. Trích dẫn nguồn

- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 33, §33.1–33.4, trang 855–874: Excel functions, NPV/IRR, Datedif, XIRR/XNPV.
- Liên kết: Ch1–2 (NPV/IRR), Ch14 (event study), Ch34 (array functions).

---

## 8. Trạng thái bằng chứng (theo trang)

| Trang in | Nội dung | Trạng thái bằng chứng | Ghi chú |
|----------|----------|----------------------|---------|
| 855–856 | Overview, Excel NPV vs finance, blank/zero bug | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 857–860 | IRR, multiple IRRs guess | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 869 | DATEDIF | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 870 | XIRR/XNPV 21.97% | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 861–868, 871–874 | Statistical/conditional/lookup | PARTIAL | Đọc lướt |

---

## 9. Liên kết evidence-registry (stable ID)

| evidence_id | book | chapter | section | page | content_supported | verification_status | linked_domain_usecase | linked_test | source_file |
|-------------|------|---------|---------|------|-------------------|---------------------|-----------------------|-------------|-------------|
| BR-02-benninga-ch33-ExcelFunctions-001 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 33 | 33.1–33.4 | 855–874 | Excel NPV≠finance (offset, +C0), blank/zero bug, IRR multiple guess 1.86%/135.99%, DATEDIF 65y/789m/24029d, XIRR 21.97% daily-rate | DIRECTLY_VERIFIED | Excel functions reference (ANL/tooling) | none-yet | `BR-02-benninga-ch33-excel-functions.md` |

---

## 10. Checkpoint (BR-02, artifact này)

- Sách / Chương / Mục: Financial-Modeling.pdf / Ch33 Excel Functions / §33.1–33.4
- Trang in cuối đã xử lý: **874** (core; §lookup đọc lướt)
- Trang dừng: 874 (Ch33 HOÀN TẤT core)
- Next session resume: Ch34 Array Functions (p875+). Còn Ch34–39 (tooling).