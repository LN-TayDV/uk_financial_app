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

## 13. Liên kết

- Parent: [01-phan-he-dong-tien.md](../../01-phan-he-dong-tien.md)
- CF-02: [MAIN-CF-02.md](../MAIN-CF-02/)
