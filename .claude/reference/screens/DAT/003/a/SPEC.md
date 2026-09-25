# DAT-003 â€” Tiá»n máº·t & Sao kÃª ngÃ¢n hÃ ng

| | |
|--|--|
| **Loáº¡i** | Main |
| **PhÃ¢n há»‡** | DATA |
| **Parent** | [04-nguon-du-lieu.md](..\..\..\..\archive\fn-sceen\financial-screens\04-nguon-du-lieu.md) |
| **Menu** | Nguá»“n dá»¯ liá»‡u â†’ Tiá»n máº·t & Sao kÃª |
| **Persona chÃ­nh** | KTT, QTV |
| **Priority MVP** | P0 |
| **Äá»™ chÃ­n** | B |

---

## 1. Má»¥c Ä‘Ã­ch (1â€“2 cÃ¢u)

Náº¡p sá»‘ dÆ° vÃ  giao dá»‹ch ngÃ¢n hÃ ng phá»¥c vá»¥ thanh khoáº£n thá»±c (CF-01/02) â€” Ä‘á»‘i chiáº¿u má»m vá»›i TIEN trÃªn BCTC, khÃ´ng bank-rec káº¿ toÃ¡n.

## 2. User story

> LÃ  **KTT**, tÃ´i muá»‘n **import sao kÃª vÃ  xem tá»•ng kháº£ dá»¥ng theo tÃ i khoáº£n**, Ä‘á»ƒ **CF dashboard vÃ  dá»± bÃ¡o dÃ¹ng sá»‘ thá»±c**.

## 3. Äiá»u kiá»‡n vÃ o / Deep-link

| Tá»« | Äiá»u kiá»‡n | Äáº¿n tiáº¿p |
|----|-----------|----------|
| DATA-01 | Ã” NH Thiáº¿u/Stale | DATA-03 |
| SET-CF-01 | Cáº¥u hÃ¬nh TK | DATA-03 danh sÃ¡ch TK |
| CF-01 | Nguá»“n dá»¯ liá»‡u | DATA-03 |

## 4. Bá»‘ cá»¥c (wire)

```
â”Œâ”€ Ká»³ asOf: [11/07/2026]  [Import CSV/JSON] [Feed NH] [Publish nhÃ¡p] â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ Tá»•ng kháº£ dá»¥ng: 154.230.000.000 â‚«   Lá»‡ch BCTC: 0,2% âš                             â”‚
â”œâ”€ Tab: [Danh sÃ¡ch TK] [Giao dá»‹ch] [Lá»‹ch sá»­ import] â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚ Grid TK: NH | Sá»‘ TK | Sá»‘ dÆ° | asOf | Nguá»“n | Tráº¡ng thÃ¡i                        â”‚
â”œâ”€ (Tab GD) Bá»™ lá»c ngÃ y Â· Grid: NgÃ y | Ná»™i dung | Thu | Chi | Sá»‘ dÆ° | TK â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â””â”€ [Xuáº¥t lá»—i] [Má»Ÿ SET-CF-01] [Má»Ÿ CF-01 insight] â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

*Wire Â§4 â€” **Ä‘Ã£ khÃ³a** theo mock HTML (tab TK / GD / lá»‹ch sá»­ + Import / Feed / Publish).*

## 5. TrÆ°á»ng & control

| MÃ£ | NhÃ£n VN | Kiá»ƒu | BB | Nguá»“n / Ghi chÃº |
|----|---------|------|:--:|-----------------|
| `accountId` | MÃ£ tÃ i khoáº£n | Text | âœ“ | |
| `TenNganHang` | NgÃ¢n hÃ ng | Text | âœ“ | SET-CF-01 |
| `SoTaiKhoan` | Sá»‘ tÃ i khoáº£n | Text | âœ“ | |
| `SoDu` | Sá»‘ dÆ° | Tiá»n | âœ“ | |
| `asOf` | Cáº­p nháº­t Ä‘áº¿n | Date | âœ“ | Stale rule |
| `totalAvailable` | Tá»•ng kháº£ dá»¥ng | Tiá»n | | Î£ TK |
| `txnDate` | NgÃ y giao dá»‹ch | Date | | Tab GD |
| `NoiDung` | Ná»™i dung | Text | | |
| `SoTienThu` | Thu | Tiá»n | | |
| `SoTienChi` | Chi | Tiá»n | | |
| `SoDuSauGD` | Sá»‘ dÆ° sau GD | Tiá»n | | |
| `NguonSo` | Nguá»“n | Badge | | Import / Feed |
| `LechBctcNh` | Lá»‡ch BCTCâ€“NH | % | | SET-DATA-03 |

## 6. Table Â· Chart Â· Äa ká»³

| | GiÃ¡ trá»‹ |
|--|---------|
| AnalysisMode máº·c Ä‘á»‹nh | SINGLE (asOf snapshot) |
| Grain Â· Horizon | D cho GD; M cho tá»•ng |
| Báº£ng | TK + GD grid |
| Chart | N/A trÃªn mÃ n DATA (CF-01 cÃ³ chart) |
| series_id | N/A |
| TC-01â€¦05 | N/A |

## 7. HÃ nh Ä‘á»™ng

| NÃºt | Káº¿t quáº£ | Quyá»n |
|-----|---------|-------|
| **Import CSV/JSON** | Validate V-BANK-01 | KTT, QTV |
| **Feed NH** | Äá»“ng bá»™ API | QTV |
| **Publish nhÃ¡p** | Cáº­p nháº­t DATA-01 | KTT |
| **Má»Ÿ SET-CF-01** | Cáº¥u hÃ¬nh TK | KTT, QTV |
| **Má»Ÿ CF-01** | Xem insight | CFO, KTT |

## 8. Quy táº¯c & validation

1. V-BANK-01: Î£ TK = totalAvailable.
2. Lá»‡ch `|TIEN_BCTC âˆ’ Tá»•ng NH|` > ngÆ°á»¡ng SET-DATA-03 â†’ warn DATA-01 & CF.
3. Stale theo `asOf` vÃ  SET-DATA-03.
4. DATA náº¡p sá»‘; CF-01 xem insight.

## 9. API / dá»¯ liá»‡u

| Method | Resource |
|--------|----------|
| GET | `/data/bank/balances?asOf=` |
| GET | `/data/bank/transactions?from=&to=` |
| POST | `/data/bank/import` |
| POST | `/data/bank/sync` |
| POST | `/data/bank/publish-draft` |

Schema: IMPORT-SCHEMAS Â§5 Â· `bank_cash.json`.

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| ChÆ°a liÃªn káº¿t TK | *"ChÆ°a cáº¥u hÃ¬nh tÃ i khoáº£n. [Cáº¥u hÃ¬nh ngay]"* |
| Stale | *"Sá»‘ dÆ° chÆ°a cáº­p nháº­t {n} ngÃ y."* |
| Import lá»—i | *"File khÃ´ng Ä‘Ãºng schema â€” xem máº«u."* |

## 11. UAT tá»‘i thiá»ƒu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-DATA03-01 | Sample bank_cash.json | Import | Tá»•ng = Î£ TK |
| UAT-DATA03-02 | Lá»‡ch BCTC > ngÆ°á»¡ng | Publish | Warn trÃªn DATA-01 |
| UAT-DATA03-03 | asOf > 2 ngÃ y | Má»Ÿ ma tráº­n | Ã” NH = Stale |

## 12. Cáº§n bá»• sung? (review)

| # | Thiáº¿u | Má»©c | Äá» xuáº¥t |
|---|-------|:---:|---------|
| 1 | Luá»“ng Feed NH vs Import file | P1 | product/14 integrations |
| 2 | UAT thÃªm feed lá»—i | P1 | |

**ÄÃ£ Ä‘Ã³ng:** Wire layout tab + Import/Publish (G2 má»™t pháº§n).

## 13. LiÃªn káº¿t

- Parent: [04-nguon-du-lieu.md](..\..\..\..\archive\fn-sceen\financial-screens\04-nguon-du-lieu.md)
- CF: [01-phan-he-dong-tien.md](..\..\..\..\archive\fn-sceen\financial-screens\01-phan-he-dong-tien.md)
- SET-CF-01: [SET-CF-01.md](../SET-CF-01/)
