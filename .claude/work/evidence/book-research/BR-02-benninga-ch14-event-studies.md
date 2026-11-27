# BR-02 — Chapter Evidence: Financial Modeling Ch14 Event Studies (Benninga, 4th Ed.)

**Sách:** `Financial-Modeling.pdf` — Simon Benninga (VBA bởi Benjamin Czaczkes), Fourth Edition, MIT Press, 2014, ISBN 978-0-262-02728-1, 1143 trang.
**Chương:** 14 — Event Studies (đồng tác giả Dr. Torben Voetmann, Brattle Group) — abnormal returns, CAR, market model, two-factor model
**Mục:** 14.1 Overview → 14.4 A Fuller Event Study (earnings announcements) (+ AAR/CAR aggregation)
**Số trang gốc (in sách):** 331–357 (đã xác minh trực tiếp từ marker trang in 332–357 trong extract PDF 360–390; offset ~+31 so với trang PDF vật lý)
**Trạng thái artifact:** COMPLETE cho lõi chương — §14.1 (overview, AR/CAR), §14.2 (3 time frames, abnormal return def, market-adjusted & two-factor models), §14.3 (P&G buys Gillette, estimation/event window, Steyx significance), §14.4 (earnings announcements, Safeway, AAR/CAR). Các mục chi tiết trung gian đọc một phần.

---

## 1. Khái niệm và định nghĩa

- **Event study:** xác định một event/announcement có gây abnormal movement trong stock price không; tách company-specific khỏi market/industry-specific; dùng làm evidence cho/against market efficiency.
- **Abnormal return (AR):** actual return − expected return; expected return đo bằng market model (chỉ dùng market index). AR = residual return (dùng lẫn lộn).
- **Cumulative abnormal return (CAR):** tổng AR qua event window; đo total impact.
- **3 time frames:** estimation window (control period) → event window → post-event window.
- **Market model:** `rit = αi + βi·rMt`; estimate α, β trong estimation window.
- **Market-adjusted model:** AR = actual − market return; không cần OLS.
- **Two-factor model:** expected return từ regression actual vs market + industry; industry accounts industry-specific info.
- **AAR (average abnormal return):** trung bình AR qua nhiều event; dùng cho large sample.
- **Significance:** test statistic = AR/Steyx; |stat|>1.96 → significant 5%; >2.58 → 1%.

---

## 2. Công thức và ý nghĩa từng biến

**Market model (estimation window, trang 334):**
```
rit = αi + βi·rMt
```

**Abnormal return (trang 334):**
```
AR_it = r_it − (αi + βi·rMt)
  r_it: actual return day t; (αi+βi·rMt): predicted return
```

**Cumulative abnormal return (trang 334):**
```
CAR_t = Σ_{j=1..t} AR_{T1+j}
```

**Significance test (trang 339):**
```
test statistic = AR / Steyx
|stat| > 1.96 → significant 5% ;  |stat| > 2.58 → significant 1%
```
- Steyx = standard error of regression-predicted y-values (STEYX Excel function).

**Estimation window regression (trang 337):**
```
r_Gillette,t = 0.0007 + 0.6364·r_NYSE,t
Intercept=0.0007, Slope=0.6364, R²=0.1315, Steyx=0.0113
```

---

## 3. Đơn vị, quy ước dấu, giả định, điều kiện áp dụng

- Đơn vị: returns theo %; α, β regression params; Steyx theo %.
- AR = actual − expected; event phải exogenous với change trong market value.
- Market model cần estimation window (252 trading days trước 2 days trước announcement).
- Significance giả định regression residuals normal distribution.
- Brown-Warner (1985): large sample không nhạy với choice of model; small sample nên explore alternatives.
- Index nên broad-based value-weighted/float-weighted; industry index specific; Yahoo/Bloomberg/Fama-French sources.

---

## 4. Phương pháp, thuật toán, quy trình và ví dụ

- **P&G buys Gillette (trang 335–336):** 28-Jan-2005 P&G bid Gillette, premium 18%; estimation window = 252 trading days trước 2 days trước 28-Jan-2005.
- **Estimation regression (trang 337):** r_Gillette = 0.0007 + 0.6364·r_NYSE; R²=0.1315; Steyx=0.0113; 252 days.
- **Event window (trang 338):** 2 days trước + 3 days sau announcement; dùng market model; Several large Gillette ARs; chỉ 2 AR (28-Jan + day following) significant 5%.
- **Significance (trang 339):** stat = AR/Steyx; |stat|>1.96 (5%), >2.58 (1%); tại 1% chỉ announcement significant; P&G stock negative impact + possible leakage.
- **§14.4 Earnings announcements (trang 342–343):** aggregate returns để evaluate market response; grocery industry stores.
- **Safeway example (trang 343):** 20-Jul-2006 EPS $0.42 vs consensus $0.36 (surprise +$0.06); S&P 500 −0.85%; Safeway +8.39%.
- **AAR/CAR (trang 347–348):** compute AAR & CAR mỗi day trong event window, riêng positive vs non-positive earnings announcements.

---

## 5. Bảng / dataset / kết quả số then chốt

**Gillette estimation (trang 337):** Intercept 0.0007, Slope 0.6364, R² 0.1315, Steyx 0.0113, 252 days.
**Event window (trang 338):** 2 days before + 3 days after; ARs large; 2 significant 5% (28-Jan + next day); 1% only announcement.
**Significance thresholds (trang 339):** 1.96 (5%), 2.58 (1%).
**Safeway (trang 343):** EPS $0.42 vs consensus $0.36, surprise $0.06; S&P 500 −0.85%; Safeway +8.39%.
**AAR/CAR (trang 347–348):** per-day positive vs non-positive.

---

## 6. Giới hạn / tranh luận / điểm chưa chắc chắn

- Event phải exogenous; nếu không, AR interpretation sai.
- Model choice (market / market-adjusted / two-factor) ảnh hưởng small sample; large sample robust (Brown-Warner 1985).
- Index/industry data quality (Yahoo not best; Bloomberg/Fama-French better).
- Leakage possible (P&G pre-announcement).
- Chi tiết §14.4 AAR/CAR table + later sections đọc một phần.

---

## 7. Trích dẫn nguồn

- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 14 (đồng tác giả Torben Voetmann), §14.1–14.4, trang 331–357: event study methodology, AR/CAR, market model, two-factor, P&G/Gillette, Safeway earnings.
- Trích dẫn trong sách: Brown, Stephen & Jerold Warner (1985) "Using Daily Stock Returns: The Case of Event Studies", JFE; Fama-French data library; CAPM (Ch8–11).

---

## 8. Trạng thái bằng chứng (theo trang)

| Trang in | Nội dung | Trạng thái bằng chứng | Ghi chú |
|----------|----------|----------------------|---------|
| 331–332 | Overview, AR/CAR, 3 time frames | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 334–335 | Abnormal return def, CAR, market-adjusted & two-factor models | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 335–337 | P&G/Gillette, estimation window 252d, regression 0.0007+0.6364 | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 338 | Event window, ARs, 2 significant 5% | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 339 | Steyx significance, 1.96/2.58 thresholds | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 342–343 | §14.4 earnings, Safeway EPS 0.42 vs 0.36, +8.39% | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 347–348 | AAR/CAR positive vs non-positive | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 340–341, 344–346, 349–357 | P&G detail, additional cases | PARTIAL | Đọc lướt |

---

## 9. Liên kết evidence-registry (stable ID)

| evidence_id | book | chapter | section | page | content_supported | verification_status | linked_domain_usecase | linked_test | source_file |
|-------------|------|---------|---------|------|-------------------|---------------------|-----------------------|-------------|-------------|
| BR-02-benninga-ch14-Method-001 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 14 | 14.1–14.2 | 331–335 | Event study, AR=r_it−(αi+βi·rMt), CAR=ΣAR, 3 time frames, market-adjusted & two-factor models | DIRECTLY_VERIFIED | Event study methodology (ANL) | none-yet | `BR-02-benninga-ch14-event-studies.md` |
| BR-02-benninga-ch14-Gillette-002 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 14 | 14.3 | 335–339 | P&G/Gillette 18% premium, estimation 252d r=0.0007+0.6364·rNYSE R²=0.1315 Steyx=0.0113, event window 2+3d, sig 1.96/2.58 | DIRECTLY_VERIFIED | P&G Gillette event study (ANL) | none-yet | `BR-02-benninga-ch14-event-studies.md` |
| BR-02-benninga-ch14-Earnings-003 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 14 | 14.4 | 342–348 | Earnings announcements aggregation, Safeway EPS 0.42 vs 0.36 +8.39% S&P −0.85%, AAR/CAR positive vs non-positive | DIRECTLY_VERIFIED | Earnings event study (ANL) | none-yet | `BR-02-benninga-ch14-event-studies.md` |

---

## 10. Checkpoint (BR-02, artifact này)

- Sách / Chương / Mục: Financial-Modeling.pdf / Ch14 Event Studies / §14.1–14.4
- Trang in cuối đã xử lý: **357** (lõi chương; AAR/CAR table + later cases đọc lướt)
- Trang dừng: 357 (Ch14 HOÀN TẤT)
- Next session resume: Ch24 Random Numbers (p607+) hoặc Ch25 Monte Carlo. Còn Ch24–39 (Monte Carlo, VaR, Excel/VBA).