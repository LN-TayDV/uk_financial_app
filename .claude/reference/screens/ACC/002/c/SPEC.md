# ACC-002c â€” RÃºt tiá»n Modal

| | |
|--|--|
| **Loáº¡i** | Modal |
| **PhÃ¢n há»‡** | ACC |
| **Parent** | [ACC-001a](../../001/a/SPEC.md), [ACC-002a](../a/SPEC.md) |
| **Priority** | P0 |
| **Äá»™ chÃ­n** | A |

---

## 1. Má»¥c Ä‘Ã­ch

Modal rÃºt tiá»n tá»« tÃ i khoáº£n.

## 2. User story

> LÃ  **nhÃ  Ä‘áº§u tÆ°**, tÃ´i muá»‘n **rÃºt tiá»n tá»« tÃ i khoáº£n**, Ä‘á»ƒ **chuyá»ƒn tiá»n vá» tÃ i khoáº£n ngÃ¢n hÃ ng**.

## 3. Äiá»u kiá»‡n vÃ o

| Tá»« | Äiá»u kiá»‡n |
|-----|-----------|
| ACC-001 | Click "RÃºt tiá»n" |
| ACC-002 | Click "RÃºt tiá»n" |

## 4. Bá»‘ cá»¥c (wire)

```
â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚ RÃºt tiá»n                          âœ• â”‚
â”œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚ Sá»‘ tÃ i khoáº£n                         â”‚
â”‚ [1234567890 - VietinBank]           â”‚
â”‚                                        â”‚
â”‚ Sá»‘ tiá»n rÃºt *                        â”‚
â”‚ [5.000.000                           ]   Ä‘
â”‚                                        â”‚
â”‚ Kháº£ dá»¥ng: 50.000.000 Ä‘             â”‚
â”‚                                        â”‚
â”‚ NgÃ¢n hÃ ng nháº­n *                     â”‚
â”‚ [VietinBank                    â–¼]   â”‚
â”‚                                        â”‚
â”‚ Sá»‘ tÃ i khoáº£n *                       â”‚
â”‚ [9876543210                          ]   â”‚
â”‚                                        â”‚
â”‚ TÃªn chá»§ tÃ i khoáº£n                    â”‚
â”‚ [Nguyá»…n VÄƒn A                       ]   â”‚
â”‚                                        â”‚
â”‚ PhÃ­ rÃºt tiá»n: 11.000 Ä‘              â”‚
â”‚ Thá»±c nháº­n: 4.989.000 Ä‘              â”‚
â”‚                                        â”‚
â”‚ Thá»i gian xá»­ lÃ½: 1-3 ngÃ y lÃ m viá»‡câ”‚
â”‚                                        â”‚
â”œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¤
â”‚          [Há»§y]  [XÃ¡c nháº­n rÃºt]     â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

## 5. TrÆ°á»ng & control

| MÃ£ | NhÃ£n | Kiá»ƒu | BB | Validation |
|----|-------|------|:--:|------------|
| accountId | TÃ i khoáº£n | Display | | Read-only |
| availableBalance | Kháº£ dá»¥ng | Display | | Read-only |
| amount | Sá»‘ tiá»n | Number | âœ“ | > 0, â‰¤ available_balance, â‰¤ max_withdraw |
| bankCode | NgÃ¢n hÃ ng | Select | âœ“ | Required |
| bankAccountNumber | STK | Text | âœ“ | Required, valid bank account |
| bankAccountName | TÃªn chá»§ TK | Text | âœ“ | Required |

## 6. Validation Rules

| Rule | Message |
|------|---------|
| amount > 0 | "Sá»‘ tiá»n pháº£i lá»›n hÆ¡n 0" |
| amount <= available_balance | "Sá»‘ tiá»n vÆ°á»£t quÃ¡ sá»‘ dÆ° kháº£ dá»¥ng" |
| amount <= max_withdraw | "Sá»‘ tiá»n vÆ°á»£t quÃ¡ háº¡n má»©c rÃºt" |
| bankAccountNumber required | "Vui lÃ²ng nháº­p sá»‘ tÃ i khoáº£n" |
| bankAccountName required | "Vui lÃ²ng nháº­p tÃªn chá»§ tÃ i khoáº£n" |

## 7. HÃ nh Ä‘á»™ng

| NÃºt | Káº¿t quáº£ |
|-----|---------|
| **XÃ¡c nháº­n rÃºt** | POST /api/accounts/:id/withdraw |
| **Há»§y** | ÄÃ³ng modal |

## 8. API / dá»¯ liá»‡u

| Method | Resource |
|--------|----------|
| POST | /api/accounts/:id/withdraw |

## 9. Withdrawal Summary Calculation

```
Fee = amount Ã— fee_rate (0.1%, min 10.000, max 50.000)
Net = amount - fee
Processing time: 1-3 business days
```

## 10. Success Flow

1. Validate form
2. POST /api/accounts/:id/withdraw
3. Show success with processing time
4. Close modal after confirmation
5. Refresh ACC-001/ACC-002

## 11. LiÃªn káº¿t

- Parent: [ACC-001a](../../001/a/SPEC.md), [ACC-002a](../a/SPEC.md)
