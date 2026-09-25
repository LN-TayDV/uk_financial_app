# CAS-102 â€” Ká»‹ch báº£n Dá»± bÃ¡o DÃ²ng tiá»n

| | |
|--|--|
| **Loáº¡i** | Setting |
| **PhÃ¢n há»‡** | CF |
| **Parent** | [01-phan-he-dong-tien.md](..\..\..\..\archive\fn-sceen\financial-screens\01-phan-he-dong-tien.md) |
| **Menu** | DÃ²ng tiá»n â†’ CÃ i Ä‘áº·t â†’ Ká»‹ch báº£n dá»± bÃ¡o |
| **Persona chÃ­nh** | KTT, CFO |
| **Priority MVP** | P0 |
| **Äá»™ chÃ­n** | C |

---

## 1. Má»¥c Ä‘Ã­ch (1â€“2 cÃ¢u)

Äá»‹nh nghÄ©a ká»‹ch báº£n CÆ¡ sá»Ÿ/Láº¡c quan/Tháº­n trá»ng vá»›i há»‡ sá»‘ giáº£ Ä‘á»‹nh vÃ  ngÆ°á»¡ng tiá»n máº·t an toÃ n cho CF-02.

## 2. User story

> LÃ  **CFO**, tÃ´i muá»‘n **táº¡o ká»‹ch báº£n Tháº­n trá»ng vá»›i trá»… thu +15 ngÃ y**, Ä‘á»ƒ **stress-test dá»± bÃ¡o thanh khoáº£n**.

## 3. Äiá»u kiá»‡n vÃ o / Deep-link

| Tá»« | Äiá»u kiá»‡n | Äáº¿n tiáº¿p |
|----|-----------|----------|
| CF-02 | CÃ i Ä‘áº·t ká»‹ch báº£n | CAS-102 |

## 4. Bá»‘ cá»¥c (wire)

```
â”Œâ”€ Grid ká»‹ch báº£n â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ TÃªn | Giáº£m DT% | Trá»… thu (ngÃ y) | Î” lÃ£i vay% | NgÆ°á»¡ng an toÃ n | Máº·c Ä‘á»‹nh | [Sá»­a] â”‚
â”œâ”€ [ThÃªm ká»‹ch báº£n] [LÆ°u táº¥t cáº£] [Há»§y] [Äáº·t máº·c Ä‘á»‹nh] â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

*Wire Â§4 â€” **invented** (parent field-only).*

## 5. TrÆ°á»ng & control

| MÃ£ | NhÃ£n VN | Kiá»ƒu | BB | Nguá»“n / Ghi chÃº |
|----|---------|------|:--:|-----------------|
| `TenKichBan` | TÃªn ká»‹ch báº£n | Text | âœ“ | VD: Tháº­n trá»ng Q3 |
| `HeSoGiamDoanhThu` | Giáº£m doanh thu | % | | 10â€“30% xáº¥u |
| `SoNgayTreThu` | Trá»… thu thÃªm | Sá»‘ nguyÃªn | | +7/+15/+30 |
| `BienDongLaiSuat` | Biáº¿n Ä‘á»™ng lÃ£i vay | % | | |
| `NguongTienMatAnToan` | NgÆ°á»¡ng TM an toÃ n | Tiá»n | âœ“ | CF-02 alert |
| `MacDinh` | Máº·c Ä‘á»‹nh | Checkbox | | Chá»‰ 1/DN |

## 6. Table Â· Chart Â· Äa ká»³

N/A.

## 7. HÃ nh Ä‘á»™ng

| NÃºt | Káº¿t quáº£ | Quyá»n |
|-----|---------|-------|
| **ThÃªm ká»‹ch báº£n** | Row má»›i | KTT, CFO |
| **LÆ°u** | LÆ°u táº¥t cáº£ | KTT, CFO |
| **Äáº·t máº·c Ä‘á»‹nh** | Bá» tick khÃ¡c | CFO |
| **Há»§y** | Discard | KTT |

## 8. Quy táº¯c & validation

1. Chá»‰ má»™t `MacDinh=true`.
2. NguongTienMatAnToan > 0.
3. TÃªn ká»‹ch báº£n unique.

## 9. API / dá»¯ liá»‡u

| Method | Resource |
|--------|----------|
| GET/PUT | `/settings/cf/scenarios` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| ChÆ°a ká»‹ch báº£n | CF-02 block *"ChÆ°a cÃ³ ká»‹ch báº£n"* |
| KhÃ´ng máº·c Ä‘á»‹nh | Warn â€” dÃ¹ng CÆ¡ sá»Ÿ Ä‘áº§u tiÃªn |

## 11. UAT tá»‘i thiá»ƒu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-SETCF02-01 | 2 ká»‹ch báº£n, Ä‘áº·t máº·c Ä‘á»‹nh | LÆ°u | CF-02 prefill Ä‘Ãºng |
| UAT-SETCF02-02 | Thiáº¿u ngÆ°á»¡ng an toÃ n | LÆ°u | Validation lá»—i |

## 12. Cáº§n bá»• sung? (review)

| # | Thiáº¿u | Má»©c | Äá» xuáº¥t |
|---|-------|:---:|---------|
| 1 | **Grid layout + inline edit** | P0 | Â§4 invented |
| 2 | Preview tÃ¡c Ä‘á»™ng lÃªn CF-02 | P1 | UX |

## 13. LiÃªn káº¿t

- Parent: [01-phan-he-dong-tien.md](..\..\..\..\archive\fn-sceen\financial-screens\01-phan-he-dong-tien.md)
- CF-02: [MAIN-CF-02.md](../MAIN-CF-02/)
