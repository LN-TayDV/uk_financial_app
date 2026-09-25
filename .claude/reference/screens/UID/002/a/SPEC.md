# UID-002 â€” Thanh ká»³ chung (component)

| | |
|--|--|
| **Loáº¡i** | Component |
| **PhÃ¢n há»‡** | TS / Shared |
| **Parent** | [00-quy-tac-bang-time-series-da-ky.md](..\..\..\..\archive\fn-sceen\financial-screens\00-quy-tac-bang-time-series-da-ky.md) |
| **Menu** | NhÃºng má»i mÃ n insight â€” khÃ´ng cÃ³ entry menu riÃªng |
| **Persona chÃ­nh** | CFO, KTT, GD |
| **Priority MVP** | P0 |
| **Äá»™ chÃ­n** | A |

---

## 1. Má»¥c Ä‘Ã­ch (1â€“2 cÃ¢u)

Má»™t control dÃ¹ng chung cho **Grain Â· Tá»« ká»³ Â· Äáº¿n ká»³ Â· AnalysisMode** (+ preset horizon) â€” báº£o Ä‘áº£m TC-01: Ä‘á»•i filter â†’ báº£ng + chart + KPI reload cÃ¹ng query.

## 2. User story

> LÃ  **CFO**, tÃ´i muá»‘n **Ä‘á»•i dáº£i ká»³ má»™t chá»— giá»‘ng nhau trÃªn má»i mÃ n**, Ä‘á»ƒ **so sÃ¡nh sá»‘ liá»‡u Ä‘a thÃ¡ng/nÄƒm mÃ  khÃ´ng há»c láº¡i UI tá»«ng mÃ n**.

## 3. Äiá»u kiá»‡n vÃ o / Deep-link

| Tá»« | Äiá»u kiá»‡n | Äáº¿n tiáº¿p |
|----|-----------|----------|
| Má»i mÃ n insight | Mount component | â€” |
| Deep-link | `?grain=&from=&to=&mode=` | Hydrate bar |
| HOME / TS Hub click | Truyá»n preset | Má»Ÿ mÃ n Ä‘Ã­ch vá»›i bar prefilled |

**MÃ n báº¯t buá»™c nhÃºng (MVP):** MAIN-TS-01/02/03, MAIN-CFO-01/02/04, MAIN-CF-01/02, MAIN-APAR-01/02, MAIN-GOV-01 (subset), HOME KPI drill.

**KhÃ´ng nhÃºng (hoáº·c variant `asOf`):** DATA import grids, Setting forms, UI-EXPLAIN drawer.

## 4. Bá»‘ cá»¥c (wire)

```
â”Œâ”€ UID-002 â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ Grain [Mâ–¼]  Tá»« ká»³ [2024-07] â†’ Äáº¿n ká»³ [2026-06]  Mode [RANGEâ–¼]                    â”‚
â”‚ Preset: [12M] [24M] [8Q] [5Y] [13W*]   [*] chá»‰ grain W/D trÃªn CF                â”‚
â”‚ [Ãp dá»¥ng]  Â· badge CERT filter (optional) Â· Scenario (optional CF/CFO)           â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

CSS mock: class `.period-bar` trong `_shared/app-ui.css`.

## 5. TrÆ°á»ng & control (API props)

| Prop | NhÃ£n VN | Kiá»ƒu | BB | Ghi chÃº |
|------|---------|------|:--:|---------|
| `grain` | Äá»™ phÃ¢n giáº£i | enum M/Q/Y/W/D | âœ“ | |
| `fromPeriodId` | Tá»« ká»³ | Period | âœ“* | *SINGLE: dÃ¹ng `anchorPeriodId` |
| `toPeriodId` | Äáº¿n ká»³ | Period | âœ“* | |
| `analysisMode` | Cháº¿ Ä‘á»™ ká»³ | enum | âœ“ | SINGLE Â· COMPARE_2 Â· RANGE Â· YOY Â· TTM |
| `anchorPeriodId` | Ká»³ neo | Period | | SINGLE / COMPARE_2 ká»³ A |
| `comparePeriodId` | Ká»³ so | Period | | COMPARE_2 ká»³ B |
| `horizonPreset` | Preset | enum | | `12M` `24M` `36M` `8Q` `12Q` `5Y` `10Y` `13W` `26W` |
| `scenario` | Ká»‹ch báº£n | enum | | Actual / Baseâ€¦ â€” optional |
| `certOnly` | Chá»‰ CERT | bool | | Optional |
| `allowedGrains` | Giá»›i háº¡n | array | | MÃ n CF cho W/D; CFO máº·c Ä‘á»‹nh M/Q |
| `allowedModes` | Giá»›i háº¡n | array | | Snapshot mÃ n cÃ³ thá»ƒ chá»‰ SINGLE+asOf |

### 5.1 Preset â†’ dáº£i (SSOT)

| Preset | grain | fromâ†’to (vÃ­ dá»¥ asOf 2026-06) |
|--------|-------|------------------------------|
| 12M | M | 2025-07 â†’ 2026-06 |
| 24M | M | 2024-07 â†’ 2026-06 |
| 8Q | Q | 2024-Q3 â†’ 2026-Q2 |
| 5Y | Y | 2022 â†’ 2026 |
| 13W | W | 13 tuáº§n lÃ¹i tá»« tuáº§n hiá»‡n táº¡i |

Nguá»“n calendar: SET-TS-02 / SET-SYS-05 `analyticCalendar`.

## 6. Table Â· Chart Â· Äa ká»³

Component **khÃ´ng** váº½ báº£ng/chart; emit `PeriodQuery` cho mÃ n cha:

```json
{
  "grain": "M",
  "from": "2024-07",
  "to": "2026-06",
  "mode": "RANGE",
  "scenario": "Actual",
  "certOnly": true
}
```

MÃ n cha báº¯t buá»™c TC-01â€¦05 ([quy táº¯c Ä‘a ká»³](..\..\..\..\archive\fn-sceen\financial-screens\00-quy-tac-bang-time-series-da-ky.md)).

## 7. HÃ nh Ä‘á»™ng

| Control | Káº¿t quáº£ |
|---------|---------|
| Äá»•i Grain | Reset preset há»£p lá»‡; warn náº¿u from/to lá»‡ch grain |
| Chá»n Preset | Ghi from/to + grain |
| Äá»•i Mode | Hiá»‡n/áº©n comparePeriod; SINGLE hiá»‡n 1 ká»³ |
| **Ãp dá»¥ng** | Emit query (debounce 0 náº¿u click; auto-apply optional SET) |

## 8. Quy táº¯c & validation

1. `from â‰¤ to` cÃ¹ng grain; khÃ´ng nháº£y grain giá»¯a from/to.
2. Dáº£i khÃ´ng vÆ°á»£t `analyticCalendar` (SET) â€” clamp + toast.
3. Mode TTM â†’ grain pháº£i `M`.
4. Mode YOY â†’ cáº§n â‰¥ 1 nÄƒm lá»‹ch sá»­.
5. URL sync: Ä‘á»•i bar â†’ cáº­p nháº­t querystring (soft nav).
6. **KhÃ´ng** nhÃºng action mÃ n (Import, PDFâ€¦) vÃ o bar â€” chá»‰ ká»³ + mode.

## 9. API / dá»¯ liá»‡u

| Method | Resource |
|--------|----------|
| GET | `/analytics/calendar?orgId=` â€” spine há»£p lá»‡ |
| (client) | `PeriodQuery` â†’ `/analytics/series` Â· `/analytics/matrix` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| NgoÃ i spine | *"Ká»³ ngoÃ i lá»‹ch phÃ¢n tÃ­ch â€” Ä‘iá»u chá»‰nh dáº£i hoáº·c má»Ÿ SET-SYS-05."* |
| Thiáº¿u dá»¯ liá»‡u Ä‘oáº¡n | Banner mÃ n cha (khÃ´ng disable bar) |

## 11. UAT tá»‘i thiá»ƒu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-PERIOD-01 | MÃ n TS-01 | Chá»n preset 24M | from/to = 24 thÃ¡ng; báº£ng+chart cÃ¹ng dáº£i |
| UAT-PERIOD-02 | Mode COMPARE_2 | Chá»n 2 ká»³ | Báº£ng cÃ³ cá»™t A/B/Î” |
| UAT-PERIOD-03 | Deep-link `mode=RANGE&from=&to=` | Má»Ÿ | Bar hydrate Ä‘Ãºng |
| UAT-PERIOD-04 | Grain Y + preset 5Y | Ãp dá»¥ng | 5 cá»™t nÄƒm trÃªn mÃ n há»— trá»£ |

## 12. Cáº§n bá»• sung? (review)

| # | Thiáº¿u | Má»©c | Äá» xuáº¥t |
|---|-------|:---:|---------|
| 1 | Storybook / mÃ£ component Vue | Eng | Sau G1 Scope |
| 2 | Global period state cross-route | P1 | Session store |

**ÄÃ£ Ä‘Ã³ng:** G1 â€” Ä‘áº·c táº£ component + mock HTML.

## 13. LiÃªn káº¿t

- Quy táº¯c: [00-quy-tac-bangâ€¦](..\..\..\..\archive\fn-sceen\financial-screens\00-quy-tac-bang-time-series-da-ky.md)
- NguyÃªn táº¯c field: [00-nguyen-tac-chung Â§5](..\..\..\..\archive\fn-sceen\financial-screens\00-nguyen-tac-chung.md)
- SET: [SET-TS-02](../SET-TS-02/) Â· [SET-SYS-05](../SET-SYS-05/)
- Máº«u nhÃºng: [MAIN-TS-01](../MAIN-TS-01/)
