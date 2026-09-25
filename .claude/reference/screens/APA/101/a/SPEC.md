# APA-101 â€” Háº¡n má»©c tÃ­n dá»¥ng & ká»³ háº¡n

| | |
|--|--|
| **Loáº¡i** | Setting |
| **PhÃ¢n há»‡** | APAR |
| **Parent** | [03-phan-he-cong-no.md](..\..\..\..\archive\fn-sceen\financial-screens\03-phan-he-cong-no.md) |
| **Menu** | CÃ´ng ná»£ â†’ CÃ i Ä‘áº·t â†’ Háº¡n má»©c & ká»³ háº¡n |
| **Persona chÃ­nh** | KTT, CFO, QTV |
| **Priority MVP** | P1 |
| **Äá»™ chÃ­n** | B |

---

## 1. Má»¥c Ä‘Ã­ch (1â€“2 cÃ¢u)

Master háº¡n má»©c tÃ­n dá»¥ng, sá»‘ ngÃ y ná»£ vÃ  % CK sá»›m theo Ä‘á»‘i tÃ¡c â€” dÃ¹ng cáº£nh bÃ¡o analytics APAR. Hiá»ƒn thá»‹ **chuáº©n bucket aging** (readonly) â€” khÃ´ng cháº·n giao dá»‹ch.

## 2. User story

> LÃ  **KTT**, tÃ´i muá»‘n **Ä‘áº·t háº¡n má»©c 500 triá»‡u cho KH A**, Ä‘á»ƒ **APAR-01 bÃ¡o Ä‘á» khi vÆ°á»£t 80%**.

## 3. Äiá»u kiá»‡n vÃ o / Deep-link

| Tá»« | Äiá»u kiá»‡n | Äáº¿n tiáº¿p |
|----|-----------|----------|
| APAR settings | â€” | APA-101 |
| APAR-01 vÆ°á»£t HM | Banner | APA-101 sá»­a Ä‘á»‘i tÃ¡c |

## 4. Bá»‘ cá»¥c (wire)

```
â”Œâ”€ Tab: [Háº¡n má»©c Ä‘á»‘i tÃ¡c] [Chuáº©n aging (readonly)] â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ Lá»c: [KH â–¼] [NCC â–¼]  [ThÃªm Ä‘á»‘i tÃ¡c] [Import master P1]                          â”‚
â”‚ Grid: Äá»‘i tÃ¡c | Loáº¡i | Háº¡n má»©c | Sá»‘ ngÃ y ná»£ | % CK sá»›m | % cáº£nh bÃ¡o | [Sá»­a]     â”‚
â”œâ”€ Form thÃªm/sá»­a (drawer/panel) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚ [LÆ°u] [Há»§y]                                                                      â”‚
â”œâ”€ Tab aging: báº£ng 5 bucket cá»‘ Ä‘á»‹nh + copy dpd â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â””â”€ (KhÃ´ng cho sá»­a cutoffs trÃªn MVP)                                                â”‚
```

## 5. TrÆ°á»ng & control

| MÃ£ | NhÃ£n VN | Kiá»ƒu | BB | Nguá»“n / Ghi chÃº |
|----|---------|------|:--:|-----------------|
| `DoiTac` | Äá»‘i tÃ¡c | Search/lookup | âœ“ | |
| `LoaiDoiTac` | KH / NCC | Dropdown | âœ“ | |
| `HanMucTinDung` | Háº¡n má»©c | Tiá»n | âœ“ | Analytics |
| `SoNgayChoNo` | Sá»‘ ngÃ y ná»£ | Sá»‘ | | Máº·c Ä‘á»‹nh 30 â€” tham chiáº¿u tenor, **khÃ´ng** thay cutoffs bucket |
| `ChietKhauThanhToanSom` | % CK sá»›m | % | | MÃ´ phá»ng APAR-02 |
| `CanhBaoDatPhanTram` | % cáº£nh bÃ¡o | % | | Máº·c Ä‘á»‹nh 80% |

### 5.1 Chuáº©n aging (readonly â€” SSOT G3)

Hiá»ƒn thá»‹ báº£ng giá»‘ng APAR-01 Â§5.1. MVP **khÃ´ng** cho QTV sá»­a biÃªn; Out P2 náº¿u cáº§n theo ngÃ nh.

## 6. Table Â· Chart Â· Äa ká»³

N/A (master CRUD).

## 7. HÃ nh Ä‘á»™ng

| NÃºt | Káº¿t quáº£ | Quyá»n |
|-----|---------|-------|
| **LÆ°u** | Persist | KTT, CFO, QTV |
| **Há»§y** | Discard | |
| **ThÃªm Ä‘á»‘i tÃ¡c** | Form má»›i | KTT |
| **Import master** | Bulk (P1) | QTV |

## 8. Quy táº¯c & validation

1. HanMuc > 0; CanhBao 1â€“100%.
2. Äá»‘i tÃ¡c unique per loáº¡i.
3. VÆ°á»£t HM trÃªn aging â†’ mÃ u Ä‘á» APAR-01.
4. Bucket aging láº¥y tá»« chuáº©n há»‡ thá»‘ng â€” khÃ´ng nháº­p tay.

## 9. API / dá»¯ liá»‡u

| Method | Resource |
|--------|----------|
| GET/PUT | `/settings/apar/credit-limits` |
| GET | `/settings/apar/aging-buckets` â†’ fixed catalog |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| ChÆ°a HM | APAR khÃ´ng tÃ´ Ä‘á» % HM |
| KhÃ´ng Ä‘á»‘i tÃ¡c | *"ChÆ°a cáº¥u hÃ¬nh háº¡n má»©c."* |

## 11. UAT tá»‘i thiá»ƒu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-SETAPAR01-01 | HM 500M, ná»£ 450M, CB 80% | APAR-01 | Cáº£nh bÃ¡o vÃ ng/Ä‘á» |
| UAT-SETAPAR01-02 | LÆ°u CK 2% | APAR-02 | Tiáº¿t kiá»‡m mÃ´ phá»ng dÃ¹ng 2% |
| UAT-SETAPAR01-03 | Tab aging | Xem | 5 bucket Ä‘Ãºng copy; khÃ´ng sá»­a Ä‘Æ°á»£c |

## 12. Cáº§n bá»• sung? (review)

| # | Thiáº¿u | Má»©c | Äá» xuáº¥t |
|---|-------|:---:|---------|
| 1 | Import master tá»« ERP | P1 | DATA / tÃ­ch há»£p |
| 2 | Sá»­a cutoffs bucket | Out | P2 |

**ÄÃ£ Ä‘Ã³ng:** Form LÆ°u/Há»§y + tab chuáº©n aging readonly (G3).

## 13. LiÃªn káº¿t

- Parent: [03-phan-he-cong-no.md](..\..\..\..\archive\fn-sceen\financial-screens\03-phan-he-cong-no.md)
- APAR-01: [MAIN-APAR-01](../MAIN-APAR-01/)
