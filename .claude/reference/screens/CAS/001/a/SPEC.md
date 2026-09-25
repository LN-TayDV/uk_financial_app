# CAS-001 â€” Báº£ng Ä‘iá»u khiá»ƒn DÃ²ng tiá»n

| | |
|--|--|
| **Loáº¡i** | Main |
| **PhÃ¢n há»‡** | CF |
| **Parent** | [01-phan-he-dong-tien.md](..\..\..\..\archive\fn-sceen\financial-screens\01-phan-he-dong-tien.md) |
| **Menu** | DÃ²ng tiá»n â†’ Báº£ng Ä‘iá»u khiá»ƒn |
| **Persona chÃ­nh** | CFO, KTT, GD |
| **Priority MVP** | P0 |
| **Äá»™ chÃ­n** | B |

---

## 1. Má»¥c Ä‘Ã­ch (1â€“2 cÃ¢u)

Xem sá»‘ dÆ° thá»±c táº¿ vÃ  biáº¿n Ä‘á»™ng thu/chi theo thá»i gian â€” thanh khoáº£n phá»¥c vá»¥ quyáº¿t Ä‘á»‹nh.

## 2. User story

> LÃ  **CFO**, tÃ´i muá»‘n **xem sá»‘ dÆ° tá»«ng TK NH vÃ  giao dá»‹ch 30 ngÃ y**, Ä‘á»ƒ **náº¯m vá»‹ tháº¿ tiá»n máº·t hÃ´m nay**.

## 3. Äiá»u kiá»‡n vÃ o / Deep-link

| Tá»« | Äiá»u kiá»‡n | Äáº¿n tiáº¿p |
|----|-----------|----------|
| HOME KPI Tiá»n | Click | CF-01 |
| SET-CF-01 | Sau cáº¥u hÃ¬nh | CF-01 |
| Deep-link | `?accountId=` | Tab TK |

## 4. Bá»‘ cá»¥c (wire)

```
â”Œâ”€ Tab tÃ i khoáº£n: [VCB 1234567890] [TCB 9876543210] [Quá»¹ tiá»n máº·t] [+ThÃªm] â”€â”
â”‚ Tá»•ng sá»‘ dÆ° kháº£ dá»¥ng: 154.230.000.000 â‚«    Há»‡ sá»‘ thanh toÃ¡n nhanh: 1,42    â”‚
â”œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚ Donut: PhÃ¢n bá»• theo NH     â”‚ Cá»™t: Thu / Chi theo tuáº§n (4 tuáº§n gáº§n nháº¥t)   â”‚
â”œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”´â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚ Bá»™ lá»c: [Loáº¡i tiá»n â–¼] [Tá»« ngÃ y] [Äáº¿n ngÃ y]  [LÃ m má»›i] [Xuáº¥t Excel]         â”‚
â”œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚ Báº£ng giao dá»‹ch (20 dÃ²ng/trang)                                               â”‚
â”‚ NgÃ y GD | Ná»™i dung | Thu | Chi | Sá»‘ dÆ° | Äá»‘i chiáº¿u | Thao tÃ¡c              â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

## 5. TrÆ°á»ng & control

| MÃ£ | NhÃ£n VN | Kiá»ƒu | BB | Nguá»“n / Ghi chÃº |
|----|---------|------|:--:|-----------------|
| `TaiKhoanNH` | TÃ i khoáº£n NH | Tab | âœ“ | SET-CF-01 |
| `BoLocTienTe` | Loáº¡i tiá»n | Dropdown | | VND default |
| `TuNgay` / `DenNgay` | Tá»«/Äáº¿n ngÃ y | Date | âœ“ | âˆ’30 ngÃ y |
| `TongSoDuKhaDung` | Tá»•ng sá»‘ dÆ° KÄ | Tiá»n | | readonly |
| `DongTienThuanLuyKe` | DT thuáº§n LK | Tiá»n | | readonly |
| `HeSoThanhToanNhanh` | HS thanh toÃ¡n nhanh | Sá»‘ | | `#12` |
| `HeSoTienMat` | HS tiá»n máº·t | Sá»‘ | | `#13` |
| `NgayGiaoDich` | NgÃ y GD | Date | | Grid |
| `NoiDungGD` | Ná»™i dung | Text | | |
| `SoTienThu` / `SoTienChi` | Thu / Chi | Tiá»n | | |
| `SoDuSauGD` | Sá»‘ dÆ° sau GD | Tiá»n | | |
| `NguonSo` | Nguá»“n sá»‘ | Badge | | Import/Feed |

## 6. Table Â· Chart Â· Äa ká»³

| | GiÃ¡ trá»‹ |
|--|---------|
| AnalysisMode máº·c Ä‘á»‹nh | RANGE 30â€“90D (GD grid) |
| Grain Â· Horizon | D/W Â· CF-01: 30â€“90D |
| Báº£ng | Giao dá»‹ch 20/trang |
| Chart | Donut phÃ¢n bá»• + cá»™t Thu/Chi tuáº§n |
| series_id | `cf.balance`, `cf.inout.weekly` |
| TC-01â€¦05 | N/A snapshot liquidity |

## 7. HÃ nh Ä‘á»™ng

| NÃºt | Káº¿t quáº£ | Quyá»n |
|-----|---------|-------|
| **LÃ m má»›i sá»‘ dÆ°** | Feed/import DATA | CFO, KTT |
| **Xuáº¥t Excel** | Táº£i .xlsx | CFO, KTT |
| **Nguá»“n dá»¯ liá»‡u** | DATA-01 / SET-CF-01 | KTT, QTV |
| **Xem dá»± bÃ¡o** | â†’ CF-02 | CFO |

## 8. Quy táº¯c & validation

1. Äá»“ng bá»™ theo lá»‹ch DATA/feed; lá»—i â†’ banner vÃ ng.
2. Sá»‘ dÆ° = kháº£ dá»¥ng thanh khoáº£n (khÃ´ng khá»›p sá»• 112 báº¯t buá»™c).
3. TuNgay â‰¤ DenNgay â‰¤ hÃ´m nay.

## 9. API / dá»¯ liá»‡u

| Method | Resource |
|--------|----------|
| GET | `/cf/position?accountId=&from=&to=` |
| GET | `/cf/position/summary` |
| POST | `/cf/position/refresh` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| ChÆ°a cáº¥u hÃ¬nh NH | *"ChÆ°a liÃªn káº¿t tÃ i khoáº£n ngÃ¢n hÃ ng. [Cáº¥u hÃ¬nh ngay]"* |
| KhÃ´ng cÃ³ GD | *"KhÃ´ng cÃ³ giao dá»‹ch trong khoáº£ng thá»i gian Ä‘Ã£ chá»n."* |
| Feed lá»—i | Banner vÃ ng + chi tiáº¿t |

## 11. UAT tá»‘i thiá»ƒu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-CF01-01 | 2 TK + GD 30 ngÃ y | Má»Ÿ CF-01 | Tá»•ng = Î£ TK; grid cÃ³ dÃ²ng |
| UAT-CF01-02 | ChÆ°a SET-CF-01 | Má»Ÿ | Empty state + link cáº¥u hÃ¬nh |
| UAT-CF01-03 | Xuáº¥t Excel | Báº¥m | File cÃ³ cá»™t grid |

## 12. Cáº§n bá»• sung? (review)

| # | Thiáº¿u | Má»©c | Äá» xuáº¥t |
|---|-------|:---:|---------|
| 1 | **Portfolio: THIN** | P0 | Bá» cáº£m giÃ¡c workstation sao kÃª; KPI + donut + spark Ä‘á»§ |
| 2 | Grid GD chi tiáº¿t | P2 | Giá»¯ á»Ÿ DATA-03 |

*DATA-03 = import/sao kÃª; CF-01 = tÃ³m táº¯t thanh khoáº£n quyáº¿t Ä‘á»‹nh.*

## 13. LiÃªn káº¿t

- Parent: [01-phan-he-dong-tien.md](..\..\..\..\archive\fn-sceen\financial-screens\01-phan-he-dong-tien.md)
- DATA-03: [MAIN-DATA-03.md](../MAIN-DATA-03/)
- SET-CF-01: [SET-CF-01.md](../SET-CF-01/)
