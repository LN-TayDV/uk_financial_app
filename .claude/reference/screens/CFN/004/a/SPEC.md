# CFN-004 â€” Buá»“ng Chá»‰ huy Chiáº¿n lÆ°á»£c

| | |
|--|--|
| **Loáº¡i** | Main |
| **PhÃ¢n há»‡** | CFO |
| **Parent** | [05-phan-he-phan-tich-cfo.md](..\..\..\..\archive\fn-sceen\financial-screens\05-phan-he-phan-tich-cfo.md) |
| **Menu** | PhÃ¢n tÃ­ch CFO â†’ Buá»“ng chá»‰ huy |
| **Persona chÃ­nh** | CFO |
| **Priority MVP** | P1 |
| **Äá»™ chÃ­n** | B |

---

## 1. Má»¥c Ä‘Ã­ch (1â€“2 cÃ¢u)

MÃ´ phá»ng what-if WC + **cÆ¡ cáº¥u vá»‘n / APV (Phase 5 #456â€“495)** â†’ ROE, WACC, FCFE vÃ  gá»£i Ã½ chiáº¿n lÆ°á»£c tiáº¿ng Viá»‡t.

## 2. User story

> LÃ  **CFO**, tÃ´i muá»‘n **kÃ©o giáº£ Ä‘á»‹nh WC hoáº·c ká»‹ch báº£n ná»£/APV vÃ  xem tÃ¡c Ä‘á»™ng**, Ä‘á»ƒ **Ä‘á» xuáº¥t hÃ nh Ä‘á»™ng WC vÃ  cÆ¡ cáº¥u vá»‘n**.

## 3. Äiá»u kiá»‡n vÃ o / Deep-link

| Tá»« | Äiá»u kiá»‡n | Äáº¿n tiáº¿p |
|----|-----------|----------|
| Menu CFO | â€” | CFO-04 |
| APAR/CF | Insight link | CFO-04 prefill DSO/DPO |

## 4. Bá»‘ cá»¥c (wire)

```
â”Œâ”€ Tab: [WC what-if] [CÆ¡ cáº¥u vá»‘n / APV #456â€“495] â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ Tab1: Slider DSO/DPO/leverage Â· FCFE chart Â· heatmap Â· gá»£i Ã½ VN                   â”‚
â”‚ Tab2: Scenario EBIT stress #488 Â· max APV #493 Â· debt path #491â€“495               â”‚
â”‚       Báº£ng so sÃ¡nh CÆ¡ sá»Ÿ vs Ká»‹ch báº£n Â· line/APV                                  â”‚
â””â”€ [Cháº¡y] [LÆ°u káº¿ hoáº¡ch] [So sÃ¡nh] [? FORM #n] â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

## 5. TrÆ°á»ng & control

| MÃ£ | NhÃ£n VN | Kiá»ƒu | BB | Nguá»“n / Ghi chÃº |
|----|---------|------|:--:|-----------------|
| `GiaDinhDSO` | Giáº£ Ä‘á»‹nh DSO (ngÃ y) | Slider | âœ“ | `#17` baseline |
| `GiaDinhDPO` | Giáº£ Ä‘á»‹nh DPO (ngÃ y) | Slider | âœ“ | `#19` |
| `GiaDinhTyLeVay` | Tá»· lá»‡ ná»£/(ná»£+VCSH) | Slider % | âœ“ | |
| `ROEMoPhong` | ROE mÃ´ phá»ng | % out | | |
| `WACCMoPhong` | WACC mÃ´ phá»ng | % out | | `#88` SET-CFO-01 |
| `FCFEMoPhong` | FCFE | Chart out | | `#166` |
| `ScenarioId` | Ká»‹ch báº£n Phase5 | Enum | | `#456â€“495` pack |
| `EbitStress` | Stress EBIT | % | | `#488` |
| `MaxApv` | Max APV / káº¿t quáº£ | Tiá»n | | `#493` |
| `HeatmapNhay` | Ma tráº­n nháº¡y | Heatmap | | Â±10% |
| `DeXuatChienLuoc` | Gá»£i Ã½ | Text out | | Bullet VN |

## 6. Table Â· Chart Â· Äa ká»³

| | GiÃ¡ trá»‹ |
|--|---------|
| AnalysisMode máº·c Ä‘á»‹nh | SINGLE (ká»³ SET-SYS-05) |
| Grain Â· Horizon | Q Â· 1 ká»³ base + projection |
| Báº£ng | Heatmap biáº¿n Ã— KPI |
| Chart | FCFE CÆ¡ sá»Ÿ vs MÃ´ phá»ng |
| series_id | `cfo.fcfe.sim` |
| TC-01â€¦05 | N/A (simulation) |

## 7. HÃ nh Ä‘á»™ng

| NÃºt | Káº¿t quáº£ | Quyá»n |
|-----|---------|-------|
| **Cháº¡y mÃ´ phá»ng** | TÃ­nh láº¡i KPI | CFO |
| **LÆ°u thÃ nh káº¿ hoáº¡ch** | KhÃ³a ká»‹ch báº£n chá»‰ tiÃªu | CFO |
| **So sÃ¡nh ká»‹ch báº£n** | Tab CÆ¡ sá»Ÿ / MÃ´ phá»ng / ÄÃ£ lÆ°u | CFO |

## 8. Quy táº¯c & validation

1. Slider giá»›i háº¡n Â±30 ngÃ y DSO/DPO so baseline.
2. WACC mÃ´ phá»ng phá»¥ thuá»™c tá»· lá»‡ vay + SET-CFO-01.
3. Gá»£i Ã½ chiáº¿n lÆ°á»£c rule-based tiáº¿ng Viá»‡t.

## 9. API / dá»¯ liá»‡u

| Method | Resource |
|--------|----------|
| POST | `/cfo/command/simulate` |
| POST | `/cfo/command/save-plan` |
| GET | `/cfo/command/plans` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| Thiáº¿u baseline DSO/DPO | *"ChÆ°a cÃ³ DSO/DPO â€” náº¡p AR/AP."* |
| ChÆ°a WACC | *"Cáº§n tham sá»‘ WACC."* |

## 11. UAT tá»‘i thiá»ƒu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-CFO04-01 | Baseline Ä‘á»§ | Cháº¡y mÃ´ phá»ng | ROE/WACC/FCFE cáº­p nháº­t |
| UAT-CFO04-02 | TÄƒng DPO +5 | Cháº¡y | Gá»£i Ã½ giáº£m thiáº¿u há»¥t CF |
| UAT-CFO04-03 | LÆ°u káº¿ hoáº¡ch | Reload | Tab ÄÃ£ lÆ°u cÃ³ báº£n ghi |

## 12. Cáº§n bá»• sung? (review)

| # | Thiáº¿u | Má»©c | Äá» xuáº¥t |
|---|-------|:---:|---------|
| 1 | Entity persistence list káº¿ hoáº¡ch | P1 | P1-3 gap |
| 2 | Subset UX Phase5 (khÃ´ng expose full 55 CT) | P0 | Wizard 3â€“5 scenario presets |

**ÄÃ£ chá»‘t táº­n dá»¥ng:** tab APV/CS `#456â€“495` trÃªn CFO-04 (khÃ´ng Ä‘á»ƒ Phase 5 chá»‰ trong FORM).

## 13. LiÃªn káº¿t

- Parent: [05-phan-he-phan-tich-cfo.md](..\..\..\..\archive\fn-sceen\financial-screens\05-phan-he-phan-tich-cfo.md)
- APAR: [MAIN-APAR-01.md](../MAIN-APAR-01/)
- CF-02: [MAIN-CF-02.md](../MAIN-CF-02/)
