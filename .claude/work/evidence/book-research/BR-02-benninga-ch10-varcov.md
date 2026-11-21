# BR-02 — Chapter Evidence: Financial Modeling Ch10 Variance-Covariance Matrix (Benninga, 4th Ed.)

**Sách:** `Financial-Modeling.pdf` — Simon Benninga (VBA bởi Benjamin Czaczkes), Fourth Edition, MIT Press, 2014, ISBN 978-0-262-02728-1, 1143 trang.
**Chương:** 10 — Calculating the Variance-Covariance Matrix
**Mục:** 10.1 Overview → 10.8 Shrinkage Methods (Ch11 bắt đầu p268)
**Số trang gốc (in sách):** 251–267 (đã xác minh trực tiếp từ nội dung trang in, KHÔNG dùng số trang PDF vật lý)
**Trang PDF vật lý tương ứng:** 282–298 (offset +31 so với trang in, chỉ dùng để mở file, KHÔNG trích dẫn)
**Trạng thái artifact:** COMPLETE — toàn bộ Ch10 (trang in 251–267) đã được trích xuất và xác minh DIRECTLY_VERIFIED.

---

## 1. Khái niệm và định nghĩa

- **Sample variance-covariance matrix:** ma trận được tính trực tiếp từ các lợi nhuận lịch sử (historic returns) (trang 251).
- **Excess return matrix:** ma trận A có phần tử (r_{it} − r̄_i), tức là lợi nhuận của tài sản i ở kỳ t trừ đi mean return của tài sản i (trang 252).
- **Sample variance-covariance matrix từ ma trận dư:** S = [σij] = Aᵀ·A / (M − 1), với M = số kỳ, N = số tài sản (trang 252).
- **Correlation matrix:** ma trận hệ số tương quan giữa các dãy lợi nhuaran, tính bằng Excel CORREL (trang 256–257).
- **Global Minimum Variance Portfolio (GMVP):** danh mục x = {x₁, …, xN} có phương sai thấp nhất trong tất cả các danh mục khả thi, không cần expected returns (trang 259).
- **Single-Index Model (SIM):** giả định lợi nhuaran của mỗi tài sản có thể hồi quy tuyến tính trên một chỉ số thị trường x, r_i = αᵢ + βᵢ·r_x + ε_i, với Corr(ε_i, ε_j) = 0 (trang 262).
- **Constant Correlation Model (Elton & Gruber 1973):** phương sai lấy từ sample, covariance giữa cặp khác nhau đều liên quan bằng cùng một hệ số tương quan ρ (trang 264).
- **Shrinkage methods:** ma trận variance-covariance là tổ hợp lồi (convex combination) của ma trận sample variance-covariance và một ma trận khác (ví dụ ma trận chéo chỉ có variance trên đường chéo): Shrinkage = λ·Sample + (1−λ)·Other (trang 264–267).

---

## 2. Công thức và ý nghĩa từng biến

**Mean return (trang 251):**

```
r̄_i = (1/M) ∑_{t=1}^{M} r_{it},   i = 1, … , N
```

**Sample covariance (trang 251):**

```
σij = Cov(i, j) = (1/(M−1)) ∑_{t=1}^{M} (r_{it} − r̄_i)·(r_{jt} − r̄_j)
```

**Sample variance-covariance matrix từ excess returns (trang 252):**

```
A = matrix of excess returns (r_{it} − r̄_i)
S = [σij] = Aᵀ·A / (M − 1)
```

**Excel formula (trang 252, 254):**

```
{=MMULT(TRANSPOSE(B83:K142),B83:K142)/59}
```
(với M = 60, M − 1 = 59)

**VBA VarCovar (trang 254):**

```
Function VarCovar(rng As Range) As Variant
  matrix(i-1, j-1) = Application.WorksheetFunction.Covariance_S(rng.Columns(i), rng.Columns(j))
End Function
```

**Correlation Matrix (trang 256–257):**

```
Function CorrMatrix(rng As Range)
  matrix(i-1, j-1) = Application.WorksheetFunction.Correl(rng.Columns(i), rng.Columns(j))
End Function
```

**GMVP — Merton (1973) (trang 259–260):**

```
xGMVP = 1_row · S⁻¹ / (1_row · S⁻¹ · 1ᵀ_row)
xGMVP = S⁻¹ · 1_column / (1_columnᵀ · S⁻¹ · 1_column)
```

- `1_row = {1, 1, …, 1}` (N-dimensional row vector of 1s)
- `1_column = {1, 1, …, 1}ᵀ` (N-dimensional column vector of 1s)

**GMVP statistics (trang 260–261):**

```
μGMVP = xGMVP · E(r)
σ²GMVP = xGMVP · S · xGMVPᵀ
```

**Single-Index Model (trang 262):**

```
r_i = α_i + β_i·r_x + ε_i,   Corr(ε_i, ε_j) = 0
E(r_i) = α_i + β_i·E(r_x)
σij = β_i·β_j·σ_x²  (khi i ≠ j)
σii = σ_i²          (khi i = j)
```

**VBA sim (trang 262–263):**

```
matrix(i-1, j-1) = Var_S(asset i)              if i = j
matrix(i-1, j-1) = Slope(asset i, market) × Slope(asset j, market) × Var_S(market)  if i ≠ j
```

**Constant Correlation Model (trang 264–265):**

```
σii = σ_i²                                    (khi i = j)
σij = ρ·σ_i·σ_j                              (khi i ≠ j)
```

**VBA constantcorr (trang 265–266):**

```
matrix(i-1, j-1) = Var_S(data i)              if i = j
matrix(i-1, j-1) = corr × σ_i × σ_j           if i ≠ j
```

**Shrinkage (trang 264–267):**

```
Shrinkage var-cov = λ · Sample var-cov + (1 − λ) · Diagonal matrix of variances
```

---

## 3. Đơn vị, quy ước dấu, giả định, điều kiện áp dụng

- Đơn vị: variance không đơn vị trực tiếp (bình phương của đơn vị lợi nhuaran); correlation unit-free trong [−1, +1].
- Quy ước dấu: covariance dương → hai tài sản cùng biến thiên; âm → trái ngược.
- Giả định sample covariance: chia cho M − 1 để có ước lượng không thiên lệch (unbiased estimate) (trang 255).
- Giả định GMVP: chỉ cần variance-covariance matrix, không cần expected returns (trang 259).
- Giả định SIM: ε_i và ε_j không tương quan (Corr = 0) (trang 262).
- Giả định Constant Correlation: tất cả cặp tài sản có cùng hệ số tương quan ρ (trang 264).
- Giả định Shrinkage: λ ∈ [0, 1], λ = 0.3 trong ví dụ (trang 267).
- Điều kiện áp dụng constantcorr: |corr| < 1, nếu |corr| ≥ 1 thì dùng VarCovar (trang 266).

---

## 4. Phương pháp, thuật toán, quy trình và ví dụ

- **Tính return hàng tháng:** Ln(Pt/Pt−1) cho 10 cổ phiếu + S&P500, 5 năm (60 tháng), Feb-07 → Feb-12 (trang 252–253).
- **Tính excess returns:** rij − r̄_i (trang 253).
- **Tính sample variance-covariance matrix:** MMULT(TRANSPOSE(excess), excess) / 59 (trang 252–253).
- **Ví dụ 10 tài sản:** MCD, X, MT, MSFT, AAPL, K, GE, BAC, PFE, XOM (+ ^GSPC). Mean returns: MCD 1.63%, X −1.68%, MT −1.09%, MSFT 0.31%, AAPL 2.94%, K 0.24%, GE −0.69%, BAC −2.83%, PFE 0.13%, XOM 0.47%, S&P500 −0.07% (trang 253).
- **Variance-covariance matrix (10×10):** MCD variance 0.0020, X variance 0.0380, BAC variance 0.0393 (cao nhất), AAPL variance 0.0126, etc. (trang 253, 254).
- **VBA VarCovar:** dùng Covariance_S cho mỗi phần tử ma trận (trang 254).
- **Should We Divide by M – 1 or by M:** sample covariance chia M − 1 cho unbiased estimate; Excel 2010+ có Covariance.S (M−1) và Covariance.P (M) (trang 255–256).
- **Correlation matrix (10×10):** MCD-X 0.4199, X-MT 0.8898 (cao nhất), GE-BAC 0.7461, AAPL-PFE 0.0945 (thấp nhất), average correlation 0.4226 (cao, thường 0.2–0.3) (trang 256–258).
- **Correlation statistics:** Average 0.4226, Largest 0.8898, Smallest 0.0945, Next largest 0.7461, Next small 0.1234 (trang 258–259).
- **GMVP (10-asset example):** xGMVP = (0.0326, 0.2117, 0.1754, 0.0705, 0.0873, 0.0340, 0.1166, 0.1891, 0.0493, 0.0335), Mean = −0.80%, Variance = 0.0130, Sigma = 11.40% (trang 260–261).
- **Single-Index Model (SIM):** áp dụng hàm sim cho 10 tài sản với thị trường ^GSPC, ví dụ MCD variance 0.0020, X variance 0.0380, etc. (trang 263–264).
- **Constant Correlation Model:** correlation = 0.20, ma trận variance-covariance với σij = ρ·σ_i·σ_j (trang 265).
- **Shrinkage:** λ = 0.3, 6 tài sản (GE, MSFT, JNJ, K, BA, IBM), annual data 1994–2004; sample var-cov vs diagonal matrix vs shrinkage result (trang 266–267).

---

## 5. Bảng, biểu đồ hoặc kết quả thực nghiệm có liên quan

- Trang 252: bảng FIVE YEARS OF PRICES FOR 10 STOCKS AND THE SP500 (Feb-07 → Feb-12): MCD, X, MT, MSFT, AAPL, K, GE, BAC, PFE, XOM, ^GSPC.
- Trang 253: bảng FIVE YEARS OF MONTHLY RETURNS FOR 10 STOCKS AND THE SP500; Mean returns hàng 64.
- Trang 253: bảng Variance-Covariance Matrix (10×10): MCD 0.0020, X 0.0380, MT 0.0267, MSFT 0.0063, AAPL 0.0126, K 0.0026, GE 0.0122, BAC 0.0393, PFE 0.0041, XOM 0.0026.
- Trang 253–254: Excess returns matrix (rij − ri), công thức `{=MMULT(TRANSPOSE(B83:K142),B83:K142)/59}`.
- Trang 254: VBA mã VarCovar function.
- Trang 254: bảng PORTFOLIO ANALYSIS FOR MONTHLY DATA, variance-covariance matrix từ VBA.
- Trang 255–256: bảng Excel 2010 vs older versions (Covariance.S/Covariance.P, Var.S/Var.P, khi dùng trong VBA).
- Trang 257: VBA mã CorrMatrix function.
- Trang 257: bảng CORRELATION MATRIX (10×10): MCD-X 0.4199, X-MT 0.8898, GE-BAC 0.7461, AAPL-PFE 0.0945, etc.
- Trang 258: bảng Triangular correlation matrix (upper half only).
- Trang 258–259: bảng Some correlation statistics: Average 0.4226, Largest 0.8898, Smallest 0.0945, Next largest 0.7461, etc.
- Trang 260–261: bảng COMPUTING THE GLOBAL MINIMUM VARIANCE PORTFOLIO: variance-covariance matrix, GMVP as row (0.0326, 0.2117, ...), GMVP statistics Mean −0.80%, Variance 0.0130, Sigma 11.40%.
- Trang 260: VBA mã UnitrowVector, UnitColVector.
- Trang 262–263: VBA mã sim function (Single-Index Model).
- Trang 263–264: bảng COMPUTING THE SINGLE-INDEX VARIANCE-COVARIANCE MATRIX (10×10).
- Trang 264–265: bảng ESTIMATING THE CONSTANT CORRELATION VARIANCE-COVARIANCE MATRIX (correlation = 0.20).
- Trang 265–266: VBA mã constantcorr function.
- Trang 266–267: bảng ESTIMATING THE VARIANCE-COVARIANCE MATRIX USING THE SHRINKAGE APPROACH: λ = 0.3, shrinkage matrix, sample covariance matrix, diagonal matrix.

---

## 6. Giới hạn, trường hợp không áp dụng và rủi ro diễn giải sai

- Sample variance-covariance matrix có thể không phải là ước lượng tốt nhất: tham số thường không thực tế và không thể dự báo được (trang 251, sections 10.5–10.6).
- Ma trận covariance đối xứng → tính phần tử trên đường chéo dưới là dư thừa, nhưng tốc độ máy tính nhanh nên không quan trọng (trang 255, chú thích 2).
- M vs M − 1: khác biệt thường không quan trọng nhiều, nhưng cần lưu ý (trang 255–256).
- Average correlation 0.4226 cao hơn bình thường (0.2–0.3) → có thể là do dữ liệu hoặc có lý do kinh tế (ví dụ X và MT đều là công ty thép, GE và BAC có hoạt động tài chính lớn) (trang 258, chú thích 3).
- GMVP không cần expected returns → chỉ dựa trên variance-covariance, có thể bị noise từ sample data (trang 259).
- SIM: giả định Corr(ε_i, ε_j) = 0 có thể không đúng trong thực tế (trang 262).
- Constant Correlation: giả định tất cả cặp có cùng ρ là rất đơn giản hóa, không phản ánh thực tế (trang 264).
- Shrinkage: cần chọn λ, λ = 0.3 trong ví dụ là tùy ý (trang 267).
- Option methods (10.9–10.10): không được trích xuất trong phạm vi artifact này (chỉ đến p267, Ch11 bắt đầu p268).

---

## 7. Trích dẫn chính xác (tác giả, sách, phiên bản, chapter/mục, số trang)

- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 10 "Calculating the Variance-Covariance Matrix", §10.1 Overview, trang 251: mục tiêu tính variance-covariance matrix từ return data, giới hạn của sample matrix, shrinkage methods.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 10, §10.2, trang 251–252: công thức mean return r̄_i, sample covariance σij, excess return matrix A, S = AᵀA/(M−1).
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 10, trang 252–253: bảng giá 10 cổ phiếu + S&P500, bảng monthly returns, mean returns (MCD 1.63%, AAPL 2.94%, BAC −2.83%, etc.).
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 10, trang 253: variance-covariance matrix 10×10 (MCD 0.0020, X 0.0380, BAC 0.0393, etc.), excess returns matrix, công thức MMULT/TRANSPOSE/59.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 10, trang 254: VBA VarCovar function dùng Covariance_S.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 10, trang 255–256: Should We Divide by M – 1 or by M, Excel 2010+ Covariance.S/Covariance.P, Var.S/Var.P.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 10, §10.3, trang 256–258: VBA CorrMatrix, bảng correlation matrix (X-MT 0.8898, GE-BAC 0.7461, AAPL-PFE 0.0945), triangular matrix, correlation statistics (average 0.4226).
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 10, §10.4, trang 259–261: GMVP, công thức Merton xGMVP = 1_row·S⁻¹/(1_row·S⁻¹·1ᵀ_row), VBA UnitrowVector/UnitColVector, ví dụ 10-asset GMVP Mean −0.80%, Variance 0.0130, Sigma 11.40%.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 10, §10.5, trang 261–262: bốn phương án thay thế sample matrix (single-index, constant correlation, shrinkage, option methods).
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 10, §10.6, trang 262–264: Single-Index Model r_i = α_i + β_i·r_x + ε_i, Corr(ε_i, ε_j) = 0, VBA sim function, bảng SIM variance-covariance matrix.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 10, §10.7, trang 264–266: Constant Correlation Model (Elton & Gruber 1973), σij = ρ·σ_i·σ_j, VBA constantcorr, bảng constant correlation matrix (ρ = 0.20).
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 10, §10.8, trang 266–267: Shrinkage methods, λ = 0.3, shrinkage = λ·sample + (1−λ)·diagonal, bảng shrinkage example (6 tài sản, 1994–2004).

---

## 8. Trạng thái bằng chứng (theo trang)

| Trang in | Nội dung | Trạng thái bằng chứng | Ghi chú |
|----------|----------|----------------------|---------|
| 251 | Ch10 bắt đầu, 10.1 Overview, giới hạn sample matrix, shrinkage | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 251 |
| 252 | Công thức mean return, covariance, excess return matrix, S = AᵀA/(M−1) | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 252 |
| 253 | Bảng giá/lợi nhuận 10 cổ phiếu, variance-covariance matrix, excess returns | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 253 |
| 254 | Công thức MMULT/TRANSPOSE/59, VBA VarCovar | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 254 |
| 255–256 | M vs M−1, Excel 2010+ covariance functions | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 255–256 |
| 257–258 | Correlation matrix, CORREL, triangular matrix | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 257–258 |
| 258–259 | Correlation statistics (average 0.4226, largest 0.8898, smallest 0.0945) | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 258–259 |
| 260–261 | GMVP, công thức Merton, VBA Unit vectors, GMVP statistics | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 260–261 |
| 261–262 | Bốn phương án thay thế sample matrix | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 261–262 |
| 262–264 | Single-Index Model, VBA sim, bảng SIM matrix | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 262–264 |
| 264–266 | Constant Correlation Model, VBA constantcorr, bảng ρ=0.20 | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 264–266 |
| 266–267 | Shrinkage methods, λ = 0.3, bảng shrinkage example | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 266–267 |

---

## 9. Liên kết evidence-registry (stable ID)

| evidence_id | book | chapter | section | page | content_supported | verification_status | linked_domain_usecase | linked_test | source_file |
|-------------|------|---------|---------|------|-------------------|---------------------|-----------------------|-------------|-------------|
| BR-02-benninga-ch10-VarCov-001 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 10 | 10.1–10.3 | 251–258 | Sample variance-covariance matrix, excess return matrix, S = AᵀA/(M−1), correlation matrix | DIRECTLY_VERIFIED | Ma trận phương sai–covariance | none-yet | `BR-02-benninga-ch10-varcov.md` |
| BR-02-benninga-ch10-VarCov-002 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 10 | 10.4 | 259–261 | GMVP, công thức Merton, xGMVP = S⁻¹1/(1ᵀS⁻¹1), GMVP statistics | DIRECTLY_VERIFIED | Global Minimum Variance Portfolio | none-yet | `BR-02-benninga-ch10-varcov.md` |
| BR-02-benninga-ch10-VarCov-003 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 10 | 10.5–10.8 | 261–267 | Single-Index Model, Constant Correlation, Shrinkage methods | DIRECTLY_VERIFIED | Các phương án thay thế sample matrix | none-yet | `BR-02-benninga-ch10-varcov.md` |

---

## 10. Checkpoint (BR-02, artifact này)

- Sách / Chương / Mục: Financial-Modeling.pdf / Ch10 Variance-Covariance Matrix / §10.1–10.8
- Trang in cuối đã xử lý: **267**
- Trang dừng: 267 (toàn bộ Ch10 trang in 251–267 đã xử lý xong; Ch11 bắt đầu p268 chưa đọc)
- Next session resume: chuyển sang Ch28 VaR (p723) hoặc Chan Ch1 Backtesting (p1) theo kế hoạch ưu tiên BR-02 §6
- Không đánh dấu Ch10 "đã đọc" toàn bộ sách (chỉ Ch10 nội dung 251–267 đã xử lý)
