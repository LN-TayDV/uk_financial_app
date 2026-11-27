# BR-02 — Chapter Evidence: Financial Modeling Ch5 Pro Forma Financial Statement Modeling (Benninga, 4th Ed.)

**Sách:** `Financial-Modeling.pdf` — Simon Benninga (VBA bởi Benjamin Czaczkes), Fourth Edition, MIT Press, 2014, ISBN 978-0-262-02728-1, 1143 trang.
**Chương:** 5 — Pro Forma Financial Statement Modeling
**Mục:** 5.1 Overview → 5.8 Debt as a Plug
**Số trang gốc (in sách):** 127–147 (đã xác minh trực tiếp từ nội dung trang in)
**Trang PDF vật lý tương ứng:** ~156–178 (chỉ dùng để mở file, KHÔNG trích dẫn)
**Trạng thái artifact:** PARTIAL-COMPLETE — §5.1–5.8 (trang in 127–147) đã trích xuất DIRECTLY_VERIFIED; §5.9–5.13 (target D/E, project finance, ROE, tax loss, trang 148–157) chưa đọc.

---

## 1. Khái niệm và định nghĩa

- **Pro forma financial statements:** bảng dự báo tài chính (balance sheet + income statement) cho các năm tương lai; "bread and butter" của phân tích tài chính doanh nghiệp; dùng để định giá, phân tích tín dụng, dự báo nhu cầu tài trợ.
- **Sales-driven model:** hầu hết biến báo cáo tài chính là hàm của doanh số (sales); ví dụ accounts receivable = % doanh số; fixed assets có thể là step function của sales.
- **The Plug:** biến balance sheet "đóng" mô hình (đảm bảo assets = liabilities + equity, và tài trợ đầu tư tăng thêm). Plug thường là 1 trong 3: (i) cash & marketable securities, (ii) debt, (iii) stock.
- **Financial closure vs accounting closure:** accounting closure (assets = L+E); financial closure (firm tài trợ đầu tư tăng thêm thế nào).
- **Free Cash Flow (FCF):** dòng tiền từ kinh doanh, không tính cách tài trợ (định nghĩa lại từ Ch2).
- **Terminal Value (growing annuity):** `FCF5*(1+LTg)/(WACC−LTg)`, chỉ hợp lệ khi LTg < WACC.

---

## 2. Công thức và ý nghĩa từng biến

**FCF (từ pro forma, trang 136–137):**
```
FCF = Profit after tax
    + Depreciation
    − Increase in current assets
    + Increase in current liabilities
    − Increase in fixed assets at cost
    + After-tax interest on debt
    − After-tax interest on cash & marketable securities
```

**Enterprise Value ( trang 138):**
```
Enterprise value = Σ_{t=1..∞} FCFt / (1 + WACC)^t
```
Ví dụ hữu hạn + terminal:
```
EV = FCF1/(1+WACC) + FCF2/(1+WACC)^2 + ... + FCF5/(1+WACC)^5 + [Year-5 Terminal Value]/(1+WACC)^5
```

**Terminal Value at end of year 5 (trang 139):**
```
Terminal Value = FCF5*(1 + LTg) / (WACC − LTg),   provided LTg < WACC
```
- Spreadsheet: `=G58*(1+B55)/(B54-B55)` (B54=WACC, B55=LTg).
- "senseless if LTg ≥ WACC" → terminal value vô hạn (bất khả).

**Equity value (trang 139):**
```
Asset value year 0 = Enterprise value (PV row 60) + initial (year 0) cash & mkt securities
Equity value       = Asset value − value of firm's debt today
```
- Spreadsheet: EV `=NPV(B54,C60:G60)`; asset `=B63+B62`; equity `=B64+B65`.

**Debt-as-plug test (trang 147):**
```
Debt_t = MAX( Current assets + Net fixed assets − Current liabilities − Last year's debt − Stock − Accumulated retained earnings,  Last year's debt )
```
- Spreadsheet: `=MAX(G28+G32-G35-G37-G38, F36)`.
- Cash plug: `=G39-G28-G32` (cash = total L+E − current assets − net fixed assets).

**LTg estimation (trang 139–140):** với firm ở thị trường chín (mature market), LTg ≈ real growth + anticipated inflation (ví dụ 2% + 3% = 5%).

---

## 3. Đơn vị, quy ước dấu, giả định, điều kiện áp dụng

- Đơn vị: tiền tệ; WACC/LTg/sales growth theo %.
- Quy ước dấu: chi phí (COGS, lãi, khấu hao, cổ tức) âm; doanh thu, lãi tiền mặt dương.
- Giả định sales-driven: current assets = 15% sales, current liabilities = 8% sales, net fixed assets = 77% sales, depreciation = 10% giá trị tài sản bình quân, debt không đổi (trong ví dụ gốc), cash là plug.
- Điều kiện terminal value: LTg < WACC (nếu không → vô hạn, vô nghĩa).
- LTg khác sales growth (STg 1–5); LTg ước lượng từ tăng trưởng ngành + lạm phát.
- Constraint: cash ≥ 0; khi firm cần tài trợ thêm → vay nợ (debt plug).

---

## 4. Phương pháp, thuật toán, quy trình và ví dụ

- **Mô hình gốc (trang 129–135):** sales 1000 tăng 10%/năm; CA=15% sales, CL=8% sales, NFA=77% sales, depreciation=10% avg assets, debt không đổi, cash=plug, avg cash earns 8%. Giải hệ phương trình tuyến tính đồng thời bằng iteration của Excel.
- **FCF từ pro forma (trang 136–137):** ví dụ FCF 5 năm = 176/188/201/214/228 (profit after tax 246/270/295/323/352 + depreciation − ΔCA + ΔCL − ΔFA + after-tax interest...).
- **Định giá firm (trang 139):** WACC=20%, LTg=5%, FCF 1–5 = 176/188/201/214/228 → terminal value năm 5 = 1,598 (`=G58*(1+B55)/(B54-B55)`); EV=1,231 (`=NPV(B54,C60:G60)`); +cash 80 −debt 320 → equity 991.
- **Sensitivity (trang 142–145):** data table phân tích nhạy theo sales growth và các tham số.
- **Debt as plug (trang 145–147):** khi tăng sales growth 20%, CA/Sales 20%, NFA/Sales 80%, dividend payout 50% → cash âm (−36, −113...) → phi lý. Sửa: cash=0, debt tăng để tài trợ; debt year 5 = `=MAX(G28+G32-G35-G37-G38, F36)` = 728; cash=0.

---

## 5. Bảng, biểu đồ hoặc kết quả thực nghiệm có liên quan

- Trang 129–135: bảng income statement + balance sheet gốc (year 0) và các giả định sales-driven.
- Trang 136–137: bảng "Free cash flow calculation" (FCF 176/188/201/214/228) + "CONSOLIDATED STATEMENT OF CASH FLOWS: RECONCILING THE CASH BALANCES".
- Trang 139: bảng "Valuing the firm" (WACC 20%, LTg 5%, terminal 1,598, EV 1,231, equity 991).
- Trang 146: bảng "NEGATIVE CASH BALANCES: ILLUSTRATION" (cash âm năm 2+).
- Trang 147: bảng "NO NEGATIVE CASH BALANCES" (debt plug, debt=728, cash=0).

---

## 6. Giới hạn, trường hợp không áp dụng và rủi ro diễn giải sai

- Terminal value vô nghĩa nếu LTg ≥ WACC (WACC đặt chặn trên cho LTg).
- Cash plug có thể âm → phi lý (firm không thể có cash âm); cần debt plug khi firm cần tài trợ.
- Mô hình nhạy với giả định sales-driven (CA/CL/NFA % sales, depreciation rate, payout ratio).
- LTg nên ước lượng theo ngành + lạm phát, KHÔNG dùng sales growth ngắn hạn.
- Mô hình lặp (iteration) để giải hệ đồng thời → cần bật iterative calculation trong Excel.

---

## 7. Trích dẫn chính xác (tác giả, sách, phiên bản, chapter/mục, số trang)

- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 5 "Pro Forma Financial Statement Modeling", §5.1–5.2, trang 127–129: pro forma là "bread and butter"; sales-driven models; the plug (cash/debt/stock); accounting vs financial closure.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 5, §5.3, trang 136–138: FCF từ pro forma (profit after tax + depr − ΔCA + ΔCL − ΔFA + after-tax interest − after-tax interest on cash); reconciling cash balances.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 5, §5.4, trang 138–140: `EV = Σ FCFt/(1+WACC)^t`; terminal value `FCF5*(1+LTg)/(WACC−LTg)` provided LTg<WACC; ví dụ WACC=20%, LTg=5%, EV=1,231, equity=991; LTg = real growth + inflation.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 5, §5.5–5.7, trang 140–145: notes on valuation; sensitivity analysis (data table).
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 5, §5.8, trang 145–147: Debt as a Plug; negative cash illustration; debt plug `=MAX(G28+G32-G35-G37-G38,F36)`; cash=0, debt=728.

---

## 8. Trạng thái bằng chứng (theo trang)

| Trang in | Nội dung | Trạng thái bằng chứng | Ghi chú |
|----------|----------|----------------------|---------|
| 127–129 | Pro forma, sales-driven, the plug | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 136–138 | FCF từ pro forma, reconciling cash | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 138–140 | EV, terminal value, equity value, LTg | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 140–145 | Notes, sensitivity analysis | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 145–147 | Debt as a plug, negative cash | DIRECTLY_VERIFIED | Đọc trực tiếp |

---

## 9. Liên kết evidence-registry (stable ID)

| evidence_id | book | chapter | section | page | content_supported | verification_status | linked_domain_usecase | linked_test | source_file |
|-------------|------|---------|---------|------|-------------------|---------------------|-----------------------|-------------|-------------|
| BR-02-benninga-ch05-Plug-001 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 5 | 5.1–5.2 | 127–135 | Pro forma sales-driven, the plug (cash/debt/stock), accounting vs financial closure | DIRECTLY_VERIFIED | Pro forma modeling (CFN/DAT) | none-yet | `BR-02-benninga-ch05-proforma.md` |
| BR-02-benninga-ch05-FCF-002 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 5 | 5.3–5.4 | 136–140 | FCF từ pro forma, EV=ΣFCFt/(1+WACC)^t, terminal value FCF5(1+LTg)/(WACC−LTg) if LTg<WACC, equity value, LTg=real+inflation | DIRECTLY_VERIFIED | DCF/FCF (CFN), Terminal value (CFN) | none-yet | `BR-02-benninga-ch05-proforma.md` |
| BR-02-benninga-ch05-DebtPlug-003 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 5 | 5.5–5.8 | 140–147 | Sensitivity analysis, Debt as a Plug `=MAX(CA+NFA−CL−Debt−Stock−RE, last debt)`, negative cash illustration | DIRECTLY_VERIFIED | Debt plug / financing (CFN/ACC) | none-yet | `BR-02-benninga-ch05-proforma.md` |

---

## 10. Checkpoint (BR-02, artifact này)

- Sách / Chương / Mục: Financial-Modeling.pdf / Ch5 Pro Forma / §5.1–5.8
- Trang in cuối đã xử lý: **147**
- Trang dừng: 147 (§5.9 Target Debt/Equity, §5.10 Project Finance, §5.11 ROE, §5.12 Tax Loss Carryforwards trang 148–157 chưa đọc)
- Next session resume: Ch5 §5.9–5.13 (p148–157) hoặc Ch6 Caterpillar (p161–178) hoặc Ch11–14 options.