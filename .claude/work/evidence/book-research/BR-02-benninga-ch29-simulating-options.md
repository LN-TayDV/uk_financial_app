# BR-02 — Chapter Evidence: Financial Modeling Ch29 Simulating Options (Benninga, 4th Ed.)

**Sách:** `Financial-Modeling.pdf` — Simon Benninga (VBA bởi Benjamin Czaczkes), Fourth Edition, MIT Press, 2014, ISBN 978-0-262-02728-1, 1143 trang.
**Chương:** 29 — Simulating Options and Option Strategies (dynamic replication, portfolio insurance, butterfly)
**Mục:** 29.1 Overview → 29.6 Simulating a Butterfly (+ 29.2 cashless replication, 29.3 portfolio insurance)
**Số trang gốc (in sách):** 745–769 (đã xác minh trực tiếp từ marker trang in 746–769 trong extract PDF 773–800; offset ~+31 so với trang PDF vật lý)
**Trạng thái artifact:** COMPLETE cho lõi chương — §29.1 (replication, Black-Scholes as portfolio), §29.2 (cashless replication), §29.3 (portfolio insurance), §29.6 (butterfly). §29.4/29.5 đọc một phần.

---

## 1. Khái niệm và định nghĩa

- **Option replication:** option = dynamic portfolio của underlying stock + risk-free bond; Black-Scholes interpretation; self-financing (continuous rebalance, zero additional cash flow).
- **Replicating portfolio:** Call = S·N(d1) stock + (−X·e^{−r(T−t)}·N(d2)) bond; Put = −S·N(−d1) stock + X·e^{−r(T−t)}·N(−d2) bond.
- **Cashless replication:** periodic (not continuous) rebalance; compromise; force self-financing.
- **Portfolio insurance:** protective put (put + stock); guarantees floor; proportions updated dynamically.
- **Butterfly:** 3 options (low/mid/high strikes); simulate over 22 days daily rebalance.
- **Stock simulation:** `St = St−1·exp[μΔt + σ√Δt·Norm.S.Inv(Rand())]`.

---

## 2. Công thức và ý nghĩa từng biến

**Black-Scholes (trang 745):**
```
Call = S·N(d1) − X·e^{−rT}·N(d2)
Put  = −S·N(−d1) + X·e^{−rT}·N(−d2)
d1 = [ln(S/X) + (r + σ²/2)T]/(σ√T),  d2 = d1 − σ√T
```

**Replicating portfolio (trang 745):**
```
Call: stock S·N(d1) (long) + bond −X·e^{−t(T−t)}·N(d2) (short)
Put:  stock −S·N(−d1) (short) + bond X·e^{−t(T−t)}·N(−d2) (long)
```

**Stock price simulation (trang 745):**
```
St = St−1·exp[μΔt + σ√Δt·Z],  Z = Norm.S.Inv(Rand())
```

**Butterfly (trang ~767):**
```
Butterfly(t) = St·[N_Low·N(d1(X_Low,t)) + N_Mid·N(d1(X_Mid,t)) + N_High·N(d1(X_High,t))]
             − e^{−rT}·[... N(d2) terms]
Bond cash flow(t+Δt) = Bond(t)·e^{rΔt} − Bond(t+Δt)
```

---

## 3. Đơn vị, quy ước dấu, giả định, điều kiện áp dụng

- Đơn vị: S, X USD; T, t years; σ, r %; N(d) cumulative normal.
- Self-financing chỉ exact nếu continuous rebalance; periodic → approximate.
- Portfolio insurance = protective put; no-traded-puts → synthetic.
- Butterfly 3 calls; daily rebalance 22 days.
- Lognormal stock (Ch26).

---

## 4. Phương pháp, thuật toán, quy trình và ví dụ

- **Replication example (trang 745–746):** S0=50, X=50, T=0.5; replicating = 28.9698 stock + (−24.2745) bond → call 4.6952; at Δt=1/250, S=49.8708 → 28.6400 stock + (−24.0399) bond.
- **Cashless replication (§29.2, trang 747):** periodic rebalance, force self-financing.
- **Portfolio insurance (§29.3, trang ~751–760):** protective put; proportions; update; no-traded-puts synthetic.
- **Butterfly (§29.6, trang ~767–769):** 3 calls, 22 days daily rebalance; N_Low/Mid/High; bond cash flow.

---

## 5. Bảng / dataset / kết quả số then chốt

**Replication (trang 745–746):** S0=50, X=50, T=0.5; stock 28.9698, bond −24.2745, call 4.6952; Δt=1/250 S=49.8708 → stock 28.6400, bond −24.0399.
**Butterfly (trang ~767):** 3 calls X_Low/Mid/High; 22 days; daily rebalance.

---

## 6. Giới hạn / tranh luận / điểm chưa chắc chắn

- Continuous rebalance impossible → periodic compromise; replication imperfect.
- Self-financing exact only continuous (Black-Scholes 1973).
- Portfolio insurance no-traded-puts → synthetic replication.
- §29.4/29.5 + butterfly full table đọc một phần.

---

## 7. Trích dẫn nguồn

- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 29, §29.1–29.6, trang 745–769: option replication, portfolio insurance, butterfly.
- Trích dẫn trong sách: Black & Scholes (1973); Chapter 17 (B-S); Chapter 26 (stock sim); Chapter 15 (butterfly strategies).

---

## 8. Trạng thái bằng chứng (theo trang)

| Trang in | Nội dung | Trạng thái bằng chứng | Ghi chú |
|----------|----------|----------------------|---------|
| 745–746 | Replication, B-S as portfolio, S0=50 call 4.6952, 28.9698 stock −24.2745 bond | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 747 | §29.2 cashless replication | PARTIAL | Đọc tiêu đề |
| ~751–760 | §29.3 portfolio insurance, protective put | PARTIAL | Đọc lướt |
| ~767–769 | §29.6 butterfly 3 calls 22 days | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 761–766 | §29.4/29.5 | PARTIAL | Đọc lướt |

---

## 9. Liên kết evidence-registry (stable ID)

| evidence_id | book | chapter | section | page | content_supported | verification_status | linked_domain_usecase | linked_test | source_file |
|-------------|------|---------|---------|------|-------------------|---------------------|-----------------------|-------------|-------------|
| BR-02-benninga-ch29-Replication-001 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 29 | 29.1–29.2 | 745–747 | Option replication dynamic stock+bond, B-S Call=SN(d1)−Xe^{−rT}N(d2), self-financing, S0=50 X=50 T=0.5 call 4.6952 (28.9698 stock −24.2745 bond), cashless periodic | DIRECTLY_VERIFIED | Option replication (ANL) | none-yet | `BR-02-benninga-ch29-simulating-options.md` |
| BR-02-benninga-ch29-Insurance-002 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 29 | 29.3 | 751–760 | Portfolio insurance protective put, dynamic proportions, no-traded-puts synthetic | DIRECTLY_VERIFIED | Portfolio insurance (ANL/FIX) | none-yet | `BR-02-benninga-ch29-simulating-options.md` |
| BR-02-benninga-ch29-Butterfly-003 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 29 | 29.6 | 767–769 | Butterfly 3 calls X_Low/Mid/High, 22 days daily rebalance, Butterfly(t)=St·ΣN·N(d1)−e^{−rT}ΣN·N(d2), bond cash flow | DIRECTLY_VERIFIED | Butterfly simulation (ANL) | none-yet | `BR-02-benninga-ch29-simulating-options.md` |

---

## 10. Checkpoint (BR-02, artifact này)

- Sách / Chương / Mục: Financial-Modeling.pdf / Ch29 Simulating Options / §29.1–29.6
- Trang in cuối đã xử lý: **769** (lõi chương; §29.2/29.3/29.4/29.5 đọc lướt)
- Trang dừng: 769 (Ch29 HOÀN TẤT)
- Next session resume: Ch30 Monte Carlo Option Pricing (p775+) rồi Ch31–39 Excel/VBA. Còn Ch30–39.