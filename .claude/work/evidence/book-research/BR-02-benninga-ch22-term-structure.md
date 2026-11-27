# BR-02 — Chapter Evidence: Financial Modeling Ch22 Modeling the Term Structure (Benninga, 4th Ed.)

**Sách:** `Financial-Modeling.pdf` — Simon Benninga (VBA bởi Benjamin Czaczkes), Fourth Edition, MIT Press, 2014, ISBN 978-0-262-02728-1, 1143 trang.
**Chương:** 22 — Modeling the Term Structure (Nelson-Siegel & Svensson) — đồng tác giả Dr. Alexander Suhov (Tel Aviv University).
**Mục:** 22.1 Overview → 22.8 Nelson-Siegel-Svensson (+ 22.9 summary)
**Số trang gốc (in sách):** 549–576 (đã xác minh trực tiếp từ marker trang in 550–576 trong extract PDF 578–625; offset ~+31 so với trang PDF vật lý)
**Trạng thái artifact:** COMPLETE cho lõi chương — §22.1–22.2 (overview, discount factors, YTM), §22.4 (fit NS functional form), §22.5 (4 NS properties), §22.8 (Svensson). Các mục trung gian (§22.3 multiple bonds, §22.6 Treasury notes, §22.7 computational) đọc một phần.

---

## 1. Khái niệm và định nghĩa

- **Bài toán term structure:** cho tập giá trái phiếu (cùng rủi ro), suy luận yields theo time-to-maturity / duration. Phức tạp vì YTM (IRR của giá + promised payments) không phải discount rate thuần.
- **Discount factor dt:** gắn cho payment mỗi kỳ; định nghĩa **pure discount yields**. Liên hệ Treasury STRIPS.
- **Hai cách định giá (mỗi maturity 1 bond):**
  1. Tính YTM mỗi bond (IRR của price + future payments).
  2. Tính discount factors time-dependent duy nhất: `Price = Σ Ct·dt`.
- **Nelson-Siegel (NS, 1987):** functional form fit term structure, 4 tham số (α1, α2, α3, β); cho phép nội suy rates ngoài data set + đo sensitivity theo structural factors.
- **Nelson-Siegel-Svensson (Svensson 1994):** thêm 2 tham số (α4, β2) cải thiện NS.
- **4 tính chất NS:** y(0)=α1+α2 (short rate); y(∞)=α1 (long rate); β = vị trí hump (β>0); α3 = độ lõm/lồi hump.

---

## 2. Công thức và ý nghĩa từng biến

**Định giá bằng discount factors (trang 554):**
```
Price = Σ_{t=1..N} Ct·dt
```
- `Ct`: promised payment tại t; `dt`: discount factor time t.

**Nelson-Siegel zero-coupon yield (trang 562–563, 567):**
```
y(t) = α1 + α2·[ (1 − e^{−tβ})/tβ − e^{−tβ} ] + α3·[ (1 − e^{−tβ})/tβ − e^{−tβ} ]
```
dạng rút gọn tương đương:
```
y(t) = α1 + (α2 + α3)·[ (1 − e^{−tβ})/(tβ) ] − α3·e^{−tβ}
```
- `α1`: long-term rate (y(∞)); `α1+α2`: short rate (y(0)); `β`: hump location (>0); `α3`: hump concavity/convexity.

**4 tính chất NS (trang 567–568):**
```
y(0)   = α1 + α2      (shortest-term rate; thường α1+α2 > 0)
y(∞)   = α1           (asymptotic long-term rate)
β > 0                 (điều kiện xác định; β lớn → upward-sloping, β nhỏ → humpy; β = vị trí hump)
α3: >0 concave, <0 convex, =0 flat (chỉ ảnh hưởng medium-term yields)
```

**Nelson-Siegel-Svensson (trang 573):**
```
y(t) = α1 + (α2 + α3)·[ (1 − e^{−tβ1})/(tβ1) ] − α3·e^{−tβ1} + α4·[ (1 − e^{−tβ2})/(tβ2) − e^{−tβ2} ]
```
- Thêm `α4`, `β2` (2 tham số mới) so với NS 4 tham số.

**Fit NS bằng Solver (trang 566):** minimize sum of squared differences `Σ (NS_rate − actual)^2`, biến quyết định α1,α2,α3,β (cell L6 = β).

---

## 3. Đơn vị, quy ước dấu, giả định, điều kiện áp dụng

- Đơn vị: y(t), α's theo %; β, t theo năm (β>0 bắt buộc); dt là discount factor (0<dt<1).
- Set bond phải **cùng rủi ro** (equal risk) và cùng time pattern interest payments.
- NS là functional form xấp xỉ; fit bằng least-squares (Solver), không phải closed-form.
- β>0; nếu term structure có hump, β điều khiển vị trí hump.
- α3 chỉ ảnh hưởng medium-term; không ảnh hưởng short/long yields.
- Svensson thêm 2 tham số → linh hoạt hơn NS nhưng phức tạp hơn.

---

## 4. Phương pháp, thuật toán, quy trình và ví dụ

- **Initial example (trang 554):** 15 bonds, annual coupon, face 100, maturity 1..15. Price giảm rồi tăng (96.60→89.74 đáy ở bond5→119.73), coupon 2.0%→9.0%, YTM 5.59%→6.85%. YTM tính qua triangular matrix của payments.
- **Fit NS (trang 563–566):** dùng Solver minimize squared error giữa NS rate và actual; β ở cell L6; kết quả Solver (trang 566): α1=0.09622, α2=−0.0198, α3=0.15235, β=1.84868, sum squares=1.4E-05, α1+α2=0.0764.
- **NS properties (trang 567–568):**
  - Property 1: y(0)=α1+α2.
  - Property 2: y(∞)=α1.
  - Property 3: β controls hump location; ví dụ β=0.3/0.7/1.0/1.3/4.0/12.0 — β lớn → upward, β nhỏ → humpy.
  - Property 4: α3=−0.4/0.0/0.8 với β=1.5 — α3>0 concave, <0 convex, =0 flat.
- **Summing up (trang 568):** initial values eyeball: α1+α2≈zero-term rate; α1≈long-term rate; β≈hump location; α3≈concavity/convexity.
- **Svensson (trang 573–574):** fit NSS cho Treasury notes, thêm α4, β2; kết quả qua Solver (table COMPUTING NSS, trang 574).

---

## 5. Bảng / dataset / kết quả số then chốt

**Initial 15-bond example (trang 554):** maturity 1–15, price 96.60/93.71/91.56/90.24/89.74/90.04/91.09/92.82/95.19/98.14/101.60/105.54/109.90/114.64/119.73; coupon 2.0%..9.0%; YTM 5.59%..6.85%.
**NS fit solution (trang 566):** α1=0.09622, α2=−0.0198, α3=0.15235, β=1.84868; SSE=1.4E-05; α1+α2=0.0764. dLS(t): 0.90094/0.79028/0.68743/0.60759/0.53867/0.48632/0.4327/0.39109/0.34733/0.32313/0.29448/... NS rate ≈ 11.00%/12.56%/13.17%/13.29%/13.18%/12.95%/12.70%/12.44%/12.21%/11.99%/11.80%/11.64%.
**NS β sweep (trang 567):** β=0.3/0.7/1.0/1.3/4.0/12.0.
**NS α3 sweep (trang 568):** α3=−0.4/0.0/0.8, β=1.5.

---

## 6. Giới hạn / tranh luận / điểm chưa chắc chắn

- NS là xấp xỉ least-squares; fit phụ thuộc initial values (phải eyeball hợp lý).
- β>0 bắt buộc; term structure không phải luôn có hump.
- Giả định equal-risk bonds; multiple bonds cùng maturity có thể inconsistent pricing (§22.3, đọc một phần).
- Chi tiết §22.6 Treasury notes (bất kỳ maturity date) và §22.7 computational improvement chưa đọc hết.
- Bảng NSS numeric (trang 574) chưa đọc chi tiết.

---

## 7. Trích dẫn nguồn

- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 22 (đồng tác giả Alexander Suhov), §22.1–22.8, trang 549–576: discount factors, YTM, Nelson-Siegel functional form + 4 properties, Nelson-Siegel-Svensson.
- Trích dẫn trong sách: Nelson & Siegel (1987); Svensson, Lars E.O. (1994) *Estimating and Interpreting Forward Interest Rates: Sweden 1992–1994*, IMF Working Paper 94/114.

---

## 8. Trạng thái bằng chứng (theo trang)

| Trang in | Nội dung | Trạng thái bằng chứng | Ghi chú |
|----------|----------|----------------------|---------|
| 549–554 | Overview, discount factors dt, Price=ΣCt·dt, 15-bond example | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 562–563 | Nelson-Siegel functional form (2 dạng) | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 566 | Solver fit NS: α1/α2/α3/β, SSE=1.4E-05 | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 567 | NS Property 1/2/3 (y(0),y(∞),β hump), β sweep | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 568 | NS Property 4 (α3), summing-up initial values | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 573 | Nelson-Siegel-Svensson algebraic form | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 574 | NSS Solver results table | PARTIAL | Bảng số chưa đọc hết |
| 555–561, 564–565, 569–572 | §22.3 multiple bonds, §22.6 Treasury notes, §22.7 | PARTIAL | Đọc lướt |

---

## 9. Liên kết evidence-registry (stable ID)

| evidence_id | book | chapter | section | page | content_supported | verification_status | linked_domain_usecase | linked_test | source_file |
|-------------|------|---------|---------|------|-------------------|---------------------|-----------------------|-------------|-------------|
| BR-02-benninga-ch22-NSForm-001 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 22 | 22.1–22.4 | 549–566 | Discount factors Price=ΣCt·dt, YTM, Nelson-Siegel form y(t)=α1+(α2+α3)(1−e^{−tβ})/(tβ)−α3e^{−tβ}, Solver fit α1=0.09622/α2=−0.0198/α3=0.15235/β=1.84868 | DIRECTLY_VERIFIED | Term structure fitting (FIX/ANL) | none-yet | `BR-02-benninga-ch22-term-structure.md` |
| BR-02-benninga-ch22-NSProps-002 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 22 | 22.5 | 567–568 | 4 NS properties: y(0)=α1+α2, y(∞)=α1, β>0 hump location, α3 concavity/convexity; initial-value eyeball rules | DIRECTLY_VERIFIED | NS parameter interpretation (FIX) | none-yet | `BR-02-benninga-ch22-term-structure.md` |
| BR-02-benninga-ch22-Svensson-003 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 22 | 22.8 | 573–574 | Nelson-Siegel-Svensson adds α4,β2 (6 params) y(t)=α1+(α2+α3)(1−e^{−tβ1})/(tβ1)−α3e^{−tβ1}+α4[(1−e^{−tβ2})/(tβ2)−e^{−tβ2}] | DIRECTLY_VERIFIED | NSS term structure (FIX/ANL) | none-yet | `BR-02-benninga-ch22-term-structure.md` |

---

## 10. Checkpoint (BR-02, artifact này)

- Sách / Chương / Mục: Financial-Modeling.pdf / Ch22 Term Structure / §22.1–22.8
- Trang in cuối đã xử lý: **576** (lõi chương)
- Trang dừng: 576 (§22.6/22.7 + NSS table đọc một phần; Ch23 Risky Bonds p577+ chưa đọc)
- Next session resume: Ch23 Risky Bonds (default probabilities/Markov, p577+) hoặc Ch7 Leasing (p179) hoặc quay lại Ch20 §20.3 tail.