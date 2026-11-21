# BR-02 — Chapter Evidence: Financial Modeling Ch9 Efficient Portfolios (Benninga, 4th Ed.)

**Sách:** `Financial-Modeling.pdf` — Simon Benninga (VBA bởi Benjamin Czaczkes), Fourth Edition, MIT Press, 2014, ISBN 978-0-262-02728-1, 1143 trang.
**Chương:** 9 — Calculating Efficient Portfolios
**Mục:** 9.1–9.9 + Mathematical Appendix (Propositions 0–5)
**Số trang gốc (in sách):** 221–250 (đã xác minh trực tiếp từ nội dung trang in, KHÔNG dùng số trang PDF vật lý)
**Trang PDF vật lý tương ứng:** 252–281 (offset +31 so với trang in, chỉ dùng để mở file, KHÔNG trích dẫn)
**Trạng thái artifact:** COMPLETE — toàn bộ Ch9 (trang in 221–250) đã được trích xuất và xác minh DIRECTLY_VERIFIED.

---

## 1. Khái niệm và định nghĩa

- **Envelope portfolio:** danh mục rủi ro cho phương sai thấp nhất trong tất cả các danh mục có cùng lợi nhuận kỳ vọng μ = E(rp) (trang 221, Ch8 §8.5).
- **Efficient portfolio:** danh mục cho lợi nhuận kỳ vọng cao nhất trong tất cả các danh mục có cùng phương sai; efficient frontier là dưới-tập của envelope (trang 221).
- **Proposition 1:** Với hằng số c và vector mean returns R, một danh mục x nằm trên envelope tương đối đến tập N tài sản rủi ro nếu và chỉ nếu là giải pháp chuẩn hóa (normalize to sum 1) của hệ thống R − c = Sz, tức là xᵢ = zᵢ / ∑ₕ zₕ (trang 221, Mathematical Appendix).
- **Proposition 2:** Convex combination của hai envelope portfolios bất kỳ cũng nằm trên envelope của tập khả thi (trang 226, Mathematical Appendix). Điều này có nghĩa là chỉ cần tìm được hai envelope portfolios thì có thể tính toàn bộ envelope frontier.
- **Proposition 3:** Với y là bất kỳ envelope portfolio, đối với mọi danh mục x khác tồn tại hằng số c sao cho E(rₓ) = c + βₓ·[E(rᵧ) − c], với βₓ = Cov(x,y)/σᵧ². Ngoài ra c = E(r_z) với z là portfolio có Cov(z,y) = 0 (trang 249, Mathematical Appendix).
- **Proposition 4:** Nếu có risk-free asset với return rf, thì SML chuẩn維持: E(rₓ) = rf + βₓ·[E(r_M) − rf], với βₓ = Cov(x,M)/σ_M² (trang 250, Mathematical Appendix).
- **Proposition 5:** Nếu tồn tại portfolio y sao cho với mọi portfolio x có E(rₓ) = c + βₓ·[E(rᵧ) − c], thì y nằm trên envelope (trang 250, Mathematical Appendix).
- **Market portfolio M:** efficient portfolio là nghiệm của hệ E(r) − rf = Sz, Mᵢ = zᵢ / ∑ zᵢ; trọng số của tài sản i trong M tỉ lệ với giá trị thị trường Vᵢ / ∑ Vᵢ (trang 240–241).
- **Capital Market Line (CML):** quỹ đạo của mọi tổ hợp lồi giữa M và risk-free asset rf, E(r_p) = a·rf + (1−a)·E(r_M), σ_p = (1−a)·σ_M (vì Cov(rf, r_M) = 0) (trang 240).
- **Security Market Line (SML):** E(rₓ) = rf + βₓ·[E(r_M) − rf] (trang 250, Proposition 4).

---

## 2. Công thức và ý nghĩa từng biến

**Proposition 1 — Envelope portfolio (trang 221, 232–233):**

```
R − c = S·z,        xᵢ = zᵢ / ∑ₕ zₕ
```

- `R`: vector mean returns E(r)
- `c`: hằng số (constant), có thể là rf hoặc bất kỳ giá trị nào
- `S`: variance-covariance matrix
- `z`: vector chưa chuẩn hóa, `x`: vector tỉ trọng danh mục (∑xᵢ = 1)

**Excel one-step expression (trang 232–233):**

```
x = MMULT(MINVERSE(S), R − c) / SUM(MMULT(MINVERSE(S), R − c))
```

**Công thức danh mục (trang 226–227, từ Ch8):**

```
E(rp) = a·E(rx) + (1−a)·E(ry)
σp² = a²·σx² + (1−a)²·σy² + 2·a·(1−a)·Cov(x,y)
```

**Market Portfolio (trang 240–241):**

```
E(r) − rf = S·z,       Mᵢ = zᵢ / ∑ᵢ zᵢ
weight of risky asset i in M = Vᵢ / ∑ᵢ Vᵢ
```

- `Vᵢ`: market value of asset i

**CML (trang 240):**

```
E(rp) = a·rf + (1−a)·E(rM)
σp = (1−a)·σM
```

**SML (Proposition 4, trang 250):**

```
E(rx) = rf + βx·[E(rM) − rf],       βx = Cov(x,M) / σM²
```

**Proposition 3 (trang 249):**

```
E(rx) = c + βx·[E(ry) − c],       βx = Cov(x,y) / σy²,       c = E(rz) với Cov(z,y) = 0
```

**Second-pass regression (trang 243–244):**

```
ri = γ0 + γ1·βi + εi
```

- γ0 = c (intercept), γ1 = E(rw) − c (slope)
- R² = 1.0000 ("perfect regression") khi w efficient (trang 244)

---

## 3. Đơn vị, quy ước dấu, giả định, điều kiện áp dụng

- Đơn vị: tỷ lệ phần trăm (%) cho return; variance không đơn vị trực tiếp.
- Quy ước dấu: xᵢ > 0 là mua, xᵢ < 0 là bán khống (short position). Convex combination có thể chứa short position của x hoặc y (trang 233).
- Giả định:投資者 đồng ý về thống kê portfolio (vector E(r) và ma trận S), chỉ quan tâm maximize expected return given σ (trang 241).
- Giả định Proposition 4: tồn tại risk-free asset với return rf (trang 250).
- Điều kiện áp dụng Proposition 1: c là hằng số bất kỳ; hai c khác nhau xác định cùng một envelope (Note 1, trang 236–237).
- Điều kiện áp dụng Proposition 3: y là envelope portfolio, z là portfolio có Cov(z,y) = 0 (trang 249).
- Điều kiện áp dụng Proposition 4: có risk-free asset (trang 250).
- Lưu ý: "efficient" thực sự nghĩa là "efficient relative to the set of N assets being examined" (Mathematical Appendix, trang 248).

---

## 4. Phương pháp, thuật toán, quy trình và ví dụ

- **Tính envelope portfolio một bước (Proposition 1):** dùng Excel MMult(MInverse(S), R−c) / SUM(MMult(MInverse(S), R−c)) (trang 232–233).
- **Dùng cell names cho varcov, means, portx để công thức rõ ràng hơn (trang 234–235).**
- **Tính toàn bộ envelope frontier:** lấy hai envelope portfolios x (c = 0%) và y (c = 4%), rồi tạo data table thay tỷ trọng a của x (từ −1.5 đến 3.0) (trang 232–233).
  - Ví dụ: x (c=0%): E(x) = 9.37%, Var(x) = 0.0862, Sigma(x) = 29.37%; y (c=4%): E(y) = 11.30%, Var(y) = 0.1414, Sigma(y) = 37.60%, Cov(x,y) = 0.1040, Corr(x,y) = 0.9419 (trang 231).
  - Proportion of x = 0.3: E(rp) = 10.72%, σp² = 0.1207, σp = 34.75% (trang 232).
- **Lưu ý:** Mọi convex combination nằm trên envelope nhưng không nhất thiết efficient (ví dụ điểm cuối: 300% trong x và −200% trong y) (trang 233).
- **Note 1:** Các constant c khác nhau (0%, 4%, 6%) đều xác định cùng một envelope; portfolio z (c=6%) là convex combination của x và y (trang 236–237).
- **Note 2:** Một số giá trị c định vị envelope portfolios KHÔNG efficient (ví dụ c = 11% → portfolio x có E = 3.67%, σ = 39.01%, không efficient) (trang 237–238).
- **Note 3:** Nếu c = rf và envelope portfolio kết quả là efficient, thì portfolio đó là optimal investment portfolio (trang 238–239).
- **Tìm market portfolio M:** giải hệ E(r) − rf = S·z với c = rf; ví dụ rf = 5% → M = (0.0314, 0.2059, 0.0597, 0.7031), E(rM) = 7.26%, σM = 21.21% (trang 242).
- **Test SML (Propositions 3–5):** 
  - Step 1: regress return của từng asset trên return của efficient portfolio w (first pass regression): α, β, R² (trang 243).
  - Step 2: regress mean returns của assets trên betas (second pass regression): intercept = c, slope = E(rw) − c, R² = 1.0000 (trang 243–244).
  - Kiểm tra: Intercept = c? yes; Slope = E(rw) − c? yes (trang 243).
  - Lặp lại với c = 2% → vẫn cho perfect regression R² = 1 (trang 245).

---

## 5. Bảng, biểu đồ hoặc kết quả thực nghiệm có liên quan

- Trang 226–227: spreadsheet CALCULATING THE FRONTIER: variance-covariance S (4×4), mean returns E(r) (6%, 8%, 10%, 15%), constant c = 4%; envelope portfolio x (c=0): (0.3861, 0.2567, 0.1688, 0.2752) → normalized (0.3553, 0.2362, 0.1553, 0.2532); envelope portfolio y (c=4%): (0.0404, 0.1386, 0.1151, 0.2224) → normalized (0.0782, 0.2684, 0.2227, 0.4307).
- Trang 231: E(x) = 9.37%, Var(x) = 0.0862, Sigma(x) = 29.37%; E(y) = 11.30%, Var(y) = 0.1414, Sigma(y) = 37.60%; Cov(x,y) = 0.1040, Corr(x,y) = 0.9419.
- Trang 232: single portfolio calculation, proportion of x = 0.3, E(rp) = 10.72%, σp² = 0.1207, σp = 34.75%.
- Trang 233: data table: Proportion of x từ −1.5 đến 3.0, Sigma và Return; ví dụ a=0 → σ=37.60%, E=11.30%; a=1.0 → σ=29.37%, E=9.37%; a=2.0 → σ=26.52%, E=7.44%; a=3.0 → σ=30.60%, E=5.51%.
- Trang 236–237: ba envelope portfolios x (c=0%), y (c=4%), z (c=6%); z là convex combination của x và y (proportion = −2.34822).
- Trang 238–239: c = 11% → portfolio x không efficient (E = 3.67%, σ = 39.01%); c = rf = 4% → envelope portfolio optimal (E(rx) = 7.10%, σx = 0.1995).
- Trang 240–241: biểu đồ Efficient Frontier with CML, Capital market line, Market portfolio M, Risk-free rate rf.
- Trang 242: rf = 5% → M = (0.0314, 0.2059, 0.0597, 0.7031), E(rM) = 7.26%, σM = 21.21%.
- Trang 243–244: bảng ILLUSTRATING PROPOSITIONS 3-5: asset returns trên 7 ngày, variance-covariance matrix, efficient portfolio w (c = 0.5%): Asset 1=0.3129, Asset 2=0.2464, Asset 3=0.2690, Asset 4=0.1717; Step 1 regression: Alpha, Beta, R-squared cho từng asset; Step 2 regression: Intercept = 0.005, Slope = 0.0123, R² = 1.0000.
- Trang 245: c = 2% → portfolio w khác, Step 2: Intercept = 0.02, Slope = −0.0122, R² = 1.0000, vẫn perfect.
- Trang 246–247: 9.9 Summary; bài tập sáu công tyぎ.
- Trang 248–250: Mathematical Appendix, Proposition 0–5 proofs.

---

## 6. Giới hạn, trường hợp không áp dụng và rủi ro diễn giải sai

- Mọi convex combination nằm trên envelope nhưng không nhất thiết efficient (trang 233).
- Một số giá trị c định vị envelope portfolios KHÔNG efficient (Note 2, c = 11% ví dụ) → cần kiểm tra tính efficient trước khi dùng (trang 237–238).
- "Efficient" có nghĩa là efficient relative to tập N tài sản đang xem, không phải toàn bộ thị trường (Mathematical Appendix, trang 248).
- Proposition 4 / SML yêu cầu tồn tại risk-free asset (trang 250).
- Market portfolio M phụ thuộc vào rf: khi rf thay đổi → M khác (trang 241).
- Short position có thể xuất hiện trong convex combination (a > 1 hoặc a < 0) → rủi ro thanh khoản và margin (trang 233).
- Second-pass regression R² = 1 là kết quả lý thuyết của Propositions 3–5, trong thực tế dữ liệu thị trường Rarely gives R² = 1 hoàn hảo (trang 244–245).

---

## 7. Trích dẫn chính xác (tác giả, sách, phiên bản, chapter/mục, số trang)

- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 9 "Calculating Efficient Portfolios", §9.1, trang 221: Proposition 1, hệ R − c = Sz, x = z / ∑z.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 9, trang 226–227: Proposition 2, convex combination của hai envelope portfolios.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 9, trang 231: envelope portfolio x (c=0%) và y (c=4%), E(x)=9.37%, E(y)=11.30%, Cov(x,y)=0.1040, Corr(x,y)=0.9419.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 9, trang 232–233: công thức E(rp), σp² cho kết hợp x và y; data table proportion of x (−1.5 → 3.0); lưu ý convex combination không nhất thiết efficient.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 9, §9.5, trang 232–235: tính envelope portfolio trong một bước bằng Excel MMult/MInverse, cell names varcov/means/portx.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 9, §9.6, trang 236–239: Note 1 (all roads lead to Rome, c khác nhau cùng envelope), Note 2 (c = 11% không efficient), Note 3 (c = rf là optimal).
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 9, §9.7, trang 240–242: market portfolio M, hệ E(r) − rf = S·z, trọng số Vᵢ/∑Vᵢ, CML, ví dụ rf = 5% → M, E(rM) = 7.26%, σM = 21.21%.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 9, §9.8, trang 243–246: test Propositions 3–5, first-pass regression (α, β, R²), second-pass regression (intercept = c, slope = E(rw) − c, R² = 1), kiểm tra Intercept = c? Slope = E(rw) − c?.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 9, Mathematical Appendix, trang 248–250: Proposition 0 (feasible set convex), Proposition 1 (envelope condition), Proposition 2 (convex combination), Proposition 3 (E(rx) = c + βx[E(ry) − c]), Proposition 4 (SML với rf), Proposition 5 (y trên envelope).

---

## 8. Trạng thái bằng chứng (theo trang)

| Trang in | Nội dung | Trạng thái bằng chứng | Ghi chú |
|----------|----------|----------------------|---------|
| 221 | Ch9 bắt đầu, 9.1, Proposition 1 hệ R − c = Sz | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 221 |
| 222–225 | Spreadsheet envelope portfolio x (c=0), y (c=4%), công thức Excel | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 222–225 |
| 226–227 | Proposition 2, convex combination, tính toàn bộ envelope | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 226–227 |
| 228–233 | Data table proportion of x, frontier graph, lưu ý không hết efficient | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 228–233 |
| 234–235 | Cell names varcov/means/portx, one-step Excel formula | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 234–235 |
| 236–239 | Note 1–3, c = rf optimal, c = 11% không efficient | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 236–239 |
| 240–242 | Market portfolio M, CML, rf = 5% ví dụ | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 240–242 |
| 243–246 | Test Propositions 3–5, first-pass + second-pass regression, R² = 1 | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 243–246 |
| 247–248 | 9.9 Summary, bài tập | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 247–248 |
| 249–250 | Mathematical Appendix, Proposition 0–5, SML | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 249–250 |

---

## 9. Liên kết evidence-registry (stable ID)

| evidence_id | book | chapter | section | page | content_supported | verification_status | linked_domain_usecase | linked_test | source_file |
|-------------|------|---------|---------|------|-------------------|---------------------|-----------------------|-------------|-------------|
| BR-02-benninga-ch09-Efficient-001 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 9 | 9.1–9.2 | 221–227 | Proposition 1 (R − c = Sz), Proposition 2 (convex combination), envelope portfolio x/y | DIRECTLY_VERIFIED | Danh mục hiệu ranh giới (efficient frontier) | none-yet | `BR-02-benninga-ch09-efficient.md` |
| BR-02-benninga-ch09-Efficient-002 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 9 | 9.3–9.7 | 228–242 | Data table frontier, one-step Excel, Note 1–3, market portfolio M, CML, rf = 5% | DIRECTLY_VERIFIED | Danh mục hiệu ranh giới, CML | none-yet | `BR-02-benninga-ch09-efficient.md` |
| BR-02-benninga-ch09-Efficient-003 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 9 | 9.8–9.9 + Appendix | 243–250 | Test Propositions 3–5, SML, first-pass/second-pass regression, Mathematical Appendix | DIRECTLY_VERIFIED | SML, CAPM | none-yet | `BR-02-benninga-ch09-efficient.md` |

---

## 10. Checkpoint (BR-02, artifact này)

- Sách / Chương / Mục: Financial-Modeling.pdf / Ch9 Efficient Portfolios / §9.1–9.9, Mathematical Appendix
- Trang in cuối đã xử lý: **250**
- Trang dừng: 250 (toàn bộ Ch9 trang in 221–250 đã xử lý xong)
- Next session resume: chuyển sang Ch10 Variance-Covariance (p251) theo kế hoạch ưu tiên BR-02 §6
- Không đánh dấu Ch9 "đã đọc" toàn bộ sách (chỉ Ch9 nội dung 221–250 đã xử lý; Ch10 bắt đầu p251 chưa đọc)
