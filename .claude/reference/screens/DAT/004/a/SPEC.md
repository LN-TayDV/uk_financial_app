# DAT-004 â€” CÃ´ng ná»£ má»Ÿ (Pháº£i thu / Pháº£i tráº£)

| | |
|--|--|
| **Loáº¡i** | Main |
| **PhÃ¢n há»‡** | DATA |
| **Parent** | [04-nguon-du-lieu.md](..\..\..\..\archive\fn-sceen\financial-screens\04-nguon-du-lieu.md) |
| **Menu** | Nguá»“n dá»¯ liá»‡u â†’ CÃ´ng ná»£ má»Ÿ |
| **Persona chÃ­nh** | KTT, QTV |
| **Priority MVP** | P0 |
| **Äá»™ chÃ­n** | B |

---

## 1. Má»¥c Ä‘Ã­ch (1â€“2 cÃ¢u)

Náº¡p open items AR/AP chi tiáº¿t cho aging, DSO/DPO vÃ  feed thu/chi cháº¯c vÃ o CF-02 â€” khÃ´ng ghi nháº­n thu/chi káº¿ toÃ¡n.

## 2. User story

> LÃ  **KTT**, tÃ´i muá»‘n **import danh sÃ¡ch hÃ³a Ä‘Æ¡n pháº£i thu/tráº£ cÃ²n má»Ÿ**, Ä‘á»ƒ **APAR phÃ¢n tÃ­ch vÃ  CF dá»± bÃ¡o dÃ¹ng lá»‹ch thu/chi thá»±c**.

## 3. Äiá»u kiá»‡n vÃ o / Deep-link

| Tá»« | Äiá»u kiá»‡n | Äáº¿n tiáº¿p |
|----|-----------|----------|
| DATA-01 | AR/AP Thiáº¿u | DATA-04 tab tÆ°Æ¡ng á»©ng |
| APAR-01/02 | Má»Ÿ nguá»“n | DATA-04 |

## 4. Bá»‘ cá»¥c (wire)

```
â”Œâ”€ Tab: [Pháº£i thu] [Pháº£i tráº£]  asOf: [30/06/2026] â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ [Import] [Xem trÆ°á»›c] [Publish nhÃ¡p AR/AP] [Xuáº¥t lá»—i dÃ²ng]                      â”‚
â”œâ”€ TÃ³m táº¯t: Tá»•ng má»Ÿ | Sá»‘ dÃ²ng | Lá»—i validate â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”œâ”€ Grid: MÃ£ HÄ | Äá»‘i tÃ¡c | NgÃ y PH | Háº¡n TT | Gá»‘c | CÃ²n ná»£ | QuÃ¡ háº¡n (ngÃ y) â”€â”€â”€â”€â”¤
â””â”€ [Má»Ÿ APAR insight] (sau khi Äá»§) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

*Wire Â§4 â€” **Ä‘Ã£ khÃ³a**: 2 tab AR/AP + Import â†’ Preview â†’ Publish nhÃ¡p; cá»™t dpd + bucket preview trÆ°á»›c khi Ä‘áº©y APAR.*

## 5. TrÆ°á»ng & control

| MÃ£ | NhÃ£n VN | Kiá»ƒu | BB | Nguá»“n / Ghi chÃº |
|----|---------|------|:--:|-----------------|
| `invoiceId` | MÃ£ hÃ³a Ä‘Æ¡n | Text | âœ“ | |
| `DoiTac` | Äá»‘i tÃ¡c (KH/NCC) | Text | âœ“ | |
| `NgayPhatHanh` | NgÃ y phÃ¡t hÃ nh | Date | âœ“ | |
| `HanThanhToan` | Háº¡n thanh toÃ¡n | Date | âœ“ | |
| `SoTienGoc` | Sá»‘ tiá»n gá»‘c | Tiá»n | âœ“ | |
| `SoTienConNo` | CÃ²n ná»£ | Tiá»n | âœ“ | |
| `QuaHanNgay` | QuÃ¡ háº¡n (ngÃ y) | Sá»‘ | | `max(0, asOfâˆ’Háº¡n)` â€” preview map bucket G3 |
| `bucket_id` | Bucket | Enum | | Preview theo chuáº©n APAR (CURRENTâ€¦PD90P) |
| `Loai` | Pháº£i thu / Pháº£i tráº£ | Tab | âœ“ | SRC_AR / SRC_AP |
| `asOf` | NgÃ y snapshot | Date | âœ“ | EOM khuyáº¿n nghá»‹ |

## 6. Table Â· Chart Â· Äa ká»³

| | GiÃ¡ trá»‹ |
|--|---------|
| AnalysisMode máº·c Ä‘á»‹nh | SINGLE snapshot asOf |
| Grain Â· Horizon | Snapshot theo ká»³ EOM |
| Báº£ng | Grid open items |
| Chart | N/A (APAR cÃ³ aging chart) |
| series_id | N/A |
| TC-01â€¦05 | N/A |

## 7. HÃ nh Ä‘á»™ng

| NÃºt | Káº¿t quáº£ | Quyá»n |
|-----|---------|-------|
| **Import** | Validate V-AR/AP | KTT, QTV |
| **Xem trÆ°á»›c** | Preview | KTT |
| **Publish nhÃ¡p AR/AP** | DATA-01 cáº­p nháº­t | KTT |
| **Xuáº¥t lá»—i dÃ²ng** | Excel lá»—i | KTT |
| **Má»Ÿ APAR insight** | â†’ APAR-01/02 | CFO, KTT |

## 8. Quy táº¯c & validation

1. V-AR-01/02 tá»« schemas.
2. KhÃ´ng UX ghi nháº­n thu/chi â€” chá»‰ refresh file/API.
3. Háº¡n má»©c SET-APAR-01 dÃ¹ng trÃªn APAR (master cÃ³ thá»ƒ setting).

## 9. API / dá»¯ liá»‡u

| Method | Resource |
|--------|----------|
| GET | `/data/arap?type=AR|AP&asOf=` |
| POST | `/data/arap/import` |
| POST | `/data/arap/publish-draft` |
| GET | `/data/arap/validation-errors` |

Schema Â§3â€“Â§4: `ar_open_items.json`, `ap_open_items.json`.

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| ChÆ°a import | *"ChÆ°a cÃ³ dá»¯ liá»‡u cÃ´ng ná»£ má»Ÿ. [Import]"* |
| DÃ²ng lá»—i | *"{n} dÃ²ng khÃ´ng há»£p lá»‡ â€” [Xuáº¥t lá»—i]"* |
| Stale asOf | Badge *Stale* theo SET-DATA-03 |

## 11. UAT tá»‘i thiá»ƒu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-DATA04-01 | Sample AR há»£p lá»‡ | Publish | DATA-01 AR = Äá»§ |
| UAT-DATA04-02 | CÃ²n ná»£ > gá»‘c | Import | Lá»—i validate |
| UAT-DATA04-03 | Äá»§ AR | Má»Ÿ APAR | Link APAR-01 hoáº¡t Ä‘á»™ng |

## 12. Cáº§n bá»• sung? (review)

| # | Thiáº¿u | Má»©c | Äá» xuáº¥t |
|---|-------|:---:|---------|
| 1 | Import master háº¡n má»©c Ä‘á»‘i tÃ¡c | P1 | SET-APAR |

**ÄÃ£ Ä‘Ã³ng:** Layout Import/Publish + preview bucket (G2/G3 liÃªn káº¿t).

## 13. LiÃªn káº¿t

- Parent: [04-nguon-du-lieu.md](..\..\..\..\archive\fn-sceen\financial-screens\04-nguon-du-lieu.md)
- APAR: [03-phan-he-cong-no.md](..\..\..\..\archive\fn-sceen\financial-screens\03-phan-he-cong-no.md)
