# DAT-005 â€” Giáº£ Ä‘á»‹nh váº­n hÃ nh phá»¥c vá»¥ dá»± bÃ¡o

| | |
|--|--|
| **Loáº¡i** | Main |
| **PhÃ¢n há»‡** | DATA |
| **Parent** | [04-nguon-du-lieu.md](..\..\..\..\archive\fn-sceen\financial-screens\04-nguon-du-lieu.md) |
| **Menu** | Nguá»“n dá»¯ liá»‡u â†’ Drivers dá»± bÃ¡o |
| **Persona chÃ­nh** | KTT, CFO |
| **Priority MVP** | P1 |
| **Äá»™ chÃ­n** | B |

---

## 1. Má»¥c Ä‘Ã­ch (1â€“2 cÃ¢u)

Nguá»“n *Chi cháº¯c / Thu cháº¯c* bá»• sung ngoÃ i AR/AP: lá»‹ch tráº£ ná»£ vay vÃ  chi Ä‘á»‹nh ká»³ â€” feed MAIN-CF-02 theo schema import SSOT.

## 2. User story

> LÃ  **CFO**, tÃ´i muá»‘n **import/nháº­p lá»‹ch vay vÃ  chi cá»‘ Ä‘á»‹nh**, Ä‘á»ƒ **dá»± bÃ¡o dÃ²ng tiá»n 13 tuáº§n khÃ´ng chá»‰ dá»±a trÃªn cÃ´ng ná»£ má»Ÿ**.

## 3. Äiá»u kiá»‡n vÃ o / Deep-link

| Tá»« | Äiá»u kiá»‡n | Äáº¿n tiáº¿p |
|----|-----------|----------|
| DATA-01 | CF-02 pack thiáº¿u Vay | DATA-05 |
| CF-02 | Thiáº¿u driver | DATA-05 |

## 4. Bá»‘ cá»¥c (wire)

```
â”Œâ”€ Tab: [Lá»‹ch vay] [Chi Ä‘á»‹nh ká»³]  [Táº£i máº«u JSON] [Import] [ThÃªm dÃ²ng] [Publish] â”€â”
â”‚ Validate: V-DRV-01â€¦04 Â· sá»‘ dÃ²ng lá»—i                                             â”‚
â”œâ”€ Grid theo tab â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”œâ”€ Preview 13W: Tá»•ng chi cháº¯c | Tá»« vay | Tá»« Ä‘á»‹nh ká»³ | bar theo tuáº§n â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â””â”€ [Xem trÃªn CF-02] â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

*Wire khÃ³a theo mock HTML + schema IMPORT Â§6.*

## 5. TrÆ°á»ng & control

| MÃ£ | NhÃ£n VN | Kiá»ƒu | BB | Nguá»“n / Ghi chÃº |
|----|---------|------|:--:|-----------------|
| `loanId` | Há»£p Ä‘á»“ng vay | Text | âœ“ | Tab A Â· unique vá»›i dueDate |
| `bankName` | NgÃ¢n hÃ ng | Text | âœ“ | |
| `dueDate` | NgÃ y Ä‘áº¿n háº¡n | Date | âœ“ | `yyyy-MM-dd` |
| `principal` | Gá»‘c | Tiá»n | âœ“ | VND |
| `interest` | LÃ£i | Tiá»n | âœ“ | CÃ³ thá»ƒ 0 |
| `status` | Tráº¡ng thÃ¡i | Enum | âœ“ | `Due` \| `Paid` |
| `name` | TÃªn khoáº£n chi | Text | âœ“ | Tab B |
| `amount` | Sá»‘ tiá»n | Tiá»n | âœ“ | |
| `dayOfMonth` | NgÃ y trong thÃ¡ng | Sá»‘ | âœ“ | 1â€“28 |
| `active` | Báº­t/táº¯t | Bool | âœ“ | |
| `currency` | Tiá»n tá»‡ | Text | âœ“ | VND (meta) |

## 6. Table Â· Chart Â· Äa ká»³

| | GiÃ¡ trá»‹ |
|--|---------|
| AnalysisMode | Preview calendar 13W (grain W) |
| Grain Â· Horizon | D theo dueDate; M cho recurring |
| Báº£ng | 2 grid tab |
| Chart | Bar chi cháº¯c 13 tuáº§n |
| series_id | `cf.forecast.committed_out` (sau publish) |
| TC-01â€¦05 | N/A trÃªn DATA; CF-02 sau feed |

## 7. HÃ nh Ä‘á»™ng

| NÃºt | Káº¿t quáº£ | Quyá»n |
|-----|---------|-------|
| **Táº£i máº«u** | `cf_drivers.json` | KTT |
| **Import** | Validate V-DRV-* | KTT, QTV |
| **ThÃªm dÃ²ng** | Row má»›i | KTT, CFO |
| **Publish nhÃ¡p drivers** | DATA-01 pack CF-02 | KTT |
| **Xem trÃªn CF-02** | Deep-link forecast | CFO |

## 8. Quy táº¯c & validation

1. `dueDate` quÃ¡ khá»© + `status=Due` â†’ **warn** (khÃ´ng block publish).
2. `dayOfMonth` âˆˆ [1, 28].
3. Unique (`loanId`, `dueDate`); unique `name` trong recurring active.
4. Feed â†’ CF-02 cá»™t Chi cháº¯c (gá»‘c+lÃ£i Due trong horizon + recurring active).
5. `Paid` khÃ´ng Ä‘Æ°a vÃ o preview 13W.

## 9. API / dá»¯ liá»‡u

| Method | Resource |
|--------|----------|
| GET | `/data/drivers/loans` |
| GET | `/data/drivers/recurring` |
| POST | `/data/drivers/import` |
| POST | `/data/drivers/publish-draft` |
| GET | `/data/drivers/preview-13w?asOf=` |

Schema + sample: [IMPORT-SCHEMAS Â§6](../../../ba-prototype/mock/IMPORT-SCHEMAS.md) Â· [`cf_drivers.json`](../../../ba-prototype/mock/samples/cf_drivers.json).

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| ChÆ°a cÃ³ driver | *"ChÆ°a cÃ³ lá»‹ch vay/chi Ä‘á»‹nh ká»³ â€” CF-02 cÃ³ thá»ƒ thiáº¿u chi cháº¯c."* |
| Import lá»—i | *"{n} dÃ²ng lá»—i â€” [Xuáº¥t lá»—i] / xem V-DRV."* |
| TrÃ¹ng loanId+dueDate | *"DÃ²ng trÃ¹ng â€” kiá»ƒm tra láº¡i."* |

## 11. UAT tá»‘i thiá»ƒu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-DATA05-01 | Sample `cf_drivers.json` | Import + Publish | DATA-01 CF-02 Vay = Äá»§ |
| UAT-DATA05-02 | Chi lÆ°Æ¡ng ngÃ y 5 | CF-02 | Xuáº¥t hiá»‡n tuáº§n tÆ°Æ¡ng á»©ng |
| UAT-DATA05-03 | status=Paid | Preview 13W | KhÃ´ng cá»™ng vÃ o tá»•ng |
| UAT-DATA05-04 | dayOfMonth=31 | Import | Lá»—i V-DRV-03 |

## 12. Cáº§n bá»• sung? (review)

| # | Thiáº¿u | Má»©c | Äá» xuáº¥t |
|---|-------|:---:|---------|
| 1 | Thu cháº¯c / lá»‹ch thu ngoÃ i AR | P1 | Má»Ÿ rá»™ng schema `inflows[]` |
| 2 | Multi-currency drivers | Out | MVP VND only |

**ÄÃ£ Ä‘Ã³ng:** Schema import + sample + wire preview 13W (G2 dÆ°).

## 13. LiÃªn káº¿t

- Parent: [04-nguon-du-lieu.md](..\..\..\..\archive\fn-sceen\financial-screens\04-nguon-du-lieu.md)
- CF-02: [MAIN-CF-02](../MAIN-CF-02/)
- Schema: [IMPORT-SCHEMAS](../../../ba-prototype/mock/IMPORT-SCHEMAS.md)
