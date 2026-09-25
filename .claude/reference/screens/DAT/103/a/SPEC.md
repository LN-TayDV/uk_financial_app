# DAT-103 â€” NgÆ°á»¡ng stale & cáº£nh bÃ¡o thiáº¿u field

| | |
|--|--|
| **Loáº¡i** | Setting |
| **PhÃ¢n há»‡** | DATA |
| **Parent** | [04-nguon-du-lieu.md](..\..\..\..\archive\fn-sceen\financial-screens\04-nguon-du-lieu.md) |
| **Menu** | Nguá»“n dá»¯ liá»‡u â†’ CÃ i Ä‘áº·t â†’ Stale & cáº£nh bÃ¡o |
| **Persona chÃ­nh** | QTV, KTT |
| **Priority MVP** | P1 |
| **Äá»™ chÃ­n** | C |

---

## 1. Má»¥c Ä‘Ã­ch (1â€“2 cÃ¢u)

Äá»‹nh nghÄ©a sá»‘ ngÃ y coi lÃ  stale theo loáº¡i nguá»“n vÃ  ngÆ°á»¡ng lá»‡ch tiá»n BCTCâ€“NH; email cáº£nh bÃ¡o.

## 2. User story

> LÃ  **KTT**, tÃ´i muá»‘n **nháº­n cáº£nh bÃ¡o khi sao kÃª quÃ¡ 2 ngÃ y hoáº·c lá»‡ch BCTC**, Ä‘á»ƒ **HOME vÃ  CF khÃ´ng hiá»ƒn thá»‹ sá»‘ cÅ© im láº·ng**.

## 3. Äiá»u kiá»‡n vÃ o / Deep-link

| Tá»« | Äiá»u kiá»‡n | Äáº¿n tiáº¿p |
|----|-----------|----------|
| DATA settings | â€” | DAT-103 |

## 4. Bá»‘ cá»¥c (wire)

```
â”Œâ”€ NgÆ°á»¡ng stale & cáº£nh bÃ¡o â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ BCTC (ngÃ y) * | NH (ngÃ y) * | AR/AP (ngÃ y) * | Lá»‡ch BCTCâ€“NH (%) * | Email *     â”‚
â”‚ [LÆ°u] [Há»§y] [Gá»­i email thá»­]                                                      â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

*Wire Â§4 â€” **invented**.*

## 5. TrÆ°á»ng & control

| MÃ£ | NhÃ£n VN | Kiá»ƒu | BB | Nguá»“n / Ghi chÃº |
|----|---------|------|:--:|-----------------|
| `SoNgayStale_BCTC` | Stale BCTC (ngÃ y) | Sá»‘ | âœ“ | Máº·c Ä‘á»‹nh 30 quÃ½ / 7 thÃ¡ng |
| `SoNgayStale_BANK` | Stale NH (ngÃ y) | Sá»‘ | âœ“ | Máº·c Ä‘á»‹nh 2 |
| `SoNgayStale_ARAP` | Stale AR/AP (ngÃ y) | Sá»‘ | âœ“ | Máº·c Ä‘á»‹nh 3 |
| `NguongLechTienBctcNh` | Lá»‡ch BCTCâ€“NH | % hoáº·c tiá»n | âœ“ | Warn |
| `EmailCanhBao` | Email cáº£nh bÃ¡o | Email | âœ“ | |

## 6. Table Â· Chart Â· Äa ká»³

N/A.

## 7. HÃ nh Ä‘á»™ng

| NÃºt | Káº¿t quáº£ | Quyá»n |
|-----|---------|-------|
| **LÆ°u** | Ãp dá»¥ng ngÆ°á»¡ng | QTV, KTT |
| **Há»§y** | Discard | QTV |
| **Gá»­i email thá»­** | Test notification | QTV |

## 8. Quy táº¯c & validation

1. Sá»‘ ngÃ y stale â‰¥ 1.
2. Email há»£p lá»‡ format.
3. Thay Ä‘á»•i â†’ re-evaluate ma tráº­n DATA-01.

## 9. API / dá»¯ liá»‡u

| Method | Resource |
|--------|----------|
| GET/PUT | `/settings/data/stale-thresholds` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| Máº·c Ä‘á»‹nh há»‡ thá»‘ng | Hiá»ƒn thá»‹ gá»£i Ã½ trong placeholder |

## 11. UAT tá»‘i thiá»ƒu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-SETDATA03-01 | NH stale=2, asOf+3 ngÃ y | DATA-01 | Ã” NH = Stale |
| UAT-SETDATA03-02 | Lá»‡ch 5% > ngÆ°á»¡ng 2% | CF-01 | Banner warn |

## 12. Cáº§n bá»• sung? (review)

| # | Thiáº¿u | Má»©c | Äá» xuáº¥t |
|---|-------|:---:|---------|
| 1 | KhÃ¡c biá»‡t stale M vs Q BCTC | P1 | Logic backend |
| 2 | **Form layout** | P0 | Â§4 invented |

## 13. LiÃªn káº¿t

- Parent: [04-nguon-du-lieu.md](..\..\..\..\archive\fn-sceen\financial-screens\04-nguon-du-lieu.md)
- HOME stale: [HOME-00.md](../HOME-00/)
