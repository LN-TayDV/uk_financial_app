# SYS-104 â€” PhÃ¢n quyá»n mÃ n hÃ¬nh

| | |
|--|--|
| **Loáº¡i** | Setting |
| **PhÃ¢n há»‡** | SYS |
| **Parent** | [07-cai-dat-he-thong.md](..\..\..\..\archive\fn-sceen\financial-screens\07-cai-dat-he-thong.md) |
| **Menu** | CÃ i Ä‘áº·t â†’ PhÃ¢n quyá»n |
| **Persona chÃ­nh** | QTV |
| **Priority MVP** | P0 |
| **Äá»™ chÃ­n** | C |

---

## 1. Má»¥c Ä‘Ã­ch (1â€“2 cÃ¢u)

Ma tráº­n vai trÃ² Ã— mÃ n (Xem / Cáº¥u hÃ¬nh) cho HOME, CFO, FORM, CF, APAR, DATA, SET-*.

## 2. User story

> LÃ  **QTV**, tÃ´i muá»‘n **GD chá»‰ xem HOME vÃ  CFO, khÃ´ng vÃ o SET**, Ä‘á»ƒ **báº£o máº­t cáº¥u hÃ¬nh há»‡ thá»‘ng**.

## 3. Äiá»u kiá»‡n vÃ o / Deep-link

| Tá»« | Äiá»u kiá»‡n | Äáº¿n tiáº¿p |
|----|-----------|----------|
| Triá»ƒn khai | Sau SYS-05 | SYS-104 |

## 4. Bá»‘ cá»¥c (wire)

```
â”Œâ”€ Ma tráº­n phÃ¢n quyá»n â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ HÃ ng: mÃ n Core (HOME, CFO-*, FORM, CF, APAR, DATA, SET-*)                        â”‚
â”‚ Cá»™t vai trÃ²: KTT | CFO | GD | QTV  â€” Ã´: â—‹ Xem  â— Cáº¥u hÃ¬nh  âœ— KhÃ´ng              â”‚
â”‚ [LÆ°u] [Há»§y] [KhÃ´i phá»¥c máº·c Ä‘á»‹nh]                                                 â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

*Wire Â§4 â€” **invented** tá»« parent Â§5 ma tráº­n.*

## 5. TrÆ°á»ng & control

| MÃ£ | NhÃ£n VN | Kiá»ƒu | BB | Nguá»“n / Ghi chÃº |
|----|---------|------|:--:|-----------------|
| `MaTranQuyen` | Ma tráº­n | Grid | âœ“ | Screen Ã— Role |
| `QuyenXem` | Xem | Enum | | |
| `QuyenCauHinh` | Cáº¥u hÃ¬nh | Enum | | |
| `VaiTro` | Vai trÃ² | Column | âœ“ | KTT/CFO/GD/QTV |

**Máº·c Ä‘á»‹nh tham chiáº¿u parent Â§5:** KTT DATA Full; CFO CFO Full; GD xem; QTV Full.

## 6. Table Â· Chart Â· Äa ká»³

N/A.

## 7. HÃ nh Ä‘á»™ng

| NÃºt | Káº¿t quáº£ | Quyá»n |
|-----|---------|-------|
| **LÆ°u** | Ãp dá»¥ng RBAC | QTV |
| **Há»§y** | Discard | QTV |
| **KhÃ´i phá»¥c máº·c Ä‘á»‹nh** | Factory matrix | QTV |

## 8. Quy táº¯c & validation

1. QTV luÃ´n Full â€” khÃ´ng tá»± khÃ³a.
2. **ÄÃ£ bá»:** háº¡n má»©c duyá»‡t chi, EXP/ACC.
3. Thay Ä‘á»•i â†’ invalidate session permission cache.

## 9. API / dá»¯ liá»‡u

| Method | Resource |
|--------|----------|
| GET/PUT | `/settings/sys/permissions` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| KhÃ³a QTV Full | Validation *"KhÃ´ng thá»ƒ thu háº¹p QTV"* |

## 11. UAT tá»‘i thiá»ƒu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-SETSYS04-01 | GD Xem only CFO | Login GD | VÃ o CFO-01 OK; SET deny |
| UAT-SETSYS04-02 | KTT DATA Full | Login KTT | Publish DATA OK |

## 12. Cáº§n bá»• sung? (review)

| # | Thiáº¿u | Má»©c | Äá» xuáº¥t |
|---|-------|:---:|---------|
| 1 | Granularity per-screen file 41 | P1 | Map screenId |
| 2 | **Matrix UI wire** | P0 | Â§4 invented |

## 13. LiÃªn káº¿t

- Parent: [07-cai-dat-he-thong.md](..\..\..\..\archive\fn-sceen\financial-screens\07-cai-dat-he-thong.md)
- NguyÃªn táº¯c vai trÃ²: [00-nguyen-tac-chung.md](..\..\..\..\archive\fn-sceen\financial-screens\00-nguyen-tac-chung.md) Â§4
