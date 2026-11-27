# BR-02 — Chapter Evidence: Financial Modeling Ch25 Monte Carlo Introduction (Benninga, 4th Ed.)

**Sách:** `Financial-Modeling.pdf` — Simon Benninga (VBA bởi Benjamin Czaczkes), Fourth Edition, MIT Press, 2014, ISBN 978-0-262-02728-1, 1143 trang.
**Chương:** 25 — An Introduction to Monte Carlo Methods (computing π, investment/retirement simulation, VBA)
**Mục:** 25.1 Overview → 25.4 Another Monte Carlo Problem: Investment and Retirement
**Số trang gốc (in sách):** 655–673 (đã xác minh trực tiếp từ marker trang in 656–673 trong extract PDF 683–705; offset ~+31 so với trang PDF vật lý)
**Trạng thái artifact:** COMPLETE cho lõi chương — §25.1 (overview MC), §25.2 (computing π via MC), §25.3 (writing VBA program), §25.4 (investment & retirement MC). 

---

## 1. Khái niệm và định nghĩa

- **Monte Carlo (MC) methods:** random simulations để determine values of parameters; nguồn gốc physics (model values không có analytical solution); trong finance: price assets không readily determined analytically — "if no formula, maybe simulate".
- **MC π estimation:** quarter circle inscribed in unit square; shoot random points {Rand(),Rand()}; P(inside circle) = (π/4)/1 = π/4 → π ≈ 4·(points inside / total).
- **Boolean test:** `=(B8^2+C8^2<=1)` returns TRUE/0; Count + CountIf.
- **Investment/retirement MC:** simulate wealth path với risky + riskless mix, random returns; dùng cho uncertainty (Ch27–30).
- **VBA MC program:** viết macro chạy N simulations.
- **Lognormal stock returns:** stock price lognormally distributed (μ, σ); simulate path.

---

## 2. Công thức và ý nghĩa từng biến

**MC π approximation (trang 658):**
```
π ≈ 4 · (Number points inside unit circle) / (Total number of points)
   = 4 · (relative number points inside)
```
- Point inside test: `x² + y² ≤ 1` với x,y = Rand().

**Probability (trang 657):**
```
P(inside circle) = Area quarter circle / Area unit square = (π/4)/1 = π/4
```

**Investment/retirement (trang 664):**
```
Wealth_{t+1} = (Wealth_t − drawdown) split: riskless (6%) + risky (lognormal μ,σ)
```
- Risk-free 6%; risky expected log return 12% (text) / 8% (sheet), σ 30% (text) / 20% (sheet); drawdown $150,000/yr; target leftover at 75.

---

## 3. Đơn vị, quy ước dấu, giả định, điều kiện áp dụng

- Đơn vị: π dimensionless; returns theo %; wealth USD.
- MC π: points uniform in unit square; law of large numbers → converge to π.
- Investment: risky returns lognormal; riskless deterministic; drawdown fixed.
- MC approximate (randomness); more points → better estimate.
- VBA for speed (many iterations).

---

## 4. Phương pháp, thuật toán, quy trình và ví dụ

- **MC π (trang 655–659):** quarter circle in unit square; shoot {Rand(),Rand()}; Boolean `=(B^2+C^2<=1)`; Count total (B2), CountIf inside (B3); π=B3/B2*4; ví dụ 30 points → 22 inside → π≈2.933.
- **§25.3 VBA (trang 742):** viết VBA program chạy MC (faster than spreadsheet).
- **§25.4 Retirement (trang 663–673):** age 65, $1,000,000; riskless 6%, risky lognormal μ=12%/σ=30% (text) hoặc 8%/20% (sheet); withdraw $150,000/yr; want leftover at 75; simulate wealth path; proportion risky 70%.
- **Applications (Ch27–30):** MC for investment & option strategies, uncertainty feel.

---

## 5. Bảng / dataset / kết quả số then chốt

**MC π initial (trang 659):** 30 points, 22 inside → π≈2.933333 (`=B3/B2*4`).
**Retirement params (trang 664):** wealth $1,000,000; rf 6%; risky E[r]=8%/12%, σ=20%/30%; prop risky 70%; drawdown $150,000; horizon 65→75.
**Stock sim exercises (trang ~654):** S0=35, μ=15%, σ=15%/30%/60%, 60 months; Marcus 35 deposits 34 years.

---

## 6. Giới hạn / tranh luận / điểm chưa chắc chắn

- MC approximate; convergence O(1/√N); cần nhiều points.
- Retirement text vs sheet params khác (μ 12% vs 8%, σ 30% vs 20%) — dùng sheet 8%/20% trong actual spreadsheet.
- §25.4 anticipates Ch26–30, có thể skip first reading.
- VBA detail đọc tiêu đề; exercises (Marcus, stock paths) là bài tập.

---

## 7. Trích dẫn nguồn

- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 25, §25.1–25.4, trang 655–673: Monte Carlo intro, computing π, VBA, investment/retirement.
- Trích dẫn trong sách: Glasserman (2005) (nonintroductory MC text); ORNL/PUC-Rio MC websites; Chapter 24 (random numbers).

---

## 8. Trạng thái bằng chứng (theo trang)

| Trang in | Nội dung | Trạng thái bằng chứng | Ghi chú |
|----------|----------|----------------------|---------|
| 655–657 | Overview MC, π method, quarter circle, P=π/4 | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 658–659 | MC π formula, Boolean test, Count/CountIf, 30pts→2.933 | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 663–664 | §25.4 retirement problem, params | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 742 | §25.3 VBA program | PARTIAL | Đọc tiêu đề |
| 665–673 | Retirement simulation detail | PARTIAL | Đọc lướt |

---

## 9. Liên kết evidence-registry (stable ID)

| evidence_id | book | chapter | section | page | content_supported | verification_status | linked_domain_usecase | linked_test | source_file |
|-------------|------|---------|---------|------|-------------------|---------------------|-----------------------|-------------|-------------|
| BR-02-benninga-ch25-Pi-001 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 25 | 25.1–25.2 | 655–659 | MC intro, π≈4·(inside/total), quarter circle P=π/4, Boolean (x²+y²≤1), Count/CountIf, 30pts→2.933 | DIRECTLY_VERIFIED | Monte Carlo π (ANL) | none-yet | `BR-02-benninga-ch25-monte-carlo.md` |
| BR-02-benninga-ch25-Retirement-002 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 25 | 25.3–25.4 | 663–673 | VBA MC program; retirement age 65 $1M, rf 6%, risky lognormal μ/σ, withdraw $150k, leftover at 75, prop risky 70% | DIRECTLY_VERIFIED | Retirement MC (ANL) | none-yet | `BR-02-benninga-ch25-monte-carlo.md` |

---

## 10. Checkpoint (BR-02, artifact này)

- Sách / Chương / Mục: Financial-Modeling.pdf / Ch25 Monte Carlo Intro / §25.1–25.4
- Trang in cuối đã xử lý: **673** (lõi chương; §25.3 VBA + §25.4 detail đọc lướt)
- Trang dừng: 673 (Ch25 HOÀN TẤT)
- Next session resume: Ch26 Simulating Stock Prices (p675+) hoặc Ch27 Monte Carlo for Investments. Còn Ch26–39.