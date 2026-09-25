# CFN-101 â€” Tham sá»‘ WACC & CAPM

| | |
|--|--|
| **Loáº¡i** | Setting |
| **PhÃ¢n há»‡** | CFO |
| **Parent** | [05-phan-he-phan-tich-cfo.md](..\..\..\..\archive\fn-sceen\financial-screens\05-phan-he-phan-tich-cfo.md) |
| **Menu** | PhÃ¢n tÃ­ch CFO â†’ CÃ i Ä‘áº·t â†’ WACC |
| **Persona chÃ­nh** | CFO, QTV |
| **Priority MVP** | P1 |
| **Äá»™ chÃ­n** | B |

---

## 1. Má»¥c Ä‘Ã­ch (1â€“2 cÃ¢u)

Cáº¥u hÃ¬nh Rf, Î², cÆ¡ cáº¥u vá»‘n vÃ  chi phÃ­ vay Ä‘á»ƒ tÃ­nh WACC â€” feed CFO-03, CFO-04 vÃ  GOV paramHash.

## 2. User story

> LÃ  **CFO**, tÃ´i muá»‘n **nháº­p tham sá»‘ CAPM vÃ  cÆ¡ cáº¥u ná»£/vá»‘n**, Ä‘á»ƒ **NPV vÃ  mÃ´ phá»ng chiáº¿n lÆ°á»£c dÃ¹ng cÃ¹ng má»™t WACC**.

## 3. Äiá»u kiá»‡n vÃ o / Deep-link

| Tá»« | Äiá»u kiá»‡n | Äáº¿n tiáº¿p |
|----|-----------|----------|
| CFO-03 thiáº¿u WACC | Banner | CFN-101 |
| GOV checklist | WACC params | CFN-101 |

## 4. Bá»‘ cá»¥c (wire)

```
â”Œâ”€ Tham sá»‘ WACC & CAPM â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ Card Â«CAPMÂ»                                                                      â”‚
â”‚   Rf * (%) | Rmâˆ’Rf * (%) | Beta *                                                â”‚
â”‚   [Láº¥y Rf tá»« thá»‹ trÆ°á»ng â€” P1 SET-MKT]                                            â”‚
â”‚ Card Â«CÆ¡ cáº¥u & ná»£Â»                                                               â”‚
â”‚   Ná»£/(ná»£+VCSH) * | Chi phÃ­ vay TT * | Thuáº¿ TNDN (SYS readonly)                   â”‚
â”‚ Card Â«Káº¿t quáº£Â»                                                                   â”‚
â”‚   Re (auto) | Rd sau thuáº¿ (auto) | WACC (auto, lá»›n)                              â”‚
â”‚   Tooltip: Re = Rf + Î²Ã—(Rmâˆ’Rf); WACC = E/VÃ—Re + D/VÃ—RdÃ—(1âˆ’T)                     â”‚
â”‚ Sticky: [LÆ°u] [Há»§y]                                                              â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

## 5. TrÆ°á»ng & control

| MÃ£ | NhÃ£n VN | Kiá»ƒu | BB | Nguá»“n / Ghi chÃº |
|----|---------|------|:--:|-----------------|
| `LaiSuatPhiiRuiRo` | Rf | % | âœ“ | TrÃ¡i CP VN 10Y |
| `PhanBuRuiRoTM` | Rmâˆ’Rf | % | âœ“ | VN-Index equity premium |
| `Beta` | Beta | Sá»‘ | âœ“ | â‰¥ 0 |
| `TyLeNoVCSH` | Ná»£/(ná»£+VCSH) | % | âœ“ | D/V; E/V = 1 âˆ’ D/V |
| `ChiPhiVayTruocThue` | Chi phÃ­ vay TT | % | âœ“ | Rd trÆ°á»›c thuáº¿ |
| `ThueSuatTNDN` | Thuáº¿ TNDN | % | | SET-SYS-02 readonly |
| `ChiPhiVonCoPhan` | Re | % | | Auto: Rf + Î²Ã—(Rmâˆ’Rf) |
| `ChiPhiVaySauThue` | Rd sau thuáº¿ | % | | Auto: RdÃ—(1âˆ’T) |
| `WACC` | WACC | % | | Auto readonly |

**CÃ´ng thá»©c:** Re = Rf + Î²Ã—(Rmâˆ’Rf); WACC = E/VÃ—Re + D/VÃ—RdÃ—(1âˆ’T).

## 6. Table Â· Chart Â· Äa ká»³

N/A â€” tham sá»‘ scalar; lá»‹ch sá»­ Ä‘á»•i param â†’ audit GOV (paramHash).

## 7. HÃ nh Ä‘á»™ng

| NÃºt | Káº¿t quáº£ | Quyá»n |
|-----|---------|-------|
| **LÆ°u** | Persist + cáº­p nháº­t paramHash draft | CFO, QTV |
| **Há»§y** | Discard vá» giÃ¡ trá»‹ Ä‘Ã£ lÆ°u | CFO |
| **Láº¥y Rf tá»« thá»‹ trÆ°á»ng** | Prefill Rf (P1 SET-MKT) | CFO |

## 8. Quy táº¯c & validation

1. % nháº­p: Rf, Rmâˆ’Rf, Rd, D/V âˆˆ [0, 100]; Beta âˆˆ [0, 5] (warn náº¿u > 3).
2. WACC / Re / Rd sau thuáº¿ **tÃ­nh auto** â€” khÃ´ng sá»­a tay.
3. Thay Ä‘á»•i sau CERT â†’ banner: cáº§n reopen GOV Ä‘á»ƒ chá»‘t láº¡i paramHash.
4. Dirty form: Há»§y há»i confirm náº¿u Ä‘Ã£ sá»­a.

## 9. API / dá»¯ liá»‡u

| Method | Resource |
|--------|----------|
| GET/PUT | `/settings/cfo/wacc` |
| GET | `/settings/cfo/wacc/preview` â€” body field â†’ computed Re, Rd*, WACC |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| ChÆ°a cáº¥u hÃ¬nh | *"ChÆ°a cÃ³ WACC â€” báº¯t buá»™c cho NPV."* |
| Sau CERT | *"ÄÃ£ CERT â€” Ä‘á»•i WACC sáº½ má»Ÿ láº¡i kiá»ƒm soÃ¡t tham sá»‘ trÃªn GOV."* |

## 11. UAT tá»‘i thiá»ƒu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-SETCFO01-01 | Nháº­p Ä‘á»§ field | LÆ°u | WACC = cÃ´ng thá»©c Ä‘Ãºng (Â±0,01%) |
| UAT-SETCFO01-02 | Äá»•i beta | Preview | WACC Ä‘á»•i realtime trÆ°á»›c LÆ°u |
| UAT-SETCFO01-03 | Beta = âˆ’1 | LÆ°u | Lá»—i validation |
| UAT-SETCFO01-04 | Sau CERT Ä‘á»•i Rf | LÆ°u | Banner GOV paramHash |

## 12. Cáº§n bá»• sung? (review)

| # | Thiáº¿u | Má»©c | Äá» xuáº¥t |
|---|-------|:---:|---------|
| 1 | SET-MKT feed Rf live | P1 | G6 gap |

**ÄÃ£ Ä‘Ã³ng:** Form layout 3 card + LÆ°u/Há»§y + validation + preview API.

## 13. LiÃªn káº¿t

- Parent: [05-phan-he-phan-tich-cfo.md](..\..\..\..\archive\fn-sceen\financial-screens\05-phan-he-phan-tich-cfo.md)
- SYS-02: [SET-SYS-02](../SET-SYS-02/)
