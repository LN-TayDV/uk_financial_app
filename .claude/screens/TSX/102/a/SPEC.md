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

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Chọn pattern phù hợp từ §VII (SDL-A…I) dựa trên task.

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

## §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
>
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).

**STEP-3 KHÔNG được:**
- ❌ tạo lại bảng traceability với row mới
- ❌ thêm column không có trong step-2 §6.1
- ❌ thay đổi Domain Concept / DTO / ALGO / Use Case đã step-2 định
- ❌ invent screen item chưa có trong step-2 Screen Item Traceability

Nếu UI cần một item mà step-2 §6.6.1 chưa có → `DOMAIN_GAP`.

---

## §13 I18N Keys

| Key | Label |
|---|---|
|TSX102_1|Kỳ báo cáo spine & Dải kỳ hệ thống|
|TSX102_2|Kỳ báo cáo spine hệ thống|
| TSX102_3 | Max tháng lịch sử |
| TSX102_4 | Max năm lịch sử |
| TSX102_5 | Tháng NT bắt đầu |
| TSX102_6 | Đã đồng bộ từ SYS-01 |
| TSX102_7 | Cho phép actual tương lai |
| TSX102_8 | Hiện nháp CFO |
| TSX102_9 | Xem trước badge nháp |
| TSX102_10 | Tương đương ~{n} quý |
| TSX102_11 | Lưu |
| TSX102_12 | Hủy |
| TSX102_13 | Giá trị phải trong khoảng hợp lệ |
| TSX102_14 | Một số view có thể bị cắt dải |
| TSX102_15 | Đang tải cấu hình... |
| TSX102_16 | Cấu hình đã được lưu |
| TSX102_17 | Đã xảy ra lỗi khi lưu. |
| TSX102_18 | 3–120 tháng (mặc định: 60) |
| TSX102_19 | 1–20 năm (mặc định: 10) |
| TSX102_20 | Ảnh hưởng dữ liệu |

**§13 total: 20 keys. Format: `{BC}_{N}`. Status: PASS.**

---

## 14. UAT tối thiểu

| ID             | Given                 | When               | Then             |
|----------------|-----------------------|--------------------|------------------|
| UAT-SETTS02-01 | Max 20Q               | DATA-06 upload 25Q | Từ chối vượt max |
| UAT-SETTS02-02 | ShowUncertified=false | TS Only CERT       | Ẩn nháp          |

## 15. Cần bổ sung? (review)

| # | Thiếu                             | Mức | Đề xuất     |
|---|-----------------------------------|:---:|-------------|
| 1 | MaxHistoryQuarters explicit field | P1  | Sync H-03   |
| 2 | **Form layout**                   | P0  | §4 invented |

## 16. Liên kết

- Parent: [09-phan-he-phan-tich-da-ky.md](../../09-phan-he-phan-tich-da-ky.md)
- DATA-06: [MAIN-DATA-06.md](../MAIN-DATA-06/)
- SYS-01: [SET-SYS-01.md](../SET-SYS-01/)
