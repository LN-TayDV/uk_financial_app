# CAS-002 â€” Dá»± bÃ¡o DÃ²ng tiá»n

| | |
|--|--|
| **Loáº¡i** | Main |
| **PhÃ¢n há»‡** | CF |
| **Parent** | [01-phan-he-dong-tien.md](..\..\..\..\archive\fn-sceen\financial-screens\01-phan-he-dong-tien.md) |
| **Menu** | DÃ²ng tiá»n â†’ Dá»± bÃ¡o |
| **Persona chÃ­nh** | CFO, KTT |
| **Priority MVP** | P0 |
| **Äá»™ chÃ­n** | A |

---

## 1. Má»¥c Ä‘Ã­ch (1â€“2 cÃ¢u)

Dá»± phÃ³ng tiá»n vÃ o/ra 13 tuáº§n + Actual 12 thÃ¡ng; **khÃ³a phiÃªn báº£n** Ä‘á»ƒ HOME nháº­n Ä‘Ãºng má»™t cáº£nh bÃ¡o thiáº¿u há»¥t (E2).

## 2. User story

> LÃ  **CFO**, tÃ´i muá»‘n **cháº¡y dá»± bÃ¡o, khÃ³a phiÃªn báº£n vÃ  tháº¥y alert trÃªn HOME**, Ä‘á»ƒ **board vÃ  hub dÃ¹ng cÃ¹ng forecast Ä‘Ã£ khÃ³a**.

## 3. Äiá»u kiá»‡n vÃ o / Deep-link

| Tá»« | Äiá»u kiá»‡n | Äáº¿n tiáº¿p |
|----|-----------|----------|
| HOME CTA / alert E2 | Thiáº¿u há»¥t Ä‘Ã£ khÃ³a | CF-02 `?scenarioVersionId=` |
| HOME | Xem dá»± bÃ¡o tiá»n | CF-02 |
| APAR-02 | ÄÆ°a vÃ o giáº£ Ä‘á»‹nh | CF-02 feed AP |
| Deep-link | `?scenarioId=` | Load scenario |

## 4. Bá»‘ cá»¥c (wire)

```
â”Œâ”€ [Ká»³ â–¼] [Ká»‹ch báº£n â–¼] [Cháº¡y] [LÆ°u] [KhÃ³a â†’ Ä‘áº©y HOME] [Xuáº¥t] â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ âš  Cáº£nh bÃ¡o: Cháº¡m ngÆ°á»¡ng 25/08/2026 â€” thiáº¿u 2,3 tá»· â‚«                               â”‚
â”‚ ðŸ“¡ Feed APAR: thu AR schedule Â· chi AP 7N  [badge]     HOME: â— Ä‘ang phÃ¡t / â—‹ nhÃ¡p   â”‚
â”œâ”€ Chart closing + ngÆ°á»¡ng â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”œâ”€ TÃ³m táº¯t â”€â”€â”¬â”€ Báº£ng 13W â”€â”€â”¬â”€ Actual 12M â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”´â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”´â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

## 5. TrÆ°á»ng & control

| MÃ£ | NhÃ£n VN | Kiá»ƒu | BB | Nguá»“n / Ghi chÃº |
|----|---------|------|:--:|-----------------|
| `KyDuBao` | Ká»³ dá»± bÃ¡o | Dropdown | âœ“ | 30/90/180 ngÃ y |
| `KichBan` | Ká»‹ch báº£n | Dropdown | âœ“ | SET-CF-02 |
| `SoDuDauKy` | Sá»‘ dÆ° Ä‘áº§u ká»³ | Tiá»n | | CF-01 |
| `TongThuDuKien` / `TongChiDuKien` | Tá»•ng thu/chi DK | Tiá»n | | readonly |
| `SoDuCuoiKyDuKien` | Sá»‘ dÆ° cuá»‘i DK | Tiá»n | | |
| `NgayChamNguong` | NgÃ y cháº¡m ngÆ°á»¡ng | Date | | null náº¿u OK |
| `TienThieuHutToiDa` | Thiáº¿u há»¥t lá»›n nháº¥t | Tiá»n | | |
| `NguongAnToan` | NgÆ°á»¡ng an toÃ n | Tiá»n | | SET-CF-02 |
| `ScenarioRunId` | MÃ£ láº§n cháº¡y | Hidden | | GOV Â§4 |
| `Version` / `LockStatus` | PhiÃªn báº£n / KhÃ³a | Badge | | 08 Â§4 |
| `PublishToHome` | Äáº©y alert HOME | Flag | | true khi ÄÃ£ khÃ³a + cÃ³ breach |
| `FeedFromApAr` | DÃ¹ng lá»‹ch AR/AP | Badge | | E2 badge trÃªn HOME |
| `HomeAlertPayload` | Payload E2 | Object | | Xem Â§8.2 |

## 6. Table Â· Chart Â· Äa ká»³

| | GiÃ¡ trá»‹ |
|--|---------|
| AnalysisMode máº·c Ä‘á»‹nh | Fwd 13W + Actual 12M cáº¡nh (khÃ´ng trá»™n) |
| Grain Â· Horizon | W Â· 13W + 12M actual |
| Báº£ng | 13 tuáº§n + báº£ng Actual 12 thÃ¡ng |
| Chart | Line closing balance + ngÆ°á»¡ng Ä‘á» |
| series_id | `cf.forecast.closing`, `cf.actual.12m` |
| TC-01â€¦05 | N/A forecast |

## 7. HÃ nh Ä‘á»™ng

| NÃºt | Káº¿t quáº£ | Quyá»n |
|-----|---------|-------|
| **Cháº¡y dá»± bÃ¡o** | TÃ­nh láº¡i | CFO, KTT |
| **LÆ°u phiÃªn báº£n** | Snapshot immutable | CFO, KTT |
| **KhÃ³a phiÃªn báº£n** | Lock + `PublishToHome` náº¿u breach | CFO, KTT |
| **Má»Ÿ khÃ³a** | Ngáº¯t alert HOME ngay | CFO, KTT |
| **So sÃ¡nh 2 phiÃªn báº£n** | Overlay line | CFO |
| **Xuáº¥t bÃ¡o cÃ¡o** | PDF/Excel | CFO |
| **CÃ i Ä‘áº·t ká»‹ch báº£n** | SET-CF-02 | KTT |
| **? Explain** | UI-EXPLAIN closing | CFO |
| Link **Xem trÃªn HOME** | Preview alert E2 | CFO |

## 8. Quy táº¯c & validation

1. Thu tá»« AR schedule; Chi tá»« AP + DATA-05 â†’ `FeedFromApAr=true`.
2. Tháº­n trá»ng = há»‡ sá»‘ SET-CF-02.
3. **E2:** HOME alert **chá»‰** khi `LockStatus=ÄÃ£ khÃ³a` **vÃ ** `NgayChamNguong` â‰  null.
4. KhÃ³a scenario khÃ¡c cÃ¹ng ká»³ â†’ thay alert (1 alert / org / period).
5. KhÃ´ng trá»™n Actual 12M vÃ o scenario Fwd.

### 8.2 `HomeAlertPayload` (contract E2)

```json
{
  "periodId": "2026-Q2",
  "scenarioVersionId": "cf-v3-locked",
  "scenarioName": "CÆ¡ sá»Ÿ",
  "version": 3,
  "lockStatus": "LOCKED",
  "firstBreachDate": "2026-08-25",
  "maxShortfall": 2300000000,
  "safetyThreshold": 50000000000,
  "feedFromApAr": true,
  "href": "/screens/CAS-002?scenarioVersionId=cf-v3-locked"
}
```

## 9. API / dá»¯ liá»‡u

| Method | Resource |
|--------|----------|
| POST | `/cf/forecast/run` |
| POST | `/cf/forecast/versions` |
| POST | `/cf/forecast/versions/{id}/lock` |
| POST | `/cf/forecast/versions/{id}/unlock` |
| GET | `/cf/forecast/home-alert?periodId=` |
| GET | `/cf/forecast/compare?a=&b=` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| ChÆ°a SET-CF-02 | *"ChÆ°a cÃ³ ká»‹ch báº£n â€” [CÃ i Ä‘áº·t]"* |
| Thiáº¿u AR/AP | *"Thiáº¿u cÃ´ng ná»£ má»Ÿ â€” dá»± bÃ¡o thu/chi khÃ´ng Ä‘áº§y Ä‘á»§."* |
| DÆ°á»›i ngÆ°á»¡ng | Banner âš  + ngÃ y thiáº¿u há»¥t |

## 11. UAT tá»‘i thiá»ƒu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-CF02-01 | AR/AP+CF-01 Ä‘á»§ | Cháº¡y dá»± bÃ¡o | Báº£ng 13W + chart |
| UAT-CF02-02 | KhÃ³a scenario cÃ³ breach | HOME | Alert #1 + CTA thiáº¿u há»¥t |
| UAT-CF02-03 | 2 version | So sÃ¡nh | Overlay 2 line |
| UAT-CF02-04 | ? closing tuáº§n 8 | Explain | Lineage AR/AP |
| UAT-CF02-05 | Breach nhÆ°ng **chÆ°a** khÃ³a | HOME | KhÃ´ng alert CF |
| UAT-CF02-06 | Má»Ÿ khÃ³a sau khi Ä‘Ã£ phÃ¡t | HOME | Alert biáº¿n máº¥t ngay |

## 12. Cáº§n bá»• sung? (review)

| # | Thiáº¿u | Má»©c | Äá» xuáº¥t |
|---|-------|:---:|---------|
| 1 | Layout Actual 12M cáº¡nh 13W chi tiáº¿t | P1 | Wire refine |

**ÄÃ£ Ä‘Ã³ng E2:** KhÃ³a â†’ `home-alert` Â· Feed APAR badge Â· unlock cáº¯t HOME.

## 13. LiÃªn káº¿t

- Parent: [01-phan-he-dong-tien.md](..\..\..\..\archive\fn-sceen\financial-screens\01-phan-he-dong-tien.md)
- GOV scenario: [08-quan-tri-so-lieu-va-giai-thich.md](..\..\..\..\archive\fn-sceen\financial-screens\08-quan-tri-so-lieu-va-giai-thich.md) Â§4
