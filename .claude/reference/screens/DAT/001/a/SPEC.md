# DAT-001 â€” Trung tÃ¢m & Ma tráº­n sáºµn sÃ ng dá»¯ liá»‡u

| | |
|--|--|
| **Loáº¡i** | Main |
| **PhÃ¢n há»‡** | DATA |
| **Parent** | [04-nguon-du-lieu.md](..\..\..\..\archive\fn-sceen\financial-screens\04-nguon-du-lieu.md) |
| **Menu** | Nguá»“n dá»¯ liá»‡u â†’ Trung tÃ¢m sáºµn sÃ ng |
| **Persona chÃ­nh** | KTT, CFO (xem), QTV |
| **Priority MVP** | P0 |
| **Äá»™ chÃ­n** | A |

---

## 1. Má»¥c Ä‘Ã­ch (1â€“2 cÃ¢u)

Má»™t mÃ n tráº£ lá»i: *"Ká»³ nÃ y Ä‘Ã£ Ä‘á»§ dá»¯ liá»‡u Ä‘á»ƒ quyáº¿t Ä‘á»‹nh pack X chÆ°a?"* â€” ma tráº­n pack Ã— nguá»“n vÃ  viá»‡c cáº§n lÃ m.

## 2. User story

> LÃ  **KTT**, tÃ´i muá»‘n **xem ma tráº­n sáºµn sÃ ng theo ká»³ vÃ  dáº£i lá»‹ch sá»­**, Ä‘á»ƒ **biáº¿t cáº§n náº¡p gÃ¬ trÆ°á»›c khi CFO phÃ¢n tÃ­ch hoáº·c chá»‘t sá»‘**.

## 3. Äiá»u kiá»‡n vÃ o / Deep-link

| Tá»« | Äiá»u kiá»‡n | Äáº¿n tiáº¿p |
|----|-----------|----------|
| HOME banner stale | Click | DATA-01 highlight pack |
| CFO thiáº¿u BCTC | Redirect soft | DATA-01 pack Dupont |
| Deep-link | `?pack=Dupont&periodId=` | Highlight Ã´ ma tráº­n |
| Tab Lá»‹ch sá»­ | â€” | Spine Ä‘a ká»³ |

## 4. Bá»‘ cá»¥c (wire)

```
â”Œâ”€ Ká»³ / Dáº£i: [2026-Q2 â–¼] hoáº·c [2023-Q1â†’2026-Q2]  TT133  CERT: â€¦ â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ Tab: [Ká»³ hiá»‡n táº¡i] [Lá»‹ch sá»­ Ä‘a ká»³]                                              â”‚
â”‚ Sáºµn sÃ ng: 6/8 pack Äá»§ Â· Lá»‹ch sá»­ BCTC: 18/20 quÃ½ Â· 2 lá»— ká»³                       â”‚
â”œâ”€ Ma tráº­n Pack Ã— Nguá»“n â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€ Viá»‡c cáº§n lÃ m â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚ Dupont    BCTCâœ“  Ká»³trÆ°á»›câš                       â”‚ â€¢ Náº¡p BCTC ká»³ trÆ°á»›c           â”‚
â”‚ TS RANGE  Lá»— 2024-Q3 âœ—                         â”‚ â€¢ [DATA-06] náº¡p bulk lá»‹ch sá»­  â”‚
â”‚ CF-02     NHâœ“ ARâœ“ APâœ“ Vayâœ—                     â”‚ â€¢ [DATA-05] lá»‹ch vay          â”‚
â”œâ”€ [BCTC] [NH] [AR/AP] [Drivers] [Náº¡p lá»‹ch sá»­] [Chá»‘t sá»‘ ká»³] [Táº£i máº«u] â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

## 5. TrÆ°á»ng & control

| MÃ£ | NhÃ£n VN | Kiá»ƒu | BB | Nguá»“n / Ghi chÃº |
|----|---------|------|:--:|-----------------|
| `KyPhanTich` | Ká»³ phÃ¢n tÃ­ch | Dropdown | âœ“ | SET-SYS-05 |
| `TuKy` / `DenKy` | Dáº£i (tab Lá»‹ch sá»­) | Period | | Spine |
| `BangSanSang` | Ma tráº­n packÃ—source | Grid | âœ“ | Â§2 parent |
| `TyLeSanSang` | % pack Äá»§ | Sá»‘ | | readonly |
| `DanhSachViecThieu` | Viá»‡c cáº§n lÃ m | List | | Deep-link |
| `CertificationBadge` | NhÃ¡p / ÄÃ£ chá»‘t | Badge | | GOV |
| `TrangThaiO` | Äá»§ / Thiáº¿u / Stale / Lá»—i / Thiáº¿u ká»³ | Badge | | Per cell |
| `TabLichSu` | Lá»‹ch sá»­ Ä‘a ká»³ | Tab | | periodId Ã— BCTC |

## 6. Table Â· Chart Â· Äa ká»³

| | GiÃ¡ trá»‹ |
|--|---------|
| AnalysisMode máº·c Ä‘á»‹nh | SINGLE (ká»³ hiá»‡n táº¡i) + tab RANGE spine |
| Grain Â· Horizon | Q/M/Y Â· theo SET-TS-02 |
| Báº£ng | Tab Lá»‹ch sá»­: periodId \| BCTC \| AR/AP \| % pack |
| Chart | N/A (cÃ³ thá»ƒ spark % Ä‘á»§ â€” P1) |
| series_id | N/A |
| TC-01â€¦05 | CÃ³ trÃªn tab Lá»‹ch sá»­ â€” lá»— ká»³ |

## 7. HÃ nh Ä‘á»™ng

| NÃºt | Káº¿t quáº£ | Quyá»n |
|-----|---------|-------|
| **LÃ m má»›i ma tráº­n** | Re-validate | KTT, QTV |
| **Náº¡p / má»Ÿ nguá»“nâ€¦** | â†’ DATA-02/03/04/05 | KTT, QTV |
| **Náº¡p lá»‹ch sá»­** | â†’ MAIN-DATA-06 | KTT, QTV |
| **Publish nhÃ¡p tá»•ng** | Gáº¯n ká»³ â€” chÆ°a CERT | KTT |
| **Chá»‘t sá»‘ ká»³** | â†’ MAIN-GOV-01 | KTT (khi Äá»§) |
| **Táº£i bá»™ máº«u** | Link mock/samples | Táº¥t cáº£ |

## 8. Quy táº¯c & validation

1. Pack cÃ³ Ã´ báº¯t buá»™c Thiáº¿u/Lá»—i â†’ Chá»‘t disable + tooltip.
2. Stale váº«n chá»‘t Ä‘Æ°á»£c nhÆ°ng modal xÃ¡c nháº­n.
3. CFO má»Ÿ Dupont khi Thiáº¿u BCTC â†’ redirect soft vá» DATA-01.
4. Thiáº¿u â‰¥1 ká»³ trong dáº£i â†’ banner link DATA-06.

## 9. API / dá»¯ liá»‡u

| Method | Resource |
|--------|----------|
| GET | `/data/readiness/matrix?periodId=` |
| GET | `/data/readiness/history?from=&to=&grain=` |
| POST | `/data/readiness/refresh` |
| POST | `/data/publish-draft?periodId=` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| ChÆ°a cáº¥u hÃ¬nh SYS | *"ChÆ°a thiáº¿t láº­p ká»³ vÃ  thÃ´ng tÆ°. [CÃ i Ä‘áº·t]"* |
| 0/8 pack Äá»§ | *"ChÆ°a cÃ³ dá»¯ liá»‡u ká»³ nÃ y. Báº¯t Ä‘áº§u tá»« BCTC."* |
| Stale Ã´ | Badge *Stale* + mÃ u vÃ ng |

## 11. UAT tá»‘i thiá»ƒu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-DATA01-01 | BCTC Q2 Ä‘á»§ Dupont | Má»Ÿ ma tráº­n | Ã” Dupont BCTC = Äá»§ |
| UAT-DATA01-02 | Thiáº¿u NH cho CF-01 | Xem CF pack | Ã” NH = Thiáº¿u; viá»‡c cáº§n lÃ m link DATA-03 |
| UAT-DATA01-03 | Lá»— 2024-Q3 trÃªn spine | Tab Lá»‹ch sá»­ | Hiá»‡n Thiáº¿u ká»³ |
| UAT-DATA01-04 | Pack Ä‘á»§ | Chá»‘t sá»‘ ká»³ | Navigate GOV-01 |

## 12. Cáº§n bá»• sung? (review)

| # | Thiáº¿u | Má»©c | Äá» xuáº¥t |
|---|-------|:---:|---------|
| 1 | Spark chart % sáºµn sÃ ng theo thá»i gian | P1 | Optional widget |

## 13. LiÃªn káº¿t

- Parent: [04-nguon-du-lieu.md](..\..\..\..\archive\fn-sceen\financial-screens\04-nguon-du-lieu.md)
- GOV: [08-quan-tri-so-lieu-va-giai-thich.md](..\..\..\..\archive\fn-sceen\financial-screens\08-quan-tri-so-lieu-va-giai-thich.md)
- Schema: [../ba-prototype/mock/IMPORT-SCHEMAS.md](../../ba-prototype/mock/IMPORT-SCHEMAS.md)
