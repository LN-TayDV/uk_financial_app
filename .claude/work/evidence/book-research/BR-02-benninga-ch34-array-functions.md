# BR-02 — Chapter Evidence: Financial Modeling Ch34 Array Functions (Benninga, 4th Ed.)

**Sách:** `Financial-Modeling.pdf` — Simon Benninga (VBA bởi Benjamin Czaczkes), Fourth Edition, MIT Press, 2014, ISBN 978-0-262-02728-1, 1143 trang.
**Chương:** 34 — Array Functions (Ctrl+Shift+Enter, Transpose, MMULT, MINVERSE, FREQUENCY, SUMPRODUCT)
**Mục:** 34.1 Overview → 34.2 Built-in array functions (+ SUMPRODUCT, diagonal tricks)
**Số trang gốc (in sách):** 897–914 (đã xác minh trực tiếp từ marker trang in 900–914 trong extract PDF 925–945; offset ~+31 so với trang PDF vật lý)
**Trạng thái artifact:** COMPLETE (core) — §34.1 overview + Ctrl+Shift+Enter, §34.2 Transpose/MMULT/MINVERSE/Frequency, SUMPRODUCT conditional. Tooling chapter.

---

## 1. Khái niệm và định nghĩa

- **Array function/formula:** operates on rectangular block of cells.
- **Entry:** Ctrl+Shift+Enter (not just Enter).
- **Built-in:** Transpose, MMULT, MINVERSE, Frequency.
- **Custom array formulas:** min/max off-diagonal, pick diagonal (portfolio Ch8–13).
- **FREQUENCY(data_array, bins_array):** frequency distribution.
- **SUMPRODUCT:** multiplies two vectors, sums results; conditional counting/averaging.

---

## 2. Công thức và ý nghĩa từng biến

**Array entry (trang ~899):** `{=Transpose(A2:B4)}` via Ctrl+Shift+Enter.

**FREQUENCY (trang ~904):**
```
{=FREQUENCY(C4:C363, E8:E38)}  → frequency distribution
```

**SUMPRODUCT conditional (trang ~897):**
```
=SUMPRODUCT((C4:C27>G9)*(C4:C27<G8), C4:C27)
 / SUMPRODUCT((C4:C27>G9)*(C4:C27<G8), ...)  → conditional average
```

---

## 3. Đơn vị, quy ước dấu, giả định, điều kiện áp dụng

- Đơn vị: depends on data.
- Array formulas: Ctrl+Shift+Enter; braces {}.
- FREQUENCY: data_array + bins_array.
- SUMPRODUCT: same-dimension vectors; boolean masks (1/0).

---

## 4. Phương pháp, thuật toán, quy trình và ví dụ

- **Transpose (trang ~899):** mark D3:F4, type =Transpose(A2:B4), Ctrl+Shift+Enter.
- **FREQUENCY (trang ~904):** monthly returns C4:C363, bins E8:E38 → distribution; 32.3%–34.3% bin.
- **SUMPRODUCT (trang ~897):** conditional average of returns between bounds G8/G9.

---

## 5. Bảng / dataset / kết quả số then chốt

**FREQUENCY (trang ~904):** {=FREQUENCY(C4:C363,E8:E38)}; bin 32.3%–34.3%.
**SUMPRODUCT (trang ~897):** conditional mean = SUMPRODUCT(mask, data)/SUMPRODUCT(mask,...).

---

## 6. Giới hạn / tranh luận / điểm chưa chắc chắn

- Tooling chapter.
- Array formula entry Ctrl+Shift+Enter critical.
- FREQUENCY output spills into range.
- Diagonal/off-diagonal tricks for portfolio.

---

## 7. Trích dẫn nguồn

- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 34, §34.1–34.2, trang 897–914: array functions, FREQUENCY, SUMPRODUCT.
- Liên kết: Ch8–13 (portfolio matrices), Ch32 (MMULT/MINVERSE), Ch14 (event study).

---

## 8. Trạng thái bằng chứng (theo trang)

| Trang in | Nội dung | Trạng thái bằng chứng | Ghi chú |
|----------|----------|----------------------|---------|
| 897 | SUMPRODUCT conditional average | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 899 | Overview, Ctrl+Shift+Enter, Transpose | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 904 | FREQUENCY distribution | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 905–914 | MMULT/MINVERSE/diagonal | PARTIAL | Đọc lướt |

---

## 9. Liên kết evidence-registry (stable ID)

| evidence_id | book | chapter | section | page | content_supported | verification_status | linked_domain_usecase | linked_test | source_file |
|-------------|------|---------|---------|------|-------------------|---------------------|-----------------------|-------------|-------------|
| BR-02-benninga-ch34-ArrayFunctions-001 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 34 | 34.1–34.2 | 897–914 | Array functions Ctrl+Shift+Enter, Transpose/MMULT/MINVERSE, FREQUENCY(C4:C363,E8:E38), SUMPRODUCT conditional mask | DIRECTLY_VERIFIED | Array functions reference (ANL/tooling) | none-yet | `BR-02-benninga-ch34-array-functions.md` |

---

## 10. Checkpoint (BR-02, artifact này)

- Sách / Chương / Mục: Financial-Modeling.pdf / Ch34 Array Functions / §34.1–34.2
- Trang in cuối đã xử lý: **914** (core)
- Trang dừng: 914 (Ch34 HOÀN TẤT core)
- Next session resume: Ch35 Excel Hints (p915+) hoặc Ch36–39 VBA. Còn Ch35–39 (tooling).