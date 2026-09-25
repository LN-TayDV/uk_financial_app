# TSX-001 â€” Workspace Äa ká»³ (báº£ng Ã— chart)

| | |
|--|--|
| **Loáº¡i** | Main |
| **PhÃ¢n há»‡** | TS |
| **Parent** | [09-phan-he-phan-tich-da-ky.md](..\..\..\..\archive\fn-sceen\financial-screens\09-phan-he-phan-tich-da-ky.md) |
| **Menu** | PhÃ¢n tÃ­ch Ä‘a ká»³ â†’ Workspace |
| **Persona chÃ­nh** | CFO, KTT, GD |
| **Priority MVP** | P0 |
| **Äá»™ chÃ­n** | A |

---

## 1. Má»¥c Ä‘Ã­ch (1â€“2 cÃ¢u)

Workspace chá»n metric + dáº£i ká»³ â€” báº£ng cá»™t=ká»³ Ä‘á»“ng bá»™ chart line/area; trÃ¡i tim tráº£i nghiá»‡m table & time-series.

## 2. User story

> LÃ  **CFO**, tÃ´i muá»‘n **chá»n ROE vÃ  2 metric khÃ¡c trÃªn 8 quÃ½**, Ä‘á»ƒ **phÃ¢n tÃ­ch linh hoáº¡t nhÆ° Excel model cÃ³ governance**.

## 3. Äiá»u kiá»‡n vÃ o / Deep-link

| Tá»« | Äiá»u kiá»‡n | Äáº¿n tiáº¿p |
|----|-----------|----------|
| CFO-01 | Má»Ÿ TS cÃ¹ng dáº£i | TS-01 prefill |
| HOME | Lá»‘i táº¯t Äa ká»³ | TS-01 |
| Deep-link | `?metrics=ROE&from=&to=` | Prefill |

## 4. Bá»‘ cá»¥c (wire)

```
â”Œâ”€ Grain: ( ) ThÃ¡ng (â€¢) QuÃ½ ( ) NÄƒm   Dáº£i: [2023-Q1] â†’ [2026-Q2]   Mode: RANGE â–¼ â”€â”
â”‚ Metric: [ROE #30 â–¼] [+ ThÃªm series]   Scenario: Actual â–¼   Chá»‰ CERT: â˜‘          â”‚
â”œâ”€ KPI tÃ³m táº¯t: Ká»³ cuá»‘i | Î” QoQ | Î” YoY | CAGR dáº£i | TTM (náº¿u M) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚ Báº¢NG (cá»™t = tá»«ng ká»³)       â”‚ CHART line/area Ä‘a series                          â”‚
â”œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”´â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚ [Xuáº¥t Excel] [Má»Ÿ Explain] [LÆ°u view] [Gá»­i sang CFO-01]                          â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

## 5. TrÆ°á»ng & control

| MÃ£ | NhÃ£n VN | Kiá»ƒu | BB | Nguá»“n / Ghi chÃº |
|----|---------|------|:--:|-----------------|
| `Grain` | ThÃ¡ng/QuÃ½/NÄƒm | Radio | âœ“ | |
| `TuKy` / `DenKy` | Dáº£i | Period | âœ“ | SET-TS-02 max |
| `AnalysisMode` | Mode | Enum | âœ“ | RANGE default |
| `MetricIds[]` | Metric | Multi | âœ“ | `#CT` / kpiCode |
| `OnlyCertified` | Chá»‰ CERT | Checkbox | | |
| `Scenario` | Ká»‹ch báº£n | Dropdown | | Actual |
| `TablePivot` | Pivot | Enum | | Ká»³=cá»™t default |
| `KpiTomTat` | KPI tÃ³m táº¯t | Label group | | Cuá»‘i, Î”, CAGR |

## 6. Table Â· Chart Â· Äa ká»³

| | GiÃ¡ trá»‹ |
|--|---------|
| AnalysisMode máº·c Ä‘á»‹nh | RANGE |
| Grain Â· Horizon | Q Â· SET-TS-01 default 12Q |
| Báº£ng | Cá»™t=ká»³, hÃ ng=metric + Î”/CERT |
| Chart | Line/area max 8 series; brush lá»c báº£ng |
| series_id | Dynamic per metric |
| TC-01â€¦05 | CÃ³ |

## 7. HÃ nh Ä‘á»™ng

| NÃºt | Káº¿t quáº£ | Quyá»n |
|-----|---------|-------|
| **Xuáº¥t Excel** | = báº£ng hiá»ƒn thá»‹ | CFO |
| **Má»Ÿ Explain** | UI-EXPLAIN Ã´ chá»n | Xem |
| **LÆ°u view** | SET-TS-01 favorite | CFO |
| **Gá»­i sang CFO-01** | Deep-link cÃ¹ng dáº£i | CFO |

## 8. Quy táº¯c & validation

1. Max 8 series/chart.
2. Ká»³ thiáº¿u: `â€”`; chart gap.
3. Brush chart â†’ lá»c cá»™t báº£ng.

## 9. API / dá»¯ liá»‡u

| Method | Resource |
|--------|----------|
| GET | `/analytics/matrix?metrics=&grain=&from=&to=&certifiedOnly=` |
| GET | `/analytics/series?series_id=&from=&to=` |
| POST | `/formulas/evaluate-range` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| KhÃ´ng metric | *"Chá»n Ã­t nháº¥t má»™t chá»‰ tiÃªu."* |
| Dáº£i trá»‘ng | *"KhÃ´ng cÃ³ dá»¯ liá»‡u trÃªn dáº£i â€” [Náº¡p lá»‹ch sá»­]"* |

## 11. UAT tá»‘i thiá»ƒu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-TS-01 | 8Q ROE CERT | RANGE | Báº£ng 8 cá»™t + line 8 Ä‘iá»ƒm |
| UAT-TS-05 | Brush 4 quÃ½ | Chart | Báº£ng lá»c 4 cá»™t |
| UAT-TS-06 | Only CERT | Toggle | áº¨n quÃ½ nhÃ¡p |
| UAT-TS-07 | Export | Excel | Khá»›p báº£ng |

## 12. Cáº§n bá»• sung? (review)

| # | Thiáº¿u | Má»©c | Äá» xuáº¥t |
|---|-------|:---:|---------|
| 1 | UI-PERIOD-BAR shared | P0 | G1 |

## 13. LiÃªn káº¿t

- Parent: [09-phan-he-phan-tich-da-ky.md](..\..\..\..\archive\fn-sceen\financial-screens\09-phan-he-phan-tich-da-ky.md)
- Rule: [00-quy-tac-bang-time-series-da-ky.md](..\..\..\..\archive\fn-sceen\financial-screens\00-quy-tac-bang-time-series-da-ky.md)
