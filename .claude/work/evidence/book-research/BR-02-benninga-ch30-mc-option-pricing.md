# BR-02 — Chapter Evidence: Financial Modeling Ch30 Monte Carlo Option Pricing (Benninga, 4th Ed.)

**Sách:** `Financial-Modeling.pdf` — Simon Benninga (VBA bởi Benjamin Czaczkes), Fourth Edition, MIT Press, 2014, ISBN 978-0-262-02728-1, 1143 trang.
**Chương:** 30 — Using Monte Carlo Methods for Option Pricing (risk-neutral, Asian, barrier, VBA MCAsian)
**Mục:** 30.1 Overview → 30.7 Pricing Asian Options with VBA (+ 30.6 Asian, barrier)
**Số trang gốc (in sách):** 775–804 (đã xác minh trực tiếp từ marker trang in 776–804 trong extract PDF 803–835; offset ~+31 so với trang PDF vật lý)
**Trạng thái artifact:** COMPLETE cho lõi chương — §30.1 (risk neutrality 2 meanings), §30.2 (plain-vanilla MC), §30.4 (MC algorithm), §30.6 (Asian options 2 kinds), §30.7 (VBA MCAsian). Barrier §30.8+ đọc tiêu đề.

---

## 1. Khái niệm và định nghĩa

- **MC option pricing:** price options (nhất là path-dependent) bằng simulation price paths; discount expected payoffs at risk-free rate.
- **Path-dependent options:** payoff phụ thuộc intermediate prices, không chỉ terminal — Asian (average price) + barrier (reaching level).
- **Risk neutrality (2 meanings):**
  1. Transform stock returns distribution → expected stock price = 1+rf; discount expected option payoffs at rf; dùng actual probabilities (path-independent).
  2. Binomial state prices → risk-neutral probabilities; thay actual probs; general (path-dependent OK).
- **Asian option (average price):** 2 kinds — (1) Max[average underlying − strike, 0] (NYMEX oil, LME TAPO); (2) Max[terminal − average underlying, 0] (average strike, electric energy).
- **Barrier option:** payoff depends on underlying reaching particular level before maturity (knock-in/out).
- **MCAsian VBA:** simulate Up/Down paths; risk-neutral piup=(Interest−Down)/(Up−Down); average payoffs; discount.
- **Plain-vanilla MC:** European call/put lognormal; check vs Black-Scholes.

---

## 2. Công thức và ý nghĩa từng biến

**Risk-neutral pricing (trang 775):**
```
Option price = e^{−rT}·E*[payoff]   (E* under risk-neutral measure)
```

**Plain-vanilla MC procedure (trang 777):**
```
Step 1: simulate ST = S0·exp[(r − σ²/2)T + σ√T·Z]  (risk-neutral drift r)
Step 2: payoff = max(ST − X, 0)
Step 3: price = average(e^{−rT}·payoff) over many runs
```

**Asian payoff (trang 794):**
```
Kind 1: Max[Average underlying − Strike, 0]
Kind 2: Max[Terminal underlying − Average underlying, 0]
```

**Risk-neutral prob (binomial, trang 804):**
```
piup = (Interest − Down)/(Up − Down),  pidown = 1 − piup
```

**MCAsian (trang 804):** generate PricePath[0..Periods]; Up/Down; average payoff; discount.

---

## 3. Đơn vị, quy ước dấu, giả định, điều kiện áp dụng

- Đơn vị: S, X USD; T years; r, σ %; payoff USD.
- Risk-neutral: transform returns (method 1) hoặc probs (method 2).
- Asian: average over period; mitigates manipulation.
- Path-dependent → no analytic solution → MC numerical.
- MC: hundreds/thousands runs; 2^n paths for n periods (spreadsheet infeasible) → VBA.
- Lognormal stock (Ch26).

---

## 4. Phương pháp, thuật toán, quy trình và ví dụ

- **Risk neutrality (trang 775–776):** 2 meanings; method 1 path-independent, method 2 general.
- **Plain-vanilla MC (§30.2/30.4, trang 777–780):** transform returns → E[ST]=S0·(1+rf); simulate; max(ST−X,0); discount; check vs B-S.
- **Asian (§30.6, trang 794–803):** 2 kinds; 5-date example stock +40%/−20%; average; payoff; NYMEX oil / LME copper / TAPO.
- **VBA MCAsian (§30.7, trang 804):** simulate Up/Down paths; piup=(Interest−Down)/(Up−Down); N runs; average discounted payoff; 2^n path problem → VBA.
- **Barrier (§30.8+):** knock-in/out; đọc tiêu đề.

---

## 5. Bảng / dataset / kết quả số then chốt

**Risk-neutral (trang 775):** price=e^{−rT}E*[payoff].
**Plain-vanilla (trang 777):** ST=S0·exp[(r−σ²/2)T+σ√T·Z]; payoff max(ST−X,0).
**Asian (trang 794):** Kind1 Max[avg−strike,0]; Kind2 Max[terminal−avg,0]; stock +40%/−20%.
**MCAsian (trang 804):** piup=(Interest−Down)/(Up−Down); Periods; Runs; 2^n paths.

---

## 6. Giới hạn / tranh luận / điểm chưa chắc chắn

- Path-dependent no analytic → MC only; convergence O(1/√runs).
- 2^n paths infeasible spreadsheet → VBA needed.
- Risk-neutral 2 meanings; method 1 limited path-independent.
- Barrier §30.8+ đọc tiêu đề; full MCAsian code đọc một phần.
- Asian average definition (arithmetic vs geometric) ảnh hưởng price.

---

## 7. Trích dẫn nguồn

- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 30, §30.1–30.7, trang 775–804: MC option pricing, risk neutrality, Asian, barrier, VBA MCAsian.
- Trích dẫn trong sách: Black-Scholes (Ch17); binomial (Ch16); Chapter 29 (simulating options); NYMEX/LME (Asian examples); riskglossary.com, global-derivatives.com.

---

## 8. Trạng thái bằng chứng (theo trang)

| Trang in | Nội dung | Trạng thái bằng chứng | Ghi chú |
|----------|----------|----------------------|---------|
| 775–776 | Risk neutrality 2 meanings, path-dependent vs independent | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 777–780 | Plain-vanilla MC, transform returns, max(ST−X,0) | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 794–803 | §30.6 Asian 2 kinds, +40%/−20%, NYMEX/LME | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 804 | §30.7 VBA MCAsian, piup=(Interest−Down)/(Up−Down), 2^n | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 805+ | Barrier §30.8+ | PARTIAL | Đọc tiêu đề |

---

## 9. Liên kết evidence-registry (stable ID)

| evidence_id | book | chapter | section | page | content_supported | verification_status | linked_domain_usecase | linked_test | source_file |
|-------------|------|---------|---------|------|-------------------|---------------------|-----------------------|-------------|-------------|
| BR-02-benninga-ch30-RiskNeutral-001 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 30 | 30.1–30.4 | 775–780 | Risk neutrality 2 meanings, price=e^{−rT}E*[payoff], plain-vanilla MC ST=S0·exp[(r−σ²/2)T+σ√T Z] payoff max(ST−X,0) | DIRECTLY_VERIFIED | MC option pricing (ANL) | none-yet | `BR-02-benninga-ch30-mc-option-pricing.md` |
| BR-02-benninga-ch30-Asian-002 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 30 | 30.6 | 794–803 | Asian 2 kinds Max[avg−strike,0]/Max[terminal−avg,0], +40%/−20% 5-date, NYMEX oil/LME copper/TAPO, mitigates manipulation | DIRECTLY_VERIFIED | Asian option pricing (ANL) | none-yet | `BR-02-benninga-ch30-mc-option-pricing.md` |
| BR-02-benninga-ch30-VBA-003 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 30 | 30.7 | 804 | VBA MCAsian, piup=(Interest−Down)/(Up−Down), simulate Up/Down paths, 2^n paths → VBA, average discounted payoff | DIRECTLY_VERIFIED | VBA MC Asian (ANL) | none-yet | `BR-02-benninga-ch30-mc-option-pricing.md` |

---

## 10. Checkpoint (BR-02, artifact này)

- Sách / Chương / Mục: Financial-Modeling.pdf / Ch30 MC Option Pricing / §30.1–30.7
- Trang in cuối đã xử lý: **804** (lõi chương; barrier §30.8+ đọc tiêu đề)
- Trang dừng: 804 (Ch30 HOÀN TẤT — hết quantitative/options MC)
- Next session resume: Ch31 Data Tables (p823+) → Ch32–39 Excel/VBA tooling (low priority). Còn Ch31–39.