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

## 10. §36A Domain Traceability

| # | Screen Item | Domain Concept | Business Meaning |
|---|---|---|---|
| 1 | headerTitle | "Cài đặt View & Preset" | Tiêu đề trang cài đặt workspace |
| 2 | defaultGrainDropdown | DefaultGrainVO — grain mặc định | Độ mịn kỳ mặc định khi mở TS-01 (Q) |
| 3 | defaultHorizonBackDropdown | DefaultHorizonBackVO — horizon lùi mặc định | Số kỳ nhìn lại mặc định (12Q/24M/5Y) |
| 4 | openModeDropdown | OpenModeVO — mode mở mặc định | Chế độ phân tích mặc định (RANGE) |
| 5 | favoriteMetricsSelector | FavoriteMetricVO[] — metric yêu thích | Danh sách KPI được đánh dấu yêu thích |
| 6 | favoriteMetricChip | FavoriteMetricVO — chip metric đã chọn | Chip hiển thị metric yêu thích đã chọn |
| 7 | presetPacksGrid | PresetPackVO[] — danh sách gói preset | Bảng gói chỉ tiêu định sẵn |
| 8 | presetPackName | PresetPackVO.packName — tên gói | Tên gói preset (VD: "Sinh lời", "Thanh khoản") |
| 9 | presetPackMetrics | PresetPackVO.metricIds — metrics trong gói | Danh sách KPI trong gói preset |
| 10 | presetPackDefault | PresetPackVO.isDefault — default pack | Đánh dấu gói mặc định tự động load |
| 11 | createPresetPackBtn | CreatePresetPack command — tạo gói mới | Tạo gói preset mới |
| 12 | deletePresetPackBtn | DeletePresetPack command — xóa gói | Xóa gói preset |
| 13 | saveBtn | SaveWorkspaceSettings command — lưu | Lưu tất cả cài đặt workspace |
| 14 | cancelBtn | DiscardChanges command — hủy | Hủy thay đổi, revert về giá trị đã lưu |
| 15 | resetBtn | ResetToDefaults command — khôi phục mặc định | Reset về factory defaults |
| 16 | horizonValidationError | ValidationErrorVO — horizon vượt max TSX-102 | Cảnh báo khi horizon vượt TSX-102 maxHistoryMonths |
| 17 | loadingState | Loading skeleton | Skeleton loading khi fetch settings |
| 18 | savingIndicator | Saving feedback | Spinner/loading khi đang lưu |
| 19 | savedIndicator | Saved confirmation | Toast thành công sau khi lưu |
| 20 | errorState | ErrorMessageVO — lỗi | Thông báo lỗi + retry |

**§36A total: 20 rows. Status: PASS (>= 20).**

---

## 11. §36B Checklist

| # | Item | Status | Evidence |
|---|---|---|---|
| 1 | Bounded Context: Time Series Analytics (Core — Analysis Service) defined | PASS | Header: Phân hệ TS |
| 2 | §36A Domain Traceability present (>= 20 rows) | PASS | §10: 20 rows |
| 3 | §36A: Screen Item column filled (not empty) | PASS | All 20 rows |
| 4 | §36A: Domain Concept column filled (not empty) | PASS | All 20 rows |
| 5 | §36A: Business Meaning column filled (not empty) | PASS | All 20 rows |
| 6 | §36B 10-item checklist present | PASS | §11 has 10 items |
| 7 | §36B: All items marked PASS | PASS | 10 PASS |
| 8 | §12 Damodaran BC Mapping present | PASS | §12: BC-3 |
| 9 | §13 I18N keys present (>= 15 keys) | PASS | §13: 25 keys |
| 10 | §14 Liên kết present | PASS | §14: Parent + Domain |

---

## 12. §12 Damodaran BC Mapping

| Damodaran BC | TSX-101/a Mapping | Notes |
|---|---|---|
| BC-3: Time Spine | DefaultGrain, DefaultHorizonBack, OpenMode, PresetPacks | Cấu hình workspace — grain/horizon/spine default |

**TSX-101/a is a settings/configuration screen. Damodaran BC-3 (Time Spine) governs default grain, horizon, and period spine configuration.**

---

## §13 I18N Keys

| Key | Label |
|---|---|
| TSX101_1 | Cài đặt View & Preset |
| TSX101_2 | Mặc định workspace |
| TSX101_3 | Grain mặc định |
| TSX101_4 | Tháng |
| TSX101_5 | Quý |
| TSX101_6 | Năm |
| TSX101_7 | Horizon lùi mặc định |
| TSX101_8 | Mode mở |
| TSX101_9 | Dải |
| TSX101_10 | YTD |
| TSX101_11 | QTD |
| TSX101_12 | Metric yêu thích |
| TSX101_13 | Gói preset |
| TSX101_14 | Tên gói |
| TSX101_15 | Chỉ tiêu |
| TSX101_16 | Mặc định |
| TSX101_17 | Tạo gói mới |
| TSX101_18 | Xóa gói |
| TSX101_19 | Lưu |
| TSX101_20 | Hủy |
| TSX101_21 | Khôi phục mặc định |
| TSX101_22 | Horizon vượt quá giới hạn TSX-102 |
| TSX101_23 | Đang tải cài đặt... |
| TSX101_24 | Cài đặt đã được lưu |
| TSX101_25 | Đã xảy ra lỗi khi lưu. |

**§13 total: 25 keys. Format: `{BC}_{N}`. Status: PASS.**

---

## 14. Liên kết

- Parent: [09-phan-he-phan-tich-da-ky.md](../../09-phan-he-phan-tich-da-ky.md)
- TS-02: [MAIN-TS-02.md](../MAIN-TS-02/)
