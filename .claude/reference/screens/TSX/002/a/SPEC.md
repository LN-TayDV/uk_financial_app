# TSX-002 â€” Ma tráº­n chá»‰ tiÃªu Ã— ká»³ (heatmap)

| | |
|--|--|
| **Loáº¡i** | Main |
| **PhÃ¢n há»‡** | TS |
| **Parent** | [09-phan-he-phan-tich-da-ky.md](..\..\..\..\archive\fn-sceen\financial-screens\09-phan-he-phan-tich-da-ky.md) |
| **Menu** | PhÃ¢n tÃ­ch Ä‘a ká»³ â†’ Ma tráº­n chá»‰ tiÃªu |
| **Persona chÃ­nh** | CFO, GD |
| **Priority MVP** | P1 |
| **Äá»™ chÃ­n** | B |

---

## 1. Má»¥c Ä‘Ã­ch (1â€“2 cÃ¢u)

Báº£ng financial model: hÃ ng = metric pack, cá»™t = ká»³ (12â€“60) â€” optional heatmap Î”% overlay.

## 2. User story

> LÃ  **CFO**, tÃ´i muá»‘n **xem má»™t lÆ°á»›i ROE, DSO, Z, OCF trÃªn nhiá»u quÃ½**, Ä‘á»ƒ **soÃ¡t nhanh toÃ n bá»™ mÃ´ hÃ¬nh nhÆ° spreadsheet**.

## 3. Äiá»u kiá»‡n vÃ o / Deep-link

| Tá»« | Äiá»u kiá»‡n | Äáº¿n tiáº¿p |
|----|-----------|----------|
| TS-01 | Chuyá»ƒn ma tráº­n | TS-02 cÃ¹ng dáº£i |
| SET-TS-01 preset | Pack Sinh lá»i | TS-02 load hÃ ng |

## 4. Bá»‘ cá»¥c (wire)

```
â”Œâ”€ Pack: [Sinh lá»i â–¼]  Dáº£i: [2021-Q1â†’2026-Q2]  â˜‘ Heatmap Î”%  [Xuáº¥t Excel] â”€â”€â”€â”€â”€â”€â”€â”€â”
â”œâ”€ Báº¢NG: HÃ ng metric Ã— Cá»™t ká»³ (scroll ngang) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚         | 21Q1 | 21Q2 | â€¦ | 26Q2 |                                              â”‚
â”‚ ROE     | 15%  | 16%  |   | 18%  |                                              â”‚
â”‚ DSO     | 42   | 40   |   | 38   |                                              â”‚
â”‚ (overlay heatmap xanh/Ä‘á» trÃªn Ã´ Î”% â€” tuá»³ chá»n)                                   â”‚
â””â”€ [Má»Ÿ TS-01 chart] [LÆ°u preset] â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

## 5. TrÆ°á»ng & control

| MÃ£ | NhÃ£n VN | Kiá»ƒu | BB | Nguá»“n / Ghi chÃº |
|----|---------|------|:--:|-----------------|
| `PresetPack` | GÃ³i chá»‰ tiÃªu | Dropdown | âœ“ | SET-TS-01 |
| `TuKy` / `DenKy` | Dáº£i | Period | âœ“ | |
| `MetricRows[]` | HÃ ng metric | List | âœ“ | Pack Â§3.2 parent |
| `HeatmapDelta` | Heatmap Î”% | Toggle | | Overlay |
| `CellValue` | GiÃ¡ trá»‹ Ã´ | Sá»‘ | | `â€”` náº¿u gap |

**Preset packs:** Sinh lá»i, Thanh khoáº£n, WC, ÄÃ²n báº©y, Distress, DÃ²ng tiá»n.

## 6. Table Â· Chart Â· Äa ká»³

| | GiÃ¡ trá»‹ |
|--|---------|
| AnalysisMode máº·c Ä‘á»‹nh | RANGE |
| Grain Â· Horizon | Q Â· 12â€“60 cá»™t |
| Báº£ng | Metric Ã— period matrix |
| Chart | N/A (link TS-01) |
| series_id | Batch query matrix |
| TC-01â€¦05 | CÃ³ |

## 7. HÃ nh Ä‘á»™ng

| NÃºt | Káº¿t quáº£ | Quyá»n |
|-----|---------|-------|
| **Xuáº¥t Excel** | Full matrix | CFO |
| **Má»Ÿ TS-01 chart** | 1 metric chart | CFO |
| **LÆ°u preset** | â†’ SET-TS-01 | CFO |

## 8. Quy táº¯c & validation

1. Heatmap khÃ´ng thay sá»‘ gá»‘c â€” chá»‰ overlay.
2. Pack tá»« SET-TS-01 JSON.
3. CCC/DIO N/A náº¿u thiáº¿u inventory.

## 9. API / dá»¯ liá»‡u

| Method | Resource |
|--------|----------|
| GET | `/analytics/matrix?metrics=pack:SinhLoi&...` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| Pack trá»‘ng | *"Chá»n gÃ³i chá»‰ tiÃªu hoáº·c tÃ¹y chá»‰nh hÃ ng."* |

## 11. UAT tá»‘i thiá»ƒu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-TS02-01 | Pack Sinh lá»i 8Q | Má»Ÿ | â‰¥4 hÃ ng Ã— 8 cá»™t |
| UAT-TS02-02 | Báº­t heatmap | Toggle | MÃ u Î”% khÃ´ng Ä‘á»•i sá»‘ gá»‘c |
| UAT-TS-02 | Thiáº¿u 1 quÃ½ | Matrix | Ã” `â€”` |

## 12. Cáº§n bá»• sung? (review)

| # | Thiáº¿u | Má»©c | Äá» xuáº¥t |
|---|-------|:---:|---------|
| 1 | **Portfolio: THIN / optional tab TS-01** | P1 | KhÃ´ng cáº¡nh tranh CFO matrix; heat map = power user |
| 2 | Export | P1 | Theo TS-01 |

## 13. LiÃªn káº¿t

- Parent: [09-phan-he-phan-tich-da-ky.md](..\..\..\..\archive\fn-sceen\financial-screens\09-phan-he-phan-tich-da-ky.md)
- SET-TS-01: [SET-TS-01.md](../SET-TS-01/)
