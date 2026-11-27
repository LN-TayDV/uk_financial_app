# BR-02 — Chapter Evidence: Financial Modeling Ch17 The Black-Scholes Model (Benninga, 4th Ed.)

**Sách:** `Financial-Modeling.pdf` — Simon Benninga (VBA bởi Benjamin Czaczkes), Fourth Edition, MIT Press, 2014, ISBN 978-0-262-02728-1, 1143 trang.
**Chương:** 17 — The Black-Scholes Model
**Mục:** 17.1 Overview → 17.7 Structured Securities (phần đầu); §17.8–17.9 (bang-for-buck, Black 1976 bond options) đọc tiêu đề
**Số trang gốc (in sách):** 441–457 (đã xác minh trực tiếp từ nội dung trang in; offset ~+31 so với trang PDF vật lý, chỉ dùng để mở file)
**Trạng thái artifact:** PARTIAL-COMPLETE — §17.1–17.7 (Black-Scholes/Merton, dividends, implied vol, structured) DIRECTLY_VERIFIED; §17.8–17.9 chưa đọc chi tiết.

---

## 1. Khái niệm và định nghĩa

- **Black-Scholes Model:** mô hình định giá quyền chọn châu Âu (European call/put) trên tài sản không trả cổ tức; dựa trên geometric Brownian motion, no-arbitrage, replicating portfolio.
- **Merton Dividend-Adjusted Model:** mở rộng Black-Scholes cho tài sản trả cổ tức (known dividends hoặc continuous dividend yield k); `C = S·e^{−kT}·N(d1) − X·e^{−rT}·N(d2)`.
- **d1, d2:** các biến chuẩn hóa; `N(·)` là hàm phân phối chuẩn tích lũy (NORMSDIST).
- **Implied volatility (σ ngầm định):** độ biến động làm cho giá model = giá thị trường; giải bằng Goal Seek/Solver hoặc VBA (CallVolatility/PutVolatility).
- **Put-Call parity:** `C − P = S·e^{−kT} − X·e^{−rT}` → put = call − S·e^{−kT} + X·e^{−rT}.
- **Structured security:** chứng khoán kết hợp cổ phiếu + options + bonds (ví dụ PPUP principal-protected).
- **Currency option (Merton):** tài sản cơ sở là đồng euro (trả "dividend" = lãi suất euro r€); `d1` dùng (rUS − r€).

---

## 2. Công thức và ý nghĩa từng biến

**Black-Scholes / Merton (trang 440):**
```
C = S·e^{−kT}·N(d1) − X·e^{−rT}·N(d2)
d1 = [ln(S/X) + (r − k + σ²/2)·T] / (σ·√T)
d2 = d1 − σ·√T
```
- `S`: giá tài sản cơ sở; `X`: giá thực hiện (exercise/strike); `T`: thời gian đáo hạn (năm)
- `r`: lãi suất phi rủi ro; `k`: dividend yield (continuous); `σ`: độ biến động (volatility)
- `N(·)`: CDF chuẩn; Excel `NORMSDIST(d1)`, `NORMSDIST(d2)`.

**Put (direct, trang 440):**
```
P = X·e^{−rT}·N(−d2) − S·e^{−kT}·N(−d1)
```

**Put-Call parity (trang 440):**
```
P = C − S·e^{−kT} + X·e^{−rT}
```

**d1 spreadsheet (SPY, trang 440):**
```
=(LN(B2/B3)+(B5-B6+0.5*B7^2)*B4)/(B7*SQRT(B4))
```
- B2=S, B3=X, B4=T, B5=r, B6=k, B7=σ.

**Currency option d1 (euro, trang 441):**
```
d1 = (LN(S/X)+(rUS − r€ + 0.5σ²)·T)/(σ·√T)
Call = (S·e^{−r€·T}·N(d1) − X·e^{−rUS·T}·N(d2))·(#euros)
```

**Discrete dividend adjustment (trang ~439):**
```
PV(dividend) = C·EXP(−r·((date − today)/365))
S_net = S − PV(dividends)
```

---

## 3. Đơn vị, quy ước dấu, giả định, điều kiện áp dụng

- Đơn vị: S, X, C, P theo giá (USD); T năm; r, k, σ theo %.
- Giả định Black-Scholes: geometric Brownian motion, σ và r hằng, no-arbitrage, European exercise, không ma sát.
- Merton: tài sản trả cổ tức liên tục với yield k (xấp xỉ DJ30).
- Currency: tài sản cơ sở là ngoại tệ trả lãi r€; dùng rUS − r€ trong d1.
- Implied vol: giải ngược σ từ giá thị trường; chỉ có nghiệm nếu giá hợp lệ (no-arb bounds).
- Structured securities đơn giản (PPUP) định giá được bằng Black-Scholes; path-dependent phức tạp cần Monte Carlo (Ch24–25).

---

## 4. Phương pháp, thuật toán, quy trình và ví dụ

- **SPY call/put (trang 440):** S=127.98, X=127, T=0.6329, r=5%, k=1.70%, σ=14% → d1=0.3122, d2=0.2008, N(d1)=0.6226, N(d2)=0.5796 → Call=7.51, Put=3.94 (direct & parity).
- **Currency option (euro, trang 441):** S=1.276 USD/euro, X=1.285, rUS=5%, r€=5.5%, T=0.0575, σ=4.70%, 10,000 euros/contract → d1=−0.6095, d2=−0.6208, N(d1)=0.2711, N(d2)=0.2674 → Call=23.69, Put=112.23.
- **Discrete dividends (trang ~439):** PV(div) = C·EXP(−r·((date−today)/365)); S_net = S − PV(div); so sánh implied vol có/không cổ tức (KO Jan 2007: CallVol 14.95%/12.19%, PutVol 15.15%/17.45%).
- **Implied volatility (trang ~442+):** Goal Seek/Solver giải σSP cho structured; VBA CallVolatility/PutVolatility.
- **Structured PPUP (trang 441–442):** $1000 + 50%·max(ST/S0−1,0) = zero-coupon bond + 50% call; định giá bằng Black-Scholes.

---

## 5. Bảng, biểu đồ hoặc kết quả thực nghiệm có liên quan

- Trang 440: bảng "MERTON'S DIVIDEND-ADJUSTED OPTION PRICING MODEL" (SPY: S=127.98, X=127, T=0.6329, r=5%, k=1.70%, σ=14%, d1=0.3122, Call=7.51, Put=3.94).
- Trang 441: bảng "PRICING AN OPTION TO BUY EUROS IN DOLLARS" (S=1.276, X=1.285, rUS=5%, r€=5.5%, σ=4.70%, Call=23.69, Put=112.23).
- Trang ~439: bảng implied vol KO Jan 2007 calls/puts (có vs không cổ tức).
- Trang 441–442: PPUP structured security payoff.

---

## 6. Giới hạn, trường hợp không áp dụng và rủi ro diễn giải sai

- Black-Scholes chỉ cho European options; American cần binomial (Ch16) hoặc early-exercise boundary.
- Giả định σ, r hằng → thực tế biến động; implied vol smile/skew vi phạm.
- Không dùng Black-Scholes cho path-dependent securities → cần Monte Carlo (Ch24–25, 30).
- Merton continuous-dividend là xấp xỉ; discrete dividends cần điều chỉnh S_net.
- Implied vol chỉ giải được nếu giá thị trường trong no-arb bounds; nếu không → vô nghiệm.
- Currency option: nhầm rUS vs r€ trong d1 → sai giá.

---

## 7. Trích dẫn chính xác (tác giả, sách, phiên bản, chapter/mục, số trang)

- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 17 "The Black-Scholes Model", §17.1–17.2, trang 440: Merton dividend-adjusted `C = S·e^{−kT}·N(d1) − X·e^{−rT}·N(d2)`, `d1 = [ln(S/X)+(r−k+σ²/2)T]/(σ√T)`, `d2 = d1−σ√T`; put direct & parity; SPY ví dụ (Call=7.51, Put=3.94).
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 17, §17.2–17.6, trang 440–441: currency option (euro) Merton với rUS−r€; discrete dividend adjustment `S_net=S−PV(div)`; implied volatility (Goal Seek/Solver, VBA CallVolatility/PutVolatility).
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 17, §17.7, trang 441–442: structured securities (PPUP = zero-coupon bond + 50% call); Black-Scholes pricing; path-dependent cần Monte Carlo (footnote 5).
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 17, §17.8–17.10, trang 457–462: Bang for the Buck with Options; Black (1976) bond option (chưa đọc chi tiết).

---

## 8. Trạng thái bằng chứng (theo trang)

| Trang in | Nội dung | Trạng thái bằng chứng | Ghi chú |
|----------|----------|----------------------|---------|
| 440 | Black-Scholes/Merton formula, SPY example | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 441 | Currency option (euro), structured securities | DIRECTLY_VERIFIED | Đọc trực tiếp |
| ~439 | Discrete dividend adjustment, implied vol | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 457–462 | Bang-for-buck, Black 1976 bond option | INVENTORIED | Chỉ tiêu đề, chưa đọc chi tiết |

---

## 9. Liên kết evidence-registry (stable ID)

| evidence_id | book | chapter | section | page | content_supported | verification_status | linked_domain_usecase | linked_test | source_file |
|-------------|------|---------|---------|------|-------------------|---------------------|-----------------------|-------------|-------------|
| BR-02-benninga-ch17-BS-001 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 17 | 17.1–17.2 | 440 | Black-Scholes/Merton C=S·e^{−kT}N(d1)−X·e^{−rT}N(d2), d1/d2, put & parity, SPY example | DIRECTLY_VERIFIED | Option pricing (ANL/PFL) | none-yet | `BR-02-benninga-ch17-blackscholes.md` |
| BR-02-benninga-ch17-Div-002 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 17 | 17.2–17.6 | 440–441 | Currency option (rUS−r€), discrete dividend S_net=S−PV(div), implied volatility (Goal Seek/VBA) | DIRECTLY_VERIFIED | Dividend/currency options (ANL) | none-yet | `BR-02-benninga-ch17-blackscholes.md` |
| BR-02-benninga-ch17-Struct-003 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 17 | 17.7 | 441–442 | Structured securities (PPUP = bond + 50% call), Black-Scholes pricing, path-dependent cần Monte Carlo | DIRECTLY_VERIFIED | Structured products (ANL) | none-yet | `BR-02-benninga-ch17-blackscholes.md` |

---

## 10. Checkpoint (BR-02, artifact này)

- Sách / Chương / Mục: Financial-Modeling.pdf / Ch17 Black-Scholes / §17.1–17.7 (+ §17.8–17.9 inventory)
- Trang in cuối đã xử lý: **442** (chi tiết); 462 (inventory)
- Trang dừng: 442 (§17.8 bang-for-buck, §17.9 Black 1976 bond option chưa đọc chi tiết)
- Next session resume: Ch17 §17.8–17.9 (p457–462) hoặc Ch18 Option Greeks (p467) hoặc Ch16 Binomial (p413).