# CFN-003 â€” Tháº©m Ä‘á»‹nh Dá»± Ã¡n Äáº§u tÆ°

| | |
|--|--|
| **Loáº¡i** | Main |
| **PhÃ¢n há»‡** | CFO |
| **Parent** | [05-phan-he-phan-tich-cfo.md](..\..\..\..\archive\fn-sceen\financial-screens\05-phan-he-phan-tich-cfo.md) |
| **Menu** | PhÃ¢n tÃ­ch CFO â†’ Tháº©m Ä‘á»‹nh Ä‘áº§u tÆ° |
| **Persona chÃ­nh** | CFO |
| **Priority MVP** | P1 |
| **Äá»™ chÃ­n** | B |

---

## 1. Má»¥c Ä‘Ã­ch (1â€“2 cÃ¢u)

TÃ­nh NPV, IRR, thá»i gian hoÃ n vá»‘n cho dá»± Ã¡n Ä‘áº§u tÆ° â€” lÃ£i suáº¥t chiáº¿t kháº¥u tá»« WACC (SET-CFO-01).

## 2. User story

> LÃ  **CFO**, tÃ´i muá»‘n **nháº­p dÃ²ng tiá»n dá»± kiáº¿n vÃ  xem NPV/IRR**, Ä‘á»ƒ **quyáº¿t Ä‘á»‹nh cÃ³ nÃªn Ä‘áº§u tÆ° dá»± Ã¡n má»›i**.

## 3. Äiá»u kiá»‡n vÃ o / Deep-link

| Tá»« | Äiá»u kiá»‡n | Äáº¿n tiáº¿p |
|----|-----------|----------|
| Menu CFO | â€” | CFO-03 |
| Thiáº¿u WACC | Banner | SET-CFO-01 |

## 4. Bá»‘ cá»¥c (wire)

```
â”Œâ”€ ThÃ´ng tin dá»± Ã¡n â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€ Káº¿t quáº£ â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ TÃªn dá»± Ã¡n *                          â”‚ NPV:  +3,2 tá»· â‚«  âœ“ Kháº£ thi             â”‚
â”‚ Chi phÃ­ Ä‘áº§u tÆ° ban Ä‘áº§u *             â”‚ IRR:  22,5%                             â”‚
â”‚ LÃ£i suáº¥t chiáº¿t kháº¥u * [WACC 12% â–¼]   â”‚ Thá»i gian hoÃ n vá»‘n: 3,2 nÄƒm            â”‚
â”œâ”€ DÃ²ng tiá»n dá»± kiáº¿n (grid) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”´â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚ NÄƒm | DÃ²ng tiá»n rÃ²ng (â‚«)                                                         â”‚
â””â”€ [TÃ­nh toÃ¡n] [LÆ°u dá»± Ã¡n] [So sÃ¡nh dá»± Ã¡n] [? Explain] â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

## 5. TrÆ°á»ng & control

| MÃ£ | NhÃ£n VN | Kiá»ƒu | BB | Nguá»“n / Ghi chÃº |
|----|---------|------|:--:|-----------------|
| `TenDuAn` | TÃªn dá»± Ã¡n | Text | âœ“ | |
| `MoTaDuAn` | MÃ´ táº£ | Textarea | | |
| `ChiPhiDauTu` | Chi phÃ­ Ä‘áº§u tÆ° ban Ä‘áº§u | Tiá»n | âœ“ | CapEx |
| `LaiSuatChietKhau` | LÃ£i suáº¥t chiáº¿t kháº¥u | % | âœ“ | SET-CFO-01 WACC |
| `DongTienNamN` | DÃ²ng tiá»n tá»«ng nÄƒm | Grid | âœ“ | N â‰¥ 1 |
| `NPV` | NPV | Tiá»n out | | Xanh náº¿u > 0 |
| `IRR` | IRR | % out | | |
| `ThoiGianHoanVon` | Thá»i gian hoÃ n vá»‘n | NÄƒm out | | |
| `KetLuan` | Khuyáº¿n nghá»‹ | Label | | NÃªn / KhÃ´ng nÃªn |

## 6. Table Â· Chart Â· Äa ká»³

| | GiÃ¡ trá»‹ |
|--|---------|
| AnalysisMode máº·c Ä‘á»‹nh | N/A â€” dá»± Ã¡n Ä‘Æ¡n |
| Grain Â· Horizon | NÄƒm Â· N nÄƒm dá»± Ã¡n |
| Báº£ng | Grid dÃ²ng tiá»n theo nÄƒm |
| Chart | Bar/line dÃ²ng tiá»n (P1) |
| series_id | N/A |
| TC-01â€¦05 | N/A |

## 7. HÃ nh Ä‘á»™ng

| NÃºt | Káº¿t quáº£ | Quyá»n |
|-----|---------|-------|
| **TÃ­nh toÃ¡n** | TÃ­nh NPV/IRR/Payback | CFO |
| **LÆ°u dá»± Ã¡n** | Persist entity | CFO |
| **So sÃ¡nh dá»± Ã¡n** | Tab so sÃ¡nh 2+ dá»± Ã¡n | CFO |
| **? Explain** | WACC + NPV lineage | CFO |

## 8. Quy táº¯c & validation

1. NPV > 0 vÃ  IRR > WACC â†’ *NÃªn Ä‘áº§u tÆ°* (xanh).
2. LÃ£i suáº¥t chiáº¿t kháº¥u máº·c Ä‘á»‹nh WACC; override Ä‘Æ°á»£c.
3. Grid dÃ²ng tiá»n Ã­t nháº¥t 1 nÄƒm.

## 9. API / dá»¯ liá»‡u

| Method | Resource |
|--------|----------|
| POST | `/cfo/projects/evaluate` |
| GET/POST | `/cfo/projects` |
| GET | `/settings/cfo/wacc` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| ChÆ°a WACC | *"ChÆ°a cáº¥u hÃ¬nh WACC. [Tham sá»‘ WACC]"* |
| IRR khÃ´ng há»™i tá»¥ | *"KhÃ´ng tÃ­nh Ä‘Æ°á»£c IRR â€” kiá»ƒm tra dÃ²ng tiá»n."* |

## 11. UAT tá»‘i thiá»ƒu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-CFO03-01 | NPV+ dÃ²ng tiá»n | TÃ­nh toÃ¡n | Khuyáº¿n nghá»‹ *NÃªn Ä‘áº§u tÆ°* |
| UAT-CFO03-02 | WACC 12%, IRR 22% | TÃ­nh | IRR > WACC xanh |
| UAT-CFO03-03 | LÆ°u dá»± Ã¡n | Reload | Giá»¯ grid dÃ²ng tiá»n |

## 12. Cáº§n bá»• sung? (review)

| # | Thiáº¿u | Má»©c | Äá» xuáº¥t |
|---|-------|:---:|---------|
| 1 | Chart dÃ²ng tiá»n tÃ­ch lÅ©y | P1 | UX |
| 2 | List dá»± Ã¡n Ä‘Ã£ lÆ°u (mÃ n riÃªng?) | P1 | Entity list |

## 13. LiÃªn káº¿t

- Parent: [05-phan-he-phan-tich-cfo.md](..\..\..\..\archive\fn-sceen\financial-screens\05-phan-he-phan-tich-cfo.md)
- SET-CFO-01: [SET-CFO-01.md](../SET-CFO-01/)
