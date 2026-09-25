# DAT-002 â€” Bá»™ BCTC (B01 / B02 / B03)

| | |
|--|--|
| **Loáº¡i** | Main |
| **PhÃ¢n há»‡** | DATA |
| **Parent** | [04-nguon-du-lieu.md](..\..\..\..\archive\fn-sceen\financial-screens\04-nguon-du-lieu.md) |
| **Menu** | Nguá»“n dá»¯ liá»‡u â†’ Bá»™ BCTC |
| **Persona chÃ­nh** | KTT, QTV |
| **Priority MVP** | P0 |
| **Äá»™ chÃ­n** | A |

---

## 1. Má»¥c Ä‘Ã­ch (1â€“2 cÃ¢u)

Quáº£n lÃ½ bá»™ chá»‰ tiÃªu BCTC theo ká»³ dÃ¹ng cho mÃ´ hÃ¬nh phÃ¢n tÃ­ch â€” import, validate, publish nhÃ¡p; khÃ´ng pháº£i UX láº­p BCTC tá»« sá»•.

## 2. User story

> LÃ  **KTT**, tÃ´i muá»‘n **import vÃ  xem trÆ°á»›c BCTC theo thÃ´ng tÆ°**, Ä‘á»ƒ **Ä‘áº£m báº£o Ä‘á»§ field cho Dupont, Z-Score vÃ  CF-03**.

## 3. Äiá»u kiá»‡n vÃ o / Deep-link

| Tá»« | Äiá»u kiá»‡n | Äáº¿n tiáº¿p |
|----|-----------|----------|
| DATA-01 | Ã” BCTC Thiáº¿u | DATA-02 |
| CFO-01 | Xem BCTC gá»‘c | DATA-02 ká»³ Ä‘ang chá»n |
| Explain drill | â†’ dÃ²ng BCTC | DATA-02 highlight field |

## 4. Bá»‘ cá»¥c (wire)

```
â”Œâ”€ Tab: [Bá»™ chá»‰ tiÃªu pháº³ng] [B01 CDKT] [B02 KQHÄ] [B03 LCTT] [Lá»‹ch sá»­ version] â”€â”€â”
â”‚ Ká»³: [2026-Q2 â–¼]  TT99  [Import JSON/Excel] [Xem trÆ°á»›c] [So vá»›i ká»³ trÆ°á»›c]       â”‚
â”‚ [Publish nhÃ¡p BCTC]                                                              â”‚
â”œâ”€ Grid: MÃ£ | NhÃ£n VN | GiÃ¡ trá»‹ | ÄÆ¡n vá»‹ | Báº¯t buá»™c pack | Nguá»“n cá»™t | Lá»—i â”€â”€â”€â”€â”€â”¤
â”‚ DT | Doanh thu thuáº§n | 180.000.000.000 | â‚« | Dupont,DSO | col_DT |            â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

## 5. TrÆ°á»ng & control

| MÃ£ | NhÃ£n VN | Kiá»ƒu | BB | Nguá»“n / Ghi chÃº |
|----|---------|------|:--:|-----------------|
| `KyBaoCao` | Ká»³ bÃ¡o cÃ¡o | Dropdown | âœ“ | |
| `CheDoKeToan` | Cháº¿ Ä‘á»™ káº¿ toÃ¡n | Label | | SET-SYS-01 |
| `MaChiTieu` | MÃ£ chá»‰ tiÃªu | Text | | DT, LNST, TSâ€¦ |
| `NhanVN` | NhÃ£n VN | Text | | |
| `GiaTri` | GiÃ¡ trá»‹ | Tiá»n/Sá»‘ | âœ“* | *theo pack |
| `DonVi` | ÄÆ¡n vá»‹ | Label | | â‚« |
| `PackBatBuoc` | Pack báº¯t buá»™c | Badge | | Dupont, Zâ€¦ |
| `NguonCotFile` | Cá»™t file import | Text | | |
| `LoiValidate` | Lá»—i | Text | | V-BCTC-* |
| `DeltaKyTruoc` | Î”% ká»³ trÆ°á»›c | % | | readonly |

**Field báº¯t buá»™c Dupont+Z:** DT, LNST, EBIT, TS, VCSH, NO, TS_NHANH, NO_NHANH, LN_GIU_LAI, WC.

## 6. Table Â· Chart Â· Äa ká»³

| | GiÃ¡ trá»‹ |
|--|---------|
| AnalysisMode máº·c Ä‘á»‹nh | SINGLE (ká»³ chá»n) |
| Grain Â· Horizon | Q/M/Y |
| Báº£ng | Grid chá»‰ tiÃªu; tab Lá»‹ch sá»­ version |
| Chart | N/A â€” So ká»³ trÆ°á»›c dáº¡ng cá»™t Î”% (P1) |
| series_id | N/A |
| TC-01â€¦05 | N/A |

## 7. HÃ nh Ä‘á»™ng

| NÃºt | Káº¿t quáº£ | Quyá»n |
|-----|---------|-------|
| **Import JSON/Excel** | Upload + validate | KTT, QTV |
| **Xem trÆ°á»›c** | Preview trÆ°á»›c publish | KTT |
| **So vá»›i ká»³ trÆ°á»›c** | Hiá»‡n Î”% | KTT, CFO |
| **Publish nhÃ¡p BCTC** | Cáº­p nháº­t DATA-01 | KTT |
| **Tab Lá»‹ch sá»­ version** | Xem version/hash | KTT, CFO |

## 8. Quy táº¯c & validation

1. V-BCTC-01/02 tá»« IMPORT-SCHEMAS.
2. Mapping mÃ£ â†” dÃ²ng TT theo SET-DATA-02.
3. Äá»•i TT (SYS-01) â†’ cáº£nh bÃ¡o remap; khÃ´ng tá»± xÃ³a sá»‘ cÅ©.
4. Sau publish â†’ cáº­p nháº­t ma tráº­n DATA-01.

## 9. API / dá»¯ liá»‡u

| Method | Resource |
|--------|----------|
| GET | `/data/bctc/{periodId}` |
| POST | `/data/bctc/import` |
| POST | `/data/bctc/{periodId}/publish-draft` |
| GET | `/data/bctc/{periodId}/versions` |
| GET | `/data/bctc/{periodId}/compare?prevPeriodId=` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| ChÆ°a import | *"ChÆ°a cÃ³ BCTC ká»³ nÃ y. [Import hoáº·c táº£i máº«u]"* |
| Lá»—i validate | *"File cÃ³ {n} lá»—i â€” xem chi tiáº¿t tá»«ng dÃ²ng"* |
| CERT Ä‘Ã£ chá»‘t | *"Ká»³ Ä‘Ã£ chá»‘t â€” cáº§n má»Ÿ láº¡i GOV Ä‘á»ƒ ghi Ä‘Ã¨"* |

## 11. UAT tá»‘i thiá»ƒu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-DATA02-01 | File sample há»£p lá»‡ | Import + Publish | DATA-01 BCTC = Äá»§ |
| UAT-DATA02-02 | Thiáº¿u LNST | Import | Lá»—i V-BCTC; khÃ´ng publish |
| UAT-DATA02-03 | 2 version | Tab Lá»‹ch sá»­ | Hiá»‡n hash + thá»i gian |
| UAT-DATA02-04 | So ká»³ trÆ°á»›c | Báº¥m nÃºt | Î”% tá»«ng chá»‰ tiÃªu |

## 12. Cáº§n bá»• sung? (review)

| # | Thiáº¿u | Má»©c | Äá» xuáº¥t |
|---|-------|:---:|---------|
| 1 | Chart Î”% waterfall | P1 | Sau grid á»•n Ä‘á»‹nh |

## 13. LiÃªn káº¿t

- Parent: [04-nguon-du-lieu.md](..\..\..\..\archive\fn-sceen\financial-screens\04-nguon-du-lieu.md)
- Schema Â§2: [../ba-prototype/mock/IMPORT-SCHEMAS.md](../../ba-prototype/mock/IMPORT-SCHEMAS.md)
- SET-DATA-02: [SET-DATA-02.md](../SET-DATA-02/)
