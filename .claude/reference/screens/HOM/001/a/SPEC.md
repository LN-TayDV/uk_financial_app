# HOM-001 â€” Trung tÃ¢m Ra quyáº¿t Ä‘á»‹nh TÃ i chÃ­nh

| | |
|--|--|
| **Loáº¡i** | Main |
| **PhÃ¢n há»‡** | HOME |
| **Parent** | [00-home.md](..\..\..\..\archive\fn-sceen\financial-screens\00-home.md) |
| **Menu** | Máº·c Ä‘á»‹nh sau Ä‘Äƒng nháº­p |
| **Persona chÃ­nh** | CFO, GD, KTT (xem) |
| **Priority MVP** | P0 |
| **Äá»™ chÃ­n** | A |

---

## 1. Má»¥c Ä‘Ã­ch (1â€“2 cÃ¢u)

Hub insight sau Ä‘Äƒng nháº­p â€” **má»™t CTA quyáº¿t Ä‘á»‹nh chÃ­nh**, KPI cÃ³ ngÆ°á»¡ng mÃ u, cáº£nh bÃ¡o (gá»“m thiáº¿u há»¥t CF Ä‘Ã£ khÃ³a); **khÃ´ng** pháº£i inbox viá»‡c káº¿ toÃ¡n.

## 2. User story

> LÃ  **CFO**, tÃ´i muá»‘n **tháº¥y ngay viá»‡c cáº§n lÃ m hÃ´m nay + sá»©c khá»e ká»³ + cáº£nh bÃ¡o dÃ²ng tiá»n Ä‘Ã£ khÃ³a**, Ä‘á»ƒ **Æ°u tiÃªn hÃ nh Ä‘á»™ng mÃ  khÃ´ng má»Ÿ tá»«ng phÃ¢n há»‡**.

## 3. Äiá»u kiá»‡n vÃ o / Deep-link

| Tá»« | Äiá»u kiá»‡n | Äáº¿n tiáº¿p |
|----|-----------|----------|
| ÄÄƒng nháº­p | CÃ³ quyá»n Xem HOME | HOM-001 |
| Báº¥t ká»³ mÃ n | Logo / Trang chá»§ | HOM-001 |
| **CTA chÃ­nh** | Theo `PrimaryDecision.href` | CF-02 / CFO-02 / DATAâ€¦ |
| Click KPI Tiá»n máº·t | â€” | MAIN-CF-01 |
| Click PT quÃ¡ háº¡n | â€” | MAIN-APAR-01 |
| Click AP 7 ngÃ y | â€” | MAIN-APAR-02 |
| Click Current | â€” | MAIN-CFO-01 |
| Click CCC | Thiáº¿u DIO | MAIN-DATA-01 (náº¡p nguá»“n); khi cÃ³ DIO â†’ MAIN-APAR-01 |
| Click Covenant headroom | â€” | MAIN-CFO-02 |
| Alert thiáº¿u há»¥t CF | Scenario **ÄÃ£ khÃ³a** | MAIN-CF-02 |
| Cáº£nh bÃ¡o stale | Banner vÃ ng | MAIN-DATA-01 |
| Cáº£nh bÃ¡o lá»— ká»³ dáº£i | â€” | MAIN-DATA-06 |

## 4. Bá»‘ cá»¥c (wire)

```
â”Œ Header: Logo + TÃªn DN + Ká»³ + CERT + user â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”œ â˜… CTA QUYáº¾T Äá»ŠNH (E1) â€” 1 nÃºt lá»›n + 1 dÃ²ng lÃ½ do â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚   VD: [Xá»­ lÃ½ thiáº¿u há»¥t tiá»n W34 â†’]  â€œCháº¡m ngÆ°á»¡ng 25/08 â€” thiáº¿u 2,3 tá»· (CF Ä‘Ã£ khÃ³a)â€â”‚
â”œ Banner vÃ ng (stale / gap) náº¿u cÃ³ â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”œ KPI (mÃ u OK/WARN/DANGER theo Â§8.2): Tiá»n | PT QH | AP 7N | Current | CCC | Headroom â”¤
â”œ Báº¢NG mini 12M â”€â”€â”¬â”€ Cáº£nh bÃ¡o quyáº¿t Ä‘á»‹nh (Æ°u tiÃªn: CF thiáº¿u há»¥t â†’ covenant â†’ data) â”€â”¤
â”œ CHART â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤ â€¢ âš  Thiáº¿u há»¥t CF Â· 25/08 Â· âˆ’2,3 tá»·     [â†’ CF-02]   (E2)        â”‚
â”‚                 â”‚ â€¢ Covenant ICR headroom 18%            [â†’ CFO-02]               â”‚
â”‚                 â”‚ â€¢ Stale NH / Lá»— ká»³                     [â†’ DATA]                 â”‚
â”œ Lá»‘i táº¯t phá»¥ (khÃ´ng cáº¡nh tranh CTA): CFO Â· TS Â· FORM Â· APAR Â· DATA Â· GOV â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

## 5. TrÆ°á»ng & control

| MÃ£ | NhÃ£n VN | Kiá»ƒu | BB | Nguá»“n / Ghi chÃº |
|----|---------|------|:--:|-----------------|
| `PrimaryDecision` | CTA quyáº¿t Ä‘á»‹nh chÃ­nh | Object | | E1 â€” xem Â§8.1 |
| `PrimaryDecision.label` | NhÃ£n nÃºt | Text | | VD *Xá»­ lÃ½ thiáº¿u há»¥t tiá»n* |
| `PrimaryDecision.reason` | LÃ½ do 1 dÃ²ng | Text | | |
| `PrimaryDecision.href` | Deep-link | URL | | CF-02 / CFO-02 / DATA-01â€¦ |
| `PrimaryDecision.severity` | Má»©c | enum | | `critical` \| `high` \| `info` |
| `TienMatKhaDung` | Tiá»n máº·t kháº£ dá»¥ng | Tiá»n + spark + tone | | CF-01 |
| `PhaiThuQuaHan` | Pháº£i thu quÃ¡ háº¡n | Tiá»n + spark + tone | | APAR-01 |
| `PhaiTraTuanNay` | Pháº£i tráº£ 7 ngÃ y | Tiá»n + spark + tone | | APAR-02 |
| `HeSoThanhToan` | Current #11 | Sá»‘ + tone | | BCTC |
| `CCC` | CCC #97 | NgÃ y + tone | | |
| `CovenantHeadroom` | Headroom min % | % + tone | | SET-CFO-02 |
| `CfLiquidityAlert` | Cáº£nh bÃ¡o thiáº¿u há»¥t CF | Object \| null | | E2 â€” chá»‰ scenario **ÄÃ£ khÃ³a** |
| `CfLiquidityAlert.firstBreachDate` | NgÃ y cháº¡m ngÆ°á»¡ng | Date | | |
| `CfLiquidityAlert.maxShortfall` | Thiáº¿u tá»‘i Ä‘a | Tiá»n | | |
| `CfLiquidityAlert.scenarioVersionId` | PhiÃªn báº£n khÃ³a | Id | | CF-02 |
| `CfLiquidityAlert.feedFromApAr` | Badge feed | Bool | | true náº¿u thu/chi tá»« APAR |
| `CanhBaoCovenant` | Sá»‘ covenant cáº£nh bÃ¡o | Sá»‘ | | |
| `TrangThaiDuLieu` | Tráº¡ng thÃ¡i dá»¯ liá»‡u | Badge | | DATA-01 |
| `KyPhanTich` | Ká»³ phÃ¢n tÃ­ch | Label | âœ“ | SET-SYS-05 |
| `CertificationBadge` | ÄÃ£ chá»‘t / NhÃ¡p | Badge | | GOV-01 |
| `BangMini12M` / `ChartKPI` | Báº£ng / chart | | | 12â€“24M |

## 6. Table Â· Chart Â· Äa ká»³

| | GiÃ¡ trá»‹ |
|--|---------|
| AnalysisMode máº·c Ä‘á»‹nh | RANGE 12M |
| Grain Â· Horizon | M Â· 12â€“24 thÃ¡ng |
| Báº£ng | Ká»³ \| ROE \| DSO \| CCC \| Tiá»n |
| series_id | `home.roe`, `home.dso`, `home.ccc`, `home.cash` |
| TC-01â€¦05 | CÃ³ |

## 7. HÃ nh Ä‘á»™ng

| NÃºt | Káº¿t quáº£ | Quyá»n |
|-----|---------|-------|
| **CTA chÃ­nh** (`PrimaryDecision`) | Navigate 1 Ä‘Ã­ch | CFO, GD, KTT |
| **LÃ m má»›i** | Reload KPI + alert | Xem HOME |
| Lá»‘i táº¯t phá»¥ | CFO / TS / FORM / CF / APAR / DATA / GOV | Theo quyá»n |
| **?** trÃªn KPI | UI-EXPLAIN | Xem |

## 8. Quy táº¯c & validation

### 8.1 Chá»n CTA chÃ­nh (E1) â€” Ä‘Ãºng 1 nÃºt

Æ¯u tiÃªn **cao â†’ tháº¥p**; láº¥y **háº¡ng Ä‘áº§u tiÃªn cÃ³ tháº­t**:

| # | Äiá»u kiá»‡n | CTA label (máº·c Ä‘á»‹nh) | href |
|---|-----------|----------------------|------|
| 1 | `CfLiquidityAlert` â‰  null | Xá»­ lÃ½ thiáº¿u há»¥t tiá»n | MAIN-CF-02 |
| 2 | Covenant headroom â‰¤ WARN | Kiá»ƒm tra covenant | MAIN-CFO-02 |
| 3 | Pack DATA thiáº¿u / lá»—i | Náº¡p / sá»­a nguá»“n | MAIN-DATA-01 |
| 4 | Ká»³ NhÃ¡p, pack Äá»§ | Chá»‘t sá»‘ ká»³ | MAIN-GOV-01 |
| 5 | Fallback | Xem phÃ¢n tÃ­ch Dupont | MAIN-CFO-01 |

KhÃ´ng hiá»ƒn thá»‹ â‰¥2 nÃºt primary cáº¡nh nhau.

### 8.2 NgÆ°á»¡ng mÃ u KPI (E1) â€” OK / WARN / DANGER

| KPI | OK (xanh) | WARN (vÃ ng) | DANGER (Ä‘á») | Nguá»“n ngÆ°á»¡ng |
|-----|-----------|-------------|-------------|--------------|
| Tiá»n máº·t | â‰¥ ngÆ°á»¡ng an toÃ n CF | &lt; ngÆ°á»¡ng Â· â‰¥ 80% ngÆ°á»¡ng | &lt; 80% ngÆ°á»¡ng | SET-CF-02 |
| PT quÃ¡ háº¡n | = 0 hoáº·c â‰¤ má»¥c tiÃªu DSO pack | &gt; 0 vÃ  â‰¤ 2Ã— má»¥c tiÃªu | &gt; 2Ã— hoáº·c tÄƒng &gt;10% MoM | SET-APAR |
| AP 7 ngÃ y | Trong ngÃ¢n sÃ¡ch chi tuáº§n | 80â€“100% ngÃ¢n sÃ¡ch | VÆ°á»£t ngÃ¢n sÃ¡ch / trÃ¹ng CF breach | SET-CF-02 |
| Current #11 | â‰¥ 1,5 | 1,0 â€“ &lt;1,5 | &lt; 1,0 | SET-CFO-01 (cÃ³ thá»ƒ override) |
| CCC #97 | â‰¤ má»¥c tiÃªu (VD 60N) | â‰¤ má»¥c tiÃªu +15N | &gt; má»¥c tiÃªu +15N | SET-APAR / ngÃ nh |
| Covenant headroom | &gt; 25% | 10â€“25% | â‰¤ 10% hoáº·c vi pháº¡m | SET-CFO-02 |

Tone = class CSS `kpi-ok` \| `kpi-warn` \| `kpi-danger` trÃªn card.

### 8.3 Alert CF â†’ HOME (E2)

1. Chá»‰ phÃ¡t khi scenario CF-02 **`LockStatus = ÄÃ£ khÃ³a`**.
2. Copy: *"Dá»± kiáº¿n cháº¡m ngÆ°á»¡ng {date} â€” thiáº¿u {amount} (ká»‹ch báº£n {name} v{n} Ä‘Ã£ khÃ³a)"*.
3. LuÃ´n Ä‘á»©ng **Ä‘áº§u** danh sÃ¡ch cáº£nh bÃ¡o quyáº¿t Ä‘á»‹nh.
4. Badge *Feed APAR* náº¿u `feedFromApAr=true`.
5. NhÃ¡p / chÆ°a khÃ³a â†’ **khÃ´ng** hiá»‡n trÃªn HOME (trÃ¡nh nhiá»…u).

### 8.4 KhÃ¡c

1. Click KPI â†’ mÃ n insight (khÃ´ng sá»• KT).
2. BCTC/NH stale â†’ banner vÃ ng header.
3. Má»—i KPI cÃ³ **?**.

## 9. API / dá»¯ liá»‡u

| Method | Resource |
|--------|----------|
| GET | `/home/dashboard?periodId=&grain=M&horizon=12` |
| GET | `/home/primary-decision?periodId=` |
| GET | `/cf/forecast/home-alert?periodId=` â†’ `CfLiquidityAlert` \| null |
| GET | `/analytics/series?series_id=home.*&from=&to=` |
| GET | `/data/readiness/summary?periodId=` |
| GET | `/governance/certification/status?periodId=` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| ChÆ°a náº¡p BCTC | *"ChÆ°a cÃ³ dá»¯ liá»‡u BCTC ká»³ nÃ y. [Náº¡p dá»¯ liá»‡u]"* â€” CTA â†’ DATA |
| Stale NH | Banner vÃ ng + CTA cÃ³ thá»ƒ = DATA |
| Lá»— ká»³ trÃªn dáº£i | *"Dáº£i cÃ³ lá»— dá»¯ liá»‡u â€” [Náº¡p lá»‹ch sá»­]"* |
| KhÃ´ng thiáº¿u há»¥t CF | áº¨n `CfLiquidityAlert`; CTA theo Â§8.1 #2â€¦ |
| KhÃ´ng covenant | áº¨n widget headroom |

## 11. UAT tá»‘i thiá»ƒu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-HOME-01 | Pack Ä‘á»§ | Má»Ÿ HOME | KPI + báº£ng + chart |
| UAT-HOME-02 | NH stale | Má»Ÿ HOME | Banner vÃ ng |
| UAT-HOME-03 | Click Tiá»n máº·t | Navigate | CF-01 |
| UAT-HOME-04 | CERT | Badge ÄÃ£ chá»‘t | |
| UAT-HOME-05 | CF khÃ³a + breach | Má»Ÿ HOME | CTA = thiáº¿u há»¥t; alert #1 = CF |
| UAT-HOME-06 | CF chá»‰ nhÃ¡p breach | Má»Ÿ HOME | **KhÃ´ng** alert CF; CTA â‰  thiáº¿u há»¥t |
| UAT-HOME-07 | Current 1,2 | Má»Ÿ HOME | Card `kpi-warn` |
| UAT-HOME-08 | Headroom 8% | Má»Ÿ HOME | Card `kpi-danger`; náº¿u khÃ´ng CF â†’ CTA covenant |

## 12. Cáº§n bá»• sung? (review)

| # | Thiáº¿u | Má»©c | Äá» xuáº¥t |
|---|-------|:---:|---------|
| 1 | Override ngÆ°á»¡ng per org UI | P2 | SET-CFO-01 panel |

**ÄÃ£ Ä‘Ã³ng E1+E2:** CTA 1 nÃºt Â· ngÆ°á»¡ng mÃ u Â· CF locked â†’ HOME.

## 13. LiÃªn káº¿t

- Parent: [00-home.md](..\..\..\..\archive\fn-sceen\financial-screens\00-home.md)
- CF-02: [MAIN-CF-02/SPEC.md](../MAIN-CF-02/SPEC.md)
- GOV / Explain: [08-â€¦](..\..\..\..\archive\fn-sceen\financial-screens\08-quan-tri-so-lieu-va-giai-thich.md)
- Gap: [_GAP-REVIEW](../_GAP-REVIEW.md)
