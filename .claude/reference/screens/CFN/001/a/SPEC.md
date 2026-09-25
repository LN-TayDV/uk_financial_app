# CFN-001 â€” PhÃ¢n tÃ­ch Dupont (ROE)

| | |
|--|--|
| **Loáº¡i** | Main |
| **PhÃ¢n há»‡** | CFO |
| **Parent** | [05-phan-he-phan-tich-cfo.md](..\..\..\..\archive\fn-sceen\financial-screens\05-phan-he-phan-tich-cfo.md) |
| **Menu** | PhÃ¢n tÃ­ch CFO â†’ Dupont |
| **Persona chÃ­nh** | CFO, GD, KTT |
| **Priority MVP** | P0 |
| **Äá»™ chÃ­n** | A |

---

## 1. Má»¥c Ä‘Ã­ch (1â€“2 cÃ¢u)

PhÃ¢n tÃ­ch ROE vÃ  3 nhÃ¢n tá»‘ Dupont trÃªn dáº£i nhiá»u ká»³ â€” báº£ng cá»™t=ká»³ + chart time-series.

## 2. User story

> LÃ  **CFO**, tÃ´i muá»‘n **theo dÃµi ROE vÃ  Ä‘Ã²n báº©y theo tá»«ng quÃ½**, Ä‘á»ƒ **giáº£i thÃ­ch biáº¿n Ä‘á»™ng lá»£i nhuáº­n cho HÄQT**.

## 3. Äiá»u kiá»‡n vÃ o / Deep-link

| Tá»« | Äiá»u kiá»‡n | Äáº¿n tiáº¿p |
|----|-----------|----------|
| HOME | PhÃ¢n tÃ­ch Dupont | CFO-01 |
| TS-01 | Gá»­i sang CFO | CFO-01 cÃ¹ng dáº£i/metric |
| Deep-link | `?from=&to=&grain=Q` | Prefill dáº£i |

## 4. Bá»‘ cá»¥c (wire)

```
â”Œâ”€ Tab: [Dupont ROE] [ROIC / Kinh táº¿]  Â· UI-PERIOD-BAR RANGE 8Q â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ ROE ká»³ cuá»‘i 18,5%  | Î”QoQ | Î”YoY | CAGR Â· Tree Dupont                          â”‚
â”œâ”€ Tab2: ROIC #234 | Spread ROICâˆ’WACC #233 | EVA #141 | WACC #88 (SET) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”œâ”€ Báº¢NG Ä‘a ká»³ + CHART (cÃ¹ng dáº£i) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚ [â†’ TS Hub] [Xuáº¥t Excel] [? Explain] [â†’ BCTC ká»³]                                  â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

## 5. TrÆ°á»ng & control

| MÃ£ | NhÃ£n VN | Kiá»ƒu | BB | Nguá»“n / Ghi chÃº |
|----|---------|------|:--:|-----------------|
| `TuKy` / `DenKy` | Dáº£i ká»³ | Period | âœ“ | Máº·c Ä‘á»‹nh 8Q |
| `Grain` | Grain | Q/M | âœ“ | |
| `AnalysisMode` | Cháº¿ Ä‘á»™ | Enum | âœ“ | RANGE default |
| `OnlyCertified` | Chá»‰ CERT | Checkbox | | |
| `ROE` | ROE | % | | `#30` |
| `BienLoiNhuanRong` | BiÃªn LN rÃ²ng | % | | `#22â€“25` pack |
| `VongQuayTaiSan` | VÃ²ng quay TS | Láº§n | | |
| `HeSoDonBay` | ÄÃ²n báº©y | Láº§n | | |
| `ROIC` | ROIC | % | | `#234` â€” tab Kinh táº¿ |
| `EconomicSpread` | ROIC âˆ’ WACC | Ä‘iá»ƒm % | | `#233` |
| `EVA` | EVA / LN kinh táº¿ | Tiá»n | | `#141` P1 |
| `RevGrowth` / `SGR` | TÄƒng trÆ°á»Ÿng DT / SGR | % | | `#133` / `#146` P1 |
| `DeltaQoQ` / `DeltaYoY` / `CAGR` | Biáº¿n Ä‘á»™ng | % | | |
| `DoanhThuThuan` / `LNST` | Fact | Tiá»n | | Drill DATA |

## 6. Table Â· Chart Â· Äa ká»³

| | GiÃ¡ trá»‹ |
|--|---------|
| AnalysisMode máº·c Ä‘á»‹nh | RANGE 8Q |
| Grain Â· Horizon | Q Â· 8Q default |
| Báº£ng | HÃ ng chá»‰ tiÃªu, cá»™t ká»³ + Î”/YoY/CERT |
| Chart | Line ROE + 3 nhÃ¢n tá»‘; waterfall COMPARE_2 |
| series_id | `cfo.roe`, `cfo.margin`, `cfo.turnover`, `cfo.leverage`, `cfo.roic`, `cfo.spread` |
| TC-01â€¦05 | CÃ³ |

## 7. HÃ nh Ä‘á»™ng

| NÃºt | Káº¿t quáº£ | Quyá»n |
|-----|---------|-------|
| **Xuáº¥t Excel** | Báº£ng Ä‘a ká»³ | CFO, GD |
| **Xem BCTC gá»‘c** | â†’ DATA-02 | KTT, CFO |
| **Má»Ÿ PhÃ¢n tÃ­ch Ä‘a ká»³** | â†’ MAIN-TS-01 | CFO |
| **? Explain** | UI-EXPLAIN `#30` | Táº¥t cáº£ Xem |

## 8. Quy táº¯c & validation

1. Thiáº¿u ká»³ giá»¯a dáº£i â†’ cá»™t `â€”`.
2. Thiáº¿u BCTC â†’ redirect soft DATA-01.
3. KhÃ´ng máº·c Ä‘á»‹nh chá»‰ SINGLE.

## 9. API / dá»¯ liá»‡u

| Method | Resource |
|--------|----------|
| GET | `/analytics/matrix?metrics=ROE,...&grain=Q&from=&to=` |
| GET | `/analytics/series?series_id=cfo.roe&...` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| Thiáº¿u BCTC | *"ChÆ°a Ä‘á»§ BCTC â€” [Nguá»“n dá»¯ liá»‡u]"* |
| Dáº£i lá»— ká»³ | *"Dáº£i cÃ³ lá»— dá»¯ liá»‡u â€” cá»™t hiá»ƒn thá»‹ â€”"* |

## 11. UAT tá»‘i thiá»ƒu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-CFO01-01 | 8Q CERT ROE | RANGE | Báº£ng 8 cá»™t + line 8 Ä‘iá»ƒm |
| UAT-CFO01-02 | Thiáº¿u 1 quÃ½ | Hiá»ƒn thá»‹ | Cá»™t `â€”` |
| UAT-CFO01-03 | COMPARE 2 ká»³ | Chá»n | Waterfall Î”ROE |
| UAT-CFO01-04 | ? ROE | Explain | Panel #30 + lineage |
| UAT-CFO01-05 | Tab ROIC | RANGE | `#234` + `#233` cÃ¹ng dáº£i |

## 12. Cáº§n bá»• sung? (review)

| # | Thiáº¿u | Má»©c | Äá» xuáº¥t |
|---|-------|:---:|---------|
| 1 | NOPAT / Invested Capital field DATA | P1 | Mapping SET-DATA-02 |
| 2 | EVA `#141` Ä‘áº§y Ä‘á»§ | P1 | formulas-map Â§8 |

**ÄÃ£ chá»‘t táº­n dá»¥ng:** tab ROIC/Kinh táº¿ (`#234`/`#233`). G1 PERIOD-BAR Done.

## 13. LiÃªn káº¿t

- Parent: [05-phan-he-phan-tich-cfo.md](..\..\..\..\archive\fn-sceen\financial-screens\05-phan-he-phan-tich-cfo.md)
- Rule: [00-quy-tac-bang-time-series-da-ky.md](..\..\..\..\archive\fn-sceen\financial-screens\00-quy-tac-bang-time-series-da-ky.md)
- DATA: [MAIN-DATA-02.md](../MAIN-DATA-02/)
