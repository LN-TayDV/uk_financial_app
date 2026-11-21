# BR-03 — Validation: Cấu trúc dữ liệu tài chính / Labeling / Triple-barrier (AML Ch2, Ch3 → NOT_APPLICABLE, Finora không có use case ML)

**Topic:** Financial Data Structures, Labeling, Triple-Barrier Method (Machine Learning trong tài chính)  
**Nguồn bằng chứng:** López de Prado, *Advances in Financial Machine Learning*, 1st ed., Wiley, 2018:
- Ch.2 "Financial Data Structures", trang in 23–42 (theo BR-01 inventory, Ch2 bắt đầu trang 23)
- Ch.3 "Labeling", trang in 43–58 (theo BR-01 inventory, Ch3 bắt đầu trang 43)
**Lưu ý:** Chưa có artifact BR-02 cho AML Ch2, Ch3 (BR-02 ưu tiên Benninga Ch3, Ch8–10; Chan Ch1, Ch8). Thông tin dưới đây dựa trên BR-01 inventory TOC (trang bắt đầu chương) và mục tiêu BR-03 §6 chỉ validate AML **nếu Finora có nhu cầu ML, không áp dụng tự động**.  
**Use case Finora:** Không có use case ML nào được xác định trong phạm vi Finora hiện tại (contexts: HOM, PFL, SEC, ORD, ACC, TAX, ANL, SET, APA, CAS, CFN, DAT, FRM, GOV, SYS, TSX, UID — hệ thống Vietnamese SME Corporate Finance + ERP, theo REGISTRY.md §0).  
**Trạng thái artifact:** COMPLETE  

---

## 1. Nội dung sách nêu trực tiếp (kê khai, chưa trích xuất chi tiết trang)

AML Ch2 "Financial Data Structures" (trang 23–42 theo BR-01 TOC):
- Cấu trúc dữ liệu tick, bar, minute, hour, day
- Tick-based vs time-based bars
- Volume bars, dollar bars, tick bars
- Imbalance bars (tick imbalance, volume imbalance, dollar imbalance)
- Renko bars, range bars

AML Ch3 "Labeling" (trang 43–58 theo BR-01 TOC):
- Fixed-time horizon labeling (triple barrier / fixed horizon)
- Triple-barrier method (upper barrier, lower barrier, time barrier)
- Labeling với meta-labeling
- Fractional differentiation (Ch5, không phải Ch3)

**Lưu ý:** Các chi tiết công thức, biến, đơn vị, giả định của AML Ch2, Ch3 chưa được trích xuất trực tiếp từ trang sách vì BR-02 chưa xử lý chương này. Nếu BR-03 xác định Finora có nhu cầu ML, BR-02 sẽ cần trích xuất AML Ch2, Ch3 trước khi validate chi tiết.

---

## 2. Use case Finora tương ứng

**Không có use case ML nào trong Finora.** Theo REGISTRY.md §0 (chốt 2026-10-04): runtime intent = **Vietnamese SME Corporate Finance + ERP**. Các context hiện có:
- HOM (Home), PFL (Portfolio), SEC (Securities), ORD (Orders), ACC (Accounts), TAX (Tax), ANL (Analytics), SET (Settings), APA (Phải thu), CAS (Cash Flow), CFN (CFO Analytics), DAT (Data), FRM (Forecasting), GOV (Governance), SYS (System), TSX (Treasury), UID (UID)

ANL (Analytics) là phân tích tài toán truyền thống (risk metrics, performance, allocation) — **không phải machine learning**. Không có context nào liên quan đến ML, labeling, fractional differentiation, hoặc triple-barrier.

**FormulaCatalog:** Không có formula nào liên quan ML/labeling/triple-barrier trong #1–521 (kiểm tra inventory.md — categories là statements, ratios, TVM, bond, stock, budgeting, risk_core, cost_of_capital, leverage, working, options, international, cashflow, tax, portfolio, models, ifrs16, credit, simulation, banking, structured, esg, academic, frontier, capital_structure, apv, portfolio_scenario, finance_scenario, statistical_diagnostics, cbm_valuation_model).

---

## 3. Diễn giải / suy luận / quyết định thiết kế của Finora (KHÔNG từ sách)

- Finora không có decision nào về ML trong phạm vi hiện tại. Việc không áp dụng AML Ch2, Ch3 là **quyết định thiết kế / phạm vi sản phẩm**, không phải do thiếu bằng chứng sách.
- Nếu sau này Finora cần ML (ví dụ: labeling chiến dịch, fractional differentiation cho feature engineering), BR-02 sẽ cần trích xuất AML Ch2, Ch3 rồi BR-03 validate lại.

---

## 4. Đối chiếu đa nguồn

Không có nguồn khác để đối chiếu vì Finora không có use case ML. AML Ch2, Ch3 chỉ có trong sách López de Prado (BR-01 inventory đã xác minh cuốn này tồn tại, 393 trang, TOC đầy đủ 22 chương).

---

## 5. Công thức, giải thích biến, điều kiện áp dụng

Chưa có công thức cụ thể được trích xuất (BR-02 chưa xử lý AML Ch2, Ch3). Nếu cần:
- Triple-barrier: upper barrier, lower barrier, time barrier → nhãn +1/−1/0 dựa trên chạmrier nào trước.
- Fractional differentiation:FFD (fixed-width window), FFD với threshold để giữ memory tối đa trong khi-stationarity.

**Điều này thuộc "chưa trích xuất" — không bịt khoảng trống bằng trạng thái "đã validate".**

---

## 6. Kết quả validation

**ket_qua: NOT_APPLICABLE**

Finora không có use case ML nào trong phạm vi hiện tại (Vietnamese SME Corporate Finance + ERP). AML Ch2 (Financial Data Structures) và Ch3 (Labeling) là kiến thức ML, không liên quan đến domain Finora hiện tại. Không tự áp dụng ML chỉ vì sách đề cập (BR-03 §2 Business Rationale).

---

## 7. Ví dụ kiểm chứng / expected result

**none** — không có use case Finora để build ví dụ kiểm chứng. Căn cứ: REGISTRY.md §0 chốt runtime intent = Vietnamese SME Corporate Finance + ERP, không có context ML; FormulaCatalog không có formula ML/labeling.

**linked_test:** none-yet

---

## 8. Trạng thái bằng chứng

| Trang in | Nội dung | Trạng thái bằng chứng | Ghi chú |
|----------|----------|----------------------|---------|
| 23–42 (chưa trích xuất chi tiết) | Ch2 Financial Data Structures | NOT_EXTRACTABLE (chưa có artifact BR-02 AML) | BR-02 ưu tiên các chương khác; AML chỉ validate nếu Finora có nhu cầu ML |
| 43–58 (chưa trích xuất chi tiết) | Ch3 Labeling | NOT_EXTRACTABLE (chưa có artifact BR-02 AML) | G同上 |

---

## 9. Liên kết evidence-registry (stable ID)

| evidence_id | book | chapter | section | page | content_supported | verification_status | linked_domain_usecase | linked_test | validation_result | source_file |
|-------------|------|---------|---------|------|-------------------|---------------------|-----------------------|-------------|-------------------|-------------|
| BR-03-aml-ml-001 | Advances in Financial Machine Learning — López de Prado, 393p | 2 | 2.1–2.x | 23–42 | Financial Data Structures (tick/bar/volume/dollar/imbalance bars) | NOT_EXTRACTABLE | none-yet (Finora không có use case ML) | none-yet | NOT_APPLICABLE | `BR-03-validation-aml-ml.md` |
| BR-03-aml-ml-002 | Advances in Financial Machine Learning — López de Prado, 393p | 3 | 3.1–3.x | 43–58 | Labeling (fixed-time horizon, triple-barrier, meta-labeling) | NOT_EXTRACTABLE | none-yet (Finora không có use case ML) | none-yet | NOT_APPLICABLE | `BR-03-validation-aml-ml.md` |

---

## 10. Checkpoint (BR-03, artifact này)

- Topic: AML ML (Financial Data Structures, Labeling)
- Sách / Chương / Trang: López de Prado AML / Ch2 (23–42), Ch3 (43–58)
- Kết quả validation: NOT_APPLICABLE (Finora không có use case ML)
- Lưu ý: Chưa trích xuất chi tiết AML Ch2, Ch3 (BR-02 chưa xử lý) → đánh dấu NOT_EXTRACTABLE cho bằng chứng sách, nhưng validation_result = NOT_APPLICABLE vì Finora không cần ML
- Next: BR-03 hoàn tất (đã validate 4 topic: WACC, Portfolio, Backtest/Risk, AML)
