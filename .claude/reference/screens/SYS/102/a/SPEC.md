# SYS-102 â€” Thuáº¿ suáº¥t mÃ´ hÃ¬nh (TNDN / VAT tham chiáº¿u)

| | |
|--|--|
| **Loáº¡i** | Setting |
| **PhÃ¢n há»‡** | SYS |
| **Parent** | [07-cai-dat-he-thong.md](..\..\..\..\archive\fn-sceen\financial-screens\07-cai-dat-he-thong.md) |
| **Menu** | CÃ i Ä‘áº·t â†’ Thuáº¿ suáº¥t mÃ´ hÃ¬nh |
| **Persona chÃ­nh** | KTT, QTV |
| **Priority MVP** | P0 |
| **Äá»™ chÃ­n** | C |

---

## 1. Má»¥c Ä‘Ã­ch (1â€“2 cÃ¢u)

Thuáº¿ TNDN cho mÃ´ hÃ¬nh WACC `(1âˆ’T)` vÃ  meta VAT tham chiáº¿u â€” **khÃ´ng** build tá» khai thuáº¿.

## 2. User story

> LÃ  **KTT**, tÃ´i muá»‘n **Ä‘áº·t thuáº¿ suáº¥t TNDN 20%**, Ä‘á»ƒ **WACC vÃ  NPV dÃ¹ng cÃ¹ng T vá»›i thá»±c táº¿ DN**.

## 3. Äiá»u kiá»‡n vÃ o / Deep-link

| Tá»« | Äiá»u kiá»‡n | Äáº¿n tiáº¿p |
|----|-----------|----------|
| Triá»ƒn khai | Sau SYS-01 | SYS-102 |
| SET-CFO-01 | Thuáº¿ readonly | SYS-102 |

## 4. Bá»‘ cá»¥c (wire)

```
â”Œâ”€ Thuáº¿ suáº¥t cho mÃ´ hÃ¬nh phÃ¢n tÃ­ch â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ Thuáº¿ TNDN (%) * | PhÆ°Æ¡ng phÃ¡p VAT (tham chiáº¿u) | Ká»³ kÃª khai VAT (tham chiáº¿u)     â”‚
â”‚ [LÆ°u] [Há»§y]                                                                      â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

*Wire Â§4 â€” **invented**.*

## 5. TrÆ°á»ng & control

| MÃ£ | NhÃ£n VN | Kiá»ƒu | BB | Nguá»“n / Ghi chÃº |
|----|---------|------|:--:|-----------------|
| `ThueSuatTNDN` | Thuáº¿ TNDN | % | âœ“ | Máº·c Ä‘á»‹nh 20% |
| `PhuongPhapVAT` | PP VAT | Dropdown | | Meta only |
| `KyKeKhaiVAT` | Ká»³ kÃª khai VAT | Dropdown | | Tuá»³ chá»n |

## 6. Table Â· Chart Â· Äa ká»³

N/A.

## 7. HÃ nh Ä‘á»™ng

| NÃºt | Káº¿t quáº£ | Quyá»n |
|-----|---------|-------|
| **LÆ°u** | Feed SET-CFO-01 | KTT, QTV |
| **Há»§y** | Discard | |

## 8. Quy táº¯c & validation

1. ThueSuatTNDN 0â€“50% há»£p lÃ½.
2. CÄƒn cá»© tham chiáº¿u Luáº­t TNDN â€” khÃ´ng tá» khai.

## 9. API / dá»¯ liá»‡u

| Method | Resource |
|--------|----------|
| GET/PUT | `/settings/sys/tax-model` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| Máº·c Ä‘á»‹nh | 20% náº¿u chÆ°a lÆ°u |

## 11. UAT tá»‘i thiá»ƒu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-SETSYS02-01 | TNDN 20% | SET-CFO-01 WACC | Rd sau thuáº¿ Ä‘Ãºng |
| UAT-SETSYS02-02 | Äá»•i T 15% | LÆ°u | WACC recalc |

## 12. Cáº§n bá»• sung? (review)

| # | Thiáº¿u | Má»©c | Äá» xuáº¥t |
|---|-------|:---:|---------|
| 1 | **Form layout** | P0 | Â§4 invented |

## 13. LiÃªn káº¿t

- Parent: [07-cai-dat-he-thong.md](..\..\..\..\archive\fn-sceen\financial-screens\07-cai-dat-he-thong.md)
- SET-CFO-01: [SET-CFO-01.md](../SET-CFO-01/)
