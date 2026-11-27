# BR-02 — Chapter Evidence: Financial Modeling Ch15 Introduction to Options (Benninga, 4th Ed.)

**Sách:** `Financial-Modeling.pdf` — Simon Benninga (VBA bởi Benjamin Czaczkes), Fourth Edition, MIT Press, 2014, ISBN 978-0-262-02728-1, 1143 trang.
**Chương:** 15 — Introduction to Options
**Mục:** 15.1 Overview → 15.6 Option Arbitrage Propositions (+ butterfly §15.5)
**Số trang gốc (in sách):** 361–377 (đã xác minh trực tiếp từ nội dung trang in; offset ~+31 so với trang PDF vật lý, chỉ dùng để mở file)
**Trạng thái artifact:** COMPLETE — toàn bộ Ch15 (p361–377) đã trích xuất DIRECTLY_VERIFIED.

---

## 1. Khái niệm và định nghĩa

- **Option:** chứng khoán cho holder quyền (không nghĩa vụ) mua (call) hoặc bán (put) 1 cổ phiếu tại giá predetermined trước/on/before ngày cụ thể.
- **Call (C):** quyền mua; **Put (P):** quyền bán.
- **Exercise/strike price (X):** giá mua/bán; **Expiration (T):** ngày đáo hạn; **Stock price (St, S0).**
- **American vs European:** American exercise on/before T; European chỉ tại T. Ghi chú: options giao dịch thực tế hầu hết American; công thức đơn giản (Black-Scholes) cho European; nhiều American call định giá như European (Prop 2), nhưng American put thì không.
- **At/in/out-of-the-money:** ATM (X=S0); ITM (S0−X>0 call, X−S0>0 put); OTM ngược.
- **Payoff patterns:** call buyer max[ST−X,0]; put buyer max[X−ST,0]; writer ngược dấu.
- **Arbitrage propositions:** lower/upper bounds + put-call parity không cần giả định phân phối.

---

## 2. Công thức và ý nghĩa từng biến

**Call lower bound (Prop 1, trang 373):**
```
C0 ≥ Max(S0 − X·e^{−rT}, 0)
```
- Ví dụ: S0=83, X=80, r=10%, T=0.5 → naive max(S0−X,0)=3; Prop1 = 83 − e^{−0.05}·80 = 6.902.

**Put lower bound (Prop 3, trang 375):**
```
P0 ≥ max(0, X·e^{−rT} − S0)
```

**Put-Call parity (Prop 4, trang 376):**
```
C0 + X·e^{−rT} = P0 + S0
```
- European call + bond(PV X) = European put + stock.

**Payoff (trang 363–364):**
```
Call buyer terminal = Max[ST − X, 0];  Put buyer terminal = Max[X − ST, 0]
```

**American call (Prop 2, trang ~374):** không dividends → American call = European (không early exercise); American put KHÔNG.

---

## 3. Đơn vị, quy ước dấu, giả định, điều kiện áp dụng

- Đơn vị: S, X, C, P theo USD; r continuously compounded; T năm.
- Giả định arbitrage: single risk-free rate, continuously compounded, PV(X at T)=X·e^{−rT}, no dividends (cho Prop 1/2).
- Prop 1/3/4 không cần giả định phân phối xác suất.
- American vs European: Prop 2 (American call = European) chỉ khi no dividends; American put khác.
- In/out-of-money chỉ so S0 vs X, KHÔNG tính option price.
- Butterfly/spread: kết hợp options cùng/different strikes.

---

## 4. Phương pháp, thuật toán, quy trình và ví dụ

- **Definitions (trang 361–362):** glossary call/put/X/T/St/option price; American vs European; ATM/ITM/OTM.
- **Payoff patterns (trang 363–364):** call/put buyer & writer cash flows; ví dụ MSFT 29 Nov calls 36,371 traded (100 units/contract).
- **Examples (trang 364–365):** MOST ACTIVE OPTIONS 22 Oct 2012 (XLF/SPY/QQQ/IWM/MSFT...).
- **Spreads/strategies (trang ~372, §15.5):** bull spread (buy low strike call + sell high strike call); butterfly (3 strikes).
- **Arbitrage (trang 373–377, §15.6):** Prop 1 (call lower bound 6.902 vs naive 3), Prop 2 (American call=European no div), Prop 3 (put lower bound), Prop 4 (put-call parity `C0+Xe^{−rT}=P0+S0`) — chứng minh bằng cash-flow table.

---

## 5. Bảng, biểu đồ hoặc kết quả thực nghiệm có liên quan

- Trang 363–364: bảng "Call Option Payoff Patterns" / "Put Option Payoff Patterns".
- Trang 365: bảng "MOST ACTIVE OPTIONS, 22 OCTOBER 2012".
- Trang 373: bảng "PROPOSITION 1—HIGHER LOWER BOUNDS FOR CALL PRICES" (S0=83, T=0.5, X=80, r=10%, naive 3, Prop1 6.902).
- Trang ~372: "Bull Spread Profit Chart".
- Trang 376: bảng "PUT-CALL PARITY" (cash-flow table 4 assets).

---

## 6. Giới hạn, trường hợp không áp dụng và rủi ro diễn giải sai

- Prop 1/2 (American call=European) chỉ khi no dividends; có dividend → early exercise có thể tối ưu.
- American put KHÔNG = European dù no dividends (Ch16 binomial).
- Put-call parity chỉ cho European; American cần điều chỉnh.
- In/out-of-money không tính option price → dễ nhầm "immediate profit".
- Lower bounds là điều kiện no-arbitrage, không phải giá trị đúng (giá trị đúng cần model: Ch16/17).

---

## 7. Trích dẫn chính xác (tác giả, sách, phiên bản, chapter/mục, số trang)

- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 15 "Introduction to Options", §15.1–15.2, trang 361–363: định nghĩa call/put/X/T/St; American vs European; ATM/ITM/OTM; cash flows buyer/writer.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 15, §15.3–15.5, trang 363–372: payoff patterns (call max[ST−X,0], put max[X−ST,0]); most active options 22 Oct 2012; spreads (bull), butterfly.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 15, §15.6, trang 373–377: arbitrage — Prop 1 call lower bound `C0≥Max(S0−Xe^{−rT},0)` (ví dụ 6.902); Prop 2 American call=European (no div); Prop 3 put lower bound `P0≥max(0,Xe^{−rT}−S0)`; Prop 4 put-call parity `C0+Xe^{−rT}=P0+S0`.

---

## 8. Trạng thái bằng chứng (theo trang)

| Trang in | Nội dung | Trạng thái bằng chứng | Ghi chú |
|----------|----------|----------------------|---------|
| 361–363 | Definitions, American/European, moneyness | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 363–365 | Payoff patterns, most active options | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 372 | Spreads, butterfly | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 373–377 | Arbitrage Prop 1/2/3/4, put-call parity | DIRECTLY_VERIFIED | Đọc trực tiếp |

---

## 9. Liên kết evidence-registry (stable ID)

| evidence_id | book | chapter | section | page | content_supported | verification_status | linked_domain_usecase | linked_test | source_file |
|-------------|------|---------|---------|------|-------------------|---------------------|-----------------------|-------------|-------------|
| BR-02-benninga-ch15-Defs-001 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 15 | 15.1–15.3 | 361–365 | Call/put/X/T, American vs European, moneyness, payoff patterns max[ST−X,0]/max[X−ST,0] | DIRECTLY_VERIFIED | Option fundamentals (ANL) | none-yet | `BR-02-benninga-ch15-intro-options.md` |
| BR-02-benninga-ch15-Prop-002 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 15 | 15.6 | 373–376 | Prop1 call lower bound C0≥Max(S0−Xe^{−rT},0) (6.902), Prop2 American call=European, Prop3 put lower bound | DIRECTLY_VERIFIED | Option bounds (ANL) | none-yet | `BR-02-benninga-ch15-intro-options.md` |
| BR-02-benninga-ch15-Parity-003 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 15 | 15.6 | 376–377 | Put-call parity C0+Xe^{−rT}=P0+S0 (European), proof via 4-asset cash-flow table | DIRECTLY_VERIFIED | Put-call parity (ANL) | none-yet | `BR-02-benninga-ch15-intro-options.md` |

---

## 10. Checkpoint (BR-02, artifact này)

- Sách / Chương / Mục: Financial-Modeling.pdf / Ch15 Introduction to Options / §15.1–15.6
- Trang in cuối đã xử lý: **377**
- Trang dừng: 377 (toàn bộ Ch15 p361–377 đã xử lý)
- Next session resume: Ch7 Leasing (p179) hoặc Ch12 short-sale (p248) hoặc bonds Ch20–23.