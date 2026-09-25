# CFN-002 â€” ÄÃ¡nh giÃ¡ Sá»©c khá»e TÃ i chÃ­nh (Z-Score)

| | |
|--|--|
| **Loáº¡i** | Main |
| **PhÃ¢n há»‡** | CFO |
| **Parent** | [05-phan-he-phan-tich-cfo.md](..\..\..\..\archive\fn-sceen\financial-screens\05-phan-he-phan-tich-cfo.md) |
| **Menu** | PhÃ¢n tÃ­ch CFO â†’ Z-Score |
| **Persona chÃ­nh** | CFO, GD, KTT |
| **Priority MVP** | P0 |
| **Äá»™ chÃ­n** | B |

---

## 1. Má»¥c Ä‘Ã­ch (1â€“2 cÃ¢u)

ÄÃ¡nh giÃ¡ rá»§i ro phÃ¡ sáº£n Altman Z trÃªn dáº£i quÃ½ â€” gauge ká»³ chá»n + báº£ng/chart X1â€“X5.

## 2. User story

> LÃ  **CFO**, tÃ´i muá»‘n **xem Z-Score vÃ  vÃ¹ng rá»§i ro theo thá»i gian**, Ä‘á»ƒ **phÃ¡t hiá»‡n xu hÆ°á»›ng suy giáº£m sá»©c khá»e tÃ i chÃ­nh sá»›m**.

## 3. Äiá»u kiá»‡n vÃ o / Deep-link

| Tá»« | Äiá»u kiá»‡n | Äáº¿n tiáº¿p |
|----|-----------|----------|
| TS Hub | metric `cfo.zscore` | CFO-02 |
| Deep-link | `?from=&to=` | Prefill 12Q |

## 4. Bá»‘ cá»¥c (wire)

```
â”Œâ”€ Tab: [Z-Score] [Covenant headroom]  Â· RANGE 12Q â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ Z ká»³ cuá»‘i + gauge Â· Báº£ng X1â€¦X5                                                   â”‚
â”œâ”€ Tab2: ICR #128 | Debt/EBITDA #397 | DSCR #399 | Net Debt/EBITDA #398 (opt)      â”‚
â”‚   vs ngÆ°á»¡ng SET-CFO-02 Â· headroom % Â· spark / line RANGE                         â”‚
â””â”€ [Xuáº¥t] [? Explain] [â†’ TS] [â†’ SET-CFO-02] â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

## 5. TrÆ°á»ng & control

| MÃ£ | NhÃ£n VN | Kiá»ƒu | BB | Nguá»“n / Ghi chÃº |
|----|---------|------|:--:|-----------------|
| `TuKy` / `DenKy` | Dáº£i | Period | âœ“ | Máº·c Ä‘á»‹nh 12Q |
| `ZScore` | Äiá»ƒm Z | Sá»‘ | | `#236` |
| `VungRuiRo` | VÃ¹ng rá»§i ro | Label mÃ u | | An toÃ n / Cáº£nh bÃ¡o / Nguy hiá»ƒm |
| `X1_WC_TA` â€¦ `X5_DT_TA` | ThÃ nh pháº§n Altman | Sá»‘ | | Tooltip VN |
| `BoTrongSo` | Bá»™ trá»ng sá»‘ | Dropdown | | Altman gá»‘c / Äiá»u chá»‰nh VN |
| `GaugeZ` | Äá»“ng há»“ Z | Gauge | | Ká»³ chá»n |
| `ICR` | Kháº£ nÄƒng tráº£ lÃ£i | Láº§n | | `#128` Â· tab headroom |
| `DebtEBITDA` | Ná»£ / EBITDA | Láº§n | | `#397` |
| `DSCR` | DSCR | Láº§n | | `#399` |
| `HeadroomPct` | % cÃ²n tá»›i ngÆ°á»¡ng | % | | UI:COV_HEADROOM |

## 6. Table Â· Chart Â· Äa ká»³

| | GiÃ¡ trá»‹ |
|--|---------|
| AnalysisMode máº·c Ä‘á»‹nh | RANGE 12Q |
| Grain Â· Horizon | Q Â· 12Q |
| Báº£ng | Ká»³ \| Z \| X1â€“X5 \| VÃ¹ng \| CERT |
| Chart | Line Z + band vÃ¹ng |
| series_id | `cfo.zscore` |
| TC-01â€¦05 | CÃ³ |

## 7. HÃ nh Ä‘á»™ng

| NÃºt | Káº¿t quáº£ | Quyá»n |
|-----|---------|-------|
| **Xuáº¥t Excel** | Export báº£ng | CFO, GD |
| **? Explain** | UI-EXPLAIN Z + Xi | Xem |
| **â†’ TS Hub** | MAIN-TS-01 | CFO |

## 8. Quy táº¯c & validation

1. Máº·c Ä‘á»‹nh trá»ng sá»‘ **Ä‘iá»u chá»‰nh DN VN chÆ°a niÃªm yáº¿t**.
2. Tooltip X1â€“X5 tiáº¿ng Viá»‡t.
3. Click ká»³ sync gauge + báº£ng thÃ nh pháº§n.

## 9. API / dá»¯ liá»‡u

| Method | Resource |
|--------|----------|
| GET | `/analytics/matrix?metrics=ZScore,X1,...` |
| GET | `/explain?kpiCode=ZScore&periodId=` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| Thiáº¿u EBIT/WC | *"Thiáº¿u chá»‰ tiÃªu BCTC cho Z-Score."* |
| NhÃ¡p | Badge *NhÃ¡p* trÃªn báº£ng |

## 11. UAT tá»‘i thiá»ƒu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-CFO02-01 | 12Q Z Ä‘á»§ | RANGE | Line + báº£ng 12 cá»™t |
| UAT-CFO02-02 | Click ká»³ Q1 | Select row | Gauge cáº­p nháº­t Z Q1 |
| UAT-CFO02-03 | Z < ngÆ°á»¡ng xÃ¡m | Hiá»ƒn thá»‹ | VÃ¹ng *Cáº£nh bÃ¡o* mÃ u vÃ ng |

## 12. Cáº§n bá»• sung? (review)

| # | Thiáº¿u | Má»©c | Äá» xuáº¥t |
|---|-------|:---:|---------|
| 1 | Export PDF one-pager | P1 | P1-2 gap |
| 2 | NgÆ°á»¡ng vÃ¹ng VN chÃ­nh xÃ¡c | P1 | BA sign-off |

**ÄÃ£ chá»‘t táº­n dá»¥ng:** tab Covenant headroom `#128/#397/#399` (formulas-map Â§8).

## 13. LiÃªn káº¿t

- Parent: [05-phan-he-phan-tich-cfo.md](..\..\..\..\archive\fn-sceen\financial-screens\05-phan-he-phan-tich-cfo.md)
- FORM `#236`: [MAIN-FORM-01.md](../MAIN-FORM-01/)
