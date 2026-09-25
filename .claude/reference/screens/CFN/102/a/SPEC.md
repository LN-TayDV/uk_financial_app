# CFN-102 â€” Cam káº¿t TÃ­n dá»¥ng (Covenant)

| | |
|--|--|
| **Loáº¡i** | Setting |
| **PhÃ¢n há»‡** | CFO |
| **Parent** | [05-phan-he-phan-tich-cfo.md](..\..\..\..\archive\fn-sceen\financial-screens\05-phan-he-phan-tich-cfo.md) |
| **Menu** | PhÃ¢n tÃ­ch CFO â†’ CÃ i Ä‘áº·t â†’ Covenant |
| **Persona chÃ­nh** | KTT, CFO, QTV |
| **Priority MVP** | P1 |
| **Äá»™ chÃ­n** | C |

---

## 1. Má»¥c Ä‘Ã­ch (1â€“2 cÃ¢u)

Nháº­p ngÆ°á»¡ng covenant há»£p Ä‘á»“ng vay (ICR, Ná»£/EBITDA, Current ratio) â€” feed cáº£nh bÃ¡o HOME vÃ  headroom analytics.

## 2. User story

> LÃ  **KTT**, tÃ´i muá»‘n **ghi cam káº¿t tÃ­n dá»¥ng tá»« há»£p Ä‘á»“ng vay**, Ä‘á»ƒ **HOME cáº£nh bÃ¡o khi gáº§n vi pháº¡m**.

## 3. Äiá»u kiá»‡n vÃ o / Deep-link

| Tá»« | Äiá»u kiá»‡n | Äáº¿n tiáº¿p |
|----|-----------|----------|
| HOME covenant widget | Cáº¥u hÃ¬nh | CFN-102 |

## 4. Bá»‘ cá»¥c (wire)

```
â”Œâ”€ Danh sÃ¡ch covenant theo NH cho vay â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ NH | ICR min | Ná»£/EBITDA max | Current min | NgÆ°á»¡ng CB % | [Sá»­a][XÃ³a]            â”‚
â”œâ”€ Form thÃªm/sá»­a â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚ [LÆ°u] [Há»§y] [ThÃªm covenant]                                                    â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

*Wire Â§4 â€” **invented** (parent field-only).*

## 5. TrÆ°á»ng & control

| MÃ£ | NhÃ£n VN | Kiá»ƒu | BB | Nguá»“n / Ghi chÃº |
|----|---------|------|:--:|-----------------|
| `TenNganHangVay` | NgÃ¢n hÃ ng cho vay | Dropdown | âœ“ | |
| `ICRToiThieu` | ICR tá»‘i thiá»ƒu | Sá»‘ | âœ“ | VD â‰¥ 2,0 |
| `NoTrenEBITDAToiDa` | Ná»£/EBITDA tá»‘i Ä‘a | Sá»‘ | âœ“ | VD â‰¤ 3,5 |
| `HeSoThanhToanToiThieu` | Há»‡ sá»‘ thanh toÃ¡n TT | Sá»‘ | âœ“ | VD â‰¥ 1,2 |
| `NguongCanhBao` | NgÆ°á»¡ng cáº£nh bÃ¡o | % | | 90% â†’ vÃ ng HOME |

## 6. Table Â· Chart Â· Äa ká»³

N/A.

## 7. HÃ nh Ä‘á»™ng

| NÃºt | Káº¿t quáº£ | Quyá»n |
|-----|---------|-------|
| **LÆ°u** | Persist | KTT, CFO, QTV |
| **Há»§y** | Discard | |
| **ThÃªm covenant** | Row má»›i | KTT, QTV |
| **XÃ³a** | Modal xÃ¡c nháº­n | QTV |

## 8. Quy táº¯c & validation

1. Má»—i NH cho vay tá»‘i Ä‘a 1 bá»™ covenant active (hoáº·c multi-HÄ â€” P1).
2. NguongCanhBao máº·c Ä‘á»‹nh 90%.
3. HOME Ä‘áº¿m sá»‘ covenant trong vÃ¹ng cáº£nh bÃ¡o.

## 9. API / dá»¯ liá»‡u

| Method | Resource |
|--------|----------|
| GET/PUT | `/settings/cfo/covenants` |
| GET | `/analytics/covenant/headroom?periodId=` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| ChÆ°a cáº¥u hÃ¬nh | HOME áº©n hoáº·c *"ChÆ°a cáº¥u hÃ¬nh cam káº¿t tÃ­n dá»¥ng"* |

## 11. UAT tá»‘i thiá»ƒu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-SETCFO02-01 | ICR min 2, thá»±c táº¿ 1,9 | HOME | Covenant cáº£nh bÃ¡o |
| UAT-SETCFO02-02 | LÆ°u covenant | Reload | Giá»¯ giÃ¡ trá»‹ |

## 12. Cáº§n bá»• sung? (review)

| # | Thiáº¿u | Má»©c | Äá» xuáº¥t |
|---|-------|:---:|---------|
| 1 | Multi HÄ vay / NH | P1 | Phase 1.1 |
| 2 | **CRUD layout** | P0 | Â§4 invented |

## 13. LiÃªn káº¿t

- Parent: [05-phan-he-phan-tich-cfo.md](..\..\..\..\archive\fn-sceen\financial-screens\05-phan-he-phan-tich-cfo.md)
- HOME: [HOME-00.md](../HOME-00/)
