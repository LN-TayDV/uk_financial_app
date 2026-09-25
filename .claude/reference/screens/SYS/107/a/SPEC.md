# SYS-107 â€” NgÃ´n ngá»¯ & Ä‘á»‹nh dáº¡ng

| | |
|--|--|
| **Loáº¡i** | Setting |
| **PhÃ¢n há»‡** | SYS |
| **Parent** | [07-cai-dat-he-thong.md](..\..\..\..\archive\fn-sceen\financial-screens\07-cai-dat-he-thong.md) |
| **Menu** | CÃ i Ä‘áº·t â†’ NgÃ´n ngá»¯ & Ä‘á»‹nh dáº¡ng |
| **Persona chÃ­nh** | QTV |
| **Priority MVP** | P0 |
| **Äá»™ chÃ­n** | C |

---

## 1. Má»¥c Ä‘Ã­ch (1â€“2 cÃ¢u)

Locale VN cá»‘ Ä‘á»‹nh: tiáº¿ng Viá»‡t, ngÃ y `dd/MM/yyyy`, tiá»n `#.### â‚«` â€” bÆ°á»›c Ä‘áº§u tiÃªn triá»ƒn khai.

## 2. User story

> LÃ  **QTV**, tÃ´i muá»‘n **xÃ¡c nháº­n Ä‘á»‹nh dáº¡ng tiá»n vÃ  ngÃ y chuáº©n VN**, Ä‘á»ƒ **má»i bÃ¡o cÃ¡o nháº¥t quÃ¡n khÃ´ng kiá»ƒu Má»¹**.

## 3. Äiá»u kiá»‡n vÃ o / Deep-link

| Tá»« | Äiá»u kiá»‡n | Äáº¿n tiáº¿p |
|----|-----------|----------|
| Triá»ƒn khai | **BÆ°á»›c 1** Ä‘áº§u tiÃªn | SYS-107 |

## 4. Bá»‘ cá»¥c (wire)

```
â”Œâ”€ NgÃ´n ngá»¯ & Ä‘á»‹nh dáº¡ng â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ NgÃ´n ngá»¯: Tiáº¿ng Viá»‡t (readonly MVP)                                               â”‚
â”‚ Äá»‹nh dáº¡ng ngÃ y: dd/MM/yyyy (readonly)                                              â”‚
â”‚ Äá»‹nh dáº¡ng tiá»n: #.### â‚« (readonly)                                                 â”‚
â”‚ ÄÆ¡n vá»‹ tiá»n máº·c Ä‘á»‹nh: [VND â–¼]                                                      â”‚
â”‚ [LÆ°u] [Há»§y]                                                                        â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

*Wire Â§4 â€” **invented** (parent chá»‰ liá»‡t kÃª giÃ¡ trá»‹).*

## 5. TrÆ°á»ng & control

| MÃ£ | NhÃ£n VN | Kiá»ƒu | BB | Nguá»“n / Ghi chÃº |
|----|---------|------|:--:|-----------------|
| `NgonNgu` | NgÃ´n ngá»¯ | Label | âœ“ | Tiáº¿ng Viá»‡t â€” MVP lock |
| `DinhDangNgay` | Äá»‹nh dáº¡ng ngÃ y | Label | | dd/MM/yyyy |
| `DinhDangTien` | Äá»‹nh dáº¡ng tiá»n | Label | | #.### â‚« |
| `DonViTienMacDinh` | ÄÆ¡n vá»‹ tiá»n | Dropdown | âœ“ | VND default |

## 6. Table Â· Chart Â· Äa ká»³

N/A.

## 7. HÃ nh Ä‘á»™ng

| NÃºt | Káº¿t quáº£ | Quyá»n |
|-----|---------|-------|
| **LÆ°u** | Persist locale | QTV |
| **Há»§y** | Discard | QTV |

## 8. Quy táº¯c & validation

1. MVP: khÃ´ng cho Ä‘á»•i sang kiá»ƒu Má»¹ / EN UI.
2. áº¢nh hÆ°á»Ÿng hiá»ƒn thá»‹ toÃ n app + PDF export.
3. HOME header tÃªn DN tá»« SYS-01.

## 9. API / dá»¯ liá»‡u

| Method | Resource |
|--------|----------|
| GET/PUT | `/settings/sys/locale` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| Máº·c Ä‘á»‹nh factory | VN / dd/MM/yyyy / VND |

## 11. UAT tá»‘i thiá»ƒu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-SETSYS07-01 | Sá»‘ 154230000000 | Hiá»ƒn thá»‹ HOME | `154.230.000.000 â‚«` |
| UAT-SETSYS07-02 | Date field | Nháº­p | Mask dd/MM/yyyy |

## 12. Cáº§n bá»• sung? (review)

| # | Thiáº¿u | Má»©c | Äá» xuáº¥t |
|---|-------|:---:|---------|
| 1 | Äa tiá»n tá»‡ CF (USD tab) vs locale | P1 | CF-01 BoLocTienTe |
| 2 | **Form layout** | P0 | Â§4 invented |

## 13. LiÃªn káº¿t

- Parent: [07-cai-dat-he-thong.md](..\..\..\..\archive\fn-sceen\financial-screens\07-cai-dat-he-thong.md)
- NguyÃªn táº¯c format: [00-nguyen-tac-chung.md](..\..\..\..\archive\fn-sceen\financial-screens\00-nguyen-tac-chung.md) Â§2
