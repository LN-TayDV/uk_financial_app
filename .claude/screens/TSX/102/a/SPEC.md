# TSX-102 — Period spine & horizon hệ thống

|                   |                                                                      |
|-------------------|----------------------------------------------------------------------|
| **Loại**          | Setting                                                              |
| **Phân hệ**       | TS                                                                   |
| **Parent**        | [09-phan-he-phan-tich-da-ky.md](../../09-phan-he-phan-tich-da-ky.md) |
| **Menu**          | Phân tích đa kỳ → Cài đặt → Period spine                             |
| **Persona chính** | QTV, KTT                                                             |
| **Priority MVP**  | P1                                                                   |
| **Độ chín**       | C                                                                    |

---

## 1. Mục đích (1–2 câu)

Giới hạn lịch sử (60M/20Q/10Y), năm tài chính và quy tắc hiển thị nháp trên spine.

## 2. User story

> Là **QTV**, tôi muốn **đặt horizon tối đa và tháng bắt đầu năm TC**, để **bulk DATA-06 và TS query nhất quán**.

## 3. Điều kiện vào / Deep-link

| Từ         | Điều kiện  | Đến tiếp |
|------------|------------|----------|
| Triển khai | Sau SYS-01 | TSX-102  |

## 4. Bố cục (wire)

```
┌─ Period spine hệ thống ──────────────────────────────────────────────────────────┐
│ Max tháng | Max năm | Tháng NT bắt đầu (SYS) | Cho future actual | Hiện nháp CFO  │
│ [Lưu] [Hủy]                                                                      │
└──────────────────────────────────────────────────────────────────────────────────┘
```

*Wire §4 — **invented**.*

## 5. Trường & control

| Mã                     | Nhãn VN       | Kiểu     | BB | Nguồn / Ghi chú |
|------------------------|---------------|----------|:--:|-----------------|
| `MaxHistoryMonths`     | Max tháng     | Số       | ✓  | 60              |
| `MaxHistoryYears`      | Max năm       | Số       | ✓  | 10              |
| `FiscalYearStartMonth` | Tháng NT      | Số       |    | Từ SYS-01       |
| `AllowFutureActual`    | Future actual | Checkbox |    | false           |
| `ShowUncertified`      | Hiện nháp     | Checkbox |    | true + badge    |

## 6. Table · Chart · Đa kỳ

N/A.

## 7. API / DTO

### Request DTOs

```typescript
// PUT /settings/ts/spine
interface UpdateSpineConfigDTO {
  maxHistoryMonths?: number;   // 1..120, required >= 3
  maxHistoryYears?: number;    // 1..20, required
  fiscalYearStartMonth?: number; // 1..12, synced from SYS-01
  displayRules?: SpineDisplayRulesVO;
}

interface SpineDisplayRulesVO {
  allowFutureActual: boolean;  // default false
  showUncertified: boolean;    // default true
}
```

### Result DTOs

```typescript
// GET /settings/ts/spine
interface SystemSpineConfigDTO {
  configId: string;
  maxHistoryMonths: number;     // 1..120
  maxHistoryYears: number;     // 1..20
  fiscalYearStartMonth: number; // 1..12, from SYS-01
  displayRules: SpineDisplayRulesVO;
  updatedAt: string;            // ISO 8601
  updatedBy: string;
}
```

---

## 8. Quy tắc & validation

1. DATA-06 H-03: dải max = TSX-102.
2. Max quý ≈ MaxHistoryMonths/3 (logic backend).

## 9. Empty / Error / Stale

| State                      | Copy VN                             |
|----------------------------|-------------------------------------|
| Giảm max < dữ liệu hiện có | Warn *"Một số view có thể cắt dải"* |

## 10. UAT tối thiểu

| ID             | Given                 | When               | Then             |
|----------------|-----------------------|--------------------|------------------|
| UAT-SETTS02-01 | Max 20Q               | DATA-06 upload 25Q | Từ chối vượt max |
| UAT-SETTS02-02 | ShowUncertified=false | TS Only CERT       | Ẩn nháp          |

## 11. Cần bổ sung? (review)

| # | Thiếu                             | Mức | Đề xuất     |
|---|-----------------------------------|:---:|-------------|
| 1 | MaxHistoryQuarters explicit field | P1  | Sync H-03   |
| 2 | **Form layout**                   | P0  | §4 invented |

## 12. Liên kết

- Parent: [09-phan-he-phan-tich-da-ky.md](../../09-phan-he-phan-tich-da-ky.md)
- DATA-06: [MAIN-DATA-06.md](../MAIN-DATA-06/)
- SYS-01: [SET-SYS-01.md](../SET-SYS-01/)
