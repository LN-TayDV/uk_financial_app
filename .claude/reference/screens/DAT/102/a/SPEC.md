# DAT-102 â€” Mapping chá»‰ tiÃªu & quy táº¯c validate

| | |
|--|--|
| **Loáº¡i** | Setting |
| **PhÃ¢n há»‡** | DATA |
| **Parent** | [04-nguon-du-lieu.md](..\..\..\..\archive\fn-sceen\financial-screens\04-nguon-du-lieu.md) |
| **Menu** | Nguá»“n dá»¯ liá»‡u â†’ CÃ i Ä‘áº·t â†’ Mapping |
| **Persona chÃ­nh** | QTV, KTT |
| **Priority MVP** | P1 |
| **Äá»™ chÃ­n** | C |

---

## 1. Má»¥c Ä‘Ã­ch (1â€“2 cÃ¢u)

Ãnh xáº¡ mÃ£ ná»™i bá»™ â†” cá»™t file / mÃ£ dÃ²ng BCTC theo thÃ´ng tÆ°; quy táº¯c field báº¯t buá»™c theo pack phÃ¢n tÃ­ch.

## 2. User story

> LÃ  **KTT**, tÃ´i muá»‘n **map cá»™t Excel sang chá»‰ tiÃªu DT, LNSTâ€¦**, Ä‘á»ƒ **import BCTC tá»± validate Ä‘Ãºng pack Dupont/Z**.

## 3. Äiá»u kiá»‡n vÃ o / Deep-link

| Tá»« | Äiá»u kiá»‡n | Äáº¿n tiáº¿p |
|----|-----------|----------|
| Äá»•i SET-SYS-01 TT | Cáº£nh bÃ¡o remap | DAT-102 |
| DATA-02 import lá»—i map | â€” | DAT-102 |

## 4. Bá»‘ cá»¥c (wire)

```
â”Œâ”€ CheDoKeToan: TT99 (readonly tá»« SYS-01) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ Tab: [Báº£ng map BCTC] [Pack field rules]                                          â”‚
â”‚ Grid map: MÃ£ ná»™i bá»™ | NhÃ£n | Cá»™t file | MÃ£ dÃ²ng TT | Báº¯t buá»™c pack                â”‚
â”‚ [Import map] [LÆ°u] [Há»§y]  â˜‘ Cho phÃ©p tÃ­nh WC tá»« CAâˆ’CL                            â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

*Wire Â§4 â€” **invented**.*

## 5. TrÆ°á»ng & control

| MÃ£ | NhÃ£n VN | Kiá»ƒu | BB | Nguá»“n / Ghi chÃº |
|----|---------|------|:--:|-----------------|
| `BangMapBCTC` | Báº£ng map BCTC | Grid | âœ“ | Theo CheDoKeToan |
| `MaNoiBo` | MÃ£ ná»™i bá»™ | Text | âœ“ | DT, LNSTâ€¦ |
| `CotFile` | Cá»™t file | Text | âœ“ | |
| `MaDongTT` | MÃ£ dÃ²ng thÃ´ng tÆ° | Text | | |
| `PackFieldRules` | Field theo pack | Grid | âœ“ | Copy ma tráº­n Â§2 |
| `ChoPhepTinhWCTuCA_CL` | TÃ­nh WC tá»« CAâˆ’CL | Checkbox | | Auto WC |

## 6. Table Â· Chart Â· Äa ká»³

N/A.

## 7. HÃ nh Ä‘á»™ng

| NÃºt | Káº¿t quáº£ | Quyá»n |
|-----|---------|-------|
| **LÆ°u** | Persist mapping | QTV, KTT |
| **Há»§y** | Discard | QTV |
| **Import map** | Upload map template | QTV |

## 8. Quy táº¯c & validation

1. MÃ£ ná»™i bá»™ unique per TT.
2. Pack rules sync vá»›i ma tráº­n DATA-01 Â§2.
3. Äá»•i TT â†’ khÃ´ng xÃ³a map cÅ© tá»± Ä‘á»™ng.

## 9. API / dá»¯ liá»‡u

| Method | Resource |
|--------|----------|
| GET/PUT | `/settings/data/mapping?regime=` |
| GET | `/settings/data/pack-rules` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| ChÆ°a map | *"ChÆ°a cÃ³ mapping â€” import cÃ³ thá»ƒ lá»—i cá»™t."* |
| Xung Ä‘á»™t cá»™t | *"Hai mÃ£ trÃ¹ng cá»™t file."* |

## 11. UAT tá»‘i thiá»ƒu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-SETDATA02-01 | Map DT â†’ col_A | Import BCTC | GiÃ¡ trá»‹ DT Ä‘Ãºng |
| UAT-SETDATA02-02 | Báº­t WC auto | Thiáº¿u WC field | TÃ­nh tá»« CAâˆ’CL |

## 12. Cáº§n bá»• sung? (review)

| # | Thiáº¿u | Má»©c | Äá» xuáº¥t |
|---|-------|:---:|---------|
| 1 | Template map theo TT200/133/99 | P0 | mock samples |
| 2 | **Wire grid edit inline** | P0 | Â§4 invented |

## 13. LiÃªn káº¿t

- Parent: [04-nguon-du-lieu.md](..\..\..\..\archive\fn-sceen\financial-screens\04-nguon-du-lieu.md)
- SYS-01: [SET-SYS-01.md](../SET-SYS-01/)
- Schema: [../ba-prototype/mock/IMPORT-SCHEMAS.md](../../ba-prototype/mock/IMPORT-SCHEMAS.md)
