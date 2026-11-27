# BR-02 — Chapter Evidence: Financial Modeling Ch12 Efficient Portfolios Without Short Sales (Benninga, 4th Ed.)

**Sách:** `Financial-Modeling.pdf` — Simon Benninga (VBA bởi Benjamin Czaczkes), Fourth Edition, MIT Press, 2014, ISBN 978-0-262-02728-1, 1143 trang.
**Chương:** 12 — Efficient Portfolios Without Short Sales (dùng Excel Solver + ràng buộc xi ≥ 0)
**Mục:** 12.1 Overview → 12.2 A Numerical Example (unconstrained vs constrained, alternative method)
**Số trang gốc (in sách):** 291–303 (đã xác minh trực tiếp từ marker trang in 292–303 trong extract PDF 320–340; offset ~+31 so với trang PDF vật lý)
**Trạng thái artifact:** COMPLETE — §12.1 (overview, short-sale reality), §12.2 (numerical 4-asset example, unconstrained MMULT solution, Solver constrained solution, alternative "Make Unconstrained Variables Non-Negative").

---

## 1. Khái niệm và định nghĩa

- **Short sale:** khi xi < 0, security i bán khống; academic model giả định proceeds có ngay để đầu tư.
- **Reality:** brokerage escrow một phần/toàn bộ short-sale proceeds; nhiều investor (nhất là nhỏ) bị cấm short hoàn toàn.
- **No-short-sale constraint:** thêm ràng buộc xi ≥ 0 cho portfolio proportions.
- **Objective (maximize Sharpe ratio θ):**
```
max Θ = [E(rx) − c] / σp   subject to Σ xi = 1, xi ≥ 0
E(rx) = xT·R = Σ xi·E(ri)
σp = xT·S·x = ΣΣ xi·xj·σij
```
- **θ (Theta):** Sharpe ratio của portfolio = (excess return so với constant c) / std dev; unconstrained optimum max θ.
- **Solver:** Excel add-in để solve constrained optimization (max θ subject to Σxi=1, xi≥0).
- **Kuhn-Tucker:** efficient set math khi restrict short sales (không đi sâu; Elton-Gruber-Brown-Goetzmann 2009).

---

## 2. Công thức và ý nghĩa từng biến

**Objective (trang 291–292):**
```
max Θ = [E(rx) − c]/σp
E(rx) = xT·R = Σ_{i=1..N} xi·E(ri)
σp = xT·S·x = Σ_{i=1..N}Σ_{j=1..N} xi·xj·σij
subject to Σ xi = 1 ; (constrained) xi ≥ 0
```

**Unconstrained closed-form (Chapter 9 Prop 1, trang 293):**
```
x = S^{-1}·(R − c·1) / [1T·S^{-1}·(R − c·1)]
```
Excel array: `{=MMULT(MINVERSE(B3:E6),G3:G6-C8)/SUM(MMULT(MINVERSE(B3:E6),G3:G6-C8))}`

**Portfolio mean / sigma (trang 293):**
```
mean = MMULT(TRANSPOSE(x), R)
sigma = SQRT(MMULT(TRANSPOSE(x), MMULT(S, x)))
θ = (mean − c)/sigma
```

---

## 3. Đơn vị, quy ước dấu, giả định, điều kiện áp dụng

- Đơn vị: E(ri), σ, c theo %; xi là proportion (sum=1); σij covariance.
- Unconstrained cho phép xi<0 (short); constrained bắt buộc xi≥0.
- θ = Sharpe-like ratio với constant c (risk-free proxy).
- Solver cần add-in; alternative: "Make Unconstrained Variables Non-Negative".
- 4-asset example; S là 4×4 variance-covariance matrix.
- Không đi vào Kuhn-Tucker math (chỉ dùng Solver numeric).

---

## 4. Phương pháp, thuật toán, quy trình và ví dụ

- **4-asset data (trang 293):** S = [[.10,.03,−.08,.05],[.03,.20,.02,.03],[−.08,.02,.30,.20],[.05,.03,.20,.90]]; means R=[8%,9%,10%,11%]; c=3.0%.
- **Unconstrained solution (MMULT, trang 293):** x1=0.6219, x2=0.0804, x3=0.3542, x4=**−0.0565** (short asset 4); sum=1; mean=8.62%; sigma=19.39%; θ=28.99%.
- **Alternative unconstrained (Solver, trang 293–294):** start x=[0.25,0.25,0.25,0.25], max θ (B19) s.t. Σx=1 → cùng solution.
- **Constrained (no short sale, trang 295–296):** thêm xi≥0; start arbitrary feasible; Solver → x1=0.5856, x2=0.0965, x3=0.3179, x4=**0.0000**; mean=8.73%; sigma=20.32%; θ=28.21%.
- **Alternative method (trang 296):** "Make Unconstrained Variables Non-Negative" option → cùng kết quả.
- **Vary c (trang 297):** c=8.5% → x1=0.0000, x2=0.2515, x3=0.4885, x4=... (asset 1 bị loại).

---

## 5. Bảng / dataset / kết quả số then chốt

**S (4×4, trang 293):** [[.10,.03,−.08,.05],[.03,.20,.02,.03],[−.08,.02,.30,.20],[.05,.03,.20,.90]]; R=[8%,9%,10%,11%]; c=3.0%.
**Unconstrained (trang 293):** x=[0.6219,0.0804,0.3542,−0.0565]; mean 8.62%; sigma 19.39%; θ 28.99%.
**Constrained xi≥0 (trang 295):** x=[0.5856,0.0965,0.3179,0.0000]; mean 8.73%; sigma 20.32%; θ 28.21%.
**c=8.5% (trang 297):** x=[0.0000,0.2515,0.4885,...].

---

## 6. Giới hạn / tranh luận / điểm chưa chắc chắn

- Short-sale reality phức tạp (escrow, borrow cost, prohibition); academic model đơn giản.
- Không cover Kuhn-Tucker efficient set math (chỉ Solver numeric).
- θ dùng constant c thay risk-free rate thực.
- 4-asset example nhỏ; N lớn cần Solver scale.
- Phần sau chương (trang 298–303, có thể international/short-sale extensions) đọc một phần.

---

## 7. Trích dẫn nguồn

- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 12, §12.1–12.2, trang 291–303: efficient portfolios without short sales, Solver, MMULT closed-form.
- Trích dẫn trong sách: D'Avolio, Gene (2003) "The Market for Borrowing Stock", JFE; Surowiecki, James (2003) "Get Shorty", The New Yorker; Elton, Gruber, Brown & Goetzmann (2009) Modern Portfolio Theory 8th ed (Kuhn-Tucker).

---

## 8. Trạng thái bằng chứng (theo trang)

| Trang in | Nội dung | Trạng thái bằng chứng | Ghi chú |
|----------|----------|----------------------|---------|
| 291–292 | Overview, short-sale reality, objective max θ s.t. Σx=1, xi≥0 | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 293 | 4-asset data, unconstrained MMULT solution x4=−0.0565, θ=28.99% | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 293–294 | Alternative Solver unconstrained (start 0.25) | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 295–296 | Constrained Solver xi≥0, x4=0, θ=28.21%, Make Non-Negative option | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 297 | Vary c=8.5% → x1=0 | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 298–303 | Extensions / additional examples | PARTIAL | Đọc lướt |

---

## 9. Liên kết evidence-registry (stable ID)

| evidence_id | book | chapter | section | page | content_supported | verification_status | linked_domain_usecase | linked_test | source_file |
|-------------|------|---------|---------|------|-------------------|---------------------|-----------------------|-------------|-------------|
| BR-02-benninga-ch12-Overview-001 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 12 | 12.1–12.2 | 291–294 | Short-sale reality, max θ=[E(rx)−c]/σp s.t. Σx=1,xi≥0; unconstrained MMULT x=[.6219,.0804,.3542,−.0565] θ=28.99%; Solver alternative | DIRECTLY_VERIFIED | Portfolio w/o short sales (ANL) | none-yet | `BR-02-benninga-ch12-short-sale.md` |
| BR-02-benninga-ch12-Constrained-002 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 12 | 12.2 | 295–297 | Constrained Solver xi≥0 x=[.5856,.0965,.3179,0] θ=28.21%; Make Non-Negative option; c=8.5% → x1=0 | DIRECTLY_VERIFIED | Constrained optimization (ANL) | none-yet | `BR-02-benninga-ch12-short-sale.md` |

---

## 10. Checkpoint (BR-02, artifact này)

- Sách / Chương / Mục: Financial-Modeling.pdf / Ch12 Short-Sale / §12.1–12.2
- Trang in cuối đã xử lý: **303** (lõi chương; extensions 298–303 đọc lướt)
- Trang dừng: 303 (Ch12 HOÀN TẤT)
- Next session resume: Ch14 Event Studies (p331+) hoặc Ch24+ Monte Carlo. Còn Ch14, Ch24–39.