# TSX-101 — Bộ metric yêu thích & dải kỳ mặc định

|                   |                                                                      |
|-------------------|----------------------------------------------------------------------|
| **Loại**          | Setting                                                              |
| **Phân hệ**       | TS                                                                   |
| **Parent**        | [09-phan-he-phan-tich-da-ky.md](../../09-phan-he-phan-tich-da-ky.md) |
| **Menu**          | Phân tích đa kỳ → Cài đặt → View & preset                            |
| **Persona chính** | CFO, KTT, QTV                                                        |
| **Priority MVP**  | P1                                                                   |
| **Độ chín**       | C                                                                    |

---

## 1. Mục đích (1–2 câu)

Lưu grain/horizon mặc định, metric yêu thích và preset pack cho TS-01/TS-02.

## 2. User story

> Là **CFO**, tôi muốn **mở TS Hub với 12 quý và pack Sinh lời sẵn**, để **không phải chọn lại mỗi lần**.

## 3. Điều kiện vào / Deep-link

| Từ             | Điều kiện | Đến tiếp          |
|----------------|-----------|-------------------|
| TS settings    | —         | TSX-101           |
| TS-01 Lưu view | —         | Cập nhật favorite |

## 4. Bố cục (wire)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Chọn pattern phù hợp từ §VII (SDL-A…I) dựa trên task.

```
┌─ Mặc định workspace ─────────────────────────────────────────────────────────────┐
│ Grain mặc định | Horizon lùi | Mode mở | Metric yêu thích (multi)               │
├─ Preset packs (JSON editor hoặc grid) ───────────────────────────────────────────┤
│ [Lưu] [Hủy] [Khôi phục mặc định]                                                 │
└──────────────────────────────────────────────────────────────────────────────────┘
```

*Wire §4 — **invented**.*

## 5. Trường & control

| Mã                   | Nhãn VN          | Kiểu      | BB | Nguồn / Ghi chú |
|----------------------|------------------|-----------|:--:|-----------------|
| `DefaultGrain`       | Grain mặc định   | Dropdown  | ✓  | Q               |
| `DefaultHorizonBack` | Horizon lùi      | Dropdown  | ✓  | 12Q/24M/5Y      |
| `FavoriteMetrics[]`  | Metric yêu thích | Multi     |    | ROE, DSO…       |
| `PresetPacks`        | Gói preset       | JSON/Grid |    | §3.2 TS parent  |
| `OpenMode`           | Mode mở          | Enum      | ✓  | RANGE           |

## 6. Table · Chart · Đa kỳ

N/A.

## 7. API / DTO

### Request DTOs

```typescript
// PUT /settings/ts/views
interface UpdateWorkspaceSettingsDTO {
  defaultGrain?: 'M' | 'Q' | 'Y';
  defaultHorizonBack?: {
    value: number;             // e.g. 12
    unit: 'Q' | 'M' | 'Y';   // e.g. 'Q' → 12Q
  };
  openMode?: 'RANGE' | 'YTD' | 'QTD' | 'MTD' | 'CAGR';
  favoriteMetricIds?: string[]; // KPI codes e.g. ['ROE', 'DSO']
  presetPacks?: PresetPackVO[];
}
```

### Result DTOs

```typescript
// GET /settings/ts/views
interface UserWorkspaceSettingsDTO {
  defaultGrain: 'M' | 'Q' | 'Y';       // Grain mặc định
  defaultHorizonBack: {
    value: number;
    unit: 'Q' | 'M' | 'Y';
  };
  openMode: 'RANGE' | 'YTD' | 'QTD' | 'MTD' | 'CAGR';
  favoriteMetricIds: string[];
  presetPacks: PresetPackVO[];
}

interface PresetPackVO {
  packId: string;              // Unique ID
  packName: string;            // e.g. "Sinh lời", "Thanh khoản"
  metricIds: string[];         // 1..8 KPI codes
  isDefault: boolean;
}
```

---

## 8. Quy tắc & validation

1. Horizon không vượt SET-TS-02 max.
2. Preset pack tên unique.

## 9. Empty / Error / Stale

| State    | Copy VN                      |
|----------|------------------------------|
| Chưa lưu | Dùng system default 8Q RANGE |

## 10. UAT tối thiểu

| ID             | Given           | When     | Then         |
|----------------|-----------------|----------|--------------|
| UAT-SETTS01-01 | Lưu 12Q + ROE   | Mở TS-01 | Prefill đúng |
| UAT-SETTS01-02 | Preset Sinh lời | TS-02    | Load đủ hàng |

## 11. Cần bổ sung? (review)

| # | Thiếu                             | Mức | Đề xuất     |
|---|-----------------------------------|:---:|-------------|
| 1 | UI editor preset (không JSON thô) | P1  | UX          |
| 2 | **Form layout**                   | P0  | §4 invented |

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
| TSX101_1 | Cài đặt View & Preset |
| TSX101_2 | Mặc định workspace |
|TSX101_3|Độ mịn mặc định|
| TSX101_4 | Tháng |
| TSX101_5 | Quý |
| TSX101_6 | Năm |
|TSX101_7|Dải kỳ lùi mặc định|
| TSX101_8 | Mode mở |
| TSX101_9 | Dải |
| TSX101_10 | YTD |
| TSX101_11 | QTD |
|TSX101_12|Chỉ tiêu yêu thích|
| TSX101_13 | Gói preset |
| TSX101_14 | Tên gói |
| TSX101_15 | Chỉ tiêu |
| TSX101_16 | Mặc định |
| TSX101_17 | Tạo gói mới |
| TSX101_18 | Xóa gói |
| TSX101_19 | Lưu |
| TSX101_20 | Hủy |
| TSX101_21 | Khôi phục mặc định |
|TSX101_22|Dải kỳ vượt quá giới hạn TSX-102|
| TSX101_23 | Đang tải cài đặt... |
| TSX101_24 | Cài đặt đã được lưu |
| TSX101_25 | Đã xảy ra lỗi khi lưu. |

**§13 total: 25 keys. Format: `{BC}_{N}`. Status: PASS.**

---

## 14. Liên kết

- Parent: [09-phan-he-phan-tich-da-ky.md](../../09-phan-he-phan-tich-da-ky.md)
- TS-02: [MAIN-TS-02.md](../MAIN-TS-02/)
