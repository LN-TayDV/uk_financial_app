# BR-02 — Chapter Evidence: Financial Modeling Ch18 Option Greeks (Benninga, 4th Ed.)

**Sách:** `Financial-Modeling.pdf` — Simon Benninga (VBA bởi Benjamin Czaczkes), Fourth Edition, MIT Press, 2014, ISBN 978-0-262-02728-1, 1143 trang.
**Chương:** 18 — Option Greeks
**Mục:** 18.1 Overview → 18.4 Hedging a Collar (phần đầu)
**Số trang gốc (in sách):** 467–476 (đã xác minh trực tiếp từ nội dung trang in; offset ~+31 so với trang PDF vật lý, chỉ dùng để mở file)
**Trạng thái artifact:** PARTIAL-COMPLETE — §18.1–18.3 (Greeks, delta hedging) DIRECTLY_VERIFIED; §18.4 collar đọc tiêu đề.

---

## 1. Khái niệm và định nghĩa

- **Option Greeks:** các đạo hàm riêng của giá Black-Scholes theo tham số; đo lường rủi ro của option.
- **Delta (Δ):** `∂V/∂S` — độ nhạy giá option theo giá tài sản cơ sở; đo biến thiên giá option khi S thay đổi.
- **Gamma (Γ):** `∂²V/∂S²` — đạo hàm bậc hai theo S; độ lồi (convexity) của giá option; call và put có cùng gamma.
- **Vega (κ):** `∂V/∂σ` — độ nhạy theo độ biến động σ; call và put có cùng vega.
- **Theta (θ):** `−∂V/∂T` — độ nhạy theo thời gian đáo hạn (time decay); option thường mất giá theo thời gian.
- **Rho (ρ):** `−∂V/∂r` — độ nhạy theo lãi suất.
- **Delta hedging:** tái tạo option bằng danh mục cổ phiếu + trái phiếu với tỷ lệ theo Black-Scholes; rebalance liên tục → hedge hoàn hảo.

---

## 2. Công thức và ý nghĩa từng biến

**Merton (Black-Scholes mở rộng, trang 468):**
```
C = S·e^{−kT}·N(d1) − X·e^{−rT}·N(d2)
P = −S·e^{−kT}·N(−d1) + X·e^{−rT}·N(−d2)
d1 = [ln(S/X) + (r − k + σ²/2)·T]/(σ·√T),  d2 = d1 − σ·√T
```
- k=0 → Black-Scholes chuẩn; currency: S=exchange rate, k=foreign rate.

**Delta (trang 469):**
```
ΔCall = e^{−kT}·N(d1)
ΔPut  = e^{−kT}·(N(d1) − 1) = −e^{−kT}·N(−d1)
```

**Gamma (call = put, trang 469):**
```
Γ = e^{−kT}·N'(d1) / (S·σ·√T)
```
- `N'(x) = e^{−x²/2}/√(2π)` (PDF chuẩn).

**Vega (call = put, trang 469):**
```
κ = S·e^{−kT}·N'(d1)·√T
```

**Theta (trang 469):**
```
θCall = −S·e^{−kT}·N'(d1)·σ/(2√T) + k·S·e^{−kT}·N(d1) − r·X·e^{−rT}·N(d2)
θPut  = −S·e^{−kT}·N'(d1)·σ/(2√T) − k·S·e^{−kT}·N(−d1) + r·X·e^{−rT}·N(−d2)
```

**Rho (trang 469):**
```
ρCall = X·T·e^{−rT}·N(d2)
ρPut  = −X·T·e^{−rT}·N(−d2)
```

---

## 3. Đơn vị, quy ước dấu, giả định, điều kiện áp dụng

- Đơn vị: delta/gamma/vega/theta/rho theo đơn vị giá option; σ, r, k theo %.
- Delta ∈ [0,1] cho call, [−1,0] cho put (k=0); vega > 0; theta thường < 0 (time decay).
- Call và put cùng gamma và vega (Black-Scholes/Merton).
- Giả định Merton: tài sản trả cổ tức liên tục k; k=0 → Black-Scholes; currency dùng k=foreign rate.
- Delta hedge hoàn hảo chỉ khi rebalance liên tục; thực tế rebalance rời rạc → sai lệch.
- `N'(x)` là PDF chuẩn, `N(x)` là CDF (NORMSDIST).

---

## 4. Phương pháp, thuật toán, quy trình và ví dụ

- **Định nghĩa Greeks (trang 467–469):** bảng Greeks cho Merton (delta, gamma, vega, theta, rho) call & put; VBA appendix.
- **Delta hedging a call (trang 470–474, §18.3):** replicate ATM European call 12 tuần, S0=40, X=35, r=4%, σ=25% → BS value=5.44 (`=bsmertoncall(...)`); T=12/52=0.2308; hedging portfolio (stock+bond) rebalance hàng tuần; hedged payoff ≈ max[ST−X,0] nhưng lệch do rebalance rời rạc.
- **Figures 18.3/18.4 (trang ~471):** theta của call theo S và theo T.
- **Hedging a collar (trang 476+, §18.4):** collar = long stock + short call + long put; delta hedging collar (bank's problem).

---

## 5. Bảng, biểu đồ hoặc kết quả thực nghiệm có liên quan

- Trang 468–469: bảng Greeks Merton (delta, gamma, vega, theta, rho) call & put với công thức.
- Trang 470: bảng "DELTA HEDGING A CALL" (S=40, X=35, r=4%, σ=25%, T=0.2308, BS=5.44; portfolio value/cash flow hàng tuần).
- Figure 18.3 (trang ~471): theta call vs stock price.
- Figure 18.4 (trang ~471): theta call vs time.
- Trang 476+: collar hedging tables.

---

## 6. Giới hạn, trường hợp không áp dụng và rủi ro diễn giải sai

- Delta hedge hoàn hảo chỉ với rebalance liên tục; rời rạc → sai lệch (actual hedge payoff ≠ max[ST−X,0]).
- Theta "không phải luôn luôn âm" (tác giả lưu ý) — deep ITM/OTM có thể dương.
- Greeks theo Merton; k=0 mới về Black-Scholes; currency dùng k=foreign rate — nhầm k → sai Greeks.
- Vega/Gamma call=put chỉ đúng Black-Scholes/Merton; American/dividend rời rạc khác.
- Rho thường nhỏ, bỏ qua trong hedge ngắn hạn.

---

## 7. Trích dẫn chính xác (tác giả, sách, phiên bản, chapter/mục, số trang)

- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 18 "Option Greeks", §18.1, trang 467–468: định nghĩa Greeks (delta `∂V/∂S`, gamma `∂²V/∂S²`, vega `∂V/∂σ`, theta `−∂V/∂T`, rho `−∂V/∂r`); Merton formula.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 18, §18.2, trang 468–469: bảng Greeks Merton — `ΔCall=e^{−kT}N(d1)`, `ΔPut=−e^{−kT}N(−d1)`, `Γ=e^{−kT}N'(d1)/(Sσ√T)`, vega `S·e^{−kT}N'(d1)√T`, theta, rho; `N'(x)=e^{−x²/2}/√(2π)`.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 18, §18.3, trang 470–474: Delta Hedging a Call — S0=40, X=35, r=4%, σ=25%, T=12/52, BS=5.44 (`=bsmertoncall`); rebalance hàng tuần; hedged payoff ≈ max[ST−X,0] lệch do rời rạc.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 18, §18.4, trang 476+: Hedging a Collar (long stock + short call + long put); delta hedging collar (chưa đọc chi tiết).

---

## 8. Trạng thái bằng chứng (theo trang)

| Trang in | Nội dung | Trạng thái bằng chứng | Ghi chú |
|----------|----------|----------------------|---------|
| 467–468 | Định nghĩa Greeks, Merton formula | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 468–469 | Bảng Greeks (delta/gamma/vega/theta/rho) | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 470–474 | Delta hedging a call (BS=5.44) | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 476+ | Hedging a collar | INVENTORIED | Chỉ tiêu đề, chưa đọc chi tiết |

---

## 9. Liên kết evidence-registry (stable ID)

| evidence_id | book | chapter | section | page | content_supported | verification_status | linked_domain_usecase | linked_test | source_file |
|-------------|------|---------|---------|------|-------------------|---------------------|-----------------------|-------------|-------------|
| BR-02-benninga-ch18-Greeks-001 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 18 | 18.1–18.2 | 467–469 | Greeks (delta/gamma/vega/theta/rho) Merton formulas, N'(x) PDF, call=put gamma/vega | DIRECTLY_VERIFIED | Option Greeks / risk (ANL/PFL) | none-yet | `BR-02-benninga-ch18-greeks.md` |
| BR-02-benninga-ch18-DeltaHedge-002 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 18 | 18.3 | 470–474 | Delta hedging a call S0=40 X=35 r=4% σ=25% BS=5.44, rebalance weekly, discrete hedge deviation | DIRECTLY_VERIFIED | Delta hedging (ANL) | none-yet | `BR-02-benninga-ch18-greeks.md` |
| BR-02-benninga-ch18-Collar-003 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 18 | 18.4 | 476+ | Hedging a collar (long stock + short call + long put), bank's delta-hedge problem | INVENTORIED | Collar hedging (ANL) | none-yet | `BR-02-benninga-ch18-greeks.md` |

---

## 10. Checkpoint (BR-02, artifact này)

- Sách / Chương / Mục: Financial-Modeling.pdf / Ch18 Option Greeks / §18.1–18.3 (+ §18.4 inventory)
- Trang in cuối đã xử lý: **474** (chi tiết); 476 (inventory)
- Trang dừng: 474 (§18.4 collar chưa đọc chi tiết)
- Next session resume: Ch18 §18.4 collar (p476+) hoặc Ch16 Binomial (đã trích xuất) hoặc Ch19 Real Options.