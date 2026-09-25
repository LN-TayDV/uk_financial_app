# ACC-002b â€” Náº¡p tiá»n Modal

| | |
|--|--|
| **Loáº¡i** | Modal |
| **PhÃ¢n há»‡** | ACC |
| **Parent** | [ACC-001a](../../001/a/SPEC.md), [ACC-002a](../a/SPEC.md) |
| **Priority** | P0 |
| **Äá»™ chÃ­n** | A |

---

## 1. Má»¥c Ä‘Ã­ch

Modal náº¡p tiá»n vÃ o tÃ i khoáº£n.

## 2. User story

> LÃ  **nhÃ  Ä‘áº§u tÆ°**, tÃ´i muá»‘n **náº¡p tiá»n vÃ o tÃ i khoáº£n**, Ä‘á»ƒ **bá»• sung vá»‘n Ä‘áº§u tÆ°**.

## 3. Äiá»u kiá»‡n vÃ o

| Tá»« | Äiá»u kiá»‡n |
|-----|-----------|
| ACC-001 | Click "Náº¡p tiá»n" |
| ACC-002 | Click "Náº¡p tiá»n" |

## 4. Bá»‘ cá»¥c (wire)

```
â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ Náº¡p tiá»n                          âœ• â”‚
â”œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚ Sá»‘ tÃ i khoáº£n                         â”‚
â”‚ [1234567890 - VietinBank]           â”‚
â”‚                                        â”‚
â”‚ Sá»‘ tiá»n náº¡p *                        â”‚
â”‚ [10.000.000                          ]   Ä‘
â”‚                                        â”‚
â”‚ PhÆ°Æ¡ng thá»©c thanh toÃ¡n *             â”‚
â”‚ [Chuyá»ƒn khoáº£n ngÃ¢n hÃ ng    â–¼]     â”‚
â”‚                                        â”‚
â”‚ Ná»™i dung chuyá»ƒn khoáº£n                â”‚
â”‚ [NAP_1234567890                    ]   â”‚
â”‚                                        â”‚
â”‚ â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• â”‚
â”‚ ThÃ´ng tin chuyá»ƒn khoáº£n:             â”‚
â”‚ NgÃ¢n hÃ ng: VietinBank               â”‚
â”‚ STK: 1234567890                     â”‚
â”‚ ND: NAP_1234567890                  â”‚
â”‚                                        â”‚
â”œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚          [Há»§y]  [XÃ¡c nháº­n náº¡p]     â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

## 5. TrÆ°á»ng & control

| MÃ£ | NhÃ£n | Kiá»ƒu | BB | Validation |
|----|-------|------|:--:|------------|
| accountId | TÃ i khoáº£n | Display | | Read-only |
| amount | Sá»‘ tiá»n | Number | âœ“ | > 0, â‰¤ max_deposit |
| paymentMethod | PhÆ°Æ¡ng thá»©c | Select | âœ“ | BANK_TRANSFER, CARD |
| reference | Ná»™i dung CK | Text | | Auto-generated |

## 6. Validation Rules

| Rule | Message |
|------|---------|
| amount > 0 | "Sá»‘ tiá»n pháº£i lá»›n hÆ¡n 0" |
| amount <= max_deposit | "Sá»‘ tiá»n vÆ°á»£t quÃ¡ háº¡n má»©c" |
| paymentMethod required | "Vui lÃ²ng chá»n phÆ°Æ¡ng thá»©c" |

## 7. HÃ nh Ä‘á»™ng

| NÃºt | Káº¿t quáº£ |
|-----|---------|
| **XÃ¡c nháº­n náº¡p** | POST /api/accounts/:id/deposit |
| **Há»§y** | ÄÃ³ng modal |

## 8. API / dá»¯ liá»‡u

| Method | Resource |
|--------|----------|
| POST | /api/accounts/:id/deposit |

## 9. Success Flow

1. Validate form
2. POST /api/accounts/:id/deposit
3. Show success with payment info
4. Close modal after 3 seconds
5. Refresh ACC-001/ACC-002

## 10. LiÃªn káº¿t

- Parent: [ACC-001a](../../001/a/SPEC.md), [ACC-002a](../a/SPEC.md)
