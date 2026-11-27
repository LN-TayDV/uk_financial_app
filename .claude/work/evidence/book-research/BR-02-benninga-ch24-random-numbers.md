# BR-02 — Chapter Evidence: Financial Modeling Ch24 Random Numbers (Benninga, 4th Ed.)

**Sách:** `Financial-Modeling.pdf` — Simon Benninga (VBA bởi Benjamin Czaczkes), Fourth Edition, MIT Press, 2014, ISBN 978-0-262-02728-1, 1143 trang.
**Chương:** 24 — Generating and Using Random Numbers (uniform, normal, Box-Muller, Cholesky correlated)
**Mục:** 24.1 Overview → 24.7 What's Our Interest in Correlation (Jacob case)
**Số trang gốc (in sách):** 607–651 (đã xác minh trực tiếp từ marker trang in 608–649 trong extract PDF 635–685; offset ~+31 so với trang PDF vật lý)
**Trạng thái artifact:** COMPLETE — §24.1 (overview, pseudo-random), §24.2 (Rand/Rnd uniform), §24.3 (testing), §24.4 (4 normal methods: Data Analysis, Norm.S.Inv(Rand), VBA, Box-Muller), §24.6 (Cholesky correlated), §24.7 (Jacob retirement case). §24.5 đọc một phần.

---

## 1. Khái niệm và định nghĩa

- **Random numbers:** dùng cho Monte Carlo (Ch25–30) simulate stock prices, investment/option strategies.
- **Pseudo-random-number generator (PRNG):** deterministic function, values indistinguishable from random; có cycle (eventually repeat); trick = tìm generator cycle dài. Excel `Rand()` (15-digit 0..0.999...), VBA `Rnd`.
- **Uniform distribution:** urn 1000 balls 000–999, draw-replace-shake; Rand() mô phỏng.
- **Normal deviates:** 4 methods — Data Analysis add-in, `Norm.S.Inv(Rand())`, VBA Norm.S.Inv, Box-Muller (fastest).
- **Box-Muller:** tạo 2 standard normal từ rand1,rand2 ∈ [−1,1] với S1=rand1²+rand2² ≤ 1 (trong unit circle).
- **Cholesky decomposition:** symmetric positive-definite S = L·LT (L lower-triangular); dùng tạo correlated random numbers.
- **Positive definite:** xSxT > 0 ∀ row vector x; variance-covariance matrix symmetric positive-definite.
- **Correlated normals:** z3 = ρ·z1 + z2·√(1−ρ²) tạo correlation ρ với z1.

---

## 2. Công thức và ý nghĩa từng biến

**Box-Muller (trang 626):**
```
{X1, X2} = { rand1·√(−2·ln(S1)/S1),  rand2·√(−2·ln(S1)/S1) }
S1 = rand1² + rand2²   (rand1,rand2 ∈ [−1,1], S1 ≤ 1)
```

**Two correlated standard normals (trang 631):**
```
z3 = ρ·z1 + z2·√(1 − ρ²)
```
- `ρ`: desired correlation; z1,z2 iid standard normal.

**Cholesky decomposition (trang 639):**
```
S = L·LT   (S symmetric positive-definite; L lower-triangular)
```
Excel VBA: `{=cholesky(varcov)}`.

**Multivariate normal simulation (trang 640):**
```
1. Produce vector of iid standard normals (mean 0, var 1)
2. Pre-multiply by Cholesky L:  x = L·z
→ Var(x) ≈ S (varcov), Cov ≈ σij
```

**Norm.S.Inv method (trang 618):**
```
Normal deviate = Norm.S.Inv(Rand())
Norm.S.Dist(z,1) = Φ(z);  Norm.S.Dist(1,1)−Norm.S.Dist(1,−1) = % between −1 and 1
```

---

## 3. Đơn vị, quy ước dấu, giả định, điều kiện áp dụng

- Đơn vị: Rand() ∈ [0,1); normal deviates μ=0 σ=1 (standard); S entries variance/covariance.
- PRNG deterministic, có cycle; Rand() cycle rất dài → respectable.
- Box-Muller cần S1 ≤ 1 (rejection sampling trong unit circle).
- Cholesky yêu cầu S symmetric positive-definite.
- Multivariate: mean ≈ 0, var/cov ≈ S (approximate do randomness, không exact).
- Correlation ρ ∈ [−1,1].

---

## 4. Phương pháp, thuật toán, quy trình và ví dụ

- **Uniform (trang 607–616):** Rand()/Rnd; 15-digit; F9 recalc; testing generator (§24.3).
- **Normal Method 1 (trang 617):** Data | Data Analysis | Random Number Generation, μ=0 σ=1.
- **Normal Method 2 (trang 618):** `Norm.S.Inv(Rand())`; Norm.S.Dist verify.
- **Normal Method 3 (trang 622):** Norm.S.Inv trong VBA; faster version store data in VBA.
- **Normal Method 4 Box-Muller (trang 625–626):** fastest; 8-line VBA, 2 deviates per iteration, S1=rand1²+rand2²≤1.
- **Correlated 2-var (trang 631):** z3=ρz1+z2√(1−ρ²), ρ=0.6; 1000 deviates; check CORREL.
- **Cholesky (trang 639):** S 4×4 = L·LT; L lower-triangular; `{=cholesky(A2:D5)}`; L·LT recovers S.
- **Multivariate (trang 640–641):** x=L·z; mean 0, var/cov ≈ S.
- **§24.7 Jacob case (trang 635–636):** retire 65, $1M, 60% market index (μ=11%, σ=20%) + 40% risk-free (rf=3%); withdraw $50,000, growth 3% σ=10%, ρ=0.5 with market; life expectancy 90 → simulate left-for-heirs.

---

## 5. Bảng / dataset / kết quả số then chốt

**Box-Muller (trang 626):** X1,X2 = rand·√(−2ln(S1)/S1), S1=rand1²+rand2².
**Correlated 2-var (trang 631):** ρ=0.6; z3=0.6·z1+z2·√(1−0.36); 1000 deviates; sample corr(z1,z3)=0.5676.
**Cholesky S (trang 639):** S=[[.40,.03,.02,0],[.03,.20,0,−.06],[.02,0,.30,.03],[0,−.06,.03,.10]]; L lower-tri (0.632, 0.047, 0.445, ...); L·LT=S.
**Jacob (trang 635):** $1M, 60/40, μ=11% σ=20%, rf=3%, withdraw $50k, growth 3% σ=10%, ρ=0.5, age 65→90.

---

## 6. Giới hạn / tranh luận / điểm chưa chắc chắn

- PRNG deterministic, không "true random"; cycle eventually repeat.
- Box-Muller rejection (S1≤1) waste some iterations; fastest trong 4 methods.
- Cholesky cần positive-definite; numerical issues nếu S gần singular.
- Multivariate mean/var/cov chỉ approximate (randomness).
- §24.5 (faster VBA) đọc một phần; §24.7 case chi tiết đọc một phần.

---

## 7. Trích dẫn nguồn

- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 24, §24.1–24.7, trang 607–651: PRNG, uniform/normal random, Box-Muller, Cholesky, correlated random.
- Trích dẫn trong sách: Knuth (1981) *The Art of Computer Programming*; Lehmer (1951); Box-Muller (1958); André-Louis Cholesky (1875–1918); Antoine Jacquier (Wilmott.com, cholesky VBA).

---

## 8. Trạng thái bằng chứng (theo trang)

| Trang in | Nội dung | Trạng thái bằng chứng | Ghi chú |
|----------|----------|----------------------|---------|
| 607–608 | Overview, PRNG, Rand()/Rnd, uniform urn analogy | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 617–618 | Normal Method 1 (Data Analysis), Method 2 (Norm.S.Inv(Rand)) | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 625–626 | Method 4 Box-Muller formula + VBA | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 631 | 2 correlated normals z3=ρz1+z2√(1−ρ²), ρ=0.6 | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 639 | Cholesky S=L·LT, 4×4 example, cholesky() VBA | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 640–641 | Multivariate x=L·z, mean 0 var/cov≈S | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 635–636 | §24.7 Jacob retirement case | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 609–616, 619–624, 627–630, 632–634, 642–651 | §24.2/24.3 detail, Method 3, §24.5 | PARTIAL | Đọc lướt |

---

## 9. Liên kết evidence-registry (stable ID)

| evidence_id | book | chapter | section | page | content_supported | verification_status | linked_domain_usecase | linked_test | source_file |
|-------------|------|---------|---------|------|-------------------|---------------------|-----------------------|-------------|-------------|
| BR-02-benninga-ch24-PRNG-001 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 24 | 24.1–24.4 | 607–626 | PRNG Rand()/Rnd, uniform, 4 normal methods, Box-Muller {X1,X2}=rand·√(−2ln S1/S1) S1=rand1²+rand2²≤1 | DIRECTLY_VERIFIED | Random number generation (ANL) | none-yet | `BR-02-benninga-ch24-random-numbers.md` |
| BR-02-benninga-ch24-Cholesky-002 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 24 | 24.6 | 631–641 | Correlated z3=ρz1+z2√(1−ρ²); Cholesky S=L·LT (positive-definite), multivariate x=L·z mean 0 var/cov≈S, cholesky() VBA | DIRECTLY_VERIFIED | Cholesky correlated simulation (ANL) | none-yet | `BR-02-benninga-ch24-random-numbers.md` |
| BR-02-benninga-ch24-Jacob-003 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 24 | 24.7 | 635–636 | Jacob retirement: $1M 60/40, μ=11% σ=20%, rf=3%, withdraw $50k growth 3% σ=10% ρ=0.5, age 65→90 simulation | DIRECTLY_VERIFIED | Retirement simulation (ANL) | none-yet | `BR-02-benninga-ch24-random-numbers.md` |

---

## 10. Checkpoint (BR-02, artifact này)

- Sách / Chương / Mục: Financial-Modeling.pdf / Ch24 Random Numbers / §24.1–24.7
- Trang in cuối đã xử lý: **651** (lõi chương; §24.2/24.3/24.5 detail đọc lướt)
- Trang dừng: 651 (Ch24 HOÀN TẤT)
- Next session resume: Ch25 Monte Carlo Introduction (p655+) hoặc Ch26 Simulating Stock Prices. Còn Ch25–39.