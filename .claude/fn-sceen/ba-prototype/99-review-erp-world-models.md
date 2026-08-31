# Review nghiệp vụ theo chuẩn ERP quốc tế & mô hình thế giới (v1.6)

> **Ngày:** 15/07/2026  
> **Phạm vi:** BA Decision Analytics — screens **v3.2** + DATA-06 + TS Hub + P0 GOV.  
> **Hai thấu kính:** (A) Full ERP FI-CO · (B) Decision / SoI gắn ERP.  
> Đồng bộ điểm với [`99-danh-gia-san-sang.md`](./99-danh-gia-san-sang.md) **v1.7**.  
> Sau mỗi sửa BA: [`00-quy-tac-danh-gia-lai-ba.md`](./00-quy-tac-danh-gia-lai-ba.md).

SSOT: [product/17](./product/17-dinh-vi-decision-analytics.md) · [product/10 v1.3](./product/10-product-scope-boundary.md)  
DATA: [financial-screens/04](../financial-screens/04-nguon-du-lieu.md) · TS: [09](../financial-screens/09-phan-he-phan-tich-da-ky.md)

---

## 1. Verdict điều hành

| Thấu kính | Kết luận | Điểm /5 |
|-----------|----------|:-------:|
| **A. Full ERP Financials** | Không đủ — cố ý Out | **~2,2** |
| **B. Decision Analytics / SoI** | Khớp tốt — table/time-series đa kỳ đạt mức light CPM | **~4,70** |
| Vi phạm nguyên tắc SoR/SoI? | **Không** | — |
| Rủi ro lớn nhất | Nhầm thành ERP KT VN | Messaging + demo DATA→CFO |

---

## 2. Bản đồ mô hình thế giới → chỗ đứng nghiệp vụ của bạn

### 2.1 Value chains ERP cổ điển

| Chuỗi ERP | Chuẩn quốc tế (APQC / SAP process) | BA hiện tại | Đánh giá |
|-----------|-----------------------------------|-------------|----------|
| **P2P** Procure-to-Pay | PR→PO→GR→IR→Pay | **Không ops**; AP open + lịch đến hạn = **insight** | Đúng lớp Insight; thiếu 3-way = Out |
| **O2C** Order-to-Cash | Order→Bill→Collect→Cash | **Không CRM/SO**; AR aging + DSO = **insight** | Đúng; thiếu billing = Out |
| **R2R** Record-to-Report | JE→Close→Statements | **Không JE**; BCTC **import** + CERT | Pattern *extract & certify* chuẩn analytics |
| **Treasury** | Position, forecast, deals | CF-01/02/03 + DATA-03/05 | **Tốt** tầng visibility/forecast; thiếu deal capture |
| **AC** Asset Accounting | FA, dep | Out | — |
| **IC** Inventory / Cost | MM, COGS | Out → CCC chưa trọn | Ghi N/A DIO |
| **Tax** | Returns, e-invoice | Chỉ T trong WACC | Đúng định vị |
| **CO / Controlling** | CCA, PCA, COPA | Một phần qua Dupont / Command / FORM | Không phải CO full |

### 2.2 Lớp CPM / FP&A / Metric (không phải module FI)

| Năng lực chuẩn (Anaplan/Board/Adaptive/Oracle EPM) | BA bạn | Điểm |
|----------------------------------------------------|--------|:----:|
| Actuals ingestion from ERP | DATA-02…**06** + schemas 1.1 bulk | **5** |
| Data readiness / quality gates | DATA-01 (+ lịch sử / gap) | **5** |
| Certified actuals / lock period | GOV-01 theo kỳ | 5 |
| Driver / formula library | FORM #1–510 + evaluate-range | **5** |
| Diagnostic (DuPont, ratios) | CFO-01 **RANGE** | 5 |
| Multi-period matrix / TS workspace | TS Hub 09 | **4,5** |
| Credit / distress | Z RANGE + covenant | 4 |
| Investment appraisal | NPV/WACC | 5 |
| Liquidity forecast + version | CF-02 lock | 4 |
| Working capital analytics | APAR 24M | 4 |
| Explain / lineage | UI-EXPLAIN | 4 |
| Rolling forecast OS / board pack | Mỏng | 2–3 |
| Plan vs Actual vs Forecast | Budget chưa quyết | 2 |

→ **Nghiệp vụ analytics của bạn mạnh hơn đáng kể so với “ERP báo cáo thường”**, và ngang tầm **CFO toolkit / light CPM** khi gắn ERP bên ngoài.

### 2.3 Corporate finance học thuật → nghiệp vụ

| Mô hình | Hiện diện BA | Gắn DATA |
|---------|--------------|----------|
| DuPont / ratios (Ross) | CFO-01 | BCTC kỳ (± trước) |
| Altman Z | CFO-02 | BCTC |
| WACC / CAPM | SET-CFO | SRC_MKT |
| NPV / IRR | CFO-03 | Assumption + WACC |
| WC DSO/DPO/CCC | APAR + FORM | AR/AP + DT |
| Liquidity 13-week (AFP) | CF-02 | NH + AR/AP + drivers |
| Capital structure what-if | CFO-04 | BCTC + DSO/DPO |

---

## 3. Review kiến trúc dữ liệu theo chuẩn quốc tế

### 3.1 SoR vs SoI (master principle)

| Vai trò | Hệ thống chuẩn thế giới | BA bạn |
|---------|-------------------------|--------|
| **System of Record** | ERP / sổ KT / ngân hàng | **Ngoài** (MISA/SAP/… + NH) |
| **System of Insight** | CPM / Analytics / CFO app | **Sản phẩm này** |
| Cổng vào SoI | ETL / Integration / Data hub | **Phân hệ DATA (first-class)** |

**Kết luận review:** Việc tách DATA thành phân hệ riêng với ma trận sẵn sàng + version + validate là **đúng chuẩn quốc tế** cho sản phẩm insight (tương đương data foundation trước khi chạy model). Trước đây gộp import vào CFO là anti-pattern.

### 3.2 Chấm DATA (sau nâng cấp)

| Tiêu chí quốc tế | Hiện trạng | /5 |
|------------------|------------|:--:|
| Typed source domains (ledger, bank, AR, AP, drivers, **history bulk**) | DATA-02…06 | **5** |
| Contract/schema versioned | IMPORT-SCHEMAS 1.0/1.1 + samples | **5** |
| Consumer-driven readiness (pack × fields × **dải kỳ**) | DATA-01 | **5** |
| Quality rules (validate / stale / gap / reconcile soft) | SET-DATA + gap kỳ | **4,5** |
| Separation publish draft vs certified | DATA → GOV | 5 |
| Reconciliation soft SoR↔bank↔cash line | Warn lệch TIEN | 4 |
| Master data MDM đầy đủ | Tối thiểu Party | 3 |
| Real-time CDC from ERP | File/API stub | 3 |

**DATA nghiệp vụ: 4,75/5**.

---

## 4. Scorecard ERP modules (thấu kính A — Out map)

Dùng khi khách hỏi “có như SAP FI không?”

| Module ERP | Bao phủ BA | Ghi chú review |
|------------|:----------:|----------------|
| GL / Journal | 0 | Out — đúng |
| AP Payment run / 3WM | 1 | Chỉ open items insight |
| AR Collections ops | 1 | Aging only — đã cắt reminder |
| Bank reconciliation ops | 1 | Soft warn, không workstation |
| Fixed assets | 0 | Out |
| Inventory / COGS | 0 | Out |
| Tax compliance | 1 | Rate for model |
| Cash management reporting | 4 | CF + DATA-03 |
| Credit management (limits) | 3 | SET-APAR insight |
| Controlling / COPA | 2 | Ratio/Dupont gần proxy |
| Treasury deals | 1 | Drivers vay mỏng |
| Group consolidation | 0 | Out |

**Điểm ERP đầy đủ ~2,2/5 — chấp nhận được vì Scope Out.**

---

## 5. Scorecard Decision / World models (thấu kính B)

| Nhóm | v1.5 | **v1.6 (đa kỳ)** | Nhận xét |
|------|:----:|:----------------:|----------|
| Corporate finance content | 4,7 | **4,7** | — |
| Data foundation / SoI intake | 4,6 | **4,75** | DATA-06 bulk |
| FP&A governance | 4,2 | **4,3** | — |
| Multi-period / TS UX | — | **4,55** | Rule + TS Hub |
| Treasury AMS light | 4,2 | **4,2** | — |
| Credit analytics | 4,2 | **4,2** | — |
| BA completeness / sync | 4,7 | **4,5** | modules* còn lệch nhẹ |
| VN localization analytics | 4,4 | **4,4** | — |
| **Tổng trọng số (B)** | ~4,65 | **~4,70** | = 99 v1.7 |

---

## 6. Điểm mạnh nghiệp vụ (giữ)

1. Định vị SoI rõ — không lẫn ERP.  
2. DATA first-class + pack readiness — chuẩn ingestion quốc tế.  
3. Governed metrics (CERT + Explain + forecast lock).  
4. Ross/#CT library — vượt xa ERP report thường.  
5. WC + liquidity + credit covenant — bộ quyết định CFO thực dụng.  
6. Local GAAP như *interpretation layer*, không filing.

---

## 7. Gap nghiệp vụ (review) — phân loại đúng

### 7.1 Không phải gap (Out có chủ đích vs ERP)

- JE, PO/GR, billing, FA, inventory, tax return, HĐĐT ops, collection campaign.

### 7.2 Gap thật trên lớp Decision (nên backlog)

| # | Gap | Liên hệ chuẩn quốc tế | Ưu tiên |
|---|-----|------------------------|---------|
| 1 | Budget / Plan version vs Actual | FP&A BAF | P1 hoặc Out vĩnh viễn (ghi rõ) |
| 2 | SET-MKT/IND chính thức + stale Rf | Market data governance | P1 |
| 3 | MDM khách/NCC (hierarchy, segment) | Analytics dimensions | P1 |
| 4 | Soft close checklist “số đã khớp ERP” trước CERT | R2R↔CPM handshake | P1 |
| 5 | Multi-entity / FX | Mid-market EPM | P2 |
| 6 | Board pack & decision log | CPM | P2 |
| 7 | CDC/API ERP thật (không chỉ file) | Integration maturity | Go-live |
| 8 | Đồng bộ `modules/*` prototype ↔ screens 3.2 | Demo pack | P1 |
| 9 | Budget In/Out tường minh 1 dòng Scope | FP&A | P1 (quyết định) |

### 7.3 Rủi ro nghiệp vụ

| Rủi ro | Mức | Mitigation |
|--------|-----|------------|
| Gọi sản phẩm là ERP | Cao | Slide SoR/SoI; không demo ACC |
| CERT trên dữ liệu import sai | Cao | DATA matrix + V-* + KTT sign |
| CF-02 thiếu drivers | TB | DATA-05 bắt buộc trước bán CF |
| CCC hiểu nhầm = đầy đủ WC | TB | UI DIO = N/A |

---

## 8. Ma trận “ERP export tối thiểu” (handshake chuẩn)

Để sống cùng ERP thế giới, DATA cần (và **đã mô tả**):

| Từ ERP / NH | Artifact DATA | Dùng cho |
|-------------|---------------|----------|
| Trial balance / Statements | SRC_BCTC | Dupont, Z, ratios |
| Open AR | SRC_AR | DSO, forecast in |
| Open AP | SRC_AP | DPO, forecast out |
| Bank balances (± txns) | SRC_BANK | Liquidity |
| (Optional) debt schedule | SRC_DRV | CF + leverage |
| (Optional) budget | *chưa* | BAF |

**Review:** Hợp đồng này **đủ cho MVP insight quốc tế**; chưa đủ thay ERP close.

---

## 9. Kết luận review

| Câu hỏi | Trả lời |
|---------|---------|
| Nghiệp vụ có “chuẩn ERP”? | **Chuẩn với vai trò Insights/CPM gắn ERP**, không chuẩn như suite FI-CO. |
| Đã lệch thế giới không? | **Không** — DATA foundation + certify + model là đúng hướng SAP Analytics / Oracle EPM *lite*. |
| Còn thiếu gì quan trọng? | BAF/budget (quyết định In/Out), market/industry official, ERP API production, MDM nhẹ. |
| Được phép kickoff? | **Có** — với messaging SoI + DATA trước CFO. |

---

## 10. Hành động đề xuất sau review

1. Giữ nguyên Out ERP ops — không mở lại ACC/EXP.  
2. Prototype/demo luôn bắt đầu **DATA-01 matrix**.  
3. Quyết định packaging: **có/không Budget import** trong 1 trang Scope.  
4. P1: SET-MKT/IND + checklist “khớp ERP” trước CERT.  
5. Tài liệu bán hàng: sơ đồ SoR (ERP) → DATA → GOV → Decision.

---

*Review v1.6 — đồng bộ đa kỳ / TS Hub / DATA-06 với đánh giá BA v1.7. Rule: đánh giá lại sau mỗi sửa BA.*
