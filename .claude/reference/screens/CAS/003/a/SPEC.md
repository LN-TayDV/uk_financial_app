# CAS-003 â€” BÃ¡o cÃ¡o LÆ°u chuyá»ƒn Tiá»n tá»‡ (B03)

| | |
|--|--|
| **Loáº¡i** | Main |
| **PhÃ¢n há»‡** | CF |
| **Parent** | [01-phan-he-dong-tien.md](..\..\..\..\archive\fn-sceen\financial-screens\01-phan-he-dong-tien.md) |
| **Menu** | DÃ²ng tiá»n â†’ BÃ¡o cÃ¡o LCTT |
| **Persona chÃ­nh** | CFO, KTT |
| **Priority MVP** | P1 |
| **Äá»™ chÃ­n** | A |

---

## 1. Má»¥c Ä‘Ã­ch (1â€“2 cÃ¢u)

Láº­p/xem B03 theo VAS 03 (TT200/99); **dual view**: ná»™p 2 cá»™t + insight **RANGE 5 nÄƒm** (báº£ng Ã— nÄƒm + line tiá»n cuá»‘i ká»³).

## 2. User story

> LÃ  **KTT/CFO**, tÃ´i muá»‘n **xem B03 5 nÄƒm cáº¡nh nhau vÃ  xuáº¥t PDF 2 cá»™t chuáº©n**, Ä‘á»ƒ **phÃ¢n tÃ­ch xu hÆ°á»›ng LCTT vÃ  ná»™p/ná»™i bá»™ Ä‘Ãºng máº«u**.

## 3. Äiá»u kiá»‡n vÃ o / Deep-link

| Tá»« | Äiá»u kiá»‡n | Äáº¿n tiáº¿p |
|----|-----------|----------|
| Menu CF | â€” | CF-03 `ViewMode=RANGE_5Y` |
| DATA-02 tab B03 | â€” | CF-03 prefill |
| Deep-link | `?view=FILING_2COL&periodId=` | Cháº¿ Ä‘á»™ ná»™p |

## 4. Bá»‘ cá»¥c (wire)

```
â”Œâ”€ UI-PERIOD-BAR (grain Y) + [PhÆ°Æ¡ng phÃ¡p TT|GT] + ViewMode [RANGE 5Y â–¼|2 cá»™t] â”€â”€â”€â”€â”
â”‚ Cháº¿ Ä‘á»™ KT: TT 99/2025 (readonly)                                                â”‚
â”œâ”€ RANGE_5Y: báº£ng dÃ²ng B03 Ã— 5 cá»™t nÄƒm | Line cf.b03.cash_end | Waterfall ká»³ neo â”€â”¤
â”œâ”€ FILING_2COL: báº£ng dÃ²ng Ã— (NÄƒm nay | NÄƒm trÆ°á»›c) â€” layout máº«u B03                 â”‚
â””â”€ [Táº¡o bÃ¡o cÃ¡o] [Xuáº¥t PDF â†’ luÃ´n FILING_2COL cá»§a KyBaoCao] [Äá»‘i chiáº¿u CF-01] â”€â”€â”€â”˜
```

## 5. TrÆ°á»ng & control

| MÃ£ | NhÃ£n VN | Kiá»ƒu | BB | Nguá»“n / Ghi chÃº |
|----|---------|------|:--:|-----------------|
| `KyBaoCao` | Ká»³ neo / ká»³ ná»™p | Period | âœ“ | QuÃ½ hoáº·c NÄƒm â€” neo waterfall + PDF |
| `PhuongPhap` | PhÆ°Æ¡ng phÃ¡p | Radio | âœ“ | TT / GiÃ¡n tiáº¿p |
| `CheDoKeToan` | Cháº¿ Ä‘á»™ KT | Label | | SET-SYS-01 |
| `DongTienKD` / `DT` / `TC` | NhÃ³m Iâ€“III | NhÃ³m | | MÃ£ B03 |
| `TienDauKy` / `TienCuoiKy` | Tiá»n Ä‘áº§u/cuá»‘i | Tiá»n | | 111+112 |
| `ViewMode` | Hiá»ƒn thá»‹ | Enum | âœ“ | **`RANGE_5Y`** (default má»Ÿ) Â· **`FILING_2COL`** |

### 5.1 Chá»‘t G4 â€” Dual view (khÃ´ng bá» 5Y, khÃ´ng chá»‰ 2 cá»™t)

| ViewMode | DÃ¹ng khi | Cá»™t báº£ng | Chart |
|----------|----------|----------|-------|
| `RANGE_5Y` | Insight Decision (default) | ÄÃºng **5** nÄƒm `Y` káº¿t thÃºc táº¡i nÄƒm cá»§a `KyBaoCao` (vd 2022â€¦2026) | Line `cf.b03.cash_end` 5Y + waterfall ká»³ neo |
| `FILING_2COL` | Äá»c máº«u ná»™p / trÆ°á»›c PDF | NÄƒm nay \| NÄƒm trÆ°á»›c (cÃ¹ng grain ká»³) | Waterfall ká»³ neo only |

**PDF / Xuáº¥t:** luÃ´n render `FILING_2COL` cho `KyBaoCao` Ä‘ang chá»n â€” ká»ƒ cáº£ UI Ä‘ang á»Ÿ `RANGE_5Y`.

**Thiáº¿u nÄƒm trong dáº£i 5Y:** cá»™t trá»‘ng + badge *Thiáº¿u* â†’ deep-link DATA-02/06.

## 6. Table Â· Chart Â· Äa ká»³

| | GiÃ¡ trá»‹ |
|--|---------|
| AnalysisMode máº·c Ä‘á»‹nh | RANGE (5Y) |
| Grain Â· Horizon | **Y Â· 5 nÄƒm** (khÃ³a claim) |
| Báº£ng | DÃ²ng B03 Ã— nÄƒm (5) hoáº·c 2 cá»™t filing |
| Chart | Line tiá»n cuá»‘i ká»³ 5Y + waterfall ká»³ neo |
| series_id | `cf.b03.cash_end` |
| TC-01â€¦05 | CÃ³ trÃªn RANGE_5Y |
| Period bar | UI-PERIOD-BAR grain `Y` + preset `5Y` |

## 7. HÃ nh Ä‘á»™ng

| NÃºt | Káº¿t quáº£ | Quyá»n |
|-----|---------|-------|
| **Táº¡o / táº£i bÃ¡o cÃ¡o** | Tá»« DATA B03 hoáº·c tÃ­nh GT | KTT, CFO |
| **Xuáº¥t PDF** | Máº«u B03 FILING_2COL + header DN | KTT, CFO |
| **Äá»•i ViewMode** | KhÃ´ng máº¥t `KyBaoCao` | Xem |
| **Äá»‘i chiáº¿u CF-01** | Deep-link | CFO, KTT |

## 8. Quy táº¯c & validation

1. Tiá»n cuá»‘i ká»³ B03 (ká»³ neo) = tá»•ng CF-01 cÃ¹ng ká»³; lá»‡ch â†’ cáº£nh bÃ¡o Ä‘á».
2. Nguá»“n Æ°u tiÃªn: B03 import DATA-02; bulk DATA-06 cho Ä‘á»§ 5Y.
3. Header DN tá»« SET-SYS-01.
4. `RANGE_5Y` luÃ´n 5 cá»™t nÄƒm (khÃ´ng rÃºt thÃ nh 2 cá»™t rá»“i gá»i lÃ  5Y).

## 9. API / dá»¯ liá»‡u

| Method | Resource |
|--------|----------|
| GET | `/cf/b03?periodId=&method=` â†’ FILING_2COL payload |
| GET | `/cf/b03/range?toYear=&years=5&method=` â†’ matrix dÃ²ng Ã— nÄƒm |
| POST | `/cf/b03/generate` |
| GET | `/cf/b03/export/pdf?periodId=` â€” luÃ´n 2 cá»™t |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| ChÆ°a B03 | *"ChÆ°a cÃ³ B03 â€” import BCTC hoáº·c táº¡o giÃ¡n tiáº¿p."* |
| Thiáº¿u nÄƒm trong 5Y | *"Thiáº¿u B03 nÄƒm {yyyy} â€” [Náº¡p DATA-06]."* |
| Lá»‡ch CF-01 | *"Tiá»n cuá»‘i ká»³ lá»‡ch sá»‘ dÆ° ngÃ¢n hÃ ng {x} â€” kiá»ƒm tra."* |

## 11. UAT tá»‘i thiá»ƒu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-CF03-01 | B03 import Q2 | Táº£i FILING | Äá»§ nhÃ³m Iâ€“III 2 cá»™t |
| UAT-CF03-02 | Tiá»n cuá»‘i â‰  CF-01 | Hiá»ƒn thá»‹ | Cáº£nh bÃ¡o Ä‘á» |
| UAT-CF03-03 | Äá»§ 5 nÄƒm B03 | Má»Ÿ máº·c Ä‘á»‹nh | Báº£ng **5 cá»™t nÄƒm** + line |
| UAT-CF03-04 | UI RANGE_5Y | Xuáº¥t PDF | File = 2 cá»™t ká»³ neo |
| UAT-CF03-05 | Thiáº¿u 2023 | RANGE_5Y | Cá»™t 2023 *Thiáº¿u* |

## 12. Cáº§n bá»• sung? (review)

| # | Thiáº¿u | Má»©c | Äá» xuáº¥t |
|---|-------|:---:|---------|
| 1 | TÃ­nh giÃ¡n tiáº¿p khi thiáº¿u B03 | P1 | FORM rules |

**ÄÃ£ Ä‘Ã³ng:** G4 â€” dual view `RANGE_5Y` (default) + `FILING_2COL` (PDF).

## 13. LiÃªn káº¿t

- Parent: [01-phan-he-dong-tien.md](..\..\..\..\archive\fn-sceen\financial-screens\01-phan-he-dong-tien.md)
- Period bar: [UI-PERIOD-BAR](../UI-PERIOD-BAR/)
- DATA-02 / 06: [MAIN-DATA-02](../MAIN-DATA-02/) Â· [MAIN-DATA-06](../MAIN-DATA-06/)
