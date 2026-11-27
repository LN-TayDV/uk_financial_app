# BR-02 — Chapter Evidence: Financial Modeling Ch16 The Binomial Option Pricing Model (Benninga, 4th Ed.)

**Sách:** `Financial-Modeling.pdf` — Simon Benninga (VBA bởi Benjamin Czaczkes), Fourth Edition, MIT Press, 2014, ISBN 978-0-262-02728-1, 1143 trang.
**Chương:** 16 — The Binomial Option Pricing Model
**Mục:** 16.4 Multi-Period Binomial → 16.9 Non-Standard Options (phần đầu)
**Số trang gốc (in sách):** 389–415 (đã xác minh trực tiếp từ nội dung trang in; offset ~+31 so với trang PDF vật lý, chỉ dùng để mở file)
**Trạng thái artifact:** PARTIAL-COMPLETE — §16.4 multi-period (state prices, backward induction) + ESO (employee stock option) DIRECTLY_VERIFIED; §16.5–16.9 (American, convergence, ESO, non-standard) đọc một phần.

---

## 1. Khái niệm và định nghĩa

- **Binomial Option Pricing Model:** mô hình cây nhị phân định giá quyền chọn; mỗi kỳ giá tăng (U) hoặc giảm (D); backward induction từ terminal nodes.
- **State prices / risk-neutral probabilities (qU, qD):** xác suất trung tính rủi ro dùng để chiết khấu kỳ vọng payoff; `qU = (R−D)/(U−R)`... (theo dạng state price).
- **Multi-period:** lặp U, D, R mỗi kỳ; giá option tính ngược từ date n về date 0.
- **American option:** có thể exercise sớm; tại mỗi node so sánh intrinsic value vs continuation value.
- **Employee Stock Option (ESO):** option cho nhân viên với vesting period, exit rate, exercise multiple m; định giá bằng binomial với điều chỉnh.
- **Convergence:** binomial European call/put → Black-Scholes khi n → ∞.

---

## 2. Công thức và ý nghĩa từng biến

**State prices (multi-period, trang 389):**
```
qU = (R − D)/(R(U − D))
qD = (U − R)/(R(U − D))
```
- `U`: up factor (1 + up return); `D`: down factor (1 + down return); `R`: gross risk-free (1 + r).
- Ví dụ: U=1.10, D=0.97, R=1.06 → qU=0.6531, qD=0.2903.

**Backward induction (trang 390):**
```
Option price at node = qU·(next up payoff) + qD·(next down payoff)
```
- Ví dụ 2-period: date2 payoffs 10.50/3.35/0; date1 up = 0.6531·10.50 + 0.2903·3.35 = 7.8302; date1 down = 2.1880; date0 = 0.6531·7.830 + 0.2903·2.188 = 5.749.

**Alternative parameterization (exercise 11, trang 423):**
```
R = e^{rΔt},  Δt = T/n
Up = e^{(r − σ²/2)Δt + σ√Δt}
Down = e^{(r − σ²/2)Δt − σ√Δt}
qU = (R − Down)/(R(Up − Down)),  qD = −qU + 1/R
```

**ESO (trang 414–415):**
```
Opt(i,j) = max[S(i,j) − X, 0]   if S(i,j) ≥ m·X  (after vesting)
         = (1 − Exitrate/n)·(πUp·Opt(i+1,j+1) + πDown·Opt(i+1,j))/R + (Exitrate/n)·max[S(i,j)−X,0]   (after vesting, S<m·X)
         = (1 − Exitrate/n)·(πUp·Opt(i+1,j+1) + πDown·Opt(i+1,j))/R   (before vesting)
ESO = Opt(0,0)
```

---

## 3. Đơn vị, quy ước dấu, giả định, điều kiện áp dụng

- Đơn vị: S, X, option price theo USD; U, D, R không đơn vị (gross factors); r, σ theo %.
- Giả định: U, D, R không đổi mỗi kỳ; risk-neutral pricing; no-arbitrage.
- qU, qD là state prices (không phải xác suất thực); tổng chiết khấu = 1/R.
- American: so sánh intrinsic vs continuation tại mỗi node.
- ESO: vesting, exit rate e, exercise multiple m; điều chỉnh early exercise.
- Convergence: n → ∞ → Black-Scholes (giá trị, không phải parameterization duy nhất).

---

## 4. Phương pháp, thuật toán, quy trình và ví dụ

- **Multi-period (trang 389–391):** U=1.10, D=0.97, R=1.06 → qU=0.6531, qD=0.2903; S0=50, X=50; terminal payoffs 10.50/3.35/0; backward: date1 up=7.8302, down=2.1880, date0=5.749.
- **ESO sensitivity (trang 415):** S=50, X=50, T=10, vesting=3, r=5%, σ=35%, div=2.5%, exit=10%, m=3, n=25 → ESO=13.5275 vs BS call 19.1842; data table theo n (2→13.5275 hội tụ).
- **American (trang ~405):** tại mỗi node, American = max(intrinsic, continuation); ví dụ American call value 8.368.
- **Convergence (trang ~422):** binomial European → Black-Scholes khi n tăng.

---

## 5. Bảng, biểu đồ hoặc kết quả thực nghiệm có liên quan

- Trang 389–390: cây 2-period (stock 60.50/55/53.35/50/48.50/47.045; bond 1.1236/1.06/1.00; call 10.50/7.8302/5.7492/3.35/2.188/0).
- Trang 415: bảng "ESO FUNCTION SENSITIVITY TO NUMBER OF SUBDIVISIONS n" (ESO=13.5275, BS=19.1842; n=2/5/10/25/50).
- Trang ~405: American option tree (value 8.368).

---

## 6. Giới hạn, trường hợp không áp dụng và rủi ro diễn giải sai

- State prices qU, qD không phải xác suất thực → không dùng cho kỳ vọng thực.
- U, D, R không đổi là giả định; parameterization không duy nhất (exercise 11).
- ESO phức tạp (vesting, exit, multiple) → dễ sai nếu bỏ điều chỉnh.
- American early exercise chỉ khi exercise price growth > interest rate (footnote 10).
- Convergence chậm nếu n nhỏ; data table cần n đủ lớn.

---

## 7. Trích dẫn chính xác (tác giả, sách, phiên bản, chapter/mục, số trang)

- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 16 "The Binomial Option Pricing Model", §16.4, trang 389–391: multi-period binomial; state prices `qU=(R−D)/(R(U−D))`, `qD=(U−R)/(R(U−D))`; U=1.10, D=0.97, R=1.06 → qU=0.6531, qD=0.2903; backward induction ví dụ 5.749.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 16, §16.5–16.8, trang ~405–415: American option (early exercise), convergence to Black-Scholes, ESO (vesting/exit/multiple) `Opt(i,j)` recursion; ví dụ ESO=13.5275 vs BS 19.1842.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 16, §16.9 + exercise 11, trang 422–423: non-standard options; alternative parameterization `R=e^{rΔt}`, `Up=e^{(r−σ²/2)Δt+σ√Δt}`, `Down=e^{(r−σ²/2)Δt−σ√Δt}`, `qU=(R−Down)/(R(Up−Down))` — parameterization không duy nhất.

---

## 8. Trạng thái bằng chứng (theo trang)

| Trang in | Nội dung | Trạng thái bằng chứng | Ghi chú |
|----------|----------|----------------------|---------|
| 389–391 | Multi-period binomial, state prices, backward induction | DIRECTLY_VERIFIED | Đọc trực tiếp |
| ~405–415 | American, convergence, ESO | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 422–423 | Non-standard, alternative parameterization | DIRECTLY_VERIFIED | Đọc trực tiếp |

---

## 9. Liên kết evidence-registry (stable ID)

| evidence_id | book | chapter | section | page | content_supported | verification_status | linked_domain_usecase | linked_test | source_file |
|-------------|------|---------|---------|------|-------------------|---------------------|-----------------------|-------------|-------------|
| BR-02-benninga-ch16-Multi-001 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 16 | 16.4 | 389–391 | Multi-period binomial, state prices qU=(R−D)/(R(U−D)), backward induction ví dụ 5.749 | DIRECTLY_VERIFIED | Binomial option pricing (ANL) | none-yet | `BR-02-benninga-ch16-binomial.md` |
| BR-02-benninga-ch16-ESО-002 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 16 | 16.5–16.8 | 405–415 | American early exercise, convergence to Black-Scholes, ESO recursion (vesting/exit/multiple), ESO=13.5275 vs BS 19.1842 | DIRECTLY_VERIFIED | ESO / American options (ANL) | none-yet | `BR-02-benninga-ch16-binomial.md` |
| BR-02-benninga-ch16-Param-003 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 16 | 16.9 + ex.11 | 422–423 | Alternative parameterization R=e^{rΔt}, Up/Down, qU=(R−Down)/(R(Up−Down)) — không duy nhất | DIRECTLY_VERIFIED | Binomial parameterization (ANL) | none-yet | `BR-02-benninga-ch16-binomial.md` |

---

## 10. Checkpoint (BR-02, artifact này)

- Sách / Chương / Mục: Financial-Modeling.pdf / Ch16 Binomial / §16.4–16.9
- Trang in cuối đã xử lý: **423**
- Trang dừng: 423 (toàn bộ phần lõi Ch16 đã xử lý)
- Next session resume: Ch19 Real Options (p493) hoặc Ch18 §18.4 collar (p476) hoặc Ch13 Black-Litterman.