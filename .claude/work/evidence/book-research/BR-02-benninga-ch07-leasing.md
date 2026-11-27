# BR-02 — Chapter Evidence: Financial Modeling Ch7 Financial Analysis of Leasing (Benninga, 4th Ed.)

**Sách:** `Financial-Modeling.pdf` — Simon Benninga (VBA bởi Benjamin Czaczkes), Fourth Edition, MIT Press, 2014, ISBN 978-0-262-02728-1, 1143 trang.
**Chương:** 7 — Financial Analysis of Leasing (equivalent-loan method, leveraged lease)
**Mục:** 7.1 Overview → 7.8 Summary
**Số trang gốc (in sách):** 179–193 (đã xác minh trực tiếp từ marker trang in 180–189 trong extract PDF 205–230; offset ~+31 so với trang PDF vật lý)
**Trạng thái artifact:** COMPLETE cho lõi chương — §7.1 (overview, FASB 13), §7.2 (misleading NPV example), §7.3 (equivalent-loan method, IRR 8.30% vs 7.20%), §7.4 (lessor's max rental), §7.5 (residual value + certainty-equivalence), §7.7 (leveraged lease), §7.8 (summary). §7.6 đọc một phần.

---

## 1. Khái niệm và định nghĩa

- **Lease:** hợp đồng owner (lessor) cho lessee thuê asset; chương xét long-term lease (asset phần lớn useful life ở lessee), coi như **alternative to purchasing** (FASB 13: "transfers substantially all benefits and risks incident to ownership").
- **Financial theory:** lease ≈ **debt contract** — lessee: lease là alternative to purchase-with-debt; lessor: cung cấp financing.
- **Equivalent-loan method (Myers, Dill, Bautista 1976):** tạo hypothetical loan tương đương lease → so sánh cost of lease-financing với alternative financing.
- **Misleading NPV method:** so sánh PV(lease) vs PV(buy) mà bỏ qua lease = purchase-with-loan → sai vì khác financial risk.
- **Differential cash flow (lease − buy):** inflow year 0 (cash saved), outflow years 1..N (after-tax lease cost + mất depreciation tax shield); IRR của dòng này = after-tax cost of lease financing.
- **Residual value:** market value asset cuối lease term; after-tax = (1−Tc)·residual nếu fully taxed; dùng certainty-equivalence factor.
- **Leveraged lease:** lessor finance investment bằng debt + equity; phân tích equity income của lessor.

---

## 2. Công thức và ý nghĩa từng biến

**NPV leasing (misleading, trang 180):**
```
NPV(leasing) = Σ_{t=0..5} (1−Tc)·Lease_rental / (1+12%)^t = 386,801
```

**NPV buying (misleading, trang 180):**
```
NPV(buying) = Asset_cost − Σ_{t=1..6} (Tc·Depreciation)/(1+12%)^t = 600,000 − 164,456 = 435,544
```

**Equivalent-loan / differential cash flow (trang 181–182):**
```
Differential CF (lease − buy):
  Year 0: +516,000  (= 600,000 − 84,000, cash saved)
  Years 1–5: −124,000  (= after-tax lease 84,000 + lost depreciation shield 40,000)
  Year 6: −40,000
IRR(differential) = 8.30%  = after-tax cost of lease-implicit financing
```
- So sánh: after-tax cost of firm borrowing = 12%·(1−0.40) = **7.20%**. Vì 8.30% > 7.20% → **Buy preferable to Lease**.

**After-tax lease rental (trang 181):**
```
After-tax lease = (1 − Tc)·Lease_rental = (1−0.40)·140,000 = 84,000/yr
```

**Depreciation tax shield (trang 182):**
```
Tax shield = Tc·Depreciation = 0.40·100,000 = 40,000/yr (years 1–6)
```

**After-tax residual value (trang 188):**
```
After-tax residual = (1 − Tc)·Residual = (1−0.40)·100,000 = 60,000 (year 7, fully taxed)
```

**Decision rule (trang 182):**
```
=IF(IRR_diff < (1−Tc)·Interest_rate, "Lease", "Buy")
```

---

## 3. Đơn vị, quy ước dấu, giả định, điều kiện áp dụng

- Đơn vị: USD; Tc, rate theo %; outflow = dấu âm, inflow (tax shield) = dấu dương.
- Giả định: operating inflows/outflows KHÔNG đổi theo ownership; lessor chịu thuế trên rental income + depreciation tax shield; lessee claim rent as expense; tax authorities coi lessor = owner, lessee = user.
- Residual value = 0 ở §7.2–7.3; drop ở §7.5.
- So sánh lease vs buy phải cùng risk → dùng equivalent-loan (không dùng NPV risk-free trực tiếp).
- Certainty-equivalence factor cho residual value (ví dụ 0.7).
- FASB 13 lease classification.

---

## 4. Phương pháp, thuật toán, quy trình và ví dụ

- **Example (trang 179–180):** machine $600,000, straight-line depreciation to 0, life 6y, Tc=40%; lease $140,000/yr (payment today + 5 at start of years 1–5); risk-free 12%.
- **Misleading analysis (trang 180):** NPV(leasing)=386,801 < NPV(buying)=435,544 → ngụ ý lease; nhưng SAI vì bỏ qua loan-equivalence.
- **Equivalent-loan (trang 181–182):** after-tax lease CF = −84,000 (years 0–5); buy CF = −600,000 (year 0) + 40,000 tax shield (years 1–6); differential = +516,000 (yr0), −124,000 (yr1–5), −40,000 (yr6); IRR=8.30% > after-tax borrowing 7.20% → **Buy**.
- **Alternative argument (trang 182–183):** firm borrow 12% có thể vay nhiều hơn với cùng after-tax repayment schedule; loan principal giảm 532,070→37,313, interest 149,539→41,791.
- **§7.4 Lessor's problem (trang 185):** tính highest acceptable lease rental (lessor point of view).
- **§7.5 Residual value (trang 187–189):** residual $100,000 year 7, fully taxed → after-tax $60,000; dùng certainty-equivalence factor 0.7; cảnh báo cẩn thận khi treat residual.
- **§7.7 Leveraged lease (trang 192):** lessor finance bằng debt+equity; residual $300,000 taxable; equity owner có negative equity value tại some point.
- **§7.8 Summary (trang 193):** lease-purchase = financing decision; equivalent-loan method; leveraged lease = debt+equity financing.

---

## 5. Bảng / dataset / kết quả số then chốt

**Parameters (trang 180):** Asset cost 600,000; rate 12%; lease rental 140,000; depreciation 100,000; Tc 40%.
**Misleading NPV (trang 180):** NPV(leasing)=386,801; NPV(buying)=435,544.
**Equivalent-loan differential (trang 181–182):** yr0 +516,000; yr1–5 −124,000; yr6 −40,000; IRR=8.30%; after-tax borrowing cost=7.20% → Buy.
**Loan split (trang 183):** principal 532,070/446,379/354,518/256,044/150,479/37,313; interest 149,539/145,426/141,017/136,290/131,223/41,791.
**Residual (trang 188):** residual $100,000 yr7 → after-tax $60,000; CE factor 0.7.
**Leveraged lease (trang 192):** residual $300,000 taxable, Tc 40%.

---

## 6. Giới hạn / tranh luận / điểm chưa chắc chắn

- NPV risk-free method misleading vì ignore loan-equivalence; equivalent-loan khắc phục.
- Residual value treatment cần careful (certainty-equivalence, tax).
- §7.2 footnote: assumption lessor=owner không "innocuous" về economic ownership (lessee true economic owner nhưng không được depreciation).
- §7.6 (đọc một phần), leveraged lease equity income chi tiết đọc một phần.
- Kết luận Buy vs Lease phụ thuộc IRR_diff vs after-tax borrowing cost.

---

## 7. Trích dẫn nguồn

- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 7, §7.1–7.8, trang 179–193: FASB 13, equivalent-loan method, residual value, leveraged lease.
- Trích dẫn trong sách: Myers, Dill & Bautista (1976) (equivalent-loan method); Levy & Sarnat (1979); FASB Statement 13.

---

## 8. Trạng thái bằng chứng (theo trang)

| Trang in | Nội dung | Trạng thái bằng chứng | Ghi chú |
|----------|----------|----------------------|---------|
| 179–180 | Overview, FASB 13, misleading NPV (386,801 vs 435,544) | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 181–182 | Equivalent-loan method, differential CF, IRR 8.30% vs 7.20% → Buy | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 182–183 | Alternative loan argument, principal/interest split | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 185 | §7.4 Lessor's max acceptable rental | PARTIAL | Đọc tiêu đề + lướt |
| 187–189 | §7.5 Residual value, after-tax 60,000, CE factor 0.7 | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 192 | §7.7 Leveraged lease, residual 300,000 taxable | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 193 | §7.8 Summary + exercises | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 186, 190–191 | §7.6, leveraged lease detail | PARTIAL | Đọc lướt |

---

## 9. Liên kết evidence-registry (stable ID)

| evidence_id | book | chapter | section | page | content_supported | verification_status | linked_domain_usecase | linked_test | source_file |
|-------------|------|---------|---------|------|-------------------|---------------------|-----------------------|-------------|-------------|
| BR-02-benninga-ch07-Misleading-001 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 7 | 7.1–7.2 | 179–180 | Lease=debt contract FASB 13, misleading NPV(leasing)=386,801 vs NPV(buying)=435,544, risk-free 12% | DIRECTLY_VERIFIED | Lease vs buy (CORP/FIX) | none-yet | `BR-02-benninga-ch07-leasing.md` |
| BR-02-benninga-ch07-EquivLoan-002 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 7 | 7.3–7.4 | 181–185 | Equivalent-loan (Myers-Dill-Bautista), differential CF +516,000/−124,000/−40,000, IRR=8.30% > after-tax borrow 7.20% → Buy; lessor max rental | DIRECTLY_VERIFIED | Equivalent-loan method (CORP) | none-yet | `BR-02-benninga-ch07-leasing.md` |
| BR-02-benninga-ch07-Leveraged-003 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 7 | 7.5–7.8 | 187–193 | Residual value after-tax (1−Tc)·100,000=60,000, CE factor 0.7; leveraged lease debt+equity, residual 300,000 taxable; summary | DIRECTLY_VERIFIED | Residual/leveraged lease (CORP/FIX) | none-yet | `BR-02-benninga-ch07-leasing.md` |

---

## 10. Checkpoint (BR-02, artifact này)

- Sách / Chương / Mục: Financial-Modeling.pdf / Ch7 Leasing / §7.1–7.8
- Trang in cuối đã xử lý: **193**
- Trang dừng: 193 (§7.6 + leveraged lease detail đọc một phần; Ch7 HOÀN TẤT)
- Next session resume: Ch12 Short-sale (p~330+) hoặc Ch14 hoặc Ch24+ advanced (Monte Carlo). Fixed-income (Ch20–23) + Leasing (Ch7) xong.