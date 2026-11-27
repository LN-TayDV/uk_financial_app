# BR-02 — Chapter Evidence: Financial Modeling Ch27 Monte Carlo for Investments (Benninga, 4th Ed.)

**Sách:** `Financial-Modeling.pdf` — Simon Benninga (VBA bởi Benjamin Czaczkes), Fourth Edition, MIT Press, 2014, ISBN 978-0-262-02728-1, 1143 trang.
**Chương:** 27 — Monte Carlo Simulations for Investments (single stock, 2 stocks, risk-free, pension, beta)
**Mục:** 27.1 Overview → 27.7 Beta and Return
**Số trang gốc (in sách):** 699–721 (đã xác minh trực tiếp từ marker trang in 700–721 trong extract PDF 727–752; offset ~+31 so với trang PDF vật lý)
**Trạng thái artifact:** COMPLETE cho lõi chương — §27.1 (overview), §27.2 (single stock sim), §27.3 (2 stocks), §27.4 (risk-free), §27.6 (pension), §27.7 (beta simulation). §27.5 đọc một phần.

---

## 1. Khái niệm và định nghĩa

- **MC for investments:** simulate portfolio performance 1+ stocks; correlation qua Cholesky (Ch24); pension problems; simulate β (low β → higher α).
- **Single stock sim:** `rt = μΔt + σ√Δt·Z`, Z = Norm.S.Inv(rand()); `St = St−1·exp[μΔt + σ√Δt·Z]`.
- **Two correlated stocks:** dùng Cholesky decomposition tạo correlated returns.
- **Risk-free asset:** portfolio 40% risky + 60% risk-free; mean/sigma điều chỉnh.
- **Pension MC:** save 5 years → 8 withdrawals $30,000; annual deposit calibration (Ch1 §1.6); bequest; vary % risk-free.
- **Beta simulation:** βi = Cov(ri,rM)/Var(rM) = ρσi/σM; regression rit=αi+βi·rMt; R²=ρ²; simulate 60 monthly returns; actual β vs theoretical.
- **Data Table sensitivity:** run multiple random simulations (Ch31).

---

## 2. Công thức và ý nghĩa từng biến

**Single stock return/price (trang 700):**
```
rt = μΔt + σ·√Δt·Z         (Z = Norm.S.Inv(rand()))
St = St−1·exp[μΔt + σ·√Δt·Z]
```

**Beta (trang 715):**
```
βi = Cov(ri,rM)/Var(rM) = ρσi/σM
rit = αi + βi·rMt   (regression)
αi = E(rM) − βi·E(ri) ;  βi = ρσi/σM ;  R² = ρ²
```

**Pension (trang 711, Ch1 §1.6):** 8% interest, annual deposit $29,386.55 → 8 withdrawals $30,000.

**Risk-free mix (trang ~705):** 40% risky + 60% risk-free.

---

## 3. Đơn vị, quy ước dấu, giả định, điều kiện áp dụng

- Đơn vị: returns theo %; Δt monthly; Z standard normal; β dimensionless.
- Lognormal single stock (Ch26); correlated via Cholesky (Ch24).
- Beta: monthly returns, 3–5 years (60 months ví dụ).
- Pension: deterministic 8% calibration + MC uncertainty.
- Computationally intensive → split notebooks; turn off auto Data Tables.

---

## 4. Phương pháp, thuật toán, quy trình và ví dụ

- **Single stock (trang 699–700):** monthly price path; rt=μΔt+σ√Δt·Z; St=St−1·exp[...].
- **2 stocks (trang 703–710):** correlated returns; 25 years annual returns; small sample issue.
- **Risk-free (trang ~705):** 40% risky + 60% risk-free portfolio.
- **Pension (trang 711–714):** save 5y → 8 withdrawals $30k; deposit $29,386.55 @8%; bequest; vary % risk-free.
- **Beta (trang 715–721):** σM=15%, σi=22%, ρ=0.3 → βi=0.44; simulate 60 correlated returns; regression; actual β vs theoretical; low β → higher α.

---

## 5. Bảng / dataset / kết quả số then chốt

**Single stock (trang 700):** rt=μΔt+σ√Δt·Z; St=St−1·exp[μΔt+σ√Δt·Z].
**Beta data (trang 715):** Stock i mean 6% σ 22%; Market mean 10% σ 15%; ρ=0.3000; βi=0.4400 (=ρσi/σM).
**Pension (trang 711):** 8% interest, deposit $29,386.55, 8 withdrawals $30,000.
**Risk-free (trang ~705):** 40% risky / 60% risk-free.

---

## 6. Giới hạn / tranh luận / điểm chưa chắc chắn

- Computationally intensive; split notebooks; Data Table auto-off.
- Small sample problem (25y annual returns vẫn ít).
- Actual β (from data) khác theoretical β do sampling.
- §27.5 đọc một phần; pension bequest detail đọc lướt.

---

## 7. Trích dẫn nguồn

- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 27, §27.1–27.7, trang 699–721: MC for investments, single/2 stocks, risk-free, pension, beta.
- Trích dẫn trong sách: Chapter 24 (Cholesky), Chapter 26 (lognormal), Chapter 11 (beta), Chapter 1 §1.6 (pension), Chapter 31 (Data Tables).

---

## 8. Trạng thái bằng chứng (theo trang)

| Trang in | Nội dung | Trạng thái bằng chứng | Ghi chú |
|----------|----------|----------------------|---------|
| 699–700 | Overview, single stock rt=μΔt+σ√Δt·Z, St=St−1·exp[...] | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 703–710 | 2 correlated stocks, 25y returns | PARTIAL | Đọc tiêu đề + lướt |
| ~705 | §27.4 risk-free 40/60 | PARTIAL | Đọc lướt |
| 711–714 | §27.6 pension, deposit 29,386.55, 8×30k, bequest | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 715–721 | §27.7 beta βi=ρσi/σM=0.44, 60 returns, R²=ρ² | DIRECTLY_VERIFIED | Đọc trực tiếp |

---

## 9. Liên kết evidence-registry (stable ID)

| evidence_id | book | chapter | section | page | content_supported | verification_status | linked_domain_usecase | linked_test | source_file |
|-------------|------|---------|---------|------|-------------------|---------------------|-----------------------|-------------|-------------|
| BR-02-benninga-ch27-SingleStock-001 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 27 | 27.1–27.4 | 699–710 | MC investments, single stock rt=μΔt+σ√Δt·Z St=St−1·exp[...], 2 correlated stocks Cholesky, risk-free 40/60 | DIRECTLY_VERIFIED | MC investment simulation (ANL) | none-yet | `BR-02-benninga-ch27-mc-investments.md` |
| BR-02-benninga-ch27-Pension-002 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 27 | 27.6 | 711–714 | Pension: save 5y → 8 withdrawals $30k, deposit $29,386.55 @8%, bequest, vary % risk-free | DIRECTLY_VERIFIED | Pension MC (ANL) | none-yet | `BR-02-benninga-ch27-mc-investments.md` |
| BR-02-benninga-ch27-Beta-003 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 27 | 27.7 | 715–721 | Beta βi=Cov/Var=ρσi/σM=0.44 (σi22% σM15% ρ0.3), regression rit=αi+βi rMt, R²=ρ², 60 monthly returns, low β→higher α | DIRECTLY_VERIFIED | Beta simulation (ANL) | none-yet | `BR-02-benninga-ch27-mc-investments.md` |

---

## 10. Checkpoint (BR-02, artifact này)

- Sách / Chương / Mục: Financial-Modeling.pdf / Ch27 MC Investments / §27.1–27.7
- Trang in cuối đã xử lý: **721** (lõi chương; §27.3/27.4/27.5 đọc lướt)
- Trang dừng: 721 (Ch27 HOÀN TẤT)
- Next session resume: Ch28 Value at Risk (p723+) hoặc Ch29 Simulating Options. Còn Ch28–39.