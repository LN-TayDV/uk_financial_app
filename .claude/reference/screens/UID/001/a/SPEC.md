# UID-001 â€” Panel Giáº£i thÃ­ch chá»‰ sá»‘

| | |
|--|--|
| **Loáº¡i** | Component |
| **PhÃ¢n há»‡** | GOV |
| **Parent** | [08-quan-tri-so-lieu-va-giai-thich.md](..\..\..\..\archive\fn-sceen\financial-screens\08-quan-tri-so-lieu-va-giai-thich.md) |
| **Menu** | NhÃºng (drawer pháº£i) â€” khÃ´ng cÃ³ menu riÃªng |
| **Persona chÃ­nh** | CFO, KTT, GD |
| **Priority MVP** | P0 |
| **Äá»™ chÃ­n** | A |

---

## 1. Má»¥c Ä‘Ã­ch (1â€“2 cÃ¢u)

Explain-the-number: giáº£i thÃ­ch cÃ´ng thá»©c, thÃ nh pháº§n, nguá»“n dá»¯ liá»‡u vÃ  tráº¡ng thÃ¡i chá»©ng nháº­n cho má»i KPI quan trá»ng.

## 2. User story

> LÃ  **CFO**, tÃ´i muá»‘n **báº¥m ? trÃªn má»™t chá»‰ sá»‘ Ä‘á»ƒ hiá»ƒu cÃ¡ch tÃ­nh vÃ  nguá»“n sá»‘**, Ä‘á»ƒ **trÃ¬nh bÃ y board vÃ  kiá»ƒm tra lineage trÆ°á»›c quyáº¿t Ä‘á»‹nh**.

## 3. Äiá»u kiá»‡n vÃ o / Deep-link

| Tá»« | Äiá»u kiá»‡n | Äáº¿n tiáº¿p |
|----|-----------|----------|
| Icon **?** trÃªn KPI card | CÃ³ `kpiCode` | Má»Ÿ drawer |
| Click sá»‘ trÃªn chart/báº£ng | CÃ³ context ká»³ | Má»Ÿ drawer vá»›i `periodId` |
| Deep-link | `?explain=#30&periodId=` | Má»Ÿ panel tÆ°Æ¡ng á»©ng |

**MÃ n báº¯t buá»™c gáº¯n:** HOME-00, MAIN-CFO-01/02/03, MAIN-CF-02, MAIN-APAR-01/02.

## 4. Bá»‘ cá»¥c (wire)

```
â”Œâ”€ Giáº£i thÃ­ch: ROE 11,1% â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ CÃ´ng thá»©c: #30 DuPont â€” ROE = BiÃªn Ã— VÃ²ng quay Ã— ÄÃ²n báº©y     â”‚
â”‚ Ká»³: 2026-Q2 Â· Certification: CERT-2026Q2-01 (ÄÃ£ chá»‘t)         â”‚
â”‚                                                               â”‚
â”‚ ThÃ nh pháº§n:                                                   â”‚
â”‚  BiÃªn LN rÃ²ng   12,3%  â† LNST / DT     [â†’ dÃ²ng BCTC]          â”‚
â”‚  VÃ²ng quay TS    0,43Ã— â† DT / TS                              â”‚
â”‚  ÄÃ²n báº©y         2,10Ã— â† TS / VCSH                            â”‚
â”‚                                                               â”‚
â”‚ Nguá»“n dá»¯ liá»‡u: bctc_q2_2026.json Â· importedAt â€¦               â”‚
â”‚ Market/Assumption: (náº¿u cÃ³) Rf, Î²â€¦                            â”‚
â”‚                                                               â”‚
â”‚ [Sao chÃ©p giáº£i thÃ­ch] [Má»Ÿ FORM #30] [Má»Ÿ DATA]                 â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

## 5. TrÆ°á»ng & control

| MÃ£ | NhÃ£n VN | Kiá»ƒu | BB | Nguá»“n / Ghi chÃº |
|----|---------|------|:--:|-----------------|
| `kpiCode` | MÃ£ KPI | Hidden | âœ“ | VD: ROE |
| `formulaRef` | Tham chiáº¿u cÃ´ng thá»©c | Label | âœ“ | `#30` |
| `TenChiSo` | TÃªn chá»‰ sá»‘ | Label | âœ“ | Tiáº¿ng Viá»‡t |
| `value` | GiÃ¡ trá»‹ | Sá»‘ | âœ“ | |
| `unit` | ÄÆ¡n vá»‹ | Label | | %, â‚«, ngÃ y |
| `periodId` | Ká»³ | Label | âœ“ | |
| `certificationId` | MÃ£ chá»©ng nháº­n | Badge | | null = NhÃ¡p |
| `inputs[]` | ThÃ nh pháº§n | List | âœ“ | label, value, sourceRef |
| `lineageSteps[]` | Truy váº¿t | List | | Chart â†’ KPI â†’ BCTC â†’ file |
| `asOf` | Cáº­p nháº­t lÃºc | Datetime | | |
| `paramHash` | Hash tham sá»‘ | Hidden | | WACC táº¡i chá»‘t |

## 6. Table Â· Chart Â· Äa ká»³

| | GiÃ¡ trá»‹ |
|--|---------|
| AnalysisMode máº·c Ä‘á»‹nh | Theo context mÃ n gá»i |
| Grain Â· Horizon | N/A â€” 1 ká»³ táº¡i thá»i Ä‘iá»ƒm má»Ÿ |
| Báº£ng | ThÃ nh pháº§n dáº¡ng list |
| Chart | N/A |
| series_id | N/A |
| TC-01â€¦05 | N/A |

## 7. HÃ nh Ä‘á»™ng

| NÃºt | Káº¿t quáº£ | Quyá»n |
|-----|---------|-------|
| **Sao chÃ©p giáº£i thÃ­ch** | Clipboard text | Xem |
| **Má»Ÿ FORM #{id}** | â†’ MAIN-FORM-01 chi tiáº¿t | CFO+ |
| **Má»Ÿ DATA** | â†’ DATA-02/01 theo sourceRef | KTT, CFO |
| **ÄÃ³ng** | ÄÃ³ng drawer | Táº¥t cáº£ |

## 8. Quy táº¯c & validation

1. LuÃ´n hiá»ƒn thá»‹ `formulaRef` vÃ  nhÃ£n tiáº¿ng Viá»‡t.
2. Náº¿u nhÃ¡p: badge *NhÃ¡p* â€” khÃ´ng áº©n lineage.
3. ThÃ nh pháº§n cÃ³ link drill â†’ BCTC field hoáº·c import file.
4. Market params (Rf, Î²) hiá»‡n khi KPI dÃ¹ng WACC/CAPM.

## 9. API / dá»¯ liá»‡u

| Method | Resource |
|--------|----------|
| GET | `/explain?kpiCode=&periodId=&scenario=Actual` |
| GET | `/explain/lineage?kpiCode=&periodId=` |

Response: `{ kpiCode, formulaRef, value, unit, certificationId, inputs[], lineageSteps[], asOf, paramHash }`.

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| Thiáº¿u nguá»“n | *"ChÆ°a cÃ³ Ä‘á»§ dá»¯ liá»‡u Ä‘á»ƒ giáº£i thÃ­ch chá»‰ sá»‘ nÃ y."* |
| Lá»—i tÃ­nh | *"KhÃ´ng tÃ­nh Ä‘Æ°á»£c â€” xem lá»—i import táº¡i Nguá»“n dá»¯ liá»‡u."* |
| API lá»—i | *"KhÃ´ng táº£i Ä‘Æ°á»£c giáº£i thÃ­ch. Thá»­ láº¡i."* |

## 11. UAT tá»‘i thiá»ƒu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-EXPLAIN-01 | ROE CERT Q2 | Báº¥m ? trÃªn HOME | Panel hiá»‡n #30 + 3 nhÃ¢n tá»‘ + CERT |
| UAT-EXPLAIN-02 | DSO nhÃ¡p | Explain APAR | Badge NhÃ¡p; váº«n cÃ³ lineage AR |
| UAT-EXPLAIN-03 | Click thÃ nh pháº§n LNST | Drill | Má»Ÿ DATA-02 Ä‘Ãºng ká»³/dÃ²ng |
| UAT-EXPLAIN-04 | Sao chÃ©p | Báº¥m nÃºt | Clipboard cÃ³ cÃ´ng thá»©c + sá»‘ |

## 12. Cáº§n bá»• sung? (review)

| # | Thiáº¿u | Má»©c | Äá» xuáº¥t |
|---|-------|:---:|---------|
| 1 | Danh sÃ¡ch KPI tá»‘i thiá»ƒu theo mÃ n â€” Ä‘á»§ | â€” | Parent Â§3.4 |
| 2 | i18n copy dÃ i cho board export | P1 | Template sao chÃ©p |

## 13. LiÃªn káº¿t

- Parent: [08-quan-tri-so-lieu-va-giai-thich.md](..\..\..\..\archive\fn-sceen\financial-screens\08-quan-tri-so-lieu-va-giai-thich.md)
- FORM: [06-phan-he-cong-thuc.md](..\..\..\..\archive\fn-sceen\financial-screens\06-phan-he-cong-thuc.md)
- DATA lineage: [../ba-prototype/product/16-data-lineage-and-uat.md](../../ba-prototype/product/16-data-lineage-and-uat.md)
