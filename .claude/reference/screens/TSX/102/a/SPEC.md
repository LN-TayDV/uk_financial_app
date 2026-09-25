# TSX-102 â€” Period spine & horizon há»‡ thá»‘ng

| | |
|--|--|
| **Loáº¡i** | Setting |
| **PhÃ¢n há»‡** | TS |
| **Parent** | [09-phan-he-phan-tich-da-ky.md](..\..\..\..\archive\fn-sceen\financial-screens\09-phan-he-phan-tich-da-ky.md) |
| **Menu** | PhÃ¢n tÃ­ch Ä‘a ká»³ â†’ CÃ i Ä‘áº·t â†’ Period spine |
| **Persona chÃ­nh** | QTV, KTT |
| **Priority MVP** | P1 |
| **Äá»™ chÃ­n** | C |

---

## 1. Má»¥c Ä‘Ã­ch (1â€“2 cÃ¢u)

Giá»›i háº¡n lá»‹ch sá»­ (60M/20Q/10Y), nÄƒm tÃ i chÃ­nh vÃ  quy táº¯c hiá»ƒn thá»‹ nhÃ¡p trÃªn spine.

## 2. User story

> LÃ  **QTV**, tÃ´i muá»‘n **Ä‘áº·t horizon tá»‘i Ä‘a vÃ  thÃ¡ng báº¯t Ä‘áº§u nÄƒm TC**, Ä‘á»ƒ **bulk DATA-06 vÃ  TS query nháº¥t quÃ¡n**.

## 3. Äiá»u kiá»‡n vÃ o / Deep-link

| Tá»« | Äiá»u kiá»‡n | Äáº¿n tiáº¿p |
|----|-----------|----------|
| Triá»ƒn khai | Sau SYS-01 | TSX-102 |

## 4. Bá»‘ cá»¥c (wire)

```
â”Œâ”€ Period spine há»‡ thá»‘ng â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ Max thÃ¡ng | Max nÄƒm | ThÃ¡ng NT báº¯t Ä‘áº§u (SYS) | Cho future actual | Hiá»‡n nhÃ¡p CFO  â”‚
â”‚ [LÆ°u] [Há»§y]                                                                      â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

*Wire Â§4 â€” **invented**.*

## 5. TrÆ°á»ng & control

| MÃ£ | NhÃ£n VN | Kiá»ƒu | BB | Nguá»“n / Ghi chÃº |
|----|---------|------|:--:|-----------------|
| `MaxHistoryMonths` | Max thÃ¡ng | Sá»‘ | âœ“ | 60 |
| `MaxHistoryYears` | Max nÄƒm | Sá»‘ | âœ“ | 10 |
| `FiscalYearStartMonth` | ThÃ¡ng NT | Sá»‘ | | Tá»« SYS-01 |
| `AllowFutureActual` | Future actual | Checkbox | | false |
| `ShowUncertified` | Hiá»‡n nhÃ¡p | Checkbox | | true + badge |

## 6. Table Â· Chart Â· Äa ká»³

N/A.

## 7. HÃ nh Ä‘á»™ng

| NÃºt | Káº¿t quáº£ | Quyá»n |
|-----|---------|-------|
| **LÆ°u** | Persist spine config | QTV, KTT |
| **Há»§y** | Discard | QTV |

## 8. Quy táº¯c & validation

1. DATA-06 H-03: dáº£i max = TSX-102.
2. Max quÃ½ â‰ˆ MaxHistoryMonths/3 (logic backend).

## 9. API / dá»¯ liá»‡u

| Method | Resource |
|--------|----------|
| GET/PUT | `/settings/ts/spine` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| Giáº£m max < dá»¯ liá»‡u hiá»‡n cÃ³ | Warn *"Má»™t sá»‘ view cÃ³ thá»ƒ cáº¯t dáº£i"* |

## 11. UAT tá»‘i thiá»ƒu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-SETTS02-01 | Max 20Q | DATA-06 upload 25Q | Tá»« chá»‘i vÆ°á»£t max |
| UAT-SETTS02-02 | ShowUncertified=false | TS Only CERT | áº¨n nhÃ¡p |

## 12. Cáº§n bá»• sung? (review)

| # | Thiáº¿u | Má»©c | Äá» xuáº¥t |
|---|-------|:---:|---------|
| 1 | MaxHistoryQuarters explicit field | P1 | Sync H-03 |
| 2 | **Form layout** | P0 | Â§4 invented |

## 13. LiÃªn káº¿t

- Parent: [09-phan-he-phan-tich-da-ky.md](..\..\..\..\archive\fn-sceen\financial-screens\09-phan-he-phan-tich-da-ky.md)
- DATA-06: [MAIN-DATA-06.md](../MAIN-DATA-06/)
- SYS-01: [SET-SYS-01.md](../SET-SYS-01/)
