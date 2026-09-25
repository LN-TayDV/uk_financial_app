# FRM-002 â€” Soáº¡n tháº£o CÃ´ng thá»©c

| | |
|--|--|
| **Loáº¡i** | Main |
| **PhÃ¢n há»‡** | FORM |
| **Parent** | [06-phan-he-cong-thuc.md](..\..\..\..\archive\fn-sceen\financial-screens\06-phan-he-cong-thuc.md) |
| **Menu** | CÃ´ng thá»©c â†’ Soáº¡n tháº£o |
| **Persona chÃ­nh** | CFO, QTV |
| **Priority MVP** | P1 â†’ **Defer authoring** |
| **Äá»™ chÃ­n** | B |
| **Portfolio** | **THIN/DEFER P2** â€” MVP = clone nháº¹; prioritize FORM-01 evaluate |

---

## 1. Má»¥c Ä‘Ã­ch (1â€“2 cÃ¢u)

Táº¡o/sá»­a cÃ´ng thá»©c tÃ¹y chá»‰nh vá»›i editor biá»ƒu thá»©c vÃ  thÆ° viá»‡n biáº¿n kÃ©o-tháº£.

## 2. User story

> LÃ  **QTV**, tÃ´i muá»‘n **nhÃ¢n báº£n #30 vÃ  Ä‘iá»u chá»‰nh cho DN**, Ä‘á»ƒ **dÃ¹ng cÃ´ng thá»©c ná»™i bá»™ trÃªn phÃ¢n tÃ­ch**.

## 3. Äiá»u kiá»‡n vÃ o / Deep-link

| Tá»« | Äiá»u kiá»‡n | Äáº¿n tiáº¿p |
|----|-----------|----------|
| FORM-01 | NhÃ¢n báº£n | FORM-02 edit |
| Menu | Táº¡o má»›i | FORM-02 blank |

## 4. Bá»‘ cá»¥c (wire)

```
â”Œâ”€ TÃªn * | MÃ£ (auto) | NhÃ³m * | Tráº¡ng thÃ¡i â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”œâ”€ TrÃ¡i: ThÆ° viá»‡n biáº¿n â”€â”€â”€â”€â”¬â”€ Pháº£i: Editor biá»ƒu thá»©c â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚ {DoanhThu} {LNST}â€¦        â”‚  ROE = (LNST / DoanhThu) Ã— â€¦  [Kiá»ƒm tra cÃº phÃ¡p]     â”‚
â”œâ”€ MÃ´ táº£ nghiá»‡p vá»¥ (textarea) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â””â”€ [Há»§y] [LÆ°u nhÃ¡p] [LÆ°u & KÃ­ch hoáº¡t] [Cháº¡y thá»­ â†’ SET-FORM-02] â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

## 5. TrÆ°á»ng & control

| MÃ£ | NhÃ£n VN | Kiá»ƒu | BB | Nguá»“n / Ghi chÃº |
|----|---------|------|:--:|-----------------|
| `TenCongThuc` | TÃªn | Text | âœ“ | Tiáº¿ng Viá»‡t |
| `MaCongThuc` | MÃ£ | Text | | Auto/custom |
| `NhomCongThuc` | NhÃ³m | Dropdown | âœ“ | |
| `BieuThuc` | Biá»ƒu thá»©c | Editor | âœ“ | Engine syntax |
| `BienSuDung` | Biáº¿n dÃ¹ng | List | | SET-FORM-01 |
| `MoTa` | MÃ´ táº£ | Textarea | | |
| `TrangThai` | Tráº¡ng thÃ¡i | Dropdown | | NhÃ¡p/Hoáº¡t Ä‘á»™ng |

## 6. Table Â· Chart Â· Äa ká»³

N/A.

## 7. HÃ nh Ä‘á»™ng

| NÃºt | Káº¿t quáº£ | Quyá»n |
|-----|---------|-------|
| **Kiá»ƒm tra cÃº phÃ¡p** | BÃ¡o lá»—i | CFO, QTV |
| **LÆ°u nhÃ¡p** | ChÆ°a lÃªn FORM-01 | QTV |
| **LÆ°u & KÃ­ch hoáº¡t** | Hiá»‡n thÆ° viá»‡n | QTV |
| **Cháº¡y thá»­** | SET-FORM-02 | CFO, QTV |
| **Há»§y** | Quay FORM-01 | |

## 8. Quy táº¯c & validation

1. Biáº¿n pháº£i tá»“n táº¡i SET-FORM-01.
2. CÃº phÃ¡p há»£p lá»‡ trÆ°á»›c KÃ­ch hoáº¡t.
3. CÃ´ng thá»©c Ä‘Ã³ng bÄƒng â†’ read-only.

## 9. API / dá»¯ liá»‡u

| Method | Resource |
|--------|----------|
| GET/POST/PUT | `/formulas/custom` |
| POST | `/formulas/validate-syntax` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| Lá»—i cÃº phÃ¡p | *"Biáº¿n {X} khÃ´ng tá»“n táº¡i / ngoáº·c khÃ´ng khá»›p."* |
| ÄÃ³ng bÄƒng | Chá»‰ xem â€” khÃ´ng LÆ°u |

## 11. UAT tá»‘i thiá»ƒu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-FORM02-01 | Biá»ƒu thá»©c há»£p lá»‡ | KÃ­ch hoáº¡t | Xuáº¥t hiá»‡n FORM-01 |
| UAT-FORM02-02 | Biáº¿n sai | Kiá»ƒm tra cÃº phÃ¡p | Lá»—i hiá»ƒn thá»‹ |
| UAT-FORM02-03 | LÆ°u nhÃ¡p | FORM-01 lá»c | Tráº¡ng thÃ¡i NhÃ¡p |

## 12. Cáº§n bá»• sung? (review)

| # | Thiáº¿u | Má»©c | Äá» xuáº¥t |
|---|-------|:---:|---------|
| 1 | **Portfolio: DEFER** editor Ä‘áº§y Ä‘á»§ | P2 | MVP chá»‰ nhÃ¢n báº£n + Ä‘á»•i nhÃ£n; evaluate trÃªn FORM-01 |
| 2 | Versioning custom | P2 | Audit khi má»Ÿ authoring |

## 13. LiÃªn káº¿t

- Parent: [06-phan-he-cong-thuc.md](..\..\..\..\archive\fn-sceen\financial-screens\06-phan-he-cong-thuc.md)
- SET-FORM-02: [SET-FORM-02.md](../SET-FORM-02/)
