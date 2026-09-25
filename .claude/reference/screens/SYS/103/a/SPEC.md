# SYS-103 â€” TÃ i khoáº£n ngÃ¢n hÃ ng (nguá»“n thanh khoáº£n)

| | |
|--|--|
| **Loáº¡i** | Setting |
| **PhÃ¢n há»‡** | SYS |
| **Parent** | [07-cai-dat-he-thong.md](..\..\..\..\archive\fn-sceen\financial-screens\07-cai-dat-he-thong.md) |
| **Menu** | CÃ i Ä‘áº·t â†’ NgÃ¢n hÃ ng |
| **Persona chÃ­nh** | KTT, QTV |
| **Priority MVP** | P0 â†’ **Merge** |
| **Äá»™ chÃ­n** | C |
| **Portfolio** | **MERGE â†’ SET-CF-01** (TK máº·c Ä‘á»‹nh CF) |

---

## 1. Má»¥c Ä‘Ã­ch (1â€“2 cÃ¢u)

Äiá»ƒm vÃ o cáº¥u hÃ¬nh thanh khoáº£n â€” link tá»›i SET-CF-01 chi tiáº¿t vÃ  TK máº·c Ä‘á»‹nh hiá»ƒn thá»‹ CF-01.

## 2. User story

> LÃ  **KTT**, tÃ´i muá»‘n **chá»n TK máº·c Ä‘á»‹nh trÃªn dashboard dÃ²ng tiá»n**, Ä‘á»ƒ **má»Ÿ CF-01 Ä‘Ãºng tÃ i khoáº£n chÃ­nh**.

## 3. Äiá»u kiá»‡n vÃ o / Deep-link

| Tá»« | Äiá»u kiá»‡n | Äáº¿n tiáº¿p |
|----|-----------|----------|
| Triá»ƒn khai | Sau SYS-04/05 | SYS-103 |
| SET-CF-01 | Quay láº¡i SYS | SYS-103 |

## 4. Bá»‘ cá»¥c (wire)

```
â”Œâ”€ NgÃ¢n hÃ ng â€” nguá»“n thanh khoáº£n â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ [Má»Ÿ cáº¥u hÃ¬nh chi tiáº¿t SET-CF-01]                                                 â”‚
â”‚ TÃ i khoáº£n hiá»ƒn thá»‹ máº·c Ä‘á»‹nh trÃªn CF-01: [VCB 1234â€¦ â–¼]                            â”‚
â”‚ [LÆ°u] [Há»§y]                                                                      â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

*Wire Â§4 â€” **invented** (parent mÃ´ táº£ link + 1 field).*

## 5. TrÆ°á»ng & control

| MÃ£ | NhÃ£n VN | Kiá»ƒu | BB | Nguá»“n / Ghi chÃº |
|----|---------|------|:--:|-----------------|
| `LinkSetCf01` | Cáº¥u hÃ¬nh chi tiáº¿t | Link | | â†’ SET-CF-01 |
| `TaiKhoanHienThiMacDinh` | TK máº·c Ä‘á»‹nh CF-01 | Dropdown | âœ“ | Tá»« SET-CF-01 list |

## 6. Table Â· Chart Â· Äa ká»³

N/A.

## 7. HÃ nh Ä‘á»™ng

| NÃºt | Káº¿t quáº£ | Quyá»n |
|-----|---------|-------|
| **Má»Ÿ SET-CF-01** | Navigate chi tiáº¿t TK | KTT, QTV |
| **LÆ°u** | LÆ°u TK máº·c Ä‘á»‹nh | KTT, QTV |
| **Há»§y** | Discard | |

## 8. Quy táº¯c & validation

1. TK máº·c Ä‘á»‹nh pháº£i tá»“n táº¡i trong SET-CF-01.
2. **ÄÃ£ bá»:** háº¡n má»©c CK, lá»‡nh chi hÃ ng loáº¡t.

## 9. API / dá»¯ liá»‡u

| Method | Resource |
|--------|----------|
| GET/PUT | `/settings/sys/bank-default` |
| GET | `/settings/cf/accounts` (read) |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| ChÆ°a SET-CF-01 | *"ChÆ°a cÃ³ tÃ i khoáº£n â€” [Cáº¥u hÃ¬nh CF]"* |

## 11. UAT tá»‘i thiá»ƒu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-SETSYS03-01 | Chá»n TK TCB | Má»Ÿ CF-01 | Tab TCB active |
| UAT-SETSYS03-02 | Link SET-CF-01 | Click | Navigate Ä‘Ãºng |

## 12. Cáº§n bá»• sung? (review)

| # | Thiáº¿u | Má»©c | Äá» xuáº¥t |
|---|-------|:---:|---------|
| 1 | **Portfolio: MERGE** | P0 | Field â€œTK máº·c Ä‘á»‹nh CF-01â€ chuyá»ƒn sang SET-CF-01; SYS-03 = redirect stub |
| 2 | XÃ³a menu SYS riÃªng sau merge | P1 | IA |

## 13. LiÃªn káº¿t

- Parent: [07-cai-dat-he-thong.md](..\..\..\..\archive\fn-sceen\financial-screens\07-cai-dat-he-thong.md)
- SET-CF-01: [SET-CF-01.md](../SET-CF-01/)
