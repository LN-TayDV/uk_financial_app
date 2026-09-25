# TSX-101 â€” Bá»™ metric yÃªu thÃ­ch & dáº£i ká»³ máº·c Ä‘á»‹nh

| | |
|--|--|
| **Loáº¡i** | Setting |
| **PhÃ¢n há»‡** | TS |
| **Parent** | [09-phan-he-phan-tich-da-ky.md](..\..\..\..\archive\fn-sceen\financial-screens\09-phan-he-phan-tich-da-ky.md) |
| **Menu** | PhÃ¢n tÃ­ch Ä‘a ká»³ â†’ CÃ i Ä‘áº·t â†’ View & preset |
| **Persona chÃ­nh** | CFO, KTT, QTV |
| **Priority MVP** | P1 |
| **Äá»™ chÃ­n** | C |

---

## 1. Má»¥c Ä‘Ã­ch (1â€“2 cÃ¢u)

LÆ°u grain/horizon máº·c Ä‘á»‹nh, metric yÃªu thÃ­ch vÃ  preset pack cho TS-01/TS-02.

## 2. User story

> LÃ  **CFO**, tÃ´i muá»‘n **má»Ÿ TS Hub vá»›i 12 quÃ½ vÃ  pack Sinh lá»i sáºµn**, Ä‘á»ƒ **khÃ´ng pháº£i chá»n láº¡i má»—i láº§n**.

## 3. Äiá»u kiá»‡n vÃ o / Deep-link

| Tá»« | Äiá»u kiá»‡n | Äáº¿n tiáº¿p |
|----|-----------|----------|
| TS settings | â€” | TSX-101 |
| TS-01 LÆ°u view | â€” | Cáº­p nháº­t favorite |

## 4. Bá»‘ cá»¥c (wire)

```
â”Œâ”€ Máº·c Ä‘á»‹nh workspace â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ Grain máº·c Ä‘á»‹nh | Horizon lÃ¹i | Mode má»Ÿ | Metric yÃªu thÃ­ch (multi)               â”‚
â”œâ”€ Preset packs (JSON editor hoáº·c grid) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚ [LÆ°u] [Há»§y] [KhÃ´i phá»¥c máº·c Ä‘á»‹nh]                                                 â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

*Wire Â§4 â€” **invented**.*

## 5. TrÆ°á»ng & control

| MÃ£ | NhÃ£n VN | Kiá»ƒu | BB | Nguá»“n / Ghi chÃº |
|----|---------|------|:--:|-----------------|
| `DefaultGrain` | Grain máº·c Ä‘á»‹nh | Dropdown | âœ“ | Q |
| `DefaultHorizonBack` | Horizon lÃ¹i | Dropdown | âœ“ | 12Q/24M/5Y |
| `FavoriteMetrics[]` | Metric yÃªu thÃ­ch | Multi | | ROE, DSOâ€¦ |
| `PresetPacks` | GÃ³i preset | JSON/Grid | | Â§3.2 TS parent |
| `OpenMode` | Mode má»Ÿ | Enum | âœ“ | RANGE |

## 6. Table Â· Chart Â· Äa ká»³

N/A.

## 7. HÃ nh Ä‘á»™ng

| NÃºt | Káº¿t quáº£ | Quyá»n |
|-----|---------|-------|
| **LÆ°u** | Persist | CFO, QTV |
| **Há»§y** | Discard | |
| **KhÃ´i phá»¥c máº·c Ä‘á»‹nh** | Reset factory | QTV |

## 8. Quy táº¯c & validation

1. Horizon khÃ´ng vÆ°á»£t SET-TS-02 max.
2. Preset pack tÃªn unique.

## 9. API / dá»¯ liá»‡u

| Method | Resource |
|--------|----------|
| GET/PUT | `/settings/ts/views` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| ChÆ°a lÆ°u | DÃ¹ng system default 8Q RANGE |

## 11. UAT tá»‘i thiá»ƒu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-SETTS01-01 | LÆ°u 12Q + ROE | Má»Ÿ TS-01 | Prefill Ä‘Ãºng |
| UAT-SETTS01-02 | Preset Sinh lá»i | TS-02 | Load Ä‘á»§ hÃ ng |

## 12. Cáº§n bá»• sung? (review)

| # | Thiáº¿u | Má»©c | Äá» xuáº¥t |
|---|-------|:---:|---------|
| 1 | UI editor preset (khÃ´ng JSON thÃ´) | P1 | UX |
| 2 | **Form layout** | P0 | Â§4 invented |

## 13. LiÃªn káº¿t

- Parent: [09-phan-he-phan-tich-da-ky.md](..\..\..\..\archive\fn-sceen\financial-screens\09-phan-he-phan-tich-da-ky.md)
- TS-02: [MAIN-TS-02.md](../MAIN-TS-02/)
