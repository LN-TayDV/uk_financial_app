# BR-02 — Chapter Evidence: Financial Modeling Ch20 Duration (Benninga, 4th Ed.)

**Sách:** `Financial-Modeling.pdf` — Simon Benninga (VBA bởi Benjamin Czaczkes), Fourth Edition, MIT Press, 2014, ISBN 978-0-262-02728-1, 1143 trang.
**Chương:** 20 — Duration (Macaulay duration)
**Mục:** 20.1 Overview → 20.2 Two Examples (+ Excel Duration/MDuration)
**Số trang gốc (in sách):** 517–519 (đã xác minh trực tiếp từ nội dung trang in; offset ~+31 so với trang PDF vật lý, chỉ dùng để mở file)
**Trạng thái artifact:** PARTIAL-COMPLETE — §20.1–20.2 (Macaulay duration, examples, Excel functions) DIRECTLY_VERIFIED; §20.3+ (deeper meaning) chưa đọc.

---

## 1. Khái niệm và định nghĩa

- **Duration:** đo độ nhạy giá trái phiếu theo thay đổi lãi suất chiết khấu; duration cao → rủi ro cao.
- **Macaulay duration:** time-weighted average maturity của các payment; định nghĩa cho term structure phẳng (flat), discount rate r cho mọi payment.
- **Bond price:** `P = Σ Ct/(1+r)^t`, t=1..N; CN = principal + last interest.
- **MDuration (Excel):** `Duration/(1 + coupon payments per year)` — Excel gọi (hơi sai) là Macaulay duration.
- **Immunization:** dùng duration để phòng vệ danh mục trái phiếu (Ch21).

---

## 2. Công thức và ý nghĩa từng biến

**Bond price (trang 517):**
```
P = Σ_{t=1..N} Ct/(1+r)^t
```

**Macaulay duration (trang 517):**
```
D = (1/P)·Σ_{t=1..N} t·Ct/(1+r)^t
```
- `Ct`: payment tại t; `r`: discount rate (flat term structure); `P`: bond price.
- D = trung bình có trọng số thời gian của các payment.

**Spreadsheet duration term (trang 518):**
```
t*Ct / (Price*(1+YTM)^t)
D = SUM of column
```
- Bond A: D=7.5152; Bond B: D=6.7535.

**MDuration (Excel, trang 518–519):**
```
MDuration = Duration / (1 + Number of coupon payments per year)
Duration(settlement, maturity, coupon, yield, frequency, basis)
```

---

## 3. Đơn vị, quy ước dấu, giả định, điều kiện áp dụng

- Đơn vị: D theo năm; Ct, P theo USD; r, YTM theo %.
- Giả định: term structure phẳng (flat), discount rate r không đổi cho mọi t.
- Macaulay duration chỉ chính xác cho flat term structure; non-flat cần điều chỉnh.
- Bond A (7% coupon, 10y, par) D=7.5152 > Bond B (13% coupon, 10y, premium) D=6.7535 — coupon cao → duration thấp.
- Excel Duration vs MDuration: MDuration = Macaulay/(1+frequency).

---

## 4. Phương pháp, thuật toán, quy trình và ví dụ

- **Bond A:** face $1000, 7% coupon, 10y, YTM 7% → price $1000 (par); D=7.5152 (`=SUM(C5:C14)`, `=DURATION(...)`, `=dduration(...)`).
- **Bond B:** face $1000, 13% coupon, 10y remaining, YTM 7% → price $1421.41; D=6.7535.
- **Intuition:** PV first-year payoff Bond A=6.54% price, Bond B=8.55% → Bond B trả sớm hơn → duration thấp hơn.
- **Excel functions:** `Duration(settlement,maturity,coupon,yield,frequency,basis)`; VBA `dduration`.

---

## 5. Bảng, biểu đồ hoặc kết quả thực nghiệm có liên quan

- Trang 518: bảng "BASIC DURATION CALCULATION" (Bond A & B: Year, Ct, t*Ct/(Price*(1+YTM)^t); price A=1000, B=1421.41; duration A=7.5152, B=6.7535).
- Trang 518–519: ví dụ `=DURATION(DATE(1996,12,3),DATE(2006,12,3),7%,B2,1)`, `=dduration(A14,7%,B2,1)`.

---

## 6. Giới hạn, trường hợp không áp dụng và rủi ro diễn giải sai

- Macaulay duration chỉ đúng cho flat term structure; non-flat → sai.
- Duration là linear approximation; price-yield convexity (∂²P/∂r²) bỏ qua → sai cho thay đổi lãi suất lớn.
- Excel MDuration bị gọi sai là "Macaulay duration"; thực chất MDuration = Macaulay/(1+freq).
- Coupon cao → duration thấp; zero-coupon → duration = maturity.

---

## 7. Trích dẫn chính xác (tác giả, sách, phiên bản, chapter/mục, số trang)

- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 20 "Duration", §20.1, trang 517: duration = sensitivity bond price to interest rate; Macaulay duration `D=(1/P)Σ t·Ct/(1+r)^t`; bond price `P=Σ Ct/(1+r)^t`; flat term structure.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 20, §20.2, trang 517–518: Bond A (7%, 10y, par, D=7.5152) vs Bond B (13%, 10y, price 1421.41, D=6.7535); spreadsheet `t*Ct/(Price*(1+YTM)^t)`.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 20, §20.2, trang 518–519: Excel `Duration(settlement,maturity,coupon,yield,frequency,basis)`; `MDuration=Duration/(1+coupon payments per year)`; VBA `dduration`.

---

## 8. Trạng thái bằng chứng (theo trang)

| Trang in | Nội dung | Trạng thái bằng chứng | Ghi chú |
|----------|----------|----------------------|---------|
| 517 | Macaulay duration definition, bond price | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 517–518 | Bond A/B examples, D=7.5152/6.7535 | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 518–519 | Excel Duration/MDuration, dduration | DIRECTLY_VERIFIED | Đọc trực tiếp |

---

## 9. Liên kết evidence-registry (stable ID)

| evidence_id | book | chapter | section | page | content_supported | verification_status | linked_domain_usecase | linked_test | source_file |
|-------------|------|---------|---------|------|-------------------|---------------------|-----------------------|-------------|-------------|
| BR-02-benninga-ch20-Macaulay-001 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 20 | 20.1 | 517 | Macaulay duration D=(1/P)Σ t·Ct/(1+r)^t, bond price P=Σ Ct/(1+r)^t, flat term structure | DIRECTLY_VERIFIED | Bond duration (ANL/FIX) | none-yet | `BR-02-benninga-ch20-duration.md` |
| BR-02-benninga-ch20-Examples-002 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 20 | 20.2 | 517–518 | Bond A D=7.5152 vs Bond B D=6.7535, coupon cao→duration thấp, spreadsheet t*Ct/(Price*(1+YTM)^t) | DIRECTLY_VERIFIED | Duration examples (ANL/FIX) | none-yet | `BR-02-benninga-ch20-duration.md` |
| BR-02-benninga-ch20-Excel-003 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 20 | 20.2 | 518–519 | Excel Duration()/MDuration()=Duration/(1+freq), VBA dduration | DIRECTLY_VERIFIED | Excel duration functions (FIX) | none-yet | `BR-02-benninga-ch20-duration.md` |

---

## 10. Checkpoint (BR-02, artifact này)

- Sách / Chương / Mục: Financial-Modeling.pdf / Ch20 Duration / §20.1–20.2
- Trang in cuối đã xử lý: **519**
- Trang dừng: 519 (§20.3 deeper meaning chưa đọc; Ch21 immunization p520+ chưa đọc)
- Next session resume: Ch20 §20.3 (p519+) hoặc Ch21 Immunization (p520+) hoặc Ch7 Leasing (p179).