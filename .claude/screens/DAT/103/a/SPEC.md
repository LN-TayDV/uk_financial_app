# DAT-103 — Ngưỡng stale & cảnh báo thiếu field

|                   |                                                  |
|-------------------|--------------------------------------------------|
| **Loại**          | Setting                                          |
| **Phân hệ**       | DATA                                             |
| **Parent**        | [04-nguon-du-lieu.md](../../04-nguon-du-lieu.md) |
| **Menu**          | Nguồn dữ liệu → Cài đặt → Stale & cảnh báo       |
| **Persona chính** | QTV, KTT                                         |
| **Priority MVP**  | P1                                               |
| **Độ chín**       | C                                                |

---

## 1. Mục đích (1–2 câu)

Định nghĩa số ngày coi là stale theo loại nguồn và ngưỡng lệch tiền BCTC–NH; email cảnh báo.

## 2. User story

> Là **KTT**, tôi muốn **nhận cảnh báo khi sao kê quá 2 ngày hoặc lệch BCTC**, để **HOME và CF không hiển thị số cũ im
lặng**.

## 3. Điều kiện vào / Deep-link

| Từ            | Điều kiện | Đến tiếp |
|---------------|-----------|----------|
| DATA settings | —         | DAT-103  |

## 4. Bố cục (wire)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: **SDL-A rút gọn** (Setting Form) với zones Z-CMD / Z-WORK.

```
┌─ Z-CMD ────────────────────────────────────────────────────────────────────────┐
│ [NAV ← Back]  "Ngưỡng stale & cảnh báo"   [Primary Lưu] [SEC Hủy] [SEC Test]   │
├─────────────────────────────────────────────────────────────────────────────────┤
│ Z-WORK:                                                                        │
│ ┌─ SECTION 1: NGƯỠNG STALE THEO NGUỒN ───────────────────────────────────────┐ │
│ │ Stale BCTC (ngày) *  [__]  Mặc định: 30 quý / 7 tháng                      │ │
│ │ Stale NH (ngày) *    [__]  Mặc định: 2                                     │ │
│ │ Stale AR/AP (ngày) * [__]  Mặc định: 3                                     │ │
│ └─────────────────────────────────────────────────────────────────────────────┘ │
│ ┌─ SECTION 2: NGƯỠNG LỆCH & CẢNH BÁO ────────────────────────────────────────┐ │
│ │ Lệch BCTC–NH (%) *  [__]  Warn ngưỡng                                       │ │
│ │ Email cảnh báo *    [____________]  (multi, comma-separated)                │ │
│ │ Kênh cảnh báo       [▼____]  EMAIL / IN_APP / SMS (multi-select)            │ │
│ └─────────────────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────────────┘
```

**ALGO Mapping in Wireframe:**

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| Stale BCTC input | ALGO-DAT103-001 | `UpdateStaleThresholdDTO.soNgayStaleBCTC` |
| Stale BANK input | ALGO-DAT103-001 | `UpdateStaleThresholdDTO.soNgayStaleBANK` |
| Stale ARAP input | ALGO-DAT103-001 | `UpdateStaleThresholdDTO.soNgayStaleARAP` |
| Lệch BCTC-NH input | ALGO-DAT103-001 | `UpdateStaleThresholdDTO.nguongLechTienBctcNh` |
| Email input | ALGO-DAT103-001 | `UpdateStaleThresholdDTO.emailCanhBao` |
| Kênh cảnh báo multi | ALGO-DAT103-001 | `UpdateStaleThresholdDTO.kenhCanhBao` |
| Save button | ALGO-DAT103-002 | `PUT /settings/data/stale-thresholds` |
| Test button | ALGO-DAT103-003 | `POST /settings/data/stale-thresholds/test` |

*Wire §4 — SDL-A rút gọn compliant.*

## 5. Trường & control

| Mã                     | Nhãn VN            | Kiểu        | BB | Nguồn / Ghi chú           |
|------------------------|--------------------|-------------|:--:|---------------------------|
| `SoNgayStale_BCTC`     | Stale BCTC (ngày)  | Số          | ✓  | Mặc định 30 quý / 7 tháng |
| `SoNgayStale_BANK`     | Stale NH (ngày)    | Số          | ✓  | Mặc định 2                |
| `SoNgayStale_ARAP`     | Stale AR/AP (ngày) | Số          | ✓  | Mặc định 3                |
| `NguongLechTienBctcNh` | Lệch BCTC–NH       | % hoặc tiền | ✓  | Warn                      |
| `EmailCanhBao`         | Email cảnh báo     | Email       | ✓  |                           |

## 6. Table · Chart · Đa kỳ

N/A.

## 7. API / DTO

| Method  | Resource                          | DTO                                           |
|---------|-----------------------------------|-----------------------------------------------|
| GET     | `/settings/data/stale-thresholds` | → `StaleThresholdDTO`                          |
| PUT     | `/settings/data/stale-thresholds` | `UpdateStaleThresholdDTO` → `StaleThresholdDTO` |
| POST    | `/settings/data/stale-thresholds/test` | `TestNotificationDTO` → `{ ok: boolean }` |

### 7.1 Request DTO

```typescript
interface UpdateStaleThresholdDTO {
    soNgayStaleBCTC?: number;
    soNgayStaleBANK?: number;
    soNgayStaleARAP?: number;
    nguongLechTienBctcNh?: number;
    emailCanhBao?: string[];
    kenhCanhBao?: ('EMAIL' | 'IN_APP' | 'SMS')[];
}

interface TestNotificationDTO {
    email?: string;
    kenh: 'EMAIL' | 'IN_APP' | 'SMS';
}
```

### 7.2 Result DTO

```typescript
interface StaleThresholdDTO {
    soNgayStaleBCTC: number;
    soNgayStaleBANK: number;
    soNgayStaleARAP: number;
    nguongLechTienBctcNh: number;
    emailCanhBao: string[];
    kenhCanhBao: ('EMAIL' | 'IN_APP' | 'SMS')[];
    updatedAt: string;
    updatedBy: string;
}
```

### 7.3 Enums

| Enum         | Values                                   |
|--------------|------------------------------------------|
| `KenhCanhBao`| `EMAIL` (Email), `IN_APP` (In-app), `SMS` (SMS) |

## 8. Hành động

| Nút               | Kết quả           | Quyền    |
|-------------------|-------------------|----------|
| **Lưu**           | Áp dụng ngưỡng    | QTV, KTT |
| **Hủy**           | Discard           | QTV      |
| **Gửi email thử** | Test notification | QTV      |

## 9. Quy tắc & validation

1. Số ngày stale ≥ 1.
2. Email hợp lệ format.
3. Thay đổi → re-evaluate ma trận DATA-01.

## 9. API / dữ liệu

| Method  | Resource                          |
|---------|-----------------------------------|
| GET/PUT | `/settings/data/stale-thresholds` |

## 10. Empty / Error / Stale

| State             | Copy VN                          |
|-------------------|----------------------------------|
| Mặc định hệ thống | Hiển thị gợi ý trong placeholder |

## 11. UAT tối thiểu

| ID               | Given                   | When    | Then         |
|------------------|-------------------------|---------|--------------|
| UAT-SETDATA03-01 | NH stale=2, asOf+3 ngày | DATA-01 | Ô NH = Stale |
| UAT-SETDATA03-02 | Lệch 5% > ngưỡng 2%     | CF-01   | Banner warn  |

## 12. Cần bổ sung? (review)

| # | Thiếu                       | Mức | Đề xuất       |
|---|-----------------------------|:---:|---------------|
| 1 | Khác biệt stale M vs Q BCTC | P1  | Logic backend |
| 2 | **Form layout**             | P0  | §4 invented   |

## 13. I18N Keys

| Key | Label |
|---|---|
|DAT103_1|Lỗi thời BCTC (ngày)|
|DAT103_2|Lỗi thời NH (ngày)|
|DAT103_3|Lỗi thời AR/AP (ngày)|
| DAT103_4 | Lệch BCTC–NH |
| DAT103_5 | Email cảnh báo |
| DAT103_6 | Lưu |
| DAT103_7 | Hủy |
| DAT103_8 | Gửi email thử |
| DAT103_9 | Mặc định hệ thống |
| DAT103_10 | Ngưỡng BCTC (ngày) |
| DAT103_11 | Ngưỡng NH (ngày) |
| DAT103_12 | Ngưỡng AR/AP (ngày) |
| DAT103_13 | Lệch BCTC–NH (%) |
| DAT103_14 | Đang tải... |
| DAT103_15 | Không thể lưu cài đặt |

## 14. Liên kết

- Parent: [04-nguon-du-lieu.md](../../04-nguon-du-lieu.md)
- HOME stale: [HOME-00.md](../HOME-00/)
