# FRM-101 â€” Quáº£n lÃ½ Biáº¿n sá»‘ Há»‡ thá»‘ng

| | |
|--|--|
| **Loáº¡i** | Setting |
| **PhÃ¢n há»‡** | FORM |
| **Parent** | [06-phan-he-cong-thuc.md](..\..\..\..\archive\fn-sceen\financial-screens\06-phan-he-cong-thuc.md) |
| **Menu** | CÃ´ng thá»©c â†’ CÃ i Ä‘áº·t â†’ Biáº¿n sá»‘ |
| **Persona chÃ­nh** | CFO, QTV |
| **Priority MVP** | P1 |
| **Äá»™ chÃ­n** | C |

---

## 1. Má»¥c Ä‘Ã­ch (1â€“2 cÃ¢u)

Äá»‹nh nghÄ©a biáº¿n `{DoanhThu}`, `{LNST}`â€¦ â€” kiá»ƒu, nguá»“n BCTC hoáº·c nháº­p tay â€” dÃ¹ng trong engine cÃ´ng thá»©c.

## 2. User story

> LÃ  **QTV**, tÃ´i muá»‘n **map biáº¿n DoanhThu tá»›i B02 dÃ²ng DT**, Ä‘á»ƒ **cÃ´ng thá»©c tá»± láº¥y sá»‘ tá»« DATA khi evaluate**.

## 3. Äiá»u kiá»‡n vÃ o / Deep-link

| Tá»« | Äiá»u kiá»‡n | Äáº¿n tiáº¿p |
|----|-----------|----------|
| FORM-02 | Thiáº¿u biáº¿n | FRM-101 |
| FORM settings | â€” | FRM-101 |

## 4. Bá»‘ cá»¥c (wire)

```
â”Œâ”€ Grid biáº¿n: MÃ£ | TÃªn hiá»ƒn thá»‹ | Kiá»ƒu | Nguá»“n | Chá»‰ tiÃªu BCTC | MÃ´ táº£ | [Sá»­a] â”€â”€â”€â”€â”
â”œâ”€ Form thÃªm/sá»­a â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚ [LÆ°u] [Há»§y] [ThÃªm biáº¿n]                                                          â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

*Wire Â§4 â€” **invented**.*

## 5. TrÆ°á»ng & control

| MÃ£ | NhÃ£n VN | Kiá»ƒu | BB | Nguá»“n / Ghi chÃº |
|----|---------|------|:--:|-----------------|
| `MaBien` | MÃ£ biáº¿n | Text | âœ“ | `{DoanhThu}` unique |
| `TenBien` | TÃªn hiá»ƒn thá»‹ | Text | âœ“ | |
| `KieuDuLieu` | Kiá»ƒu | Dropdown | âœ“ | Sá»‘/Tiá»n/%/NgÃ y |
| `NguonDuLieu` | Nguá»“n | Dropdown | âœ“ | BCTC/Nháº­p tay/API |
| `DuongDanBCTC` | Chá»‰ tiÃªu BCTC | Text | | B02 dÃ²ng 01 |
| `MoTa` | MÃ´ táº£ | Text | | |

**Biáº¿n chuáº©n:** `{DoanhThu}`, `{CA}`, `{CL}`, `{LNST}`â€¦

## 6. Table Â· Chart Â· Äa ká»³

N/A.

## 7. HÃ nh Ä‘á»™ng

| NÃºt | Káº¿t quáº£ | Quyá»n |
|-----|---------|-------|
| **LÆ°u** | Persist | QTV, CFO |
| **Há»§y** | Discard | |
| **ThÃªm biáº¿n** | Form má»›i | QTV |

## 8. Quy táº¯c & validation

1. MaBien format `{Name}` unique.
2. Nguá»“n BCTC â†’ báº¯t buá»™c DuongDanBCTC.
3. KhÃ´ng xÃ³a biáº¿n Ä‘ang dÃ¹ng cÃ´ng thá»©c Hoáº¡t Ä‘á»™ng.

## 9. API / dá»¯ liá»‡u

| Method | Resource |
|--------|----------|
| GET/PUT | `/settings/form/variables` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| XÃ³a biáº¿n in-use | *"Biáº¿n Ä‘ang Ä‘Æ°á»£c cÃ´ng thá»©c #n sá»­ dá»¥ng."* |

## 11. UAT tá»‘i thiá»ƒu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-SETFORM01-01 | Map {DoanhThu}â†’DT | Evaluate #30 | Láº¥y Ä‘Ãºng BCTC |
| UAT-SETFORM01-02 | TrÃ¹ng MaBien | LÆ°u | Lá»—i unique |

## 12. Cáº§n bá»• sung? (review)

| # | Thiáº¿u | Má»©c | Äá» xuáº¥t |
|---|-------|:---:|---------|
| 1 | **Grid CRUD layout** | P0 | Â§4 invented |
| 2 | Catalog biáº¿n seed 510+ | P1 | Migration script (BE) |

## 13. LiÃªn káº¿t

- Parent: [06-phan-he-cong-thuc.md](..\..\..\..\archive\fn-sceen\financial-screens\06-phan-he-cong-thuc.md)
- DATA-02: [MAIN-DATA-02.md](../MAIN-DATA-02/)
