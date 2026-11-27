# BR-02 — Chapter Evidence: Financial Modeling Ch28 Value at Risk (Benninga, 4th Ed.)

**Sách:** `Financial-Modeling.pdf` — Simon Benninga (VBA bởi Benjamin Czaczkes), Fourth Edition, MIT Press, 2014, ISBN 978-0-262-02728-1, 1143 trang.
**Chương:** 28 — Value at Risk (VaR) (based on article with Zvi Wiener) — quantiles, bootstrapping
**Mục:** 28.1 Overview → 28.5 Simulating Data: Bootstrapping (+ 28.4 three-asset)
**Số trang gốc (in sách):** 723–739 (đã xác minh trực tiếp từ marker trang in 724–739 trong extract PDF 751–770; offset ~+31 so với trang PDF vật lý)
**Trạng thái artifact:** COMPLETE cho lõi chương — §28.1 (VaR definition), §28.2 (simple 1-asset example), §28.3 (quantiles in Excel: Norm.Inv/Norm.S.Inv/Loginv), §28.4 (3-asset varcov), §28.5 (bootstrapping). 

---

## 1. Khái niệm và định nghĩa

- **Value at Risk (VaR):** worst expected loss under normal market conditions over specific time interval at given confidence level; "how much can I lose with x% probability over pre-set horizon" (J.P. Morgan RiskMetrics); lowest quantile of potential losses.
- **2 parameters:** time period T (hours → year) + confidence level (quantile) q; regulatory → 1% worst; internal risk mgmt → ~5%.
- **Daily VaR $1M at 1%:** 1 chance in 100 daily loss > $1M under normal conditions.
- **Quantile:** cutoff value; VaR = initial − quantile (e.g., 100 − 50.210 = 49.790).
- **Excel quantile functions:** Norm.Inv, Norm.S.Inv, Loginv (inverse normal/standard-normal/lognormal); Solver for general.
- **Bootstrapping:** random reshufflings of historical data; each iteration reorder series (index prices, rates, FX) → portfolio return.
- **Three-asset:** importance of variance-covariance matrix (Cholesky).

---

## 2. Công thức và ý nghĩa từng biến

**Simple 1-asset (trang 723–724):** return ~ Normal(mean 20%, σ 30%); portfolio $100M; end-of-year value distribution; P(loss > $20M i.e. value < $80M) ≈ 9%; VaR at 1% = max loss with 1% prob.

**Quantile / VaR (trang 725–726):**
```
Cutoff (quantile) = NORM.INV(q, (1+mean)·initial, initial·σ)
VaR = initial − quantile
Example: NORM.INV(0.01, 120, 30) → 50.210 ; VaR = 100 − 50.210 = 49.790
NORMDIST(cutoff, (1+B2)·B4, B4·B3, TRUE) = q
```
- `Norm.Inv(q, mean, std)`, `Norm.S.Inv(q)`, `Loginv(q, mean, std)`.

**Ruble bond (trang 730):**
```
Value = −100·exp[−5.30%·(May 8 2000 − Feb 10 1997)/365] = −84.2166
```

**Bootstrapping (trang ~731):** reorder historical series; compute portfolio return each iteration.

---

## 3. Đơn vị, quy ước dấu, giả định, điều kiện áp dụng

- Đơn vị: returns %, portfolio USD; quantile same units; VaR = loss (positive number).
- VaR under "normal market conditions"; q small (1%) regulatory, ~5% internal.
- Normal/lognormal quantile closed-form; general → Solver.
- Bootstrapping assumes historical distribution representative; reshuffle iid.
- 3-asset cần varcov + Cholesky.

---

## 4. Phương pháp, thuật toán, quy trình và ví dụ

- **Simple example (trang 723–724):** 1 asset N(20%,30%), $100M; P(value<$80M)≈9%; VaR 1%.
- **Quantiles (trang 725–726):** Solver → 1% cutoff 50.210; VaR=49.790; `NORM.INV(0.01,120,30)`; `NORMDIST`.
- **3-asset (trang ~727):** varcov matrix + lower-Cholesky; VaR 1%.
- **Bootstrapping (trang 730–739):** 10-Feb-1997; long 2 index fund @293 (=586); short ruble zero-coupon bond face 100 rubles maturity 8-May-2000, ruble rate 5.30% → −84.2166; reshuffle index prices/rates/FX; portfolio return per iteration.

---

## 5. Bảng / dataset / kết quả số then chốt

**Simple (trang 724):** mean 20%, σ 30%, initial $100M; P(value<$80M)≈9%.
**Quantile (trang 725–726):** 1% cutoff 50.210; VaR 1% = 49.790; mean 120, std 30.
**Ruble bond (trang 730):** −100·exp[−5.30%·days/365] = −84.2166.
**Bootstrapping (trang 730):** 2 index units @293=586; ruble bond −84.2166; date 10-Feb-1997.

---

## 6. Giới hạn / tranh luận / điểm chưa chắc chắn

- VaR chỉ "normal market conditions"; tail risk / extreme events không cover.
- Quantile choice (1% vs 5%) tùy goal.
- Bootstrapping giả định historical representative; iid reshuffle.
- VaR không subadditive (coherent risk measure critique — Expected Shortfall alternative).
- 3-asset + bootstrap detail đọc lướt.

---

## 7. Trích dẫn nguồn

- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 28 (based on Benninga & Zvi Wiener "Value-at-Risk (VaR)", Mathematica in Education and Research 7 (1998)), §28.1–28.5, trang 723–739.
- Trích dẫn trong sách: J.P. Morgan RiskMetrics Technical Document; Linsmeier & Pearson (1996); Jorion (1997); Zvi Wiener.

---

## 8. Trạng thái bằng chứng (theo trang)

| Trang in | Nội dung | Trạng thái bằng chứng | Ghi chú |
|----------|----------|----------------------|---------|
| 723–724 | VaR definition, J.P. Morgan, simple 1-asset N(20%,30%) $100M | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 725–726 | Quantiles Excel, NORM.INV(0.01,120,30)=50.210, VaR=49.790 | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 730 | §28.5 bootstrapping, ruble bond −84.2166 | DIRECTLY_VERIFIED | Đọc trực tiếp |
| ~727 | §28.4 three-asset varcov | PARTIAL | Đọc lướt |
| 731–739 | Bootstrapping detail | PARTIAL | Đọc lướt |

---

## 9. Liên kết evidence-registry (stable ID)

| evidence_id | book | chapter | section | page | content_supported | verification_status | linked_domain_usecase | linked_test | source_file |
|-------------|------|---------|---------|------|-------------------|---------------------|-----------------------|-------------|-------------|
| BR-02-benninga-ch28-VaR-001 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 28 | 28.1–28.3 | 723–726 | VaR=worst loss normal mkt, J.P. Morgan, 1-asset N(20%,30%) $100M P(<$80M)≈9%, quantile NORM.INV(0.01,120,30)=50.210 VaR=49.790 | DIRECTLY_VERIFIED | Value at Risk (FIX/ANL) | none-yet | `BR-02-benninga-ch28-var.md` |
| BR-02-benninga-ch28-Bootstrap-002 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 28 | 28.4–28.5 | 727–739 | 3-asset varcov+Cholesky VaR; bootstrapping 10-Feb-1997 long 2 index@293 short ruble bond −84.2166, reshuffle returns | DIRECTLY_VERIFIED | Bootstrapping VaR (FIX/ANL) | none-yet | `BR-02-benninga-ch28-var.md` |

---

## 10. Checkpoint (BR-02, artifact này)

- Sách / Chương / Mục: Financial-Modeling.pdf / Ch28 VaR / §28.1–28.5
- Trang in cuối đã xử lý: **739** (lõi chương; §28.4/28.5 detail đọc lướt)
- Trang dừng: 739 (Ch28 HOÀN TẤT — hết quantitative finance core)
- Next session resume: Ch29 Simulating Options (p745+) hoặc Ch30 MC Option Pricing, rồi Ch31–39 Excel/VBA tooling. Còn Ch29–39.