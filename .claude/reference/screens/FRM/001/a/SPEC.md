# FRM-001 â€” ThÆ° viá»‡n CÃ´ng thá»©c

| | |
|--|--|
| **Loáº¡i** | Main |
| **PhÃ¢n há»‡** | FORM |
| **Parent** | [06-phan-he-cong-thuc.md](..\..\..\..\archive\fn-sceen\financial-screens\06-phan-he-cong-thuc.md) |
| **Menu** | CÃ´ng thá»©c â†’ ThÆ° viá»‡n |
| **Persona chÃ­nh** | CFO, KTT, QTV |
| **Priority MVP** | P0 |
| **Äá»™ chÃ­n** | A |

---

## 1. Má»¥c Ä‘Ã­ch (1â€“2 cÃ¢u)

Tra cá»©u 510+ cÃ´ng thá»©c tÃ i chÃ­nh theo nhÃ³m Ross â€” xem chi tiáº¿t, tÃ­nh thá»­, lá»™ trÃ¬nh phá»¥ thuá»™c.

## 2. User story

> LÃ  **CFO**, tÃ´i muá»‘n **tÃ¬m cÃ´ng thá»©c #30 ROE vÃ  tÃ­nh thá»­ vá»›i sá»‘ BCTC**, Ä‘á»ƒ **hiá»ƒu vÃ  kiá»ƒm chá»©ng káº¿t quáº£ trÃªn mÃ n Dupont**.

## 3. Äiá»u kiá»‡n vÃ o / Deep-link

| Tá»« | Äiá»u kiá»‡n | Äáº¿n tiáº¿p |
|----|-----------|----------|
| UI-EXPLAIN | Má»Ÿ FORM #n | FORM-01 chi tiáº¿t |
| Menu | â€” | FORM-01 |
| Deep-link | `?formulaId=30` | Panel #30 |

## 4. Bá»‘ cá»¥c (wire)

```
â”Œâ”€ Tab: [Danh má»¥c] [BCTC & Ross] [Rá»§i ro & vá»‘n] â€¦ [Lá»™ trÃ¬nh] â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ [TÃ¬m kiáº¿m #___] [Lá»c tráº¡ng thÃ¡i â–¼]                                               â”‚
â”œâ”€ Grid: # | TÃªn (VN) | NhÃ³m | Tráº¡ng thÃ¡i | PhiÃªn báº£n | [Xem][TÃ­nh] â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”œâ”€ Panel chi tiáº¿t (chá»n dÃ²ng): Biá»ƒu thá»©c | MÃ´ táº£ | Biáº¿n Ä‘áº§u vÃ o | VÃ­ dá»¥ sá»‘ â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â””â”€ [NhÃ¢n báº£n] [ÄÃ³ng bÄƒng] (QTV) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

## 5. TrÆ°á»ng & control

| MÃ£ | NhÃ£n VN | Kiá»ƒu | BB | Nguá»“n / Ghi chÃº |
|----|---------|------|:--:|-----------------|
| `BoLocNhom` | NhÃ³m | Tab | | 5 phase |
| `TuKhoa` | TÃ¬m kiáº¿m | Text | | TÃªn hoáº·c # |
| `MaCongThuc` | MÃ£ | Text | âœ“ | #1â€“#510 |
| `TenCongThuc` | TÃªn | Text | âœ“ | Tiáº¿ng Viá»‡t |
| `NhomCongThuc` | NhÃ³m | Text | | |
| `TrangThai` | Tráº¡ng thÃ¡i | Badge | | Hoáº¡t Ä‘á»™ng/ÄÃ³ng bÄƒng |
| `PhienBan` | PhiÃªn báº£n | Text | | v1.0 |
| `CongThucToan` | Biá»ƒu thá»©c | LaTeX | | Panel |
| `BienDauVao` | Biáº¿n Ä‘áº§u vÃ o | List | | SET-FORM-01 |
| `ViDuSo` | VÃ­ dá»¥ sá»‘ | Sá»‘ | | |

## 6. Table Â· Chart Â· Äa ká»³

| | GiÃ¡ trá»‹ |
|--|---------|
| AnalysisMode máº·c Ä‘á»‹nh | N/A â€” catalog |
| Grain Â· Horizon | N/A |
| Báº£ng | Grid cÃ´ng thá»©c |
| Chart | Lá»™ trÃ¬nh phá»¥ thuá»™c (graph) |
| series_id | N/A |
| TC-01â€¦05 | N/A |

## 7. HÃ nh Ä‘á»™ng

| NÃºt | Káº¿t quáº£ | Quyá»n |
|-----|---------|-------|
| **TÃ­nh thá»­** | Modal nháº­p biáº¿n | CFO+ |
| **Xem lá»™ trÃ¬nh** | SÆ¡ Ä‘á»“ phá»¥ thuá»™c | Táº¥t cáº£ Xem |
| **NhÃ¢n báº£n** | â†’ FORM-02 | QTV |
| **ÄÃ³ng bÄƒng** | KhÃ´ng sá»­a | QTV |

## 8. Quy táº¯c & validation

1. Chá»‰ cÃ´ng thá»©c Hoáº¡t Ä‘á»™ng hiá»‡n trÃªn CFO bind.
2. TÃ­nh thá»­ dÃ¹ng biáº¿n SET-FORM-01 hoáº·c nháº­p tay.
3. ÄÃ³ng bÄƒng â†’ khÃ´ng xÃ³a/sá»­a.

## 9. API / dá»¯ liá»‡u

| Method | Resource |
|--------|----------|
| GET | `/formulas?group=&q=&status=` |
| GET | `/formulas/{id}` |
| POST | `/formulas/{id}/evaluate` |
| GET | `/formulas/{id}/dependency-graph` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| KhÃ´ng káº¿t quáº£ tÃ¬m | *"KhÃ´ng tÃ¬m tháº¥y cÃ´ng thá»©c."* |
| ÄÃ³ng bÄƒng | Badge *ÄÃ³ng bÄƒng* â€” khÃ´ng nhÃ¢n báº£n |

## 11. UAT tá»‘i thiá»ƒu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-FORM01-01 | TÃ¬m #30 | Má»Ÿ | Panel Dupont ROE |
| UAT-FORM01-02 | TÃ­nh thá»­ LNST, DTâ€¦ | Modal | Káº¿t quáº£ khá»›p CFO-01 |
| UAT-FORM01-03 | Lá»™ trÃ¬nh #30 | Xem | Graph phá»¥ thuá»™c |

## 12. Cáº§n bá»• sung? (review)

| # | Thiáº¿u | Má»©c | Äá» xuáº¥t |
|---|-------|:---:|---------|
| 1 | Catalog 510 load performance | P1 | Pagination |

## 13. LiÃªn káº¿t

- Parent: [06-phan-he-cong-thuc.md](..\..\..\..\archive\fn-sceen\financial-screens\06-phan-he-cong-thuc.md)
- SET-FORM-01: [SET-FORM-01.md](../SET-FORM-01/)
- CFO: [MAIN-CFO-01.md](../MAIN-CFO-01/)
