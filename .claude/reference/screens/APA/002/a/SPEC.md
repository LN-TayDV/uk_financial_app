# APA-002 â€” PhÃ¢n tÃ­ch Pháº£i tráº£ & Lá»‹ch Ä‘áº¿n háº¡n

| | |
|--|--|
| **Loáº¡i** | Main |
| **PhÃ¢n há»‡** | APAR |
| **Parent** | [03-phan-he-cong-no.md](..\..\..\..\archive\fn-sceen\financial-screens\03-phan-he-cong-no.md) |
| **Menu** | CÃ´ng ná»£ â†’ Pháº£i tráº£ & lá»‹ch Ä‘áº¿n háº¡n |
| **Persona chÃ­nh** | CFO, KTT, GD |
| **Priority MVP** | P0 |
| **Äá»™ chÃ­n** | A |

---

## 1. Má»¥c Ä‘Ã­ch (1â€“2 cÃ¢u)

Insight pháº£i tráº£: lá»‹ch Ä‘áº¿n háº¡n tuáº§n, DPO 24M, AP aging **5 bucket chuáº©n**, tiáº¿t kiá»‡m CK sá»›m mÃ´ phá»ng â€” feed CF-02 chi, khÃ´ng lá»‡nh chi.

## 2. User story

> LÃ  **CFO**, tÃ´i muá»‘n **xem AP Ä‘áº¿n háº¡n 7 ngÃ y, cáº¥u ná»£ AP theo bucket, vÃ  DPO theo thÃ¡ng**, Ä‘á»ƒ **lÃªn káº¿ hoáº¡ch thanh toÃ¡n vÃ  tá»‘i Æ°u dÃ²ng tiá»n**.

## 3. Äiá»u kiá»‡n vÃ o / Deep-link

| Tá»« | Äiá»u kiá»‡n | Äáº¿n tiáº¿p |
|----|-----------|----------|
| HOME AP 7N | Click | APAR-02 lá»c tuáº§n |
| CF-02 | Chi dá»± kiáº¿n | APAR-02 |
| Deep-link | `?week=` / `?bucket=` | Lá»‹ch tuáº§n / aging filter |

## 4. Bá»‘ cá»¥c (wire)

```
â”Œâ”€ asOf: [30/06/2026]  Mode: RANGE 24M â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ KPI: Tá»•ng AP | DPO #19 | Tiáº¿t kiá»‡m CK sá»›m | Äáº¿n háº¡n 7 ngÃ y                       â”‚
â”‚ Chip aging AP: [All] [Trong háº¡n] [1â€“30] [31â€“60] [61â€“90] [>90]                     â”‚
â”œâ”€ Danh sÃ¡ch NCC / lá»‹ch tuáº§n (snapshot) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”œâ”€ Báº¢NG DPO 24M: ThÃ¡ng | DPO | Î” | YoY | CERT â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”œâ”€ CHART: Line ap.dpo + stacked AP aging 5 bucket â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â””â”€ [Xuáº¥t lá»‹ch TT] [ÄÆ°a vÃ o giáº£ Ä‘á»‹nh CF-02] [? DPO] [Má»Ÿ DATA] â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

## 5. TrÆ°á»ng & control

| MÃ£ | NhÃ£n VN | Kiá»ƒu | BB | Nguá»“n / Ghi chÃº |
|----|---------|------|:--:|-----------------|
| `TongPhaiTra` | Tá»•ng pháº£i tráº£ | Tiá»n | | |
| `DPO` | Ká»³ tráº£ ná»£ BQ | NgÃ y | | `#19` |
| `TietKiemCKSom` | Tiáº¿t kiá»‡m CK sá»›m | Tiá»n | | MÃ´ phá»ng SET-APAR |
| `LichTuan` | Lá»‹ch tuáº§n | Grid | | Feed CF-02 |
| `TuKy` / `DenKy` | Dáº£i DPO | Period | âœ“ | 24M |
| `days_past_due` | QuÃ¡ háº¡n (ngÃ y) | Sá»‘ | | Giá»‘ng APAR-01 |
| `bucket_id` | Bucket AP | Enum | | CÃ¹ng SSOT Â§ G3 / APAR-01 Â§5.1 |
| NCC grid | Äá»‘i tÃ¡c, HÄ, háº¡nâ€¦ | Grid | | DATA-04 AP |

### 5.1 Bucket (Ä‘á»“ng bá»™ APAR-01)

CÃ¹ng báº£ng `CURRENT` Â· `PD1_30` Â· `PD31_60` Â· `PD61_90` Â· `PD90P` â€” xem parent [03 Â§ Bucket](..\..\..\..\archive\fn-sceen\financial-screens\03-phan-he-cong-no.md).

## 6. Table Â· Chart Â· Äa ká»³

| | GiÃ¡ trá»‹ |
|--|---------|
| AnalysisMode máº·c Ä‘á»‹nh | RANGE 24M |
| Grain Â· Horizon | M Â· 24M |
| Báº£ng | Lá»‹ch tuáº§n + DPO 24M |
| Chart | Line `ap.dso` + stacked **5-bucket** aging |
| series_id | `apar.dpo` Â· `ap.aging_snapshot` |
| TC-01â€¦05 | CÃ³ |

## 7. HÃ nh Ä‘á»™ng

| NÃºt | Káº¿t quáº£ | Quyá»n |
|-----|---------|-------|
| **Xuáº¥t lá»‹ch thanh toÃ¡n** | Excel/PDF | CFO |
| **ÄÆ°a vÃ o giáº£ Ä‘á»‹nh CF-02** | Deep-link / flag feed | CFO |
| **Chip bucket** | Lá»c aging AP | CFO |
| **? DPO** | UI-EXPLAIN | Xem |
| **Má»Ÿ DATA** | DATA-04 AP | KTT |

## 8. Quy táº¯c & validation

1. KhÃ´ng táº¡o lá»‡nh chi / Ä‘á» xuáº¥t EXP.
2. Tiáº¿t kiá»‡m CK = mÃ´ phá»ng náº¿u tráº£ trÆ°á»›c (SET-APAR-01 %).
3. Mode RANGE 24M; snapshot lá»‹ch tuáº§n asOf.
4. Aging AP: cÃ¹ng cÃ´ng thá»©c dpd + 5 bucket nhÆ° APAR-01; Î£ = `TongPhaiTra` (Â±1â‚«).

## 9. API / dá»¯ liá»‡u

| Method | Resource |
|--------|----------|
| GET | `/apar/ap/schedule?asOf=&week=` |
| GET | `/apar/ap/aging?asOf=&bucket=` |
| GET | `/analytics/series?series_id=apar.dpo&...` |
| POST | `/apar/ap/feed-cf-forecast` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| ChÆ°a AP | *"ChÆ°a náº¡p pháº£i tráº£ má»Ÿ."* |
| Tuáº§n khÃ´ng cÃ³ HÄ | *"KhÃ´ng cÃ³ khoáº£n Ä‘áº¿n háº¡n tuáº§n nÃ y."* |

## 11. UAT tá»‘i thiá»ƒu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-APAR02-01 | AP + 24M | Má»Ÿ | DPO báº£ng + chart 5 bucket |
| UAT-APAR02-02 | ÄÆ°a vÃ o CF-02 | Báº¥m | CF-02 chi cÃ³ AP |
| UAT-APAR02-03 | CK sá»›m 2% | Hiá»ƒn thá»‹ | Tiáº¿t kiá»‡m mÃ´ phá»ng |
| UAT-APAR02-04 | Xuáº¥t lá»‹ch | PDF | CÃ³ NCC + háº¡n |
| UAT-APAR02-05 | Î£ AP aging | Validate | = Tá»•ng AP Â±1â‚« |

## 12. Cáº§n bá»• sung? (review)

| # | Thiáº¿u | Má»©c | Äá» xuáº¥t |
|---|-------|:---:|---------|
| 1 | UX confirm *ÄÆ°a vÃ o CF-02* | P1 | P1-6 gap |

**ÄÃ£ Ä‘Ã³ng:** G3 bucket aging AP (Ä‘á»“ng bá»™ AR).

## 13. LiÃªn káº¿t

- Parent: [03-phan-he-cong-no.md](..\..\..\..\archive\fn-sceen\financial-screens\03-phan-he-cong-no.md)
- CF-02: [MAIN-CF-02](../MAIN-CF-02/)
- APAR-01 buckets: [MAIN-APAR-01](../MAIN-APAR-01/)
