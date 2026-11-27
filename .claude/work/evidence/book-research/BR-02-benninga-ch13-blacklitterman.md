# BR-02 — Chapter Evidence: Financial Modeling Ch13 The Black-Litterman Approach to Portfolio Optimization (Benninga, 4th Ed.)

**Sách:** `Financial-Modeling.pdf` — Simon Benninga (VBA bởi Benjamin Czaczkes), Fourth Edition, MIT Press, 2014, ISBN 978-0-262-02728-1, 1143 trang.
**Chương:** 13 — The Black-Litterman Approach to Portfolio Optimization
**Mục:** 13.1 Overview → 13.5 BL Step 2 (opinions); §13.6 international allocation đọc tiêu đề
**Số trang gốc (in sách):** 305–317 (đã xác minh trực tiếp từ nội dung trang in; offset ~+31 so với trang PDF vật lý, chỉ dùng để mở file)
**Trạng thái artifact:** PARTIAL-COMPLETE — §13.1–13.5 (MPT problems, BL reverse optimization, views) DIRECTLY_VERIFIED; §13.6 chưa đọc.

---

## 1. Khái niệm và định nghĩa

- **Markowitz MPT:** tối ưu danh mục mean-variance (Ch8–12); thay đổi paradigm đầu tư (beta, alpha).
- **Vấn đề MPT mechanical:** dữ liệu lịch sử → dự báo lợi tức tương lai xấu; covariance & expected returns "unbelievable"; danh mục "optimal" điên rồ (huge long/short). DeMiguel et al. (2009): 1/N naive beats optimization.
- **Black-Litterman (BL, 1991 Goldman Sachs):** khởi đầu từ benchmark (universe assets); giả định benchmark không thể bị đánh bại (efficient) → reverse-engineer expected returns ngầm định; sau đó incorporate investor views.
- **BL "turns MPT on its head":** thay vì input data → derive optimal portfolio, BL giả định portfolio (benchmark) optimal → derive expected returns.
- **Implied returns:** vector lợi tức kỳ vọng ngầm định từ market weights (market's information).
- **Views:** ý kiến investor về lợi tức tài sản; do correlation, opinion về 1 tài sản ảnh hưởng tất cả.

---

## 2. Công thức và ý nghĩa từng biến

**Reverse optimization (BL Step 1, trang 313–314):**
```
Efficient portfolio proportions = S⁻¹·[E(portfolio returns) − rf·1]  (normalize to sum 1)
→ Expected portfolio returns = S·(Efficient proportions)·Normalizing + rf
```
- `S`: variance-covariance matrix; `rf`: risk-free rate.
- Giải ngược: từ market weights (benchmark proportions) suy ra expected returns ngầm định.

**Normalizing factor (Step 2 example, trang 317):**
```
Normalizing = (Anticipated benchmark return − T-bill rate) / [wᵀ·S·w]
```
- Spreadsheet: `=(B2-B3)/MMULT(MMULT(B8:K8,B12:K21),TRANSPOSE(B8:K8))` (B2=anticipated benchmark return, B3=T-bill, B8:K8=weights, B12:K21=cov matrix).
- Ví dụ: anticipated 1%/month, T-bill 0.40% → normalizing=2.12.

**BL master (concept, τ/Ω/P/Q):** posterior expected returns kết hợp implied returns (prior) + views (P·μ=Q với uncertainty Ω, scaling τ); correlation lan truyền opinion sang mọi tài sản.

---

## 3. Đơn vị, quy ước dấu, giả định, điều kiện áp dụng

- Đơn vị: returns theo % (monthly); market cap billion USD; S là var-cov.
- Giả định BL: benchmark (market-cap weighted) là optimal; investor đồng thuận market → mua benchmark; nếu có views → điều chỉnh.
- Benchmark proportions = market cap / total market cap.
- Normalizing factor scale để khớp anticipated benchmark return.
- Views lan truyền qua correlation (opinion 1 tài sản → ảnh hưởng toàn bộ expected returns).
- BL giảm extreme long/short của MPT mechanical.

---

## 4. Phương pháp, thuật toán, quy trình và ví dụ

- **Naive problem (Super Duper Fund, trang 307–312):** 10 cổ phiếu, 5 năm monthly data; MPT mechanical → danh mục điên rồ (huge long/short).
- **BL Step 1 (trang 313–316):** giả định benchmark efficient; reverse optimization `E(r) = S·w·normalizing + rf`; Joanna: anticipated benchmark 1%/month, T-bill 0.40%, normalizing=2.12; implied returns GM 0.96%, HD 1.05%, IP 0.77%...
- **BL Step 2 (trang 317+):** introduce views; ví dụ Joanna nghĩ GM = 1.1% (vs market 0.96%); do correlation → điều chỉnh mọi expected returns; "ADJUSTING THE BENCHMARK FOR AN ANALYST'S OPINION".

---

## 5. Bảng, biểu đồ hoặc kết quả thực nghiệm có liên quan

- Trang 307: bảng "PRICE AND MARKET CAP DATA FOR 10 COMPANIES" (5 năm monthly, 1 Jul 2006).
- Trang 314–316: reverse optimization (benchmark proportions, var-cov, implied returns).
- Trang 317: bảng "ADJUSTING THE BENCHMARK FOR AN ANALYST'S OPINION" (anticipated 1%, T-bill 0.40%, normalizing 2.12, GM/HD/IP/HPQ/MO/AXP/AA/DD/MRK/MMM implied returns 0.96%/1.05%/0.77%/1.36%/...).

---

## 6. Giới hạn, trường hợp không áp dụng và rủi ro diễn giải sai

- MPT mechanical (historical data) → danh mục phi thực tế; 1/N naive có thể outperform (DeMiguel 2009).
- BL giả định benchmark efficient — nếu sai → implied returns sai.
- Views lan truyền qua correlation → opinion sai 1 tài sản ảnh hưởng toàn bộ; cần uncertainty (Ω) hợp lý.
- Normalizing factor nhạy với anticipated benchmark return.
- BL không loại bỏ hoàn toàn extreme positions nếu views quá mạnh.

---

## 7. Trích dẫn chính xác (tác giả, sách, phiên bản, chapter/mục, số trang)

- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 13 "The Black-Litterman Approach to Portfolio Optimization", §13.1, trang 305–307: MPT (Markowitz/Sharpe/Lintner/Mossin); mechanical optimization thất bại (huge long/short); DeMiguel et al. (2009) 1/N; Black-Litterman (1991) benchmark efficient → reverse-engineer returns.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 13, §13.2–13.4, trang 307–316: naive problem (10 stocks Super Duper Fund); BL Step 1 reverse optimization `E(r)=S·w·normalizing+rf`; ví dụ normalizing=2.12, implied returns GM 0.96%...
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 13, §13.5, trang 317+: BL Step 2 views; Joanna GM=1.1% vs 0.96%; correlation lan truyền; "ADJUSTING THE BENCHMARK FOR AN ANALYST'S OPINION".
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 13, §13.6, trang ~320+: Using Black-Litterman for International Asset Allocation (chưa đọc).

---

## 8. Trạng thái bằng chứng (theo trang)

| Trang in | Nội dung | Trạng thái bằng chứng | Ghi chú |
|----------|----------|----------------------|---------|
| 305–307 | MPT problems, BL overview | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 307–316 | Naive problem, BL Step 1 reverse optimization | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 317+ | BL Step 2 views, normalizing=2.12 | DIRECTLY_VERIFIED | Đọc trực tiếp |
| ~320+ | International asset allocation | INVENTORIED | Chỉ tiêu đề |

---

## 9. Liên kết evidence-registry (stable ID)

| evidence_id | book | chapter | section | page | content_supported | verification_status | linked_domain_usecase | linked_test | source_file |
|-------------|------|---------|---------|------|-------------------|---------------------|-----------------------|-------------|-------------|
| BR-02-benninga-ch13-Overview-001 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 13 | 13.1–13.2 | 305–312 | MPT mechanical thất bại (huge long/short), DeMiguel 1/N, BL benchmark efficient → reverse-engineer | DIRECTLY_VERIFIED | Portfolio optimization critique (PFL) | none-yet | `BR-02-benninga-ch13-blacklitterman.md` |
| BR-02-benninga-ch13-Step1-002 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 13 | 13.3–13.4 | 313–316 | BL Step 1 reverse optimization E(r)=S·w·normalizing+rf, normalizing=2.12, implied returns GM 0.96% | DIRECTLY_VERIFIED | Reverse optimization (PFL) | none-yet | `BR-02-benninga-ch13-blacklitterman.md` |
| BR-02-benninga-ch13-Step2-003 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 13 | 13.5 | 317+ | BL Step 2 views (GM 1.1% vs 0.96%), correlation lan truyền opinion | DIRECTLY_VERIFIED | Views incorporation (PFL) | none-yet | `BR-02-benninga-ch13-blacklitterman.md` |

---

## 10. Checkpoint (BR-02, artifact này)

- Sách / Chương / Mục: Financial-Modeling.pdf / Ch13 Black-Litterman / §13.1–13.5 (+ §13.6 inventory)
- Trang in cuối đã xử lý: **317**
- Trang dừng: 317 (§13.6 international allocation chưa đọc)
- Next session resume: Ch13 §13.6 (international) hoặc Ch15 options intro (p413? no — Ch15 p~) hoặc Ch7 Leasing (p179).