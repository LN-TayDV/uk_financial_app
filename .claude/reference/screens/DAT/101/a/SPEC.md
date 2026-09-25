# DAT-101 â€” Káº¿t ná»‘i nguá»“n & lá»‹ch náº¡p

| | |
|--|--|
| **Loáº¡i** | Setting |
| **PhÃ¢n há»‡** | DATA |
| **Parent** | [04-nguon-du-lieu.md](..\..\..\..\archive\fn-sceen\financial-screens\04-nguon-du-lieu.md) |
| **Menu** | Nguá»“n dá»¯ liá»‡u â†’ CÃ i Ä‘áº·t â†’ Káº¿t ná»‘i |
| **Persona chÃ­nh** | QTV, KTT |
| **Priority MVP** | P1 |
| **Äá»™ chÃ­n** | C |

---

## 1. Má»¥c Ä‘Ã­ch (1â€“2 cÃ¢u)

Cáº¥u hÃ¬nh kÃªnh náº¡p dá»¯ liá»‡u (file/API), lá»‹ch nháº¯c vÃ  owner nháº­n cáº£nh bÃ¡o thiáº¿u/stale.

## 2. User story

> LÃ  **QTV**, tÃ´i muá»‘n **Ä‘á»‹nh nghÄ©a kÃªnh import vÃ  lá»‹ch nháº¯c KTT**, Ä‘á»ƒ **dá»¯ liá»‡u Ä‘Æ°á»£c náº¡p Ä‘Ãºng háº¡n mÃ  khÃ´ng phá»¥ thuá»™c nhá»› tay**.

## 3. Äiá»u kiá»‡n vÃ o / Deep-link

| Tá»« | Äiá»u kiá»‡n | Äáº¿n tiáº¿p |
|----|-----------|----------|
| SET-SYS menu | CÃ i Ä‘áº·t DATA | DAT-101 |
| Triá»ƒn khai láº§n Ä‘áº§u | Sau SYS-05 | DAT-101 |

## 4. Bá»‘ cá»¥c (wire)

```
â”Œâ”€ Form cáº¥u hÃ¬nh káº¿t ná»‘i â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ KÃªnh náº¡p * | Lá»‹ch nháº¯c (cron) | Owner KTT * | Há»‡ thá»‘ng nguá»“n cho phÃ©p *          â”‚
â”‚ [LÆ°u] [Há»§y] [Kiá»ƒm tra káº¿t ná»‘i API]                                               â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

*Wire Â§4 â€” **invented** (parent chá»‰ cÃ³ field list).*

## 5. TrÆ°á»ng & control

| MÃ£ | NhÃ£n VN | Kiá»ƒu | BB | Nguá»“n / Ghi chÃº |
|----|---------|------|:--:|-----------------|
| `KenhNap` | KÃªnh náº¡p | Dropdown | âœ“ | File / API / Email inbox |
| `LichNhac` | Lá»‹ch nháº¯c náº¡p | Cron text | | Gá»£i Ã½ hÃ ng quÃ½ |
| `OwnerKTT` | NgÆ°á»i nháº­n cáº£nh bÃ¡o | User picker | âœ“ | |
| `AllowedSourceSystems` | Há»‡ thá»‘ng nguá»“n | Multi | âœ“ | MISA, Excelâ€¦ |

## 6. Table Â· Chart Â· Äa ká»³

N/A â€” mÃ n Setting.

## 7. HÃ nh Ä‘á»™ng

| NÃºt | Káº¿t quáº£ | Quyá»n |
|-----|---------|-------|
| **LÆ°u** | Persist config | QTV, KTT |
| **Há»§y** | Discard | QTV |
| **Kiá»ƒm tra káº¿t ná»‘i API** | Test stub | QTV |

## 8. Quy táº¯c & validation

1. OwnerKTT báº¯t buá»™c khi báº­t LichNhac.
2. Ãt nháº¥t 1 AllowedSourceSystems.

## 9. API / dá»¯ liá»‡u

| Method | Resource |
|--------|----------|
| GET/PUT | `/settings/data/intake` |
| POST | `/settings/data/intake/test-connection` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| ChÆ°a cáº¥u hÃ¬nh | *"ChÆ°a thiáº¿t láº­p kÃªnh náº¡p â€” dÃ¹ng máº·c Ä‘á»‹nh File."* |
| API lá»—i | *"KhÃ´ng káº¿t ná»‘i Ä‘Æ°á»£c â€” kiá»ƒm tra token."* |

## 11. UAT tá»‘i thiá»ƒu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-SETDATA01-01 | Form há»£p lá»‡ | LÆ°u | Reload giá»¯ giÃ¡ trá»‹ |
| UAT-SETDATA01-02 | Thiáº¿u Owner | LÆ°u | Validation lá»—i |

## 12. Cáº§n bá»• sung? (review)

| # | Thiáº¿u | Má»©c | Äá» xuáº¥t |
|---|-------|:---:|---------|
| 1 | **Layout CRUD Ä‘áº§y Ä‘á»§** | P0 | Â§4 invented |
| 2 | Email inbox channel spec | P1 | product/14 |

## 13. LiÃªn káº¿t

- Parent: [04-nguon-du-lieu.md](..\..\..\..\archive\fn-sceen\financial-screens\04-nguon-du-lieu.md)
- Integrations: [../ba-prototype/product/14-integrations.md](../../ba-prototype/product/14-integrations.md)
