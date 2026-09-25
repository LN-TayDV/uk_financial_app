# CAS-101 â€” Cáº¥u hÃ¬nh Nguá»“n dá»¯ liá»‡u DÃ²ng tiá»n

| | |
|--|--|
| **Loáº¡i** | Setting |
| **PhÃ¢n há»‡** | CF |
| **Parent** | [01-phan-he-dong-tien.md](..\..\..\..\archive\fn-sceen\financial-screens\01-phan-he-dong-tien.md) |
| **Menu** | DÃ²ng tiá»n â†’ CÃ i Ä‘áº·t â†’ Nguá»“n dá»¯ liá»‡u |
| **Persona chÃ­nh** | KTT, QTV |
| **Priority MVP** | P0 |
| **Äá»™ chÃ­n** | B |

---

## 1. Má»¥c Ä‘Ã­ch (1â€“2 cÃ¢u)

LiÃªn káº¿t tÃ i khoáº£n ngÃ¢n hÃ ng (API/Ã¡nh xáº¡ TK KT) â€” báº¯t buá»™c trÆ°á»›c MAIN-CF-01.

## 2. User story

> LÃ  **KTT**, tÃ´i muá»‘n **thÃªm TK NH vÃ  kiá»ƒm tra káº¿t ná»‘i**, Ä‘á»ƒ **CF dashboard hiá»ƒn thá»‹ Ä‘Ãºng sá»‘ dÆ° tá»«ng tÃ i khoáº£n**.

## 3. Äiá»u kiá»‡n vÃ o / Deep-link

| Tá»« | Äiá»u kiá»‡n | Äáº¿n tiáº¿p |
|----|-----------|----------|
| CF-01 empty | Cáº¥u hÃ¬nh | CAS-101 |
| SET-SYS-03 | Link | CAS-101 |
| Triá»ƒn khai | Sau SYS-03 | CAS-101 |

## 4. Bá»‘ cá»¥c (wire)

```
â”Œâ”€ Danh sÃ¡ch tÃ i khoáº£n liÃªn káº¿t â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ NH      | Sá»‘ TK        | TK KT | Tráº¡ng thÃ¡i | Äá»“ng bá»™ cuá»‘i    | [Sá»­a][XÃ³a] â”‚
â”œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚ Form thÃªm / sá»­a                                                              â”‚
â”‚ NgÃ¢n hÃ ng * | Sá»‘ TK * | TÃªn chá»§ TK * | MÃ£ API * | TK káº¿ toÃ¡n Ã¡nh xáº¡ *        â”‚
â”‚ [Kiá»ƒm tra káº¿t ná»‘i]  [LÆ°u]  [Há»§y]                                             â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

## 5. TrÆ°á»ng & control

| MÃ£ | NhÃ£n VN | Kiá»ƒu | BB | Nguá»“n / Ghi chÃº |
|----|---------|------|:--:|-----------------|
| `TenNganHang` | NgÃ¢n hÃ ng | Dropdown | âœ“ | VCB, TCB, BIDVâ€¦ |
| `SoTaiKhoan` | Sá»‘ tÃ i khoáº£n | Text | âœ“ | 10â€“20 sá»‘ |
| `TenChuTK` | TÃªn chá»§ TK | Text | âœ“ | Khá»›p sao kÃª |
| `MaAPI` | MÃ£ káº¿t ná»‘i API | Password | âœ“ | Open Banking |
| `TaiKhoanKeToan` | TK KT Ã¡nh xáº¡ | Dropdown | âœ“ | 1111, 1121â€¦ |
| `TrangThaiKetNoi` | Tráº¡ng thÃ¡i | Badge | | Hoáº¡t Ä‘á»™ng/Lá»—i |
| `LanDongBoCuoi` | Äá»“ng bá»™ cuá»‘i | Datetime | | readonly |

## 6. Table Â· Chart Â· Äa ká»³

N/A.

## 7. HÃ nh Ä‘á»™ng

| NÃºt | Káº¿t quáº£ | Quyá»n |
|-----|---------|-------|
| **Kiá»ƒm tra káº¿t ná»‘i** | Test API âœ“/lá»—i | KTT, QTV |
| **LÆ°u** | LÆ°u cáº¥u hÃ¬nh | KTT, QTV |
| **XÃ³a liÃªn káº¿t** | Modal xÃ¡c nháº­n | QTV |
| **Há»§y** | Discard form | KTT |

## 8. Quy táº¯c & validation

1. SoTaiKhoan unique per DN.
2. Pháº£i test káº¿t ná»‘i thÃ nh cÃ´ng trÆ°á»›c LÆ°u láº§n Ä‘áº§u (khuyáº¿n nghá»‹).
3. áº¢nh hÆ°á»Ÿng MAIN-CF-01 tabs.

## 9. API / dá»¯ liá»‡u

| Method | Resource |
|--------|----------|
| GET/PUT | `/settings/cf/accounts` |
| POST | `/settings/cf/accounts/test-connection` |
| DELETE | `/settings/cf/accounts/{id}` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| Danh sÃ¡ch trá»‘ng | *"ChÆ°a liÃªn káº¿t tÃ i khoáº£n ngÃ¢n hÃ ng."* |
| API lá»—i | *"Káº¿t ná»‘i tháº¥t báº¡i: {chi tiáº¿t}"* |

## 11. UAT tá»‘i thiá»ƒu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-SETCF01-01 | Form há»£p lá»‡ + test OK | LÆ°u | CF-01 hiá»‡n tab TK |
| UAT-SETCF01-02 | Sá»‘ TK trÃ¹ng | LÆ°u | Validation lá»—i |
| UAT-SETCF01-03 | XÃ³a TK | Confirm | CF-01 máº¥t tab |

## 12. Cáº§n bá»• sung? (review)

| # | Thiáº¿u | Má»©c | Äá» xuáº¥t |
|---|-------|:---:|---------|
| 1 | Open Banking provider matrix | P1 | product/14 |

## 13. LiÃªn káº¿t

- Parent: [01-phan-he-dong-tien.md](..\..\..\..\archive\fn-sceen\financial-screens\01-phan-he-dong-tien.md)
- SYS-03: [SET-SYS-03.md](../SET-SYS-03/)
- DATA-03: [MAIN-DATA-03.md](../MAIN-DATA-03/)
