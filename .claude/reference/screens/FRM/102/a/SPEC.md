# FRM-102 â€” MÃ´i trÆ°á»ng Kiá»ƒm thá»­ CÃ´ng thá»©c

| | |
|--|--|
| **Loáº¡i** | Setting |
| **PhÃ¢n há»‡** | FORM |
| **Parent** | [06-phan-he-cong-thuc.md](..\..\..\..\archive\fn-sceen\financial-screens\06-phan-he-cong-thuc.md) |
| **Menu** | CÃ´ng thá»©c â†’ Kiá»ƒm thá»­ |
| **Persona chÃ­nh** | KTT, CFO, QTV |
| **Priority MVP** | P1 |
| **Äá»™ chÃ­n** | B |

---

## 1. Má»¥c Ä‘Ã­ch (1â€“2 cÃ¢u)

Cháº¡y thá»­ cÃ´ng thá»©c vá»›i giÃ¡ trá»‹ biáº¿n â€” so sÃ¡nh ká»³ vá»ng PASS/FAIL vÃ  log tá»«ng bÆ°á»›c tÃ­nh.

## 2. User story

> LÃ  **KTT**, tÃ´i muá»‘n **test #4 OCF vá»›i sá»‘ máº«u vÃ  lÆ°u test case**, Ä‘á»ƒ **Ä‘áº£m báº£o engine khá»›p Excel trÆ°á»›c go-live**.

## 3. Äiá»u kiá»‡n vÃ o / Deep-link

| Tá»« | Äiá»u kiá»‡n | Äáº¿n tiáº¿p |
|----|-----------|----------|
| FORM-02 | Cháº¡y thá»­ | FRM-102 prefill formula |
| FORM-01 | TÃ­nh thá»­ nÃ¢ng cao | FRM-102 |

## 4. Bá»‘ cá»¥c (wire)

```
â”Œâ”€ Chá»n cÃ´ng thá»©c: [#4 OCF â–¼] â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”œâ”€ Nháº­p giÃ¡ trá»‹ biáº¿n (dynamic form) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”œâ”€ Káº¿t quáº£: Thá»±c táº¿ | Ká»³ vá»ng | PASS/FAIL â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”œâ”€ Log tá»«ng bÆ°á»›c tÃ­nh â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â””â”€ [Cháº¡y thá»­] [LÆ°u test case] â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

## 5. TrÆ°á»ng & control

| MÃ£ | NhÃ£n VN | Kiá»ƒu | BB | Nguá»“n / Ghi chÃº |
|----|---------|------|:--:|-----------------|
| `CongThucChon` | CÃ´ng thá»©c | Dropdown | âœ“ | |
| `GiaTriBien` | GiÃ¡ trá»‹ biáº¿n | Dynamic form | âœ“ | Theo cÃ´ng thá»©c |
| `KetQuaThucTe` | Káº¿t quáº£ thá»±c táº¿ | Sá»‘ out | | |
| `KetQuaKyVong` | Ká»³ vá»ng | Sá»‘ | | So sÃ¡nh |
| `PassFail` | PASS/FAIL | Badge | | |
| `LogTungBuoc` | Nháº­t kÃ½ bÆ°á»›c | Text out | | Debug |

## 6. Table Â· Chart Â· Äa ká»³

N/A.

## 7. HÃ nh Ä‘á»™ng

| NÃºt | Káº¿t quáº£ | Quyá»n |
|-----|---------|-------|
| **Cháº¡y thá»­** | Evaluate + log | KTT, CFO, QTV |
| **LÆ°u test case** | Persist regression | QTV |

## 8. Quy táº¯c & validation

1. PASS khi |thá»±c táº¿ âˆ’ ká»³ vá»ng| < epsilon.
2. Log hiá»ƒn thá»‹ tá»«ng bÆ°á»›c NWC, OCFâ€¦

## 9. API / dá»¯ liá»‡u

| Method | Resource |
|--------|----------|
| POST | `/formulas/{id}/test-run` |
| GET/POST | `/formulas/test-cases` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| Thiáº¿u biáº¿n | *"Nháº­p Ä‘á»§ biáº¿n Ä‘áº§u vÃ o."* |
| FAIL | Badge Ä‘á» + diff sá»‘ |

## 11. UAT tá»‘i thiá»ƒu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-SETFORM02-01 | #4 OCF sample | Cháº¡y thá»­ | PASS + log bÆ°á»›c |
| UAT-SETFORM02-02 | Ká»³ vá»ng sai | Cháº¡y | FAIL hiá»ƒn thá»‹ |

## 12. Cáº§n bá»• sung? (review)

| # | Thiáº¿u | Má»©c | Äá» xuáº¥t |
|---|-------|:---:|---------|
| 1 | **Portfolio: MERGE â†’ FORM-01** panel TÃ­nh thá»­ | P1 | Suite CI cÃ³ thá»ƒ giá»¯ backend; UI demo gá»™p |
| 2 | Suite test CI | P1 | BE pipeline |

## 13. LiÃªn káº¿t

- Parent: [06-phan-he-cong-thuc.md](..\..\..\..\archive\fn-sceen\financial-screens\06-phan-he-cong-thuc.md)
- FORM-02: [MAIN-FORM-02.md](../MAIN-FORM-02/)
