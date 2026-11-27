# BR-02 — Chapter Evidence: Financial Modeling Ch32 Matrices (Benninga, 4th Ed.)

**Sách:** `Financial-Modeling.pdf` — Simon Benninga (VBA bởi Benjamin Czaczkes), Fourth Edition, MIT Press, 2014, ISBN 978-0-262-02728-1, 1143 trang.
**Chương:** 32 — Matrices (matrix operations, MMULT, MINVERSE, transpose)
**Mục:** 32.1 Overview → 32.3 Matrix Inverses (+ operations)
**Số trang gốc (in sách):** 839–853 (đã xác minh trực tiếp từ marker trang in 840–853 trong extract PDF 867–885; offset ~+31 so với trang PDF vật lý)
**Trạng thái artifact:** COMPLETE — §32.1 (matrix def, symmetric), §32.2 (scalar mult, addition, transpose, multiplication MMULT), §32.3 (inverse MINVERSE, identity). Tooling/math foundation chapter.

---

## 1. Khái niệm và định nghĩa

- **Matrix:** rectangular array of numbers; row vector (1 row), column vector (1 col), square matrix (rows=cols).
- **Symmetric:** bij = bji (varcov matrices Ch8–13).
- **Operations:** scalar mult, addition (same dims), transpose, multiplication.
- **Transpose (TRANSPOSE):** ET; array function.
- **Matrix multiplication (MMULT):** AB ≠ BA (non-commutative); cols(A)=rows(B) required.
- **Identity matrix I:** off-diagonal 0, diagonal 1; IA=A, AI=A.
- **Inverse (MINVERSE):** A⁻¹ if A⁻¹A=AA⁻¹=I; square matrix only.

---

## 2. Công thức và ý nghĩa từng biến

**Scalar mult (trang ~840):** `cA = [c·aij]`.

**Addition (trang ~841):** `A + B = [aij + bij]` (same dims).

**Transpose (trang ~842):** `{=TRANSPOSE(A3:D5)}` → ET.

**Multiplication (trang ~843):**
```
AB: cols(A) = rows(B);  {=MMULT(A3:B4, D3:F4)}
AB ≠ BA (non-commutative); BA may be undefined
```

**Identity (trang 843):** `IA = A`, `AI = A`.

**Inverse (trang 843–844):**
```
A⁻¹A = AA⁻¹ = I;  {=MINVERSE(A3:D6)}
Verify: {=MMULT(A, A⁻¹)} ≈ I
```

---

## 3. Đơn vị, quy ước dấu, giả định, điều kiện áp dụng

- Đơn vị: entries dimensionless (numbers).
- Addition: same rows×cols.
- Multiplication: cols(first)=rows(second); non-commutative.
- Inverse: square matrix only; non-singular (det≠0).
- Array functions: MMULT, MINVERSE, TRANSPOSE (Ctrl+Shift+Enter).

---

## 4. Phương pháp, thuật toán, quy trình và ví dụ

- **Scalar (trang ~840):** B=[[13,−8,−3],[−8,10,−1],[−3,−1,11]], scalar 6 → 6B.
- **Addition (trang ~841):** A+B entry-wise.
- **Transpose (trang ~842):** TRANSPOSE(A3:D5).
- **Multiplication (trang ~843):** A(2×2)·B(2×3) → AB(2×3); {=MMULT}; BA undefined/#VALUE!.
- **Inverse (trang 843–844):** A(4×4) → MINVERSE; verify A·A⁻¹≈I (1.07E-15 off-diagonal ≈ 0).

---

## 5. Bảng / dataset / kết quả số then chốt

**Scalar (trang ~840):** 6·[[13,−8,−3],[−8,10,−1],[−3,−1,11]] = [[78,−48,−18],...].
**Multiplication (trang ~843):** {=MMULT(A3:B4,D3:F4)}=-52; BA=#VALUE!.
**Inverse (trang 844):** A⁻¹ first row [−0.0217,0.0000,0.0652,−0.0217]...; verify A·A⁻¹≈I.

---

## 6. Giới hạn / tranh luận / điểm chưa chắc chắn

- Tooling/math foundation; không phải financial theory.
- MMULT non-commutative; dimension mismatch → #VALUE!.
- MINVERSE square non-singular only.
- Phần §32.4+ (linear systems, determinant?) đọc tiêu đề.

---

## 7. Trích dẫn nguồn

- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 32, §32.1–32.3, trang 839–853: matrix operations, MMULT, MINVERSE.
- Liên kết: Ch8–13 (varcov matrices), Ch9 (S⁻¹ efficient portfolios), Ch24 (Cholesky).

---

## 8. Trạng thái bằng chứng (theo trang)

| Trang in | Nội dung | Trạng thái bằng chứng | Ghi chú |
|----------|----------|----------------------|---------|
| 839–840 | Matrix def, symmetric, scalar mult | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 841 | Addition | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 842 | Transpose TRANSPOSE | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 843 | Multiplication MMULT, non-commutative, identity | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 843–844 | Inverse MINVERSE, verify A·A⁻¹≈I | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 845–853 | §32.4+ linear systems | PARTIAL | Đọc lướt |

---

## 9. Liên kết evidence-registry (stable ID)

| evidence_id | book | chapter | section | page | content_supported | verification_status | linked_domain_usecase | linked_test | source_file |
|-------------|------|---------|---------|------|-------------------|---------------------|-----------------------|-------------|-------------|
| BR-02-benninga-ch32-Matrices-001 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 32 | 32.1–32.3 | 839–853 | Matrix def/symmetric, scalar/addition/transpose, MMULT AB≠BA cols=rows, identity IA=A, MINVERSE A⁻¹A=I verify ≈I | DIRECTLY_VERIFIED | Matrix ops foundation (ANL/tooling) | none-yet | `BR-02-benninga-ch32-matrices.md` |

---

## 10. Checkpoint (BR-02, artifact này)

- Sách / Chương / Mục: Financial-Modeling.pdf / Ch32 Matrices / §32.1–32.3
- Trang in cuối đã xử lý: **853** (lõi chương; §32.4+ đọc lướt)
- Trang dừng: 853 (Ch32 HOÀN TẤT)
- Next session resume: Ch33 Excel Functions (p855+) hoặc Ch34 Array Functions. Còn Ch33–39 (tooling).