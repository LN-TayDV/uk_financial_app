# SYS-101 â€” Doanh nghiá»‡p & cháº¿ Ä‘á»™ BCTC

| | |
|--|--|
| **Loáº¡i** | Setting |
| **PhÃ¢n há»‡** | SYS |
| **Parent** | [07-cai-dat-he-thong.md](..\..\..\..\archive\fn-sceen\financial-screens\07-cai-dat-he-thong.md) |
| **Menu** | CÃ i Ä‘áº·t â†’ Doanh nghiá»‡p & BCTC |
| **Persona chÃ­nh** | QTV, KTT |
| **Priority MVP** | P0 |
| **Äá»™ chÃ­n** | C |

---

## 1. Má»¥c Ä‘Ã­ch (1â€“2 cÃ¢u)

ThÃ´ng tin DN in bÃ¡o cÃ¡o + chá»n thÃ´ng tÆ° (TT200/133/99) Ä‘á»ƒ interpret BCTC import â€” khÃ´ng wizard káº¿ toÃ¡n.

## 2. User story

> LÃ  **KTT**, tÃ´i muá»‘n **nháº­p tÃªn DN vÃ  chá»n TT99**, Ä‘á»ƒ **import BCTC map Ä‘Ãºng dÃ²ng vÃ  header PDF Ä‘Ãºng phÃ¡p lÃ½**.

## 3. Äiá»u kiá»‡n vÃ o / Deep-link

| Tá»« | Äiá»u kiá»‡n | Äáº¿n tiáº¿p |
|----|-----------|----------|
| Triá»ƒn khai | BÆ°á»›c 2 sau SYS-07 | SYS-101 |
| HOME header | CÃ i Ä‘áº·t | SYS-101 |

## 4. Bá»‘ cá»¥c (wire)

```
â”Œâ”€ ThÃ´ng tin doanh nghiá»‡p & cháº¿ Ä‘á»™ BCTC â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ TÃªn DN * | MST * | Äá»‹a chá»‰ * | NgÃ nh | Loáº¡i hÃ¬nh DN * | TT * | ThÃ¡ng NT báº¯t Ä‘áº§u * â”‚
â”‚ [LÆ°u] [Há»§y]                                                                      â”‚
â”‚ âš  Äá»•i TT â†’ nháº¯c remap SET-DATA-02                                                â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

*Wire Â§4 â€” **invented**.*

## 5. TrÆ°á»ng & control

| MÃ£ | NhÃ£n VN | Kiá»ƒu | BB | Nguá»“n / Ghi chÃº |
|----|---------|------|:--:|-----------------|
| `TenDoanhNghiep` | TÃªn DN | Text | âœ“ | Header bÃ¡o cÃ¡o |
| `MaSoThue` | MST | Text | âœ“ | |
| `DiaChiTruSo` | Äá»‹a chá»‰ | Text | âœ“ | |
| `NganhNghe` | NgÃ nh / mÃ£ | Text | | Peer IND P1 |
| `LoaiHinhDN` | Loáº¡i hÃ¬nh | Dropdown | âœ“ | Lá»›n/vá»«a/siÃªu nhá» |
| `CheDoKeToan` | ThÃ´ng tÆ° | Dropdown | âœ“ | TT200/133/99 |
| `NamTaiChinhBatDau` | ThÃ¡ng NT | Sá»‘ 1â€“12 | âœ“ | â†’ SET-TS-02 |

## 6. Table Â· Chart Â· Äa ká»³

N/A.

## 7. HÃ nh Ä‘á»™ng

| NÃºt | Káº¿t quáº£ | Quyá»n |
|-----|---------|-------|
| **LÆ°u** | Persist + warn remap | QTV, KTT |
| **Há»§y** | Discard | QTV |

## 8. Quy táº¯c & validation

1. Äá»•i TT â†’ modal nháº¯c SET-DATA-02; khÃ´ng xÃ³a sá»‘ cÅ©.
2. áº¢nh hÆ°á»Ÿng DATA mapping, CF-03, CFO.

## 9. API / dá»¯ liá»‡u

| Method | Resource |
|--------|----------|
| GET/PUT | `/settings/sys/company` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| ChÆ°a cáº¥u hÃ¬nh | Block DATA import *"Thiáº¿t láº­p DN trÆ°á»›c"* |

## 11. UAT tá»‘i thiá»ƒu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-SETSYS01-01 | LÆ°u TT99 | PDF CF-03 | Header Ä‘Ãºng TT |
| UAT-SETSYS01-02 | Äá»•i TT200â†’99 | LÆ°u | Cáº£nh bÃ¡o remap |

## 12. Cáº§n bá»• sung? (review)

| # | Thiáº¿u | Má»©c | Äá» xuáº¥t |
|---|-------|:---:|---------|
| 1 | **Form layout Ä‘áº§y Ä‘á»§** | P0 | Â§4 invented |
| 2 | Link SET-IND peer | P1 | SET-IND P1 |

## 13. LiÃªn káº¿t

- Parent: [07-cai-dat-he-thong.md](..\..\..\..\archive\fn-sceen\financial-screens\07-cai-dat-he-thong.md)
- SET-DATA-02: [SET-DATA-02.md](../SET-DATA-02/)
