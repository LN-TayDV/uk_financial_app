# CFN-004 — Buồng Chỉ huy Chiến lược

|                   |                                                                  |
|-------------------|------------------------------------------------------------------|
| **Loại**          | Main                                                             |
| **Phân hệ**       | CFO                                                              |
| **Parent**        | [05-phan-he-phan-tich-cfo.md](../../05-phan-he-phan-tich-cfo.md) |
| **Menu**          | Phân tích CFO → Buồng chỉ huy                                    |
| **Persona chính** | CFO                                                              |
| **Priority MVP**  | P1                                                               |
| **Độ chín**       | B                                                                |

---

## 1. Mục đích (1–2 câu)

Mô phỏng what-if WC + **cơ cấu vốn / APV (Phase 5 #456–495)** → ROE, WACC, FCFE và gợi ý chiến lược tiếng Việt.

## 2. User story

> Là **CFO**, tôi muốn **kéo giả định WC hoặc kịch bản nợ/APV và xem tác động**, để **đề xuất hành động WC và cơ cấu vốn
**.

## 3. Điều kiện vào / Deep-link

| Từ       | Điều kiện    | Đến tiếp               |
|----------|--------------|------------------------|
| Menu CFO | —            | CFO-04                 |
| APAR/CF  | Insight link | CFO-04 prefill DSO/DPO |

## 4. Bố cục (wire)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Chọn pattern phù hợp từ §VII (SDL-A…I) dựa trên task.

```
┌─ Tab: [WC what-if] [Cơ cấu vốn / APV #456–495] ──────────────────────────────────┐
│ Tab1: Slider DSO/DPO/leverage · FCFE chart · heatmap · gợi ý VN                   │
│ Tab2: Scenario EBIT stress #488 · max APV #493 · debt path #491–495               │
│       Bảng so sánh Cơ sở vs Kịch bản · line/APV                                  │
└─ [Chạy] [Lưu kế hoạch] [So sánh] [? FORM #n] ────────────────────────────────────┘
```

## 5. Trường & control

| Mã                | Nhãn VN             | Kiểu      | BB | Nguồn / Ghi chú  |
|-------------------|---------------------|-----------|:--:|------------------|
| `GiaDinhDSO`      | Giả định DSO (ngày) | Slider    | ✓  | `#17` baseline   |
| `GiaDinhDPO`      | Giả định DPO (ngày) | Slider    | ✓  | `#19`            |
| `GiaDinhTyLeVay`  | Tỷ lệ nợ/(nợ+VCSH)  | Slider %  | ✓  |                  |
| `ROEMoPhong`      | ROE mô phỏng        | % out     |    |                  |
| `WACCMoPhong`     | WACC mô phỏng       | % out     |    | `#88` SET-CFO-01 |
| `FCFEMoPhong`     | FCFE                | Chart out |    | `#166`           |
| `ScenarioId`      | Kịch bản Phase5     | Enum      |    | `#456–495` pack  |
| `EbitStress`      | Stress EBIT         | %         |    | `#488`           |
| `MaxApv`          | Max APV / kết quả   | Tiền      |    | `#493`           |
| `HeatmapNhay`     | Ma trận nhạy        | Heatmap   |    | ±10%             |
| `DeXuatChienLuoc` | Gợi ý               | Text out  |    | Bullet VN        |

## 6. Table · Chart · Đa kỳ

|                       | Giá trị                    |
|-----------------------|----------------------------|
| AnalysisMode mặc định | SINGLE (kỳ SET-SYS-05)     |
| Grain · Horizon       | Q · 1 kỳ base + projection |
| Bảng                  | Heatmap biến × KPI         |
| Chart                 | FCFE Cơ sở vs Mô phỏng     |
| series_id             | `cfo.fcfe.sim`             |
| TC-01…05              | N/A (simulation)           |

## 7. API / DTO

| Method | Resource                 | DTO                                      |
|--------|--------------------------|------------------------------------------|
| POST   | `/cfo/command/simulate`  | `SimulateCommand` → `SimulateResult`     |
| POST   | `/cfo/command/save-plan` | `SavePlanCommand` → `StrategicPlanDTO`   |
| GET    | `/cfo/command/plans`     | `PlanQuery` → `StrategicPlanDTO[]`       |
| DELETE | `/cfo/command/plans/:id` | `DeletePlanCommand`                       |

### 7.1 Request DTO

```typescript
interface PlanQuery {
    organizationId?: string;
}

interface SimulateCommand {
    giaDinhDSO: number;       // days delta from baseline [-30,+30]
    giaDinhDPO: number;        // days delta from baseline [-30,+30]
    giaDinhTyLeVay: number;    // [0, 0.80]
    ebitStress?: number;       // [-0.5, 0] stress factor
    scenarioId?: string;
}

interface SavePlanCommand {
    planName: string;
    simulationId: string;
    assumptions: SimulationAssumptionsDTO;
    results: SimulationResultsDTO;
    deXuatChienLuoc: string[];
}

interface DeletePlanCommand {
    planId: string;
}
```

### 7.2 Result DTO

```typescript
interface SimulationAssumptionsDTO {
    giaDinhDSO: number;
    giaDinhDPO: number;
    giaDinhTyLeVay: number;
    ebitStress: number;
    scenarioId: string | null;
}

interface SimulationResultsDTO {
    roeMoPhong: number;
    waccMoPhong: number;
    fcfeMoPhong: number[];
    economicSpread: number;
    maxApv: number | null;
    deltaNwc: number;
    heatmapData: number[][];
    deXuatChienLuoc: string[];
}

interface SimulateResult {
    roeMoPhong: number;
    waccMoPhong: number;
    fcfeMoPhong: number[];
    economicSpread: number;
    heatmap: number[][];
    deXuatChienLuoc: string[];
    maxApv?: number;
}

interface StrategicPlanDTO {
    planId: string;
    planName: string;
    assumptions: SimulationAssumptionsDTO;
    results: SimulationResultsDTO;
    deXuatChienLuoc: string[];
    status: 'SAVED' | 'APPROVED';
    createdAt: string;
    updatedAt: string;
}

interface ComparisonResult {
    baselineRow: (string | number)[];
    simulationRow: (string | number)[];
    deltaRow: (string | number)[];
}
```

### 7.3 Enums

| Enum             | Values                                  |
|------------------|-----------------------------------------|
| `SimulationType` | `WC_WHATIF` (WC what-if), `CAPITAL_STRUCTURE` (Cơ cấu vốn/APV) |
| `PlanStatus`     | `SAVED` (Đã lưu), `APPROVED` (Đã duyệt) |

## 8. Hành động

| Nút                    | Kết quả                       | Quyền |
|------------------------|-------------------------------|-------|
| **Chạy mô phỏng**      | Tính lại KPI                  | CFO   |
| **Lưu thành kế hoạch** | Khóa kịch bản chỉ tiêu        | CFO   |
| **So sánh kịch bản**   | Tab Cơ sở / Mô phỏng / Đã lưu | CFO   |

## 8. Quy tắc & validation

1. Slider giới hạn ±30 ngày DSO/DPO so baseline.
2. WACC mô phỏng phụ thuộc tỷ lệ vay + SET-CFO-01.
3. Gợi ý chiến lược rule-based tiếng Việt.

## 9. API / dữ liệu

| Method | Resource                 |
|--------|--------------------------|
| POST   | `/cfo/command/simulate`  |
| POST   | `/cfo/command/save-plan` |
| GET    | `/cfo/command/plans`     |

## §13 I18N Keys

| Key | Label |
|---|---|
|CFN004A_1|Phân tích what-if vốn lưu động|
| CFN004A_2 | Chạy |
| CFN004A_3 | Lưu kế hoạch |
| CFN004A_4 | So sánh |
| CFN004A_5 | Giá trị |
|CFN004A_6|Độ mịn · Dải kỳ|
| CFN004A_7 | Bảng |
|CFN004A_8|Biểu đồ|
|CFN004A_9|Phương pháp|
|CFN004A_10|Danh sách|
| CFN004A_11 | Chưa có DSO/DPO — nạp AR/AP. |
| CFN004A_12 | Tải |
| CFN004A_13 | Thử lại |
| CFN004A_14 | Đóng |
| CFN004A_15 | Đang tải... |
| CFN004A_16 | Không có dữ liệu |
| CFN004A_17 | Đã xảy ra lỗi |

**§13 total: 17 keys. Format: `{BC}_{N}`. Status: PASS.**


## 10. Empty / Error / Stale

| State                  | Copy VN                          |
|------------------------|----------------------------------|
| Thiếu baseline DSO/DPO | *"Chưa có DSO/DPO — nạp AR/AP."* |
| Chưa WACC              | *"Cần tham số WACC."*            |

## 11. UAT tối thiểu

| ID           | Given        | When          | Then                    |
|--------------|--------------|---------------|-------------------------|
| UAT-CFO04-01 | Baseline đủ  | Chạy mô phỏng | ROE/WACC/FCFE cập nhật  |
| UAT-CFO04-02 | Tăng DPO +5  | Chạy          | Gợi ý giảm thiếu hụt CF |
| UAT-CFO04-03 | Lưu kế hoạch | Reload        | Tab Đã lưu có bản ghi   |

## 12. Cần bổ sung? (review)

| # | Thiếu                                      | Mức | Đề xuất                     |
|---|--------------------------------------------|:---:|-----------------------------|
| 1 | Entity persistence list kế hoạch           | P1  | P1-3 gap                    |
| 2 | Subset UX Phase5 (không expose full 55 CT) | P0  | Wizard 3–5 scenario presets |

**Đã chốt tận dụng:** tab APV/CS `#456–495` trên CFO-04 (không để Phase 5 chỉ trong FORM).

## 13. Liên kết

- Parent: [05-phan-he-phan-tich-cfo.md](../../05-phan-he-phan-tich-cfo.md)
- APAR: [MAIN-APAR-01.md](../MAIN-APAR-01/)
- CF-02: [MAIN-CF-02.md](../MAIN-CF-02/)
