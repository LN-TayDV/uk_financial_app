# APA-001 â€” PhÃ¢n tÃ­ch Pháº£i thu & Tuá»•i ná»£

| | |
|--|--|
| **Loáº¡i** | Main |
| **PhÃ¢n há»‡** | APAR |
| **Parent** | [03-phan-he-cong-no.md](..\..\..\..\archive\fn-sceen\financial-screens\03-phan-he-cong-no.md) |
| **Menu** | CÃ´ng ná»£ â†’ Pháº£i thu & tuá»•i ná»£ |
| **Persona chÃ­nh** | CFO, KTT, GD |
| **Priority MVP** | P0 |
| **Äá»™ chÃ­n** | A |

---

## 1. Má»¥c Ä‘Ã­ch (1â€“2 cÃ¢u)

PhÃ¢n tÃ­ch WC pháº£i thu: aging snapshot theo **5 bucket chuáº©n** (days past due), DSO 24 thÃ¡ng báº£ng+line â€” insight quyáº¿t Ä‘á»‹nh, khÃ´ng nháº¯c ná»£ ops.

## 2. User story

> LÃ  **CFO**, tÃ´i muá»‘n **xem tuá»•i ná»£ theo bucket chuáº©n vÃ  xu hÆ°á»›ng DSO 24 thÃ¡ng**, Ä‘á»ƒ **Ä‘Ã¡nh giÃ¡ cháº¥t lÆ°á»£ng thu vÃ  rá»§i ro tÃ­n dá»¥ng KH**.

## 3. Äiá»u kiá»‡n vÃ o / Deep-link

| Tá»« | Äiá»u kiá»‡n | Äáº¿n tiáº¿p |
|----|-----------|----------|
| HOME PT quÃ¡ háº¡n | Click | APAR-01 (lá»c PD*) |
| TS Hub | metric DSO | APAR-01 RANGE |
| Deep-link | `?asOf=` / `?bucket=` | Snapshot + filter |

## 4. Bá»‘ cá»¥c (wire)

```
â”Œâ”€ asOf: [30/06/2026]  Mode: RANGE 24M  Dáº£i DSO: [24 thÃ¡ng â–¼] â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ KPI: Tá»•ng PT | Tá»· lá»‡ quÃ¡ háº¡n | DSO #17 | Stack 5 bucket %                        â”‚
â”‚ Chip bucket: [All] [Trong háº¡n] [1â€“30] [31â€“60] [61â€“90] [>90]                       â”‚
â”œâ”€ Grid aging: KH | HÄ | NgÃ y PH | Háº¡n | CÃ²n ná»£ | dpd | Bucket | % HM â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”œâ”€ Báº¢NG DSO 24M: ThÃ¡ng | DSO | Î” | YoY | CERT â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”œâ”€ CHART: Stacked 5-bucket aging + Line ar.dso 24M â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â””â”€ [Lá»c quÃ¡ háº¡n] [Xuáº¥t Excel] [? DSO] [Má»Ÿ DATA-04] [â†’ CF-02 thu] â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

## 5. TrÆ°á»ng & control

| MÃ£ | NhÃ£n VN | Kiá»ƒu | BB | Nguá»“n / Ghi chÃº |
|----|---------|------|:--:|-----------------|
| `asOf` | NgÃ y snapshot | Date | âœ“ | |
| `TongPhaiThu` | Tá»•ng pháº£i thu | Tiá»n | | Î£ cÃ²n ná»£ |
| `TyLeNoXau` | Tá»· lá»‡ quÃ¡ háº¡n | % | | Î£ PD* / Tá»•ng |
| `DSO` | Ká»³ thu tiá»n BQ | NgÃ y | | `#17` |
| `CCC` | Chu ká»³ tiá»n máº·t | NgÃ y | | `#97` strip (DSO+DIOâˆ’DPO) |
| `TuKy` / `DenKy` | Dáº£i DSO | Period | âœ“ | 24M |
| `AnalysisMode` | Mode | Enum | âœ“ | RANGE |
| `days_past_due` | QuÃ¡ háº¡n (ngÃ y) | Sá»‘ | | max(0, asOfâˆ’Háº¡n); NULL náº¿u Trong háº¡n â†’ hiá»ƒn thá»‹ "â€”" |
| `bucket_id` | Bucket | Enum | | CURRENT / PD1_30 / PD31_60 / PD61_90 / PD90P |
| `PhanTramHanMuc` | % háº¡n má»©c | % | | SET-APAR-01 |

### 5.1 Bucket aging chuáº©n (SSOT â€” Ä‘Ã³ng G3)

| `bucket_id` | NhÃ£n VN | `days_past_due` |
|-------------|---------|-----------------|
| `CURRENT` | Trong háº¡n | â‰¤ 0 |
| `PD1_30` | QuÃ¡ háº¡n 1â€“30 ngÃ y | 1â€“30 |
| `PD31_60` | QuÃ¡ háº¡n 31â€“60 ngÃ y | 31â€“60 |
| `PD61_90` | QuÃ¡ háº¡n 61â€“90 ngÃ y | 61â€“90 |
| `PD90P` | QuÃ¡ háº¡n >90 ngÃ y | > 90 |

## 6. Table Â· Chart Â· Äa ká»³

| | GiÃ¡ trá»‹ |
|--|---------|
| AnalysisMode máº·c Ä‘á»‹nh | RANGE 24M |
| Grain Â· Horizon | M Â· 24M |
| Báº£ng | Aging snapshot + DSO 24M |
| Chart | Stacked **5 bucket** + line `ar.dso` |
| series_id | `apar.dso` Â· snapshot `ar.aging_snapshot` |
| TC-01â€¦05 | CÃ³ trÃªn DSO báº£ng |

## 7. HÃ nh Ä‘á»™ng

| NÃºt | Káº¿t quáº£ | Quyá»n |
|-----|---------|-------|
| **Xuáº¥t Excel** | Aging + cá»™t bucket | CFO, KTT |
| **Lá»c quÃ¡ háº¡n** | Chip = 4 bucket PD* | CFO |
| **Chip bucket** | Filter 1 bucket | CFO |
| **Má»Ÿ nguá»“n dá»¯ liá»‡u** | DATA-04 AR | KTT |
| **? DSO** | UI-EXPLAIN `#17` | Xem |
| **â†’ CF-02** | Feed thu (deep-link) | CFO |

## 8. Quy táº¯c & validation

1. `dpd = asOf âˆ’ HanThanhToan` (ngÃ y dÆ°Æ¡ng lá»‹ch); map bucket theo Â§5.1.
2. Î£ 5 bucket = `TongPhaiThu` (Â±1â‚«).
3. VÆ°á»£t háº¡n má»©c SET-APAR-01 (â‰¥ `CanhBaoDatPhanTram`) â†’ hÃ ng Ä‘á».
4. DSO tooltip `#17`.
5. **ÄÃ£ bá»:** gá»­i nháº¯c ná»£, ghi nháº­n thu KT.
6. Cutoffs bucket **cá»‘ Ä‘á»‹nh MVP** (khÃ´ng cáº¥u hÃ¬nh UI).

## 9. API / dá»¯ liá»‡u

| Method | Resource |
|--------|----------|
| GET | `/apar/ar/aging?asOf=&bucket=` â†’ `{ rows[], buckets: { CURRENT, PD1_30, â€¦ amounts } }` |
| GET | `/analytics/series?series_id=apar.dso&from=&to=` |
| GET | `/analytics/matrix?metrics=DSO&grain=M&...` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| ChÆ°a AR | *"ChÆ°a náº¡p pháº£i thu má»Ÿ. [Nguá»“n dá»¯ liá»‡u]"* |
| Stale snapshot | Badge *Stale* |
| Î£ lá»‡ch | *"Tá»•ng bucket khÃ´ng khá»›p tá»•ng pháº£i thu â€” kiá»ƒm tra import."* |

## 11. UAT tá»‘i thiá»ƒu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-APAR01-01 | AR open + 24M history | Má»Ÿ | Aging 5 bucket + DSO báº£ng/chart |
| UAT-APAR01-02 | KH vÆ°á»£t HM | Grid | Ã” Ä‘á» |
| UAT-APAR01-03 | ? DSO | Explain | `#17` lineage |
| UAT-APAR01-04 | Î£ bucket | Validate | Khá»›p tá»•ng Â±1â‚« |
| UAT-APAR01-05 | HÄ dpd=45 | Map | Badge `31â€“60` |
| UAT-APAR01-06 | Chip `>90` | Lá»c | Chá»‰ dÃ²ng PD90P |

## 12. Cáº§n bá»• sung? (review)

| # | Thiáº¿u | Má»©c | Äá» xuáº¥t |
|---|-------|:---:|---------|
| 1 | Peer IND trÃªn chart | P1 | SET-IND P1 |
| 2 | Äá»•i cutoffs bucket theo ngÃ nh | Out | P2 â€” giá»¯ chuáº©n cá»‘ Ä‘á»‹nh MVP |

**ÄÃ£ Ä‘Ã³ng:** G3 bucket aging chuáº©n (5 bucket days past due).

## 13. LiÃªn káº¿t

- Parent: [03-phan-he-cong-no.md](..\..\..\..\archive\fn-sceen\financial-screens\03-phan-he-cong-no.md)
- DATA-04: [MAIN-DATA-04](../MAIN-DATA-04/)
- SET-APAR-01: [SET-APAR-01](../SET-APAR-01/)
