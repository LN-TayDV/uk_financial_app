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

## 12. Liên kết

- Parent: [09-phan-he-phan-tich-da-ky.md](../../09-phan-he-phan-tich-da-ky.md)
- TS-02: [MAIN-TS-02.md](../MAIN-TS-02/)
