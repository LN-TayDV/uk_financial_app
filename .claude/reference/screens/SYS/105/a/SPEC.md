# SYS-105 â€” Ká»³ phÃ¢n tÃ­ch & bÃ¡o cÃ¡o

| | |
|--|--|
| **Loáº¡i** | Setting |
| **PhÃ¢n há»‡** | SYS |
| **Parent** | [07-cai-dat-he-thong.md](..\..\..\..\archive\fn-sceen\financial-screens\07-cai-dat-he-thong.md) |
| **Menu** | CÃ i Ä‘áº·t â†’ Ká»³ phÃ¢n tÃ­ch |
| **Persona chÃ­nh** | KTT |
| **Priority MVP** | P0 |
| **Äá»™ chÃ­n** | C |

---

## 1. Má»¥c Ä‘Ã­ch (1â€“2 cÃ¢u)

Äáº·t ká»³ phÃ¢n tÃ­ch hiá»‡n táº¡i (thÃ¡ng/quÃ½) vÃ  badge tráº¡ng thÃ¡i dá»¯ liá»‡u â€” gáº¯n snapshot má»i mÃ n insight.

## 2. User story

> LÃ  **KTT**, tÃ´i muá»‘n **chá»n Q2/2026 lÃ m ká»³ Ä‘ang xem**, Ä‘á»ƒ **HOME vÃ  CFO Ä‘á»“ng bá»™ cÃ¹ng periodId**.

## 3. Äiá»u kiá»‡n vÃ o / Deep-link

| Tá»« | Äiá»u kiá»‡n | Äáº¿n tiáº¿p |
|----|-----------|----------|
| Triá»ƒn khai | Sau SYS-02 | SYS-105 |
| Header app | Äá»•i ká»³ (P1) | SYS-105 |

## 4. Bá»‘ cá»¥c (wire)

```
â”Œâ”€ Ká»³ phÃ¢n tÃ­ch & bÃ¡o cÃ¡o â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ Ká»³ hiá»‡n táº¡i *: [2026-Q2 â–¼]   Tráº¡ng thÃ¡i: [CÃ³ BCTC / Thiáº¿u / Stale] (readonly)   â”‚
â”‚ Háº¡n ná»™p BCTC nÄƒm (nháº¯c lá»‹ch, tuá»³ chá»n): [__/__/____]                           â”‚
â”‚ [LÆ°u] [Há»§y]                                                                      â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

*Wire Â§4 â€” **invented**.*

## 5. TrÆ°á»ng & control

| MÃ£ | NhÃ£n VN | Kiá»ƒu | BB | Nguá»“n / Ghi chÃº |
|----|---------|------|:--:|-----------------|
| `KyHienTai` | Ká»³ Ä‘ang xem | Dropdown | âœ“ | ThÃ¡ng/QuÃ½ |
| `TrangThaiDuLieuKy` | Tráº¡ng thÃ¡i DL | Badge | | readonly DATA-01 |
| `HanNopBCTCNam` | Nháº¯c lá»‹ch ná»™p | Date | | KhÃ´ng = ná»™p BH |

## 6. Table Â· Chart Â· Äa ká»³

N/A.

## 7. HÃ nh Ä‘á»™ng

| NÃºt | Káº¿t quáº£ | Quyá»n |
|-----|---------|-------|
| **LÆ°u** | Cáº­p nháº­t ká»³ global | KTT, QTV |
| **Há»§y** | Discard | KTT |

## 8. Quy táº¯c & validation

1. KyHienTai pháº£i náº±m trÃªn period spine.
2. **ÄÃ£ bá»:** chá»‘t khÃ³a sá»• bÃºt toÃ¡n KT.
3. áº¢nh hÆ°á»Ÿng má»i mÃ n phÃ¢n tÃ­ch + HOME header.

## 9. API / dá»¯ liá»‡u

| Method | Resource |
|--------|----------|
| GET/PUT | `/settings/sys/current-period` |
| GET | `/data/readiness/summary?periodId=` (badge) |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| Ká»³ chÆ°a cÃ³ trÃªn spine | *"Ká»³ chÆ°a Ä‘Æ°á»£c khá»Ÿi táº¡o â€” náº¡p DATA hoáº·c má»Ÿ SET-TS-02"* |

## 11. UAT tá»‘i thiá»ƒu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-SETSYS05-01 | Äá»•i ká»³ Q1â†’Q2 | LÆ°u | HOME/CFO periodId Q2 |
| UAT-SETSYS05-02 | Q2 thiáº¿u BCTC | Badge | *Thiáº¿u* |

## 12. Cáº§n bá»• sung? (review)

| # | Thiáº¿u | Má»©c | Äá» xuáº¥t |
|---|-------|:---:|---------|
| 1 | UI-PERIOD-BAR global header | P0 | G1 â€” Ä‘á»•i ká»³ khÃ´ng cáº§n vÃ o SET |
| 2 | **Form layout** | P0 | Â§4 invented |

## 13. LiÃªn káº¿t

- Parent: [07-cai-dat-he-thong.md](..\..\..\..\archive\fn-sceen\financial-screens\07-cai-dat-he-thong.md)
- HOME: [HOME-00.md](../HOME-00/)
- GOV: [MAIN-GOV-01.md](../MAIN-GOV-01/)
