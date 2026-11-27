# BR-02 — Chapter Evidence: Financial Modeling Ch23 Risky Bonds / Default-Adjusted Expected Returns (Benninga, 4th Ed.)

**Sách:** `Financial-Modeling.pdf` — Simon Benninga (VBA bởi Benjamin Czaczkes), Fourth Edition, MIT Press, 2014, ISBN 978-0-262-02728-1, 1143 trang.
**Chương:** 23 — Calculating Default-Adjusted Expected Bond Returns (rủi ro vỡ nợ, Markov transition, recovery rate, bond beta)
**Mục:** 23.1 Overview → 23.8 Computing Bond Beta (+ 23.9 summary)
**Số trang gốc (in sách):** 579–609 (đã xác minh trực tiếp từ marker trang in 580–609 trong extract PDF 605–660; offset ~+31 so với trang PDF vật lý)
**Trạng thái artifact:** COMPLETE cho lõi chương — §23.1 (overview, ratings), §23.2 (one-period expected return), §23.3 (Markov transition matrix Π, MMULT), §23.4 (numerical example IRR=4.61%), §23.6 (actual AMR bond, accrued interest, XIRR), recovery rates (Altman-Kishore 41%), §23.8 (bond beta via SML). §23.5/23.7 đọc một phần.

---

## 1. Khái niệm và định nghĩa

- **Expected return vs promised return:** YTM = promised return (IRR của market price + promised coupons + principal, giả định KHÔNG default). Expected return thấp hơn, phải tính cả **probability of default** + **recovery rate** + **transition giữa các mức creditworthiness**.
- **Recovery rate (λ):** % principal (face value) holder thu hồi khi default; thực tế = price của bond ngay sau financial distress event (không phải payoff cuối cùng trong bankruptcy).
- **Markov model:** dùng ratings transition matrix Π để tính expected return; trạng thái A,B,C (solvent, decreasing creditworthiness), D (first-time default, trả λ·F), E (default kỳ trước, trả 0 vĩnh viễn).
- **Ratings:** S&P / Moody's investment-grade (AAA/Aaa..BBB/Baa) vs speculative-grade (BB/Ba..D).
- **Bond beta:** CAPM risk measure cho debt; tính từ expected return qua SML.
- **Accrued interest:** phần coupon chưa trả từ last payment; US: invoice price = quoted price + accrued interest; EU: quoted = actual.

---

## 2. Công thức và ý nghĩa từng biến

**One-year bond expected return (trang 581–582):**
```
Expected year-end cash flow = π·(1+Q)·F + (1−π)·λ·F
Expected return = [π·(1+Q)·F + (1−π)·λ·F] / P − 1
```
- `F`: face value; `P`: price; `Q`: annual coupon rate; `π`: prob KHÔNG default cuối năm; `λ`: recovery fraction khi default.

**Transition matrix Π (trang 583):**
```
Π = [ πAA πAB πAC πAD 0 ;
      πBA πBB πBC πBD 0 ;
      πCA πCB πCC πCD 0 ;
      0   0   0   0   1 ;
      0   0   0   0   1 ]
```
- Row i→j = prob 1 kỳ từ rating i sang j. Hàng D,E luôn [0 0 0 0 1] (absorbing).

**Multi-period transition (trang 584):**
```
Π_t (t-kỳ) = Π^t   (dùng MMULT);  E[Payoff(t)] = Initial · Π^t · Payoff(t)
```

**Numerical Π (trang 583):**
```
A: 0.97 0.02 0.01 0    0
B: 0.05 0.80 0.15 0    0
C: 0.01 0.02 0.75 0.22 0
D: 0    0    0    0    1
E: 0    0    0    0    1
```

**Accrued interest (trang 592):**
```
Accrued interest = (Current date − Last interest date)/(Next interest date − Last interest date) · Periodic interest
```

**Bond beta — classical SML (trang 599–600):**
```
E(rd) = rf + βd·[E(rm) − rf]   ⇒   βd = (E(rd) − rf)/(E(rm) − rf)
```

**Bond beta — tax-adjusted SML (trang 600):**
```
rD = rf + βDebt·[E(rM) − rf·(1 − TC)]   ⇒   βDebt = (rD − rf)/(E(rM) − rf·(1−TC))
```
- `TC`: corporate tax rate.

---

## 3. Đơn vị, quy ước dấu, giả định, điều kiện áp dụng

- Đơn vị: F, P, cash flow theo USD; Q, λ, π, Π entries theo %/probability; return theo %.
- π + default prob = 1; mỗi row của Π sum = 1.
- D, E là absorbing states (hàng [0 0 0 0 1]).
- Recovery rate λ là % face value, KHÔNG phải bankruptcy settlement payoff.
- Expected return tính bằng IRR (maturity ≤ 40y) hoặc XIRR (actual dates).
- Chương abstract từ term-structure risk, chỉ xét default risk.
- Bond beta cần biết rf và E(rm); ví dụ E(rm)−rf=8.4%, rf=7%.

---

## 4. Phương pháp, thuật toán, quy trình và ví dụ

- **One-period example (trang 582):** F=100, P=90, Q=8%, default prob=20% (π=80%), λ=40% → expected CF=94.4, expected return=4.89% (`=B8/B3-1`).
- **Markov multi-period (trang 583–585):** Π 5×5; Π² = Π*Π qua MMULT; ví dụ bond B hôm nay → 2 kỳ sau: 9% A, 64.4% B, 23.3% C, 3.3% default D.
- **Numerical example (trang 587–588):** bond rated B, Q=7%, 5y, price 100% par, λ=50%; payoff vectors + Π; expected return = **IRR = 4.61%** (`=IRR(B20:AN20)`, hỗ trợ maturity ≤ 40y).
- **Actual AMR bond (trang 592–594):** CCC-rated AMR (American Airlines parent), issued 15-May-1991, matures 12-Mar-2021, coupon 10.55% semiannual (15 May/Nov), price 76.75% par (Yahoo 20-Jul-2005) + accrued interest; dùng XIRR + actual transition matrix; recovery 50% → expected return **2.49%**.
- **Recovery rates (trang 594):** Altman & Kishore table, defaulted bonds by 3-digit SIC 1971–1995; average recovery **41%** across industries (public utilities, chemicals, machinery, services, food, wholesale/retail, etc.).
- **Bond beta (trang 599–601):** classical SML βd=(E(rd)−rf)/(E(rm)−rf); ví dụ E(rd)=8%, rf=7%, MRP=8.4% → β=0.119; tax-adjusted βDebt=(rD−rf)/(E(rM)−rf(1−TC)), ví dụ rD=8%, rf=7%, TC=40%, MRP=8.4% → β=0.089; so sánh AMR bond betas (semiannual vs annual, classical vs tax-adjusted).

---

## 5. Bảng / dataset / kết quả số then chốt

**One-period (trang 582):** F=100, P=90, Q=8%, default 20%, λ=40% → E[CF]=94.4, E[return]=4.89%.
**Π numerical (trang 583):** A[.97,.02,.01,0,0]; B[.05,.80,.15,0,0]; C[.01,.02,.75,.22,0]; D/E[0,0,0,0,1].
**Π² (trang 584):** A[.9420,.0356,.0202,.0022,0]; B[.0900,.6440,.2330,.0330,0]; C[.0182,.0312,.5656,.1650,.2200]; D/E absorbing.
**Numerical 5y B-bond (trang 588):** Q=7%, λ=50%, price 100 → E[return]=IRR=4.61%.
**AMR bond (trang 593–594):** CCC, coupon 10.55% semiannual, price 76.75%, accrued interest (0.69 period), λ=50% → E[return]=2.49%.
**Recovery rates (trang 594):** average 41% (Altman-Kishore, 1971–1995).
**Bond beta (trang 600):** classical β=0.119 (E(rd)=8%, rf=7%, MRP=8.4%); tax-adjusted β=0.089 (TC=40%).

---

## 6. Giới hạn / tranh luận / điểm chưa chắc chắn

- Recovery rate λ là yếu tố then chốt, biến động lớn theo industry (avg 41%); λ giả định 50% trong ví dụ.
- Π numeric là ví dụ đơn giản (A/B/C/D/E); real rating system phức tạp hơn nhiều (§23.1).
- Markov giả định transition probabilities không đổi theo thời gian (homogeneous); thực tế có thể non-homogeneous.
- Chương abstract từ term-structure risk — chỉ xét default risk.
- §23.5 (realistic data), §23.7 chi tiết chưa đọc hết; bảng AMR betas chi tiết (semiannual vs annual) đọc một phần.

---

## 7. Trích dẫn nguồn

- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 23, §23.1–23.8, trang 579–609: default-adjusted expected return, Markov transition matrix, recovery rate, bond beta.
- Trích dẫn trong sách: Altman, Edward & Velore M. Kishore (recovery rates by SIC 1971–1995); S&P / Moody's ratings; CAPM/SML (Ch2, Ch8–11); tax-adjusted SML (§3.10).

---

## 8. Trạng thái bằng chứng (theo trang)

| Trang in | Nội dung | Trạng thái bằng chứng | Ghi chú |
|----------|----------|----------------------|---------|
| 579–581 | Overview, default risk, ratings S&P/Moody's, recovery % | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 581–582 | One-period expected return formula + example 4.89% | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 583 | Markov Π 5×5 numerical, interpretation | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 584–585 | Π²=Π*Π MMULT, 2-period probs | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 587–588 | Numerical 5y B-bond, E[return]=IRR 4.61% | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 592–594 | AMR bond, accrued interest, XIRR, E[return]=2.49%, recovery 41% | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 599–601 | Bond beta classical 0.119 / tax-adj 0.089, SML | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 586, 589–591, 595–598, 602–609 | §23.5 realistic data, §23.7, summary | PARTIAL | Đọc lướt |

---

## 9. Liên kết evidence-registry (stable ID)

| evidence_id | book | chapter | section | page | content_supported | verification_status | linked_domain_usecase | linked_test | source_file |
|-------------|------|---------|---------|------|-------------------|---------------------|-----------------------|-------------|-------------|
| BR-02-benninga-ch23-Markov-001 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 23 | 23.1–23.3 | 579–585 | Default-adjusted E[return], one-period π(1+Q)F+(1−π)λF /P−1, Markov Π 5×5 (A/B/C/D/E absorbing), Π²=MMULT | DIRECTLY_VERIFIED | Risky bond expected return (FIX) | none-yet | `BR-02-benninga-ch23-risky-bonds.md` |
| BR-02-benninga-ch23-Example-002 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 23 | 23.4–23.6 | 587–594 | 5y B-bond Q=7% λ=50% E[return]=IRR 4.61%; AMR CCC 10.55% price 76.75% XIRR E[return]=2.49%; recovery avg 41% (Altman-Kishore) | DIRECTLY_VERIFIED | AMR bond + recovery rates (FIX) | none-yet | `BR-02-benninga-ch23-risky-bonds.md` |
| BR-02-benninga-ch23-Beta-003 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 23 | 23.8 | 599–601 | Bond beta classical βd=(E(rd)−rf)/(E(rm)−rf)=0.119; tax-adj βDebt=(rD−rf)/(E(rM)−rf(1−TC))=0.089 | DIRECTLY_VERIFIED | Bond beta / SML (FIX/ANL) | none-yet | `BR-02-benninga-ch23-risky-bonds.md` |

---

## 10. Checkpoint (BR-02, artifact này)

- Sách / Chương / Mục: Financial-Modeling.pdf / Ch23 Risky Bonds / §23.1–23.8
- Trang in cuối đã xử lý: **609** (lõi chương)
- Trang dừng: 609 (§23.5/23.7 + AMR beta table đọc một phần; fixed-income chain Ch20–23 HOÀN TẤT)
- Next session resume: Ch7 Leasing (p179) hoặc Ch12 short-sale hoặc Ch24+ advanced (Monte Carlo) — hết fixed-income chain ưu tiên.