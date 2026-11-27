# BR-02 — Chapter Evidence: Financial Modeling Ch11 Estimating Betas and the Security Market Line (Benninga, 4th Ed.)

**Sách:** `Financial-Modeling.pdf` — Simon Benninga (VBA bởi Benjamin Czaczkes), Fourth Edition, MIT Press, 2014, ISBN 978-0-262-02728-1, 1143 trang.
**Chương:** 11 — Estimating Betas and the Security Market Line
**Mục:** 11.1 Overview → 11.4 The Non-Efficiency of the "Market Portfolio" (phần đầu)
**Số trang gốc (in sách):** 273–281 (đã xác minh trực tiếp từ nội dung trang in)
**Trang PDF vật lý tương ứng:** ~304–312 (offset ~+31 so với trang in, chỉ dùng để mở file, KHÔNG trích dẫn)
**Trạng thái artifact:** PARTIAL-COMPLETE — §11.1–11.3 (trang in 273–281) đã trích xuất DIRECTLY_VERIFIED; §11.4 (non-efficiency) mới đọc phần đầu.

---

## 1. Khái niệm và định nghĩa

- **CAPM (Capital Asset Pricing Model):** một trong hai đổi mới lý thuyết tài chính ảnh hưởng nhất nửa sau TK20; tích hợp quyết định danh mục với lý thuyết hữu dụng và hành vi thống kê giá tài sản.
- **Capital Market Line (CML):** mô tả danh mục tối ưu cá nhân cho nhà đầu tư quan tâm mean-variance; `E(rp) = rf + σp[E(rx)−rf]`.
- **Security Market Line (SML):** mô tả quan hệ rủi ro–lợi tức cho từng tài sản riêng lẻ.
  - Case 1 (có risk-free): `E(ri) = rf + βi[E(rM)−rf]`.
  - Case 2 (không risk-free, Black 1972 zero-beta): `E(ri) = E(rz) + [Cov(ri,ry)/σy²][E(ry)−E(rz)]`.
- **Beta (βi):** `βi = Cov(ri, rM)/σM²` — độ nhạy của tài sản với market portfolio M (value-weighted toàn bộ tài sản rủi ro).
- **First-pass regression:** hồi quy `rit = αi + βi·rSP,t` để ước lượng beta từng tài sản (dùng SLOPE/INTERCEPT/RSQ).
- **Second-pass regression:** hồi quy lợi tức trung bình theo beta `ri = γ0 + γ1·βi`; nếu CAPM đúng → chính là SML.
- **Market surrogate:** "true" market portfolio lý thuyết chứa mọi tài sản rủi ro theo giá trị; bất khả tính → dùng proxy (S&P 500).

---

## 2. Công thức và ý nghĩa từng biến

**SML — Case 1 (có risk-free, trang 274):**
```
E(ri) = rf + [Cov(ri, rM)/σM²]·[E(rM) − rf]
βi = Cov(ri, rM)/σM²
```

**SML — Case 2 (không risk-free, Black zero-beta, trang 274):**
```
E(ri) = E(rz) + [Cov(ri, ry)/σy²]·[E(ry) − E(rz)]
```
- `y`: danh mục hiệu quả bất kỳ; `z`: danh mục zero-beta (covariance 0 với y).

**Individual optimization (có risk-free, trang 273):**
```
x = S⁻¹[E(r) − rf·1] / (1ᵀ S⁻¹[E(r) − rf·1])
```
- `S`: ma trận var-cov lợi tức tài sản rủi ro; `E(r)`: vector lợi tức kỳ vọng.

**First-pass regression (trang 277–278):**
```
rit = αi + βi·rSP,t
```
- Excel: `=SLOPE(C9:C68,$B$9:$B$68)` (β), `=INTERCEPT(...)` (α), `=RSQ(...)` (R²).

**Second-pass regression (trang 278):**
```
E(Ri) = α + βi·Π + εi
Case 1: α = rf,            Π = E(rM) − rf
Case 2: α = E(rz),         Π = E(ry) − E(rz)
```
- Excel: `=INTERCEPT(B3:B32,C3:C32)` (γ0), `=SLOPE(B3:B32,C3:C32)` (γ1), `=RSQ(...)` (R²).

---

## 3. Đơn vị, quy ước dấu, giả định, điều kiện áp dụng

- Đơn vị: lợi tức hàng tháng (monthly return); beta không đơn vị; R² 0–1.
- Giả định CAPM: nhà đầu tư mean-variance, đồng thuận về S và E(r), không short-sale restriction, có/không risk-free.
- Case 1 vs Case 2 phân biệt theo tồn tại risk-free asset (liên quan investment horizon).
- Market portfolio phải là value-weighted toàn bộ tài sản rủi ro; thực tế dùng surrogate (S&P 500).
- Test dùng 30 cổ phiếu DJ30 + S&P 500, dữ liệu 60 tháng (Jul 2001–Jul 2006).
- annualized return = monthly × 12.

---

## 4. Phương pháp, thuật toán, quy trình và ví dụ

- **Test SML (trang 276–277):** (1) chọn market proxy M = S&P 500; (2) first-pass regression từng tài sản → beta; (3) second-pass regression mean return theo beta.
- **First-pass (trang 277–278):** 30 cổ phiếu DJ30; ví dụ beta: AA=1.9028, AXP=1.3784, CAT=1.3903, MSFT=0.1687...; check S&P 500: αSP=0, βSP=1, R²=1.
- **Second-pass (trang 278–279):** γ0=0.0036 (`=INTERCEPT`), γ1=−0.0020 (`=SLOPE`), R²=0.0238 (`=RSQ`); t-stat intercept=1.2381, slope=−0.8254 → không khác 0 → **test SML THẤT BẠI**; CAPM có giá trị prescriptive nhưng không mô tả dữ liệu.
- **Why bad (trang 279–280):** short-sale restrictions, heterogeneous expectations, CAPM chỉ đúng cho portfolio không phải single asset, tập tài sản quá nhỏ, market portfolio không hiệu quả, market returns âm trung bình.
- **Did we learn (trang 280–281, §11.3):** first-pass R² trung bình 0.3510 (S&P 500 mô tả ~35% biến động DJ30, avg beta 1.12); loại 7 cổ phiếu R² thấp nhất → ~43%; t-stat slope lớn (9.49, 5.61, 11.78...) → first-pass có ý nghĩa, second-pass không.

---

## 5. Bảng, biểu đồ hoặc kết quả thực nghiệm có liên quan

- Trang 277: bảng "PRICE DATA FOR THE DOW-JONES INDUSTRIAL STOCKS AND THE S&P 500" (Jul 2001–Jul 2006).
- Trang 278: bảng "THE SECOND-PASS REGRESSION" (30 cổ phiếu: avg monthly return, Beta, Alpha).
- Trang 278: kết quả second-pass (Intercept 0.0036, Slope −0.0020, R² 0.0238, t-stat 1.2381/−0.8254).
- Trang 281: bảng "OUR SML EXERCISE: WHAT DID WE LEARN?" (avg alpha 0.06%, avg beta 1.12, avg R² 0.3510, best R² 0.4272); biểu đồ "Beta and R2 for Each Stock as Regressed on SP500".

---

## 6. Giới hạn, trường hợp không áp dụng và rủi ro diễn giải sai

- Test SML thất bại (R²=0.0238, t không significant) → CAPM không mô tả dữ liệu; không kết luận beta vô dụng.
- CAPM giả định mạnh (no short-sale, homogeneous expectations, mean-variance) → thực tế vi phạm.
- Market proxy (S&P 500) ≠ true market portfolio → sai lệch; Roll (1978) ambiguity.
- Second-pass regression nhạy với market returns âm (period Jul 2001–2006 S&P 500 avg −0.10%/month).
- First-pass R² cao (0.35) nhưng second-pass thấp → beta đo được nhưng không giải thích cross-section returns.

---

## 7. Trích dẫn chính xác (tác giả, sách, phiên bản, chapter/mục, số trang)

- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 11 "Estimating Betas and the Security Market Line", §11.1, trang 273–276: CAPM, CML, SML (Case 1 có risk-free `E(ri)=rf+βi[E(rM)−rf]`, Case 2 zero-beta Black 1972); beta `βi=Cov(ri,rM)/σM²`; CAPM prescriptive vs descriptive.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 11, §11.2, trang 276–278: test SML (market proxy S&P 500, first-pass `rit=αi+βi·rSP,t` với SLOPE/INTERCEPT/RSQ, second-pass `ri=γ0+γ1βi`); ví dụ DJ30.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 11, §11.2, trang 278–279: second-pass kết quả γ0=0.0036, γ1=−0.0020, R²=0.0238, t-stat 1.2381/−0.8254 → test thất bại; "CAPM may have prescriptive validity, but it does not describe our data".
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 11, §11.2–11.3, trang 279–281: why results bad (short-sale, heterogeneous, small set, market not efficient, negative returns); first-pass avg R²=0.3510, avg beta 1.12, best R² 0.4272; t-stat slope lớn.

---

## 8. Trạng thái bằng chứng (theo trang)

| Trang in | Nội dung | Trạng thái bằng chứng | Ghi chú |
|----------|----------|----------------------|---------|
| 273–276 | CAPM, CML, SML (Case 1/2), beta | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 276–278 | Test SML, first-pass regression | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 278–279 | Second-pass regression, SML test thất bại | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 279–281 | Why bad, did we learn (first-pass R²) | DIRECTLY_VERIFIED | Đọc trực tiếp |

---

## 9. Liên kết evidence-registry (stable ID)

| evidence_id | book | chapter | section | page | content_supported | verification_status | linked_domain_usecase | linked_test | source_file |
|-------------|------|---------|---------|------|-------------------|---------------------|-----------------------|-------------|-------------|
| BR-02-benninga-ch11-SML-001 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 11 | 11.1 | 273–276 | CAPM, CML, SML Case 1/2 (Black zero-beta), beta=Cov(ri,rM)/σM², prescriptive vs descriptive | DIRECTLY_VERIFIED | CAPM/SML (PFL/ANL) | none-yet | `BR-02-benninga-ch11-beta-sml.md` |
| BR-02-benninga-ch11-Test-002 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 11 | 11.2 | 276–279 | First-pass rit=αi+βi·rSP,t (SLOPE/INTERCEPT/RSQ), second-pass γ0=0.0036 γ1=−0.0020 R²=0.0238 → SML test thất bại | DIRECTLY_VERIFIED | Beta estimation / SML test (PFL/ANL) | none-yet | `BR-02-benninga-ch11-beta-sml.md` |
| BR-02-benninga-ch11-Learn-003 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 11 | 11.2–11.3 | 279–281 | Why results bad (short-sale, heterogeneous, small set, negative mkt returns); first-pass avg R²=0.3510, avg beta 1.12 | DIRECTLY_VERIFIED | CAPM limitations (ANL/PFL) | none-yet | `BR-02-benninga-ch11-beta-sml.md` |

---

## 10. Checkpoint (BR-02, artifact này)

- Sách / Chương / Mục: Financial-Modeling.pdf / Ch11 Estimating Betas & SML / §11.1–11.3 (+ đầu 11.4)
- Trang in cuối đã xử lý: **281**
- Trang dừng: 281 (§11.4 non-efficiency mới đọc đầu; Ch12 short-sale restrictions p248+ chưa đọc)
- Next session resume: Ch11 §11.4 non-efficiency (p281+) hoặc Ch12 (short-sale) hoặc Ch7 Leasing (p179).