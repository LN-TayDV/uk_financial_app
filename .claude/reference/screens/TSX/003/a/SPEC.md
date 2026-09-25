# TSX-003 â€” So sÃ¡nh ká»³ & YoY / TTM / CAGR

| | |
|--|--|
| **Loáº¡i** | Main |
| **PhÃ¢n há»‡** | TS |
| **Parent** | [09-phan-he-phan-tich-da-ky.md](..\..\..\..\archive\fn-sceen\financial-screens\09-phan-he-phan-tich-da-ky.md) |
| **Menu** | PhÃ¢n tÃ­ch Ä‘a ká»³ â†’ So sÃ¡nh ká»³ |
| **Persona chÃ­nh** | CFO |
| **Priority MVP** | P1 â†’ **Merge MVP** |
| **Äá»™ chÃ­n** | C |
| **Portfolio** | **MERGE â†’ MAIN-TS-01** (mode COMPARE/YoY/TTM/CAGR) |

---

## 1. Má»¥c Ä‘Ã­ch (1â€“2 cÃ¢u)

Cháº¿ Ä‘á»™ so 2 ká»³, YoY, TTM, CAGR â€” báº£ng Î”/Î”% vÃ  chart slope/line YoY%.

## 2. User story

> LÃ  **CFO**, tÃ´i muá»‘n **so sÃ¡nh Q2 nÄƒm nay vá»›i Q2 nÄƒm trÆ°á»›c cho nhiá»u metric**, Ä‘á»ƒ **bÃ¡o cÃ¡o biáº¿n Ä‘á»™ng nhanh cho HÄQT**.

## 3. Äiá»u kiá»‡n vÃ o / Deep-link

| Tá»« | Äiá»u kiá»‡n | Äáº¿n tiáº¿p |
|----|-----------|----------|
| TS-01 | Mode COMPARE/YOY | TS-03 |
| Deep-link | `?mode=YOY&from=&to=` | Prefill |

## 4. Bá»‘ cá»¥c (wire)

```
â”Œâ”€ Mode: [So 2 ká»³ â–¼] [YoY] [TTM] [CAGR]  Metric: [chá»n â–¼]  Dáº£i: â€¦ â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”œâ”€ (So 2 ká»³) Ká»³ A [â–¼] Ká»³ B [â–¼] â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”œâ”€ Báº£ng: Metric | A | B | Î” | Î”%  (hoáº·c YoY/TTM/CAGR theo mode) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”œâ”€ Chart: slope (2 ká»³) hoáº·c line YoY% â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â””â”€ [Xuáº¥t Excel] [â†’ TS-01] â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

*Wire Â§4 â€” **invented** tá»« parent Â§4 (cháº¿ Ä‘á»™ + output).*

## 5. TrÆ°á»ng & control

| MÃ£ | NhÃ£n VN | Kiá»ƒu | BB | Nguá»“n / Ghi chÃº |
|----|---------|------|:--:|-----------------|
| `AnalysisMode` | Cháº¿ Ä‘á»™ | Dropdown | âœ“ | COMPARE_2/YOY/TTM/CAGR |
| `KyA` / `KyB` | Ká»³ A/B | Period | âœ“* | *COMPARE_2 |
| `TuKy` / `DenKy` | Dáº£i | Period | âœ“ | YOY/CAGR |
| `MetricIds[]` | Chá»‰ tiÃªu | Multi | âœ“ | |
| `Grain` | Grain | M/Q/Y | âœ“ | TTM cáº§n M |
| `GiaTriA` / `GiaTriB` | GiÃ¡ trá»‹ | Sá»‘ | | |
| `Delta` / `DeltaPct` | Î” / Î”% | Sá»‘ | | out |
| `CAGR` | CAGR | % | | out dáº£i â‰¥3 |

## 6. Table Â· Chart Â· Äa ká»³

| | GiÃ¡ trá»‹ |
|--|---------|
| AnalysisMode máº·c Ä‘á»‹nh | COMPARE_2 |
| Grain Â· Horizon | Q Â· theo mode |
| Báº£ng | Theo mode Â§4 parent |
| Chart | Slope hoáº·c YoY% line |
| series_id | Per metric YoY |
| TC-01â€¦05 | CÃ³ â€” UAT-TS-04 |

## 7. HÃ nh Ä‘á»™ng

| NÃºt | Káº¿t quáº£ | Quyá»n |
|-----|---------|-------|
| **Xuáº¥t Excel** | Báº£ng so sÃ¡nh | CFO |
| **â†’ TS-01** | Workspace chart | CFO |

## 8. Quy táº¯c & validation

1. CAGR cáº§n dáº£i â‰¥ 3 ká»³.
2. TTM chá»‰ grain M.
3. Î”% = (Bâˆ’A)/|A|; A=0 â†’ hiá»ƒn thá»‹ N/A.

## 9. API / dá»¯ liá»‡u

| Method | Resource |
|--------|----------|
| GET | `/analytics/compare?mode=&metrics=&...` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| Thiáº¿u ká»³ YoY | *"KhÃ´ng cÃ³ ká»³ cÃ¹ng mÃ¹a nÄƒm trÆ°á»›c."* |
| Dáº£i < 3 | CAGR disable |

## 11. UAT tá»‘i thiá»ƒu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-TS-04 | COMPARE 2 ká»³ ROE | Chá»n A,B | Î” Î”% Ä‘Ãºng |
| UAT-TS-03 | Äá»•i Qâ†’M | Grain | Horizon 24M query |
| UAT-TS03-01 | YoY 4Q | Mode YoY | 4 dÃ²ng Î”% vs nÄƒm trÆ°á»›c |

## 12. Cáº§n bá»• sung? (review)

| # | Thiáº¿u | Má»©c | Äá» xuáº¥t |
|---|-------|:---:|---------|
| 1 | **Portfolio: MERGE** | P0 | KhÃ´ng phÃ¡t triá»ƒn wire riÃªng â€” deep-link `TS-01?mode=YOY` |
| 2 | Export | P1 | TrÃªn TS-01 |

*Folder giá»¯ mock tham chiáº¿u; khÃ´ng má»Ÿ rá»™ng layout TS-03.*

## 13. LiÃªn káº¿t

- Parent: [09-phan-he-phan-tich-da-ky.md](..\..\..\..\archive\fn-sceen\financial-screens\09-phan-he-phan-tich-da-ky.md)
- UAT catalog: [../ba-prototype/product/16-data-lineage-and-uat.md](../../ba-prototype/product/16-data-lineage-and-uat.md)
