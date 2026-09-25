# DAT-006 â€” Náº¡p lá»‹ch sá»­ Ä‘a ká»³ (bulk)

| | |
|--|--|
| **Loáº¡i** | Main |
| **PhÃ¢n há»‡** | DATA |
| **Parent** | [04-nguon-du-lieu.md](..\..\..\..\archive\fn-sceen\financial-screens\04-nguon-du-lieu.md) |
| **Menu** | Nguá»“n dá»¯ liá»‡u â†’ Náº¡p lá»‹ch sá»­ Ä‘a ká»³ |
| **Persona chÃ­nh** | KTT, QTV |
| **Priority MVP** | P0 |
| **Äá»™ chÃ­n** | A |

---

## 1. Má»¥c Ä‘Ã­ch (1â€“2 cÃ¢u)

Náº¡p Ä‘á»“ng bá»™ nhiá»u `periodId` cÃ¹ng lÃºc (BCTC báº¯t buá»™c) â€” ná»n táº£ng cho CFO/TS RANGE vÃ  spine khÃ´ng lá»— ká»³.

## 2. User story

> LÃ  **KTT**, tÃ´i muá»‘n **upload má»™t file Excel nhiá»u quÃ½ BCTC**, Ä‘á»ƒ **phÃ¢n tÃ­ch Dupont 8 quÃ½ vÃ  TS Hub khÃ´ng thiáº¿u cá»™t giá»¯a dáº£i**.

## 3. Äiá»u kiá»‡n vÃ o / Deep-link

| Tá»« | Äiá»u kiá»‡n | Äáº¿n tiáº¿p |
|----|-----------|----------|
| DATA-01 | Banner lá»— ká»³ / TS thiáº¿u | DATA-06 |
| CFO/TS | Thiáº¿u ká»³ giá»¯a dáº£i | DATA-06 prefill dáº£i |

## 4. Bá»‘ cá»¥c (wire)

```
â”Œâ”€ Nguá»“n: [File Excel Ä‘a sheet / JSON periods[] / API kÃ©o dáº£i] â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ Grain Ä‘Ã­ch: ( ) M (â€¢) Q ( ) Y   Dáº£i spine: 2021-Q1 â†’ 2026-Q2                     â”‚
â”‚ [Táº£i máº«u Ä‘a ká»³] [Upload] [Preview ma tráº­n ká»³Ã—field]                              â”‚
â”œâ”€ Káº¿t quáº£ preview â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚ Ká»³      | DT | LNST | TS | VCSH | â€¦ | Validate | TrÃ¹ng version?                  â”‚
â”‚ 2026-Q2 | âœ“  | âœ“    | âœ“  | âœ“    |   | OK       | Ghi Ä‘Ã¨ nhÃ¡p?                    â”‚
â”‚ 2026-Q1 | âœ“  | âœ—    | âœ“  | âœ“    |   | Thiáº¿u LNST| â€”                              â”‚
â”‚ 2024-Q3 | â€”  | â€”    | â€”  | â€”    |   | Trá»‘ng    | Bá» qua / Ä‘Ã¡nh dáº¥u lá»—            â”‚
â”œâ”€ [Publish nhÃ¡p tá»«ng ká»³ Ä‘áº¡t] [Publish táº¥t cáº£ OK] [Táº¡o lá»— ká»³ trá»‘ng trÃªn spine] â”€â”€â”€â”¤
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

## 5. TrÆ°á»ng & control

| MÃ£ | NhÃ£n VN | Kiá»ƒu | BB | Nguá»“n / Ghi chÃº |
|----|---------|------|:--:|-----------------|
| `NguonBulk` | Loáº¡i nguá»“n | Dropdown | âœ“ | Excel / JSON / API |
| `Grain` | Grain Ä‘Ã­ch | Radio | âœ“ | M/Q/Y |
| `TuKy` / `DenKy` | Dáº£i spine | Period | âœ“ | Max SET-TS-02 |
| `PreviewMatrix` | Ma tráº­n ká»³Ã—field | Grid | | |
| `TrangThaiKy` | OK / Thiáº¿u / Trá»‘ng | Badge | | |
| `TrungVersion` | TrÃ¹ng CERT? | Badge | | H-05 |
| `GhiDeNhap` | Ghi Ä‘Ã¨ nhÃ¡p | Checkbox | | |

## 6. Table Â· Chart Â· Äa ká»³

| | GiÃ¡ trá»‹ |
|--|---------|
| AnalysisMode máº·c Ä‘á»‹nh | RANGE (preview dáº£i upload) |
| Grain Â· Horizon | Q default Â· max 20Q / 60M / 10Y |
| Báº£ng | Preview ká»³ Ã— field báº¯t buá»™c |
| Chart | N/A |
| series_id | N/A |
| TC-01â€¦05 | CÃ³ â€” gap flag H-04 |

## 7. HÃ nh Ä‘á»™ng

| NÃºt | Káº¿t quáº£ | Quyá»n |
|-----|---------|-------|
| **Táº£i máº«u Ä‘a ká»³** | Download template | KTT |
| **Upload** | Parse + preview | KTT, QTV |
| **Publish nhÃ¡p tá»«ng ká»³ Ä‘áº¡t** | Partial publish | KTT |
| **Publish táº¥t cáº£ OK** | Bulk draft | KTT |
| **Táº¡o lá»— ká»³ trá»‘ng** | Flag gap trÃªn spine | KTT |

## 8. Quy táº¯c & validation

1. H-01: má»—i `periods[]` = batch con hoáº·c child period.
2. H-02: CERT theo tá»«ng ká»³ â€” bulk â‰  bulk certify.
3. H-03: dáº£i max SET-TS-02.
4. H-04: ká»³ trá»‘ng â†’ flag `gap`.
5. H-05: trÃ¹ng periodId Ä‘Ã£ CERT â†’ cháº·n; cáº§n GOV reopen.

## 9. API / dá»¯ liá»‡u

| Method | Resource |
|--------|----------|
| POST | `/data/bulk/preview` |
| POST | `/data/bulk/publish` |
| GET | `/data/bulk/template?grain=` |

Schema bulk: IMPORT-SCHEMAS `periods[]`.

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| File sai schema | *"KhÃ´ng Ä‘á»c Ä‘Æ°á»£c periods[] â€” xem máº«u."* |
| ToÃ n bá»™ ká»³ lá»—i | *"KhÃ´ng cÃ³ ká»³ nÃ o Ä‘áº¡t validate."* |
| CERT cháº·n ghi Ä‘Ã¨ | *"Ká»³ {id} Ä‘Ã£ chá»‘t â€” má»Ÿ láº¡i GOV trÆ°á»›c."* |

## 11. UAT tá»‘i thiá»ƒu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-DATA06-01 | JSON 8 quÃ½ OK | Publish all | DATA-01 lá»‹ch sá»­ 8/8 BCTC |
| UAT-DATA06-02 | Thiáº¿u 1 quÃ½ giá»¯a | Publish + gap | TS hiá»‡n `â€”` cá»™t Ä‘Ã³ |
| UAT-DATA06-03 | Ká»³ Ä‘Ã£ CERT | Upload trÃ¹ng | Cháº·n ghi Ä‘Ã¨ |
| UAT-DATA06-04 | Dáº£i > max | Upload | Validate tá»« chá»‘i |

## 12. Cáº§n bá»• sung? (review)

| # | Thiáº¿u | Má»©c | Äá» xuáº¥t |
|---|-------|:---:|---------|
| 1 | Wizard GOV chá»‘t dáº£i (bulk certify) | P0 | MAIN-GOV-01 tab G5 â€” Done |

## 13. LiÃªn káº¿t

- Parent: [04-nguon-du-lieu.md](..\..\..\..\archive\fn-sceen\financial-screens\04-nguon-du-lieu.md)
- TS: [09-phan-he-phan-tich-da-ky.md](..\..\..\..\archive\fn-sceen\financial-screens\09-phan-he-phan-tich-da-ky.md)
- Rule: [00-quy-tac-bang-time-series-da-ky.md](..\..\..\..\archive\fn-sceen\financial-screens\00-quy-tac-bang-time-series-da-ky.md)
