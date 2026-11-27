# BR-02 — Chapter Evidence: Financial Modeling Ch31 Data Tables (Benninga, 4th Ed.)

**Sách:** `Financial-Modeling.pdf` — Simon Benninga (VBA bởi Benjamin Czaczkes), Fourth Edition, MIT Press, 2014, ISBN 978-0-262-02728-1, 1143 trang.
**Chương:** 31 — Data Tables (Excel sensitivity analysis tool, 1D & 2D)
**Mục:** 31.1 Overview → 31.6 Hiding Formula Cells (+ 31.5 aesthetic)
**Số trang gốc (in sách):** 823–837 (đã xác minh trực tiếp từ marker trang in 824–837 trong extract PDF 851–868; offset ~+31 so với trang PDF vật lý)
**Trạng thái artifact:** COMPLETE — §31.1 (overview), §31.2 (NPV/IRR example), §31.3 (1D data table), §31.4 (2D data table), §31.5/31.6 (hiding formula cells). Tooling chapter.

---

## 1. Khái niệm và định nghĩa

- **Data Table:** Excel sensitivity analysis tool; array function (dynamic recalc); 1-variable (1D) hoặc 2-variable (2D).
- **1D data table:** vary 1 parameter; formulas ở top row, variable ở first column; Data|What-if Analysis|Data Table → Column input cell (nếu variable ở cột trái) hoặc Row input cell.
- **2D data table:** vary 2 parameters; formula ở top-left corner; cả Row + Column input cells.
- **Basic example + sensitivity table:** 2-part structure.
- **NPV/IRR example:** CF1=234, g=10%, r=15%, initial cost 1150, 7 cash flows CFt=CFt−1·(1+g).
- **Hiding formula cells:** Format Cells → Number|Custom → Type = `;` (semicolon).

---

## 2. Công thức và ý nghĩa từng biến

**NPV (trang 823):**
```
NPV = −1150 + CF1/(1+r) + CF1(1+g)/(1+r)² + ... + CF1(1+g)⁶/(1+r)⁷
```

**IRR (trang 823):**
```
0 = −1150 + CF1/(1+i) + CF1(1+g)/(1+i)² + ... + CF1(1+g)⁶/(1+i)⁷
```

**1D table structure (trang 824–825):**
```
Top row: =B8 (NPV), =B9 (IRR)
First column: growth rate values (0, 5%, 10%, 15%)
Data Table: Column input cell = B2 (growth rate)
```

**2D table (trang 826):**
```
Top-left corner: =B8 (NPV)
Row input cell = B3 (discount rate); Column input cell = B2 (growth rate)
```

---

## 3. Đơn vị, quy ước dấu, giả định, điều kiện áp dụng

- Đơn vị: CF, NPV USD; g, r, IRR %.
- Data Table là array function → dynamic.
- 1D: variable ở cột trái → Column input cell; ở hàng trên → Row input cell.
- 2D: cả 2 input cells.
- Hide formula: custom number format `;`.

---

## 4. Phương pháp, thuật toán, quy trình và ví dụ

- **Example (trang 823):** CF1=234, g=10%, r=15%, cost 1150, 7 CFs; NPV=101.46, IRR=17.6%.
- **1D table (trang 824–825):** vary g=0/5%/10%/15%; NPV=−176.46/−47.82/101.46/274.35; IRR=9.71%/13.67%/17.60%/21.50%; Column input=B2.
- **2D table (trang 826):** vary g (0/5%/10%/15%) × r (7%/10%/12%); NPV grid 111.09/−10.79/−82.08 ... 770.34/558.25/435.41; Row input=B3, Column input=B2.
- **Hide formulas (§31.5/31.6, trang 827–837):** Format Cells → Custom → `;`.

---

## 5. Bảng / dataset / kết quả số then chốt

**Base (trang 823):** CF1=234, g=10%, r=15%, cost 1150 → NPV 101.46, IRR 17.6%.
**1D (trang 825):** g=0/5/10/15% → NPV −176.46/−47.82/101.46/274.35; IRR 9.71/13.67/17.60/21.50%.
**2D (trang 826):** g×r grid: 111.09/−10.79/−82.08; 297.62/150.74/65.13; 515.79/339.09/236.44; 770.34/558.25/435.41.

---

## 6. Giới hạn / tranh luận / điểm chưa chắc chắn

- Tooling chapter; không phải financial theory.
- Data Table array function; recalc cost với large tables.
- Hide formula cosmetic.
- 2D grid limited to 2 variables.

---

## 7. Trích dẫn nguồn

- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 31, §31.1–31.6, trang 823–837: Data Tables 1D/2D.
- Liên kết: Ch27 (Data Table sensitivity), Ch30 (MC runs), Ch25 (π simulation).

---

## 8. Trạng thái bằng chứng (theo trang)

| Trang in | Nội dung | Trạng thái bằng chứng | Ghi chú |
|----------|----------|----------------------|---------|
| 823 | Overview, NPV/IRR example CF1=234 g=10% r=15% | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 824–825 | 1D table, Column input B2, NPV/IRR grid | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 826 | 2D table, Row B3 + Column B2, NPV grid | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 827–837 | §31.5/31.6 hiding formula cells | DIRECTLY_VERIFIED | Đọc trực tiếp |

---

## 9. Liên kết evidence-registry (stable ID)

| evidence_id | book | chapter | section | page | content_supported | verification_status | linked_domain_usecase | linked_test | source_file |
|-------------|------|---------|---------|------|-------------------|---------------------|-----------------------|-------------|-------------|
| BR-02-benninga-ch31-DataTables-001 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 31 | 31.1–31.6 | 823–837 | Data Tables 1D/2D array function, NPV/IRR example CF1=234 g=10% r=15% NPV 101.46 IRR 17.6%, 1D Column input B2, 2D Row B3+Column B2, hide formula `;` | DIRECTLY_VERIFIED | Sensitivity analysis (ANL/tooling) | none-yet | `BR-02-benninga-ch31-data-tables.md` |

---

## 10. Checkpoint (BR-02, artifact này)

- Sách / Chương / Mục: Financial-Modeling.pdf / Ch31 Data Tables / §31.1–31.6
- Trang in cuối đã xử lý: **837**
- Trang dừng: 837 (Ch31 HOÀN TẤT)
- Next session resume: Ch32 Matrices (p839+) hoặc Ch33 Excel Functions. Còn Ch32–39 (tooling).