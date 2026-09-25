# GOV-001 â€” Chá»‘t sá»‘ ká»³ phÃ¢n tÃ­ch

| | |
|--|--|
| **Loáº¡i** | Main |
| **PhÃ¢n há»‡** | GOV |
| **Parent** | [08-quan-tri-so-lieu-va-giai-thich.md](..\..\..\..\archive\fn-sceen\financial-screens\08-quan-tri-so-lieu-va-giai-thich.md) |
| **Menu** | Quáº£n trá»‹ sá»‘ liá»‡u â†’ Chá»‘t sá»‘ ká»³ |
| **Persona chÃ­nh** | KTT, QTV |
| **Priority MVP** | P0 |
| **Äá»™ chÃ­n** | A |

---

## 1. Má»¥c Ä‘Ã­ch (1â€“2 cÃ¢u)

Chá»©ng nháº­n (certify) bá»™ sá»‘ **má»™t ká»³** hoáº·c **dáº£i nhiá»u ká»³** (wizard G5) â€” Ä‘Ã³ng bÄƒng KPI snapshot vÃ  gáº¯n mÃ£ CERT Ä‘á»ƒ CFO/GD tin sá»‘ trÃªn HOME/board.

## 2. User story

> LÃ  **KTT**, tÃ´i muá»‘n **chá»‘t má»™t ká»³ hoáº·c chá»‘t hÃ ng loáº¡t 8 quÃ½ sau khi kiá»ƒm tra Ä‘á»§ nguá»“n**, Ä‘á»ƒ **CFO/GD tin tÆ°á»Ÿng sá»‘ trÃªn HOME vÃ  bÃ¡o cÃ¡o board**.

## 3. Äiá»u kiá»‡n vÃ o / Deep-link

| Tá»« | Äiá»u kiá»‡n | Äáº¿n tiáº¿p |
|----|-----------|----------|
| MAIN-DATA-01 | Pack báº¯t buá»™c Äá»§ | Chá»‘t sá»‘ ká»³ |
| MAIN-DATA-06 | Bulk lá»‹ch sá»­ sáºµn | Wizard dáº£i ká»³ |
| HOME-00 | NÃºt Chá»‘t sá»‘ ká»³ | GOV-001 |
| Deep-link | `?periodId=` / `?bulkFrom=&bulkTo=` | Single hoáº·c má»Ÿ wizard |

## 4. Bá»‘ cá»¥c (wire)

### 4.1 Tab máº·c Ä‘á»‹nh â€” Chá»‘t má»™t ká»³

```
â”Œâ”€ Tab: [Chá»‘t má»™t ká»³] [Wizard chá»‘t dáº£i ká»³ Â· G5] â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ Ká»³: [2026-Q2 â–¼]  Tráº¡ng thÃ¡i: â—‹ NhÃ¡p  â— ÄÃ£ chá»‘t  â—‹ Má»Ÿ láº¡i                        â”‚
â”‚ Nguá»“n: BCTC v3 Â· AR v2 Â· AP v2 Â· NH v1     [Má»Ÿ DATA-01]                          â”‚
â”‚ Checklist báº¯t buá»™c:                                                              â”‚
â”‚ â˜‘ BCTC Ä‘á»§ Dupont/Z   â˜‘ AR/AP   â˜‘ NH cÃ¢n tá»•ng   â˜‘ WACC params OK                  â”‚
â”œâ”€ KPI Ä‘Ã³ng bÄƒng (preview) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚ ROE #30 Â· Z #236 Â· DSO #17 Â· DPO #19 Â· Current #11 Â· WACC #88 Â· CCC #97         â”‚
â”œâ”€ [Chá»‘t sá»‘ ká»³] [Má»Ÿ láº¡i â€” lÃ½ do*] [Xuáº¥t biÃªn báº£n PDF] â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â””â”€ Audit â€¦ â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

### 4.2 Tab G5 â€” Wizard chá»‘t dáº£i ká»³ (3 bÆ°á»›c)

```
â”Œâ”€ BÆ°á»›c 1/3 Â· Chá»n dáº£i â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ Grain: [QuÃ½ â–¼]  Tá»« ká»³: [2024-Q3] â†’ Äáº¿n ká»³: [2026-Q2]   (= 8 ká»³)                 â”‚
â”‚ Preset: [8Q] [12Q] [4Q gáº§n nháº¥t] [Theo DATA-06 spine]                            â”‚
â”‚ [Tiáº¿p]                                                                           â”‚
â”œâ”€ BÆ°á»›c 2/3 Â· Ma tráº­n sáºµn sÃ ng â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚ Ká»³      | BCTC | AR/AP | NH | WACC | Pack | Action                              â”‚
â”‚ 2026-Q2 | âœ“    | âœ“     | âœ“  | âœ“    | Äá»§   | [Sáº½ chá»‘t]                           â”‚
â”‚ 2026-Q1 | âœ“    | âœ“     | âš   | âœ“    | Warn | [Sáº½ chá»‘t â€” confirm stale]           â”‚
â”‚ 2025-Q4 | âœ“    | âœ—     | âœ“  | âœ“    | Thiáº¿u| [Bá» qua] Â· link DATA                â”‚
â”‚ â€¦                                                                                â”‚
â”‚ TÃ³m táº¯t: 6 sáºµn sÃ ng Â· 1 warn Â· 1 bá» qua                                          â”‚
â”‚ [Quay láº¡i] [Tiáº¿p â€” chá»‰ ká»³ Äá»§/Warn Ä‘Ã£ chá»n]                                       â”‚
â”œâ”€ BÆ°á»›c 3/3 Â· XÃ¡c nháº­n & cháº¡y â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚ KPI pack Ä‘Ã³ng bÄƒng: (cÃ¹ng single) + optional CCC #97                             â”‚
â”‚ â˜ Cháº¥p nháº­n stale trÃªn ká»³ Warn                                                   â”‚
â”‚ [Chá»‘t hÃ ng loáº¡t] â†’ progress Â· káº¿t quáº£ CERT-â€¦ tá»«ng ká»³                             â”‚
â”‚ Lá»—i tá»«ng dÃ²ng: khÃ´ng rollback ká»³ Ä‘Ã£ OK (partial success OK)                      â”‚
â””â”€ [Xuáº¥t biÃªn báº£n dáº£i PDF] [Má»Ÿ láº¡i dáº£i â€” lÃ½ do*] â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

## 5. TrÆ°á»ng & control

| MÃ£ | NhÃ£n VN | Kiá»ƒu | BB | Nguá»“n / Ghi chÃº |
|----|---------|------|:--:|-----------------|
| `KyChot` | Ká»³ chá»‘t | Dropdown | âœ“* | *Single mode |
| `BulkFrom` / `BulkTo` | Dáº£i ká»³ | Period | âœ“* | *Wizard |
| `Grain` | Grain wizard | Q/M | âœ“ | Máº·c Ä‘á»‹nh Q |
| `TrangThaiChot` | Tráº¡ng thÃ¡i | Badge | | NhÃ¡p / ÄÃ£ chá»‘t / Má»Ÿ láº¡i |
| `CertificationId` | MÃ£ CERT | Text | | Auto / ká»³ |
| `BulkJobId` | MÃ£ job dáº£i | Text | | CERT-BULK-â€¦ |
| `PeriodMatrix[]` | HÃ ng ká»³ | Grid | | readiness per period |
| `SkipPeriodIds` | Ká»³ bá» qua | Multi | | User uncheck |
| `AcceptStale` | Cháº¥p nháº­n stale | Bool | | BÆ°á»›c 3 |
| `NguoiChot` / `ThoiDiemChot` | Audit | Label | | |
| `DanhSachNguonVersion` | Version nguá»“n | List | | Per ká»³ |
| `LyDoMoLai` | LÃ½ do má»Ÿ láº¡i | Textarea | âœ“* | Reopen |
| `KpiFreezeList` | KPI Ä‘Ã³ng bÄƒng | Multi | | Decision pack |
| `ChecklistPack` | Checklist | Checkbox | âœ“ | DATA-01 |

## 6. Table Â· Chart Â· Äa ká»³

| | GiÃ¡ trá»‹ |
|--|---------|
| Single | 1 ká»³ â€” preview KPI |
| Wizard | Ma tráº­n ká»³ Ã— readiness; grain Q máº·c Ä‘á»‹nh 8Q |
| Chart | N/A |
| TC-01â€¦05 | N/A trÃªn GOV; sau chá»‘t dáº£i â†’ TS/CFO chá»‰ CERT |

## 7. HÃ nh Ä‘á»™ng

| NÃºt | Káº¿t quáº£ | Quyá»n |
|-----|---------|-------|
| **Chá»‘t sá»‘ ká»³** | CERT 1 ká»³ | KTT, QTV |
| **Chá»‘t hÃ ng loáº¡t** | CERT N ká»³ Ä‘Ã£ chá»n | KTT, QTV |
| **Má»Ÿ láº¡i ká»³ / dáº£i** | Reopen + lÃ½ do | KTT, QTV |
| **Xuáº¥t biÃªn báº£n PDF** | 1 ká»³ hoáº·c dáº£i | KTT, CFO, QTV |
| **Má»Ÿ DATA-01 / 06** | Sá»­a thiáº¿u | KTT |

## 8. Quy táº¯c & validation

1. Chá»‰ KTT hoáº·c QTV Ä‘Æ°á»£c **Chá»‘t** / **Chá»‘t hÃ ng loáº¡t**.
2. KhÃ´ng chá»‘t ká»³ Lá»—i hoáº·c thiáº¿u V-BCTC-02 (ê°•ì œ bá» qua hoáº·c block).
3. Ká»³ **Warn (stale)**: chá»‰ vÃ o job náº¿u `AcceptStale=true`.
4. Partial success: ká»³ OK giá»¯ CERT; ká»³ fail liá»‡t kÃª â€” khÃ´ng tá»± rollback.
5. ÄÃ£ chá»‘t: HOME/CFO máº·c Ä‘á»‹nh snapshot; nhÃ¡p = badge vÃ ng.
6. Äá»•i import sau chá»‘t â†’ pháº£i Má»Ÿ láº¡i + chá»‘t láº¡i.
7. WACC `paramHash` táº¡i thá»i Ä‘iá»ƒm tá»«ng ká»³ (bulk: hash theo tá»«ng period).
8. **KhÃ´ng** táº¡o mÃ n MAIN-GOV-02 â€” wizard = tab trÃªn GOV-01 (Portfolio M10).

## 9. API / dá»¯ liá»‡u

| Method | Resource |
|--------|----------|
| GET | `/governance/certification/{periodId}` |
| POST | `/governance/certification/{periodId}/certify` |
| POST | `/governance/certification/{periodId}/reopen` |
| GET | `/governance/certification/{periodId}/preview-kpis` |
| GET | `/data/readiness/pack-checklist?periodId=` |
| GET | `/governance/certification/bulk/preview?from=&to=&grain=` |
| POST | `/governance/certification/bulk/certify` body `{ periodIds[], acceptStale, kpiPack }` |
| POST | `/governance/certification/bulk/reopen` |
| GET | `/governance/certification/bulk/{jobId}` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| Pack thiáº¿u (1 ká»³) | *"ChÆ°a Ä‘á»§ dá»¯ liá»‡u Ä‘á»ƒ chá»‘t. [Xem ma tráº­n]"* |
| Dáº£i khÃ´ng ká»³ Äá»§ | *"KhÃ´ng cÃ³ ká»³ nÃ o sáºµn sÃ ng â€” [DATA-06] náº¡p lá»‹ch sá»­."* |
| Stale | Modal / bÆ°á»›c 3: *"Má»™t sá»‘ nguá»“n Ä‘Ã£ cÅ©. Váº«n chá»‘t?"* |
| Bulk partial | *"{n} ká»³ Ä‘Ã£ chá»‘t Â· {m} lá»—i â€” xem chi tiáº¿t."* |
| ÄÃ£ CERT | *"Ká»³ nÃ y Ä‘Ã£ chá»‘t â€” CERT-{id}"* |

## 11. UAT tá»‘i thiá»ƒu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-GOV-01 | Pack Dupont Ä‘á»§, NhÃ¡p | Chá»‘t 1 ká»³ | CERT; HOME badge ÄÃ£ chá»‘t |
| UAT-GOV-02 | Thiáº¿u BCTC | Chá»‘t | Disable + tooltip |
| UAT-GOV-03 | ÄÃ£ chá»‘t | Má»Ÿ láº¡i + lÃ½ do | Má»Ÿ láº¡i; KPI nhÃ¡p |
| UAT-GOV-04 | Import sau chá»‘t | Xem CFO | KPI chá»‘t khÃ´ng Ä‘á»•i |
| UAT-GOV-05 | 8Q, 6 Äá»§ + 1 Warn + 1 Thiáº¿u | Wizard â†’ bá» Thiáº¿u, AcceptStale | 7 CERT táº¡o; 1 skip |
| UAT-GOV-06 | Bulk job 1 ká»³ fail mid | Cháº¡y | Partial OK; job report |
| UAT-GOV-07 | Deep-link `bulkFrom&bulkTo` | Má»Ÿ | Tab wizard bÆ°á»›c 1 prefill |

## 12. Cáº§n bá»• sung? (review)

| # | Thiáº¿u | Má»©c | Äá» xuáº¥t |
|---|-------|:---:|---------|
| 1 | PDF biÃªn báº£n dáº£i (template) | P1 | Audit legal |
| 2 | Async job UI polling dÃ i (>50 ká»³) | P2 | Queue |

**ÄÃ£ Ä‘Ã³ng G5:** Wizard chá»‘t dáº£i trÃªn GOV-01 (khÃ´ng GOV-02).

## 13. LiÃªn káº¿t

- Parent: [08-quan-triâ€¦](..\..\..\..\archive\fn-sceen\financial-screens\08-quan-tri-so-lieu-va-giai-thich.md)
- DATA: [04-nguon-du-lieu.md](..\..\..\..\archive\fn-sceen\financial-screens\04-nguon-du-lieu.md) Â· [MAIN-DATA-06](../MAIN-DATA-06/)
- Portfolio: [_GAP-REVIEW](../_GAP-REVIEW.md)
- UAT: [product/16](../../ba-prototype/product/16-data-lineage-and-uat.md)
