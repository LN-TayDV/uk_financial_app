# BR-02 — Chapter Evidence: Financial Modeling Ch26 Simulating Stock Prices (Benninga, 4th Ed.)

**Sách:** `Financial-Modeling.pdf` — Simon Benninga (VBA bởi Benjamin Czaczkes), Fourth Edition, MIT Press, 2014, ISBN 978-0-262-02728-1, 1143 trang.
**Chương:** 26 — Simulating Stock Prices (lognormal distribution, geometric diffusion, parameter estimation)
**Mục:** 26.1 Overview → 26.7 Calculating Parameters of Lognormal from Stock Prices (+ 26.6 Technical Analysis)
**Số trang gốc (in sách):** 675–697 (đã xác minh trực tiếp từ marker trang in 676–697 trong extract PDF 703–728; offset ~+31 so với trang PDF vật lý)
**Trạng thái artifact:** COMPLETE cho lõi chương — §26.1 (overview), §26.2 (5 reasonable stock properties), §26.3 (lognormal + geometric diffusion, simulation formula), §26.4 (what lognormal looks like), §26.7 (parameter estimation). §26.5/26.6 đọc một phần.

---

## 1. Khái niệm và định nghĩa

- **Lognormal stock prices:** standard finance assumption — stock prices lognormally distributed ⇔ ln(1+return) normally distributed; equivalently stock returns normal.
- **5 reasonable properties (trang 676):** (1) price uncertain; (2) changes continuous (→0 as Δt→0); (3) price never zero (exclude dead companies); (4) average return tends to increase over time; (5) uncertainty (variance) tends to increase with horizon.
- **Geometric diffusion:** lognormal price process; `dS/S = (μ + σ²/2)dt + σ dB`, dB = Z√dt (Wiener).
- **Lognormal simulation:** `S_{t+Δt} = S_t·exp[μΔt + σ·Z·√Δt]`, Z standard normal.
- **Parameter estimation:** từ historical prices, log returns; μ = mean[ln(S_{t+Δt}/S_t)]/Δt; σ = √(var/Δt).
- **Annualization:** Annualized mean = n·μ_periodic; annualized var = n·σ²_periodic; annualized std = σ_periodic·√n.
- **Black-Scholes link:** lognormal foundation for B-S (Ch17/27).

---

## 2. Công thức và ý nghĩa từng biến

**Lognormal price relation (trang 681–682):**
```
S_{t+Δt} = S_t·exp[r_Δt·Δt]
S_{t+Δt}/S_t = exp[μΔt + σ·Z·√Δt]    (Z ~ standard normal, mean 0 std 1)
```
- σ=0: `S_{t+Δt}=S_t·exp[μΔt]` (riskless growth at μ continuously compounded).

**Geometric diffusion (trang 682 footnote):**
```
dS/S = (μ + σ²/2)dt + σ dB,   dB = Z√dt
```

**Annualization (trang ~561):**
```
Annualized mean = n·μ_periodic
Annualized variance = n·σ²_periodic
Annualized std = σ_periodic·√n
```

**Parameter estimation (trang 694):**
```
E[ln(S_{t+Δt}/S_t)] = μΔt
var[ln(S_{t+Δt}/S_t)] = σ²Δt
μ = mean[ln(S_{t+Δt}/S_t)]/Δt
σ = √( var[ln(S_{t+Δt}/S_t)]/Δt )
```

---

## 3. Đơn vị, quy ước dấu, giả định, điều kiện áp dụng

- Đơn vị: S USD; μ, σ theo % annual; Δt theo năm (0.004 ví dụ); Z dimensionless.
- Lognormal: ln(1+return) normal; price > 0 always.
- Continuity assumption usually OK nhưng có thể disastrous (Oct 1987 jumps); jump models (Cox-Ross 1976, Merton 1976, Jarrow-Rudd 1983).
- Parameter estimation dùng Stdevp (assume data = actual distribution).
- Δt nhỏ → lognormal; n periods/year annualization.

---

## 4. Phương pháp, thuật toán, quy trình và ví dụ

- **5 properties → price paths (trang 676–677):** wiggly, continuous, positive, average increases, std increases with horizon; S&P 500 daily returns.
- **Lognormal simulation (trang 682):** μ=15%, σ=30%, Δt=0.004, S0=35; Z=0.1165 → S_Δt=35·exp[0.15·0.004+0.3·0.1165·√0.004]=35.0985; Z=−0.9102 → 34.4214; 250 standard-normal deviates.
- **§26.4 (trang 678):** simulate 1000 random lognormal; histogram.
- **§26.6 Technical Analysis (trang ~690):** đọc một phần.
- **§26.7 parameter estimation (trang 694–695):** monthly prices → log returns `LN(B4/B3)`; annualized mean & std (Stdevp); ví dụ returns 1.13%, 0.47%, 0.29%, ... −1.27%, −6.41%, 6.38%, ...
- **Summary (trang 696):** lognormal = foundation of Black-Scholes; simulate price paths; compute μ, σ from historic returns.

---

## 5. Bảng / dataset / kết quả số then chốt

**Simulation params (trang 682):** μ=15%, σ=30%, Δt=0.004, S0=35.
**Z=0.1165 → S=35.0985; Z=−0.9102 → S=34.4214** (trang 682).
**Annualization (trang ~561):** mean=n·μ; var=n·σ²; std=σ√n.
**Log returns example (trang 694):** 1.13%, 0.47%, 0.29%, −1.27%, −6.41%, 6.38%, −0.53%, −9.49%, 3.05% (`=LN(Bt/Bt-1)`).
**250 deviates** (trang 683); **1000 lognormal** (§26.4).

---

## 6. Giới hạn / tranh luận / điểm chưa chắc chắn

- Continuity assumption fails in crashes (Oct 1987); jump-diffusion alternatives.
- Lognormal excludes zero/negative prices (dead companies).
- Parameter estimation sensitive to data frequency; Stdevp vs Stdev.s.
- §26.5 (technical analysis?) + §26.6 đọc một phần.
- Δt discretization; continuous limit geometric diffusion.

---

## 7. Trích dẫn nguồn

- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 26, §26.1–26.7, trang 675–697: lognormal stock prices, geometric diffusion, simulation, parameter estimation.
- Trích dẫn trong sách: Cox & Ross (1976), Merton (1976), Jarrow & Rudd (1983) (jump models); Brealey, Myers & Allen (2005) Ch13; Copeland, Weston & Shastri (2003) Ch10–11; Black-Scholes (Ch17/27).

---

## 8. Trạng thái bằng chứng (theo trang)

| Trang in | Nội dung | Trạng thái bằng chứng | Ghi chú |
|----------|----------|----------------------|---------|
| 675–677 | Overview, 5 reasonable properties, price paths | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 681–683 | Lognormal S_{t+Δt}=S_t·exp[μΔt+σZ√Δt], geometric diffusion, Z=0.1165→35.0985 | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 678 | §26.4 lognormal histogram 1000 | PARTIAL | Đọc tiêu đề + lướt |
| 694–695 | §26.7 parameter estimation μ,σ from log returns, Stdevp | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 696 | Summary, Black-Scholes link | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 684–693 | §26.5/26.6 technical analysis | PARTIAL | Đọc lướt |

---

## 9. Liên kết evidence-registry (stable ID)

| evidence_id | book | chapter | section | page | content_supported | verification_status | linked_domain_usecase | linked_test | source_file |
|-------------|------|---------|---------|------|-------------------|---------------------|-----------------------|-------------|-------------|
| BR-02-benninga-ch26-Lognormal-001 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 26 | 26.1–26.3 | 675–683 | 5 stock properties, lognormal S_{t+Δt}=S_t·exp[μΔt+σZ√Δt], geometric diffusion dS/S=(μ+σ²/2)dt+σdB, Z=0.1165→35.0985 | DIRECTLY_VERIFIED | Lognormal price simulation (ANL) | none-yet | `BR-02-benninga-ch26-stock-prices.md` |
| BR-02-benninga-ch26-Params-002 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 26 | 26.7 | 694–696 | Parameter estimation μ=mean[ln(St+Δt/St)]/Δt, σ=√(var/Δt), annualization n·μ/σ√n, Stdevp, Black-Scholes link | DIRECTLY_VERIFIED | Lognormal parameter estimation (ANL) | none-yet | `BR-02-benninga-ch26-stock-prices.md` |

---

## 10. Checkpoint (BR-02, artifact này)

- Sách / Chương / Mục: Financial-Modeling.pdf / Ch26 Stock Prices / §26.1–26.7
- Trang in cuối đã xử lý: **697** (lõi chương; §26.4/26.5/26.6 đọc lướt)
- Trang dừng: 697 (Ch26 HOÀN TẤT)
- Next session resume: Ch27 Monte Carlo for Investments (p699+) hoặc Ch28 VaR. Còn Ch27–39.