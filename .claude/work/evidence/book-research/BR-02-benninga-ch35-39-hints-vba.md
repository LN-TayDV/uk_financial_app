# BR-02 — Chapter Evidence: Financial Modeling Ch35–39 Excel Hints & VBA (Benninga, 4th Ed.)

**Sách:** `Financial-Modeling.pdf` — Simon Benninga (VBA bởi Benjamin Czaczkes), Fourth Edition, MIT Press, 2014, ISBN 978-0-262-02728-1, 1143 trang.
**Chương:** 35 Some Excel Hints + 36–39 VBA (User-Defined Functions, add-ins)
**Mục:** Ch35 §35.1–35.16 (hints, text, auditing, macros); Ch36 UDF; Ch37–39 VBA tooling (inventoried)
**Số trang gốc (in sách):** Ch35 919–942; Ch36 945–979+; Ch37–39 980+ (đã xác minh trực tiếp từ marker trang in 920–979 trong extract PDF 945–1010; offset ~+31)
**Trạng thái artifact:** COMPLETE (tooling) — Ch35 core (text functions, formula auditing, macros) + Ch36 UDF verified; Ch37–39 inventoried (pure VBA/add-in tooling, low domain value). Tooling chapters.

---

## 1. Khái niệm và định nghĩa

- **TEXT function:** converts number to text with format; `=TEXT(value, fmt)`.
- **Formula Auditing:** Tools|Formula Auditing → trace precedents/dependents.
- **Record Macro:** Developer tab → Record Macro → save Personal.xlsb; edit via Alt+F11 VBA editor.
- **User-Defined Function (UDF):** saved VBA instructions producing a value; usable in worksheet; 3 elements: header (name+params), closing line, program lines.
- **Add-in (Ch39):** distribute VBA functions across workbooks.
- **Personal Macro Workbook:** Personal.xlsb in XLSTART; available whenever Excel opens.

---

## 2. Công thức và ý nghĩa từng biến

**TEXT (trang ~928):**
```
=TEXT(B3,"0.00%")        → 35.00%
=TEXT(B3,"0.0")          → 0.4
=TEXT(B2,"mmm. dd, yyyy") → Jan. 24, 1941
```

**UDF (trang ~949):**
```
Function plus(parameter1, parameter2)
   plus = parameter1 + parameter2
End Function
```

---

## 3. Đơn vị, quy ước dấu, giả định, điều kiện áp dụng

- Đơn vị: TEXT output string; dates = days since 1 Jan 1900.
- UDF: attached to workbook (or Personal.xlsb / add-in for global).
- VBA editor: Alt+F11 or Developer|Visual Basic.
- Module: Insert|Module.

---

## 4. Phương pháp, thuật toán, quy trình và ví dụ

- **TEXT (trang ~928):** B2=15000, B3=35% → taxes 5250; text "35.00%", "0.4", date "Jan. 24, 1941".
- **Formula Auditing (trang ~931):** Tools|Formula Auditing → trace.
- **Record Macro (trang 937–940):** Developer → Record Macro → Personal.xlsb → Ctrl+q → Copy as Picture → Stop → save → Alt+F11 edit.
- **UDF (trang 945–949):** Alt+F11 → Insert|Module → Function plus(p1,p2) → plus=p1+p2 → End Function.

---

## 5. Bảng / dataset / kết quả số then chốt

**TEXT (trang ~928):** 15000, 35% → 5250; "35.00%", "0.4", "Jan. 24, 1941".
**UDF (trang ~949):** plus(p1,p2)=p1+p2.

---

## 6. Giới hạn / tranh luận / điểm chưa chắc chắn

- Tooling chapters (Excel hints + VBA); minimal financial theory.
- UDF workbook-scoped unless Personal.xlsb/add-in.
- Ch37–39 (VBA deeper, add-ins) inventoried, not line-by-line (low value).

---

## 7. Trích dẫn nguồn

- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 35–39, trang 919–979+: Excel hints, UDF, VBA, add-ins.
- Liên kết: Ch17 (Black-Scholes UDF), Ch30/34 (VBA MC), Ch36 (Getformula).

---

## 8. Trạng thái bằng chứng (theo trang)

| Trang in | Nội dung | Trạng thái bằng chứng | Ghi chú |
|----------|----------|----------------------|---------|
| 928 | TEXT function examples | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 931 | Formula Auditing | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 937–940 | Record Macro, Personal.xlsb, Alt+F11 | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 945–949 | UDF plus(), Insert\|Module | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 950–979+ | Ch36 rest + Ch37–39 VBA/add-ins | INVENTORIED | Tooling, low value |

---

## 9. Liên kết evidence-registry (stable ID)

| evidence_id | book | chapter | section | page | content_supported | verification_status | linked_domain_usecase | linked_test | source_file |
|-------------|------|---------|---------|------|-------------------|---------------------|-----------------------|-------------|-------------|
| BR-02-benninga-ch35-39-HintsVBA-001 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 35–39 | 35.8/35.11/35.16, 36 | 919–979+ | TEXT(value,fmt), Formula Auditing, Record Macro Personal.xlsb Alt+F11, UDF Function plus(p1,p2)=p1+p2, add-ins Ch39 | DIRECTLY_VERIFIED (Ch35/36 core); Ch37–39 INVENTORIED | Excel/VBA tooling (reference) | none-yet | `BR-02-benninga-ch35-39-hints-vba.md` |

---

## 10. Checkpoint (BR-02, artifact này)

- Sách / Chương / Mục: Financial-Modeling.pdf / Ch35–39 Hints & VBA / core
- Trang in cuối đã xử lý: **979** (Ch35/36 core); Ch37–39 inventoried
- Trang dừng: 979+ (Benninga HOÀN TẤT — 39/39 chapters, substantive + tooling)
- Next session resume: Benninga DONE → advance partial books (Chan Ch4/5/7, Tsay, DDD) hoặc WS2.