# CAS-102 — Kịch bản Dự báo Dòng tiền

|                   |                                                          |
|-------------------|----------------------------------------------------------|
| **Loại**          | Setting                                                  |
| **Phân hệ**       | CF                                                       |
| **Parent**        | [01-phan-he-dong-tien.md](../../01-phan-he-dong-tien.md) |
| **Menu**          | Dòng tiền → Cài đặt → Kịch bản dự báo                    |
| **Persona chính** | KTT, CFO                                                 |
| **Priority MVP**  | P0                                                       |
| **Độ chín**       | C                                                        |

---

## 1. Mục đích (1–2 câu)

Định nghĩa kịch bản Cơ sở/Lạc quan/Thận trọng với hệ số giả định và ngưỡng tiền mặt an toàn cho CF-02.

## 2. User story

> Là **CFO**, tôi muốn **tạo kịch bản Thận trọng với trễ thu +15 ngày**, để **stress-test dự báo thanh khoản**.

## 3. Điều kiện vào / Deep-link

| Từ    | Điều kiện        | Đến tiếp |
|-------|------------------|----------|
| CF-02 | Cài đặt kịch bản | CAS-102  |

## 4. Bố cục (wire)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Chọn pattern phù hợp từ §VII (SDL-A…I) dựa trên task.

```
┌─ Grid kịch bản ──────────────────────────────────────────────────────────────────┐
│ Tên | Giảm DT% | Trễ thu (ngày) | Δ lãi vay% | Ngưỡng an toàn | Mặc định | [Sửa] │
├─ [Thêm kịch bản] [Lưu tất cả] [Hủy] [Đặt mặc định] ────────────────────────────────┤
└──────────────────────────────────────────────────────────────────────────────────┘
```

*Wire §4 — **invented** (parent field-only).*

## 5. Trường & control

| Mã                    | Nhãn VN           | Kiểu      | BB | Nguồn / Ghi chú   |
|-----------------------|-------------------|-----------|:--:|-------------------|
| `TenKichBan`          | Tên kịch bản      | Text      | ✓  | VD: Thận trọng Q3 |
| `HeSoGiamDoanhThu`    | Giảm doanh thu    | %         |    | 10–30% xấu        |
| `SoNgayTreThu`        | Trễ thu thêm      | Số nguyên |    | +7/+15/+30        |
| `BienDongLaiSuat`     | Biến động lãi vay | %         |    |                   |
| `NguongTienMatAnToan` | Ngưỡng TM an toàn | Tiền      | ✓  | CF-02 alert       |
| `MacDinh`             | Mặc định          | Checkbox  |    | Chỉ 1/DN          |

## 6. Table · Chart · Đa kỳ

N/A.

## 7. API / DTO

### 7.1 Query DTO

```typescript
// GET /settings/cf/scenarios
interface ScenarioQuery {
    organizationId?: string;
}
```

### 7.2 Result DTO

```typescript
// ForecastScenarioDTO — one forecast scenario configuration
interface ForecastScenarioDTO {
    scenarioId: string;               // UUID
    tenKichBan: string;              // Tên kịch bản
    heSoGiamDoanhThu: number;        // 0–100 %, revenue decline factor
    soNgayTreThu: number;            // extra days of AR collection delay
    bienDongLaiSuat: number;         // interest rate change %
    nguongTienMatAnToan: Money;     // safety threshold for alert
    macDinh: boolean;               // only one per DN can be true
    createdAt: string;              // ISO datetime
    updatedAt: string;              // ISO datetime
}

// ScenarioListDTO
interface ScenarioListDTO {
    scenarios: ForecastScenarioDTO[];
    defaultScenarioId: string | null;
}
```

### 7.3 Command DTO

```typescript
// PUT /settings/cf/scenarios — full list replace
interface UpdateScenariosCommand {
    scenarios: ForecastScenarioDTO[];
}

// POST /settings/cf/scenarios
interface CreateScenarioCommand {
    tenKichBan: string;
    heSoGiamDoanhThu?: number;    // default 0
    soNgayTreThu?: number;        // default 0
    bienDongLaiSuat?: number;     // default 0
    nguongTienMatAnToan: Money;
    macDinh?: boolean;            // default false
}

// DELETE /settings/cf/scenarios/{id}
interface DeleteScenarioCommand {
    scenarioId: string;
}
```

### 7.4 Actions

| Nút               | Kết quả      | Quyền    |
|-------------------|--------------|----------|
| **Thêm kịch bản** | Row mới      | KTT, CFO |
| **Lưu**           | Lưu tất cả   | KTT, CFO |
| **Đặt mặc định**  | Bỏ tick khác | CFO      |
| **Hủy**           | Discard      | KTT      |

## 8. Quy tắc & validation

1. Chỉ một `MacDinh=true`.
2. NguongTienMatAnToan > 0.
3. Tên kịch bản unique.

## 9. API / dữ liệu

| Method  | Resource                 |
|---------|--------------------------|
| GET/PUT | `/settings/cf/scenarios` |

## 10. Empty / Error / Stale

| State          | Copy VN                          |
|----------------|----------------------------------|
| Chưa kịch bản  | CF-02 block *"Chưa có kịch bản"* |
| Không mặc định | Warn — dùng Cơ sở đầu tiên       |

## 11. UAT tối thiểu

| ID             | Given                    | When | Then               |
|----------------|--------------------------|------|--------------------|
| UAT-SETCF02-01 | 2 kịch bản, đặt mặc định | Lưu  | CF-02 prefill đúng |
| UAT-SETCF02-02 | Thiếu ngưỡng an toàn     | Lưu  | Validation lỗi     |

## 12. Cần bổ sung? (review)

| # | Thiếu                         | Mức | Đề xuất     |
|---|-------------------------------|:---:|-------------|
| 1 | **Grid layout + inline edit** | P0  | §4 invented |
| 2 | Preview tác động lên CF-02    | P1  | UX          |

## 14. Liên kết

- Parent: [01-phan-he-dong-tien.md](../../01-phan-he-dong-tien.md)
- CF-02: [MAIN-CF-02.md](../MAIN-CF-02/)

## §13 I18N Keys

| Key | Label |
|---|---|
| CAS102_1 | Tên kịch bản |
| CAS102_2 | Giảm doanh thu |
| CAS102_3 | Trễ thu thêm |
| CAS102_4 | Biến động lãi vay |
| CAS102_5 | Ngưỡng TM an toàn |
| CAS102_6 | Mặc định |
| CAS102_7 | Thêm kịch bản |
| CAS102_8 | Lưu tất cả |
| CAS102_9 | Đặt mặc định |
| CAS102_10 | Hủy |
| CAS102_11 | Bảng kịch bản |
| CAS102_12 | Chỉnh sửa |
| CAS102_13 | Kịch bản dự báo |
| CAS102_14 | Chưa có kịch bản |
| CAS102_15 | Không mặc định |
| CAS102_16 | Tên kịch bản bắt buộc |
| CAS102_17 | Ngưỡng an toàn bắt buộc |
| CAS102_18 | Tên kịch bản trùng |
| CAS102_19 | Ngày |
| CAS102_20 | % |
| CAS102_21 | Tiền |
| CAS102_22 | Báo cáo LCTT |
| CAS102_23 | Nguồn dữ liệu |
| CAS102_24 | Chạy dự báo |
| CAS102_25 | Xuất |
