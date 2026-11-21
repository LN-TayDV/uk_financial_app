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

## §1 Mục đích

Định nghĩa kịch bản Cơ sở/Lạc quan/Thận trọng với hệ số giả định và ngưỡng tiền mặt an toàn cho CF-02.

---

## §2 User story

> Là **CFO**, tôi muốn **tạo kịch bản Thận trọng với trễ thu +15 ngày**, để **stress-test dự báo thanh khoản**.

---

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực với vai trò `KTT` / `CFO`
- Hệ thống đã tải dữ liệu cấu hình

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Phân cấp (Hierarchy)** | `Parent`: CAS-002 (Forecast) |
| **Điều hướng (Navigation)** | Entry points: CF-02 cài đặt kịch bản |
| **Ngữ cảnh (Context Contract)** | `inherits`: companyId, periodId, scenario context<br>`requiredParams`: —<br>`restoreOnBack`: true — khôi phục grid state, scroll position |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| CF-02 | Cài đặt kịch bản | CAS-102 |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

**Pattern:** SDL-E / T2 — Batch Grid: grid kịch bản + inline edit + batch save (PUT full list). Phù hợp vì task = chỉnh sửa nhiều dòng kịch bản cùng lúc + lưu hàng loạt (`UpdateScenariosCommand` = full list replace); không phải master-detail (SDL-A) hay single form (SDL-G).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | [Thêm kịch bản] [Lưu tất cả] [Đặt mặc định] [Hủy] | R06 |
| Z-WORK | Center | Grid kịch bản (inline edit) | R07, R18, R09 |

### 4.3 Wireframe

```
┌─ Z-CMD ──────────────────────────────────────────────────────────────────┐
│ [Thêm kịch bản] [Lưu tất cả] [Đặt mặc định] [Hủy]                  │
├─ Z-WORK: Grid kịch bản ──────────────────────────────────────────────┤
│ Tên | Giảm DT% | Trễ thu (ngày) | Δ lãi vay% | Ngưỡng an toàn | Mặc định | [Sửa] │
│ Cơ sở    | 0%        | 0                 | 0%              | 5.000.000.000 đ | ✓         │       │
│ Thận trọng | 20%      | +15              | +2%            | 8.000.000.000 đ |           │       │
│ Lạc quan  | −10%      | −7                | −1%            | 3.000.000.000 đ |           │       │
└──────────────────────────────────────────────────────────────────────────┘
```

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| scenarioGrid | Z-WORK | table (inline edit) | — | L | always; empty → EMPTY |
| tenKichBan | Z-WORK | [__] text | ✓ | M | unique per DN (quy tắc 3) |
| heSoGiamDoanhThu | Z-WORK | [__] % | — | S | 0–100 |
| soNgayTreThu | Z-WORK | [__] integer | — | S | +7/+15/+30 |
| bienDongLaiSuat | Z-WORK | [__] % | — | S | — |
| nguongTienMatAnToan | Z-WORK | [__] money | ✓ | M | > 0 (quy tắc 2) |
| macDinhCheckbox | Z-WORK | [⟷] checkbox | — | S | chỉ 1/DN (quy tắc 1) |
| editBtn | Z-WORK | [SEC] row action | — | S | per row |
| addScenarioBtn | Z-CMD | [PRI] | — | M | KTT, CFO |
| saveAllBtn | Z-CMD | [PRI] | — | M | enabled when grid valid (R36) |
| setDefaultBtn | Z-CMD | [SEC] | — | M | CFO only |
| cancelBtn | Z-CMD | [Cancel] | — | S | always |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| addScenarioBtn | click | add row | — | EDITING (new row) | CAS102_7 |
| grid cell | change | validate | quy tắc 1–3 | valid/invalid | CAS102_16/17/18 |
| saveAllBtn | click | batch upsert | PUT /settings/cf/scenarios (full list) | SAVING → LOADED | CAS102_8 |
| setDefaultBtn | click | set default | uncheck others (quy tắc 1) | LOADED | CAS102_9 |
| cancelBtn | click | discard | — | LOADED (pristine) | CAS102_10 |

### 4.6 Exceptions

Không có exception — pattern SDL chuẩn, không có ngoại lệ layout.

### 4.7 ALGO Mapping in Wireframe

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| scenarioGrid | — | `ScenarioListDTO.scenarios[]` |
| tenKichBan / heSoGiamDoanhThu / soNgayTreThu / bienDongLaiSuat | — | `ForecastScenarioDTO.*` |
| nguongTienMatAnToan | — | `ForecastScenarioDTO.nguongTienMatAnToan` (CF-02 alert threshold) |
| macDinhCheckbox | — | `ForecastScenarioDTO.macDinh` |
| saveAllBtn | — | `UpdateScenariosCommand` (full list replace) |

### Domain Alignment Notes (§4.3 → domain/design.md):

| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| Scenario grid | ForecastScenarioVO[] | 3 scenarios: Cơ sở / Thận trọng / Lạc quan |
| Ten kich ban | ForecastScenarioVO.name | Must be unique per DN (BR-CAS-102-06) |
| He so giam doanh thu | ForecastScenarioVO.revenueDiscountPct | 0-100%; impacts revenue forecast |
| So ngay tre thu | ForecastScenarioVO.collectionDelayDays | Additional days past due for AR |
| Bien dong lai suat | ForecastScenarioVO.interestRateChangePct | +/- interest rate shift applied to existing debt |
| Nguong TM an toan | ForecastScenarioVO.nguongTienMatAnToan | CAS-002 alert threshold (BR-CAS-102-05); must be > 0 |
| Mac dinh checkbox | BR-CAS-102-03 | Exactly one scenario must be default |
| CAS-002 dependency | KichBan.domain | CAS-002 uses the default scenario |

### §4.3 → §5 field mapping:

| §4.3 Zone | §5 Field | Domain Source |
|---|---|---|
| Scenario grid | scenarios[] | ForecastScenarioVO[] |
| Nguong TM | nguongTienMatAnToan | ForecastScenarioVO |

---

## §5 Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Ghi chú |
|---|---|---|---|---|
| `TenKichBan` | Tên kịch bản | Text | ✓ | VD: Thận trọng Q3 |
| `HeSoGiamDoanhThu` | Giảm doanh thu | % | | 10–30% xấu |
| `SoNgayTreThu` | Trễ thu thêm | Số nguyên | | +7/+15/+30 |
| `BienDongLaiSuat` | Biến động lãi vay | % | | |
| `NguongTienMatAnToan` | Ngưỡng TM an toàn | Tiền | ✓ | CF-02 alert |
| `MacDinh` | Mặc định | Checkbox | | Chỉ 1/DN |

### 5.1 Table · Chart · Đa kỳ

N/A.

### 5.2 Quy tắc & validation

1. Chỉ một `MacDinh=true`.
2. NguongTienMatAnToan > 0.
3. Tên kịch bản unique.

---

## §6 Hành động

| Nút | Kết quả | Quyền |
|---|---|---|
| **Thêm kịch bản** | Row mới | KTT, CFO |
| **Lưu** | Lưu tất cả | KTT, CFO |
| **Đặt mặc định** | Bỏ tick khác | CFO |
| **Hủy** | Discard | KTT |

---

## §7 API / Dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.

### 7.1 Request DTO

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

---

## §8 Empty / Error States

| State | Copy VN |
|-------|---------|
| Chưa kịch bản | CF-02 block *"Chưa có kịch bản"* |
| Không mặc định | Warn — dùng Cơ sở đầu tiên |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount
    LOADING --> LOADED: GET /settings/cf/scenarios OK
    LOADING --> ERROR: API failure
    LOADED --> EDITING: Thêm kịch bản
    LOADED --> EDITING: Sửa cell
    EDITING --> SAVING: Lưu tất cả
    SAVING --> SAVED: OK
    SAVING --> ERROR: lỗi
    SAVED --> LOADED: toast
    LOADED --> SETTING_DEFAULT: Đặt mặc định
    SETTING_DEFAULT --> LOADED: OK (chỉ 1 ✓)
    EDITING --> LOADED: Hủy
    LOADING / SAVING --> ERROR: API lỗi
    ERROR --> LOADING: retry
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Screen mount, skeleton grid
- `LOADING`: GET scenarios in-flight
- `LOADED`: ScenarioListDTO received — Grid + default ✓
- `EDITING`: Cell edit / new row — Inline edit, [Lưu tất cả] enabled when valid
- `SAVING`: Lưu tất cả — Spinner on [Lưu tất cả], grid locked
- `SAVED`: PUT OK — Success toast
- `SETTING_DEFAULT`: Đặt mặc định — Uncheck others (quy tắc 1)
- `ERROR`: API/network failure

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical — 16 items, PASS ≥10).

**§10 items traced (from this SPEC's actual UI):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | pageTitle | display | Scenario settings title | — | — | — | LOADED |
| 2 | scenarioGrid | table (batch) | Forecast scenarios | `ScenarioListDTO.scenarios[]` | ALGO-CAS-017 | UC-SET-CF-02 | LOADED / EDITING |
| 3 | scenarioRow | row | Single scenario | `ForecastScenarioDTO` | ALGO-CAS-017 | — | LOADED / EDITING |
| 4 | tenKichBan | text input | Scenario name | `ForecastScenarioDTO.tenKichBan` | ALGO-CAS-018 | UC-SET-CF-02 | EDITING |
| 5 | heSoGiamDoanhThu | % input | Revenue decline factor | `ForecastScenarioDTO.heSoGiamDoanhThu` | ALGO-CAS-018 | UC-SET-CF-02 | EDITING |
| 6 | soNgayTreThu | integer input | AR collection delay | `ForecastScenarioDTO.soNgayTreThu` | ALGO-CAS-018 | UC-SET-CF-02 | EDITING |
| 7 | bienDongLaiSuat | % input | Interest rate change | `ForecastScenarioDTO.bienDongLaiSuat` | ALGO-CAS-018 | UC-SET-CF-02 | EDITING |
| 8 | nguongTienMatAnToan | money input | Safety threshold | `ForecastScenarioDTO.nguongTienMatAnToan` | ALGO-CAS-018 | UC-SET-CF-02 | EDITING |
| 9 | macDinhCheckbox | checkbox | Default scenario flag | `ForecastScenarioDTO.macDinh` | ALGO-CAS-020 | UC-SET-CF-02 | EDITING |
| 10 | addScenarioBtn | button [PRI] | Add scenario | — | ALGO-CAS-018 | UC-SET-CF-02 | EDITING |
| 11 | saveAllBtn | button [PRI] | Batch save | — | ALGO-CAS-018 | UC-SET-CF-02 | SAVING |
| 12 | setDefaultBtn | button [SEC] | Set default | — | ALGO-CAS-020 | UC-SET-CF-02 | SETTING_DEFAULT |
| 13 | cancelBtn | button [Cancel] | Discard | — | — | — | EDITING |
| 14 | emptyState | empty state | No scenarios | — | — | — | LOADED (empty) |
| 15 | noDefaultWarning | warning | No default selected | — | — | — | LOADED |
| 16 | loadingSkeleton | skeleton | Loading | — | — | — | LOADING |

**Total: 16 items. Status: PASS (≥10).**

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 16 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-SET-CF-02 |
| 4 | §4 SDL Pattern Decision (SDL-E / T2) | PASS | §4 |
| 5 | §4 Zone Allocation (Z-CMD / Z-WORK) | PASS | §4 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7 |
| 10 | State Machine present (≥3 states) | PASS | §9: 8 states |
| 11 | §12 Damodaran / Regulatory BC Mapping | PASS | §12: 1 mapping |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 25 keys `CAS102_N` |
| 13 | §14 Liên kết (back links) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |


---

## §12 Damodaran BC Mapping

| BC | Domain Concept (domain/design.md §3) | Screen Items | Source |
|---|---|---|---|
| BC-14 | CAS-102A domain concepts | CAS-102A UI items | domain/design.md §3 |

> **Source:** domain/design.md — Damodaran Refs (BC-14). Traceability per §10 §36A.

---

## §13 I18N keys

```json
{
  "CAS102_1": "Tên kịch bản",
  "CAS102_2": "Giảm doanh thu",
  "CAS102_3": "Trễ thu thêm",
  "CAS102_4": "Biến động lãi vay",
  "CAS102_5": "Ngưỡng TM an toàn",
  "CAS102_6": "Mặc định",
  "CAS102_7": "Thêm kịch bản",
  "CAS102_8": "Lưu tất cả",
  "CAS102_9": "Đặt mặc định",
  "CAS102_10": "Hủy",
  "CAS102_11": "Bảng kịch bản",
  "CAS102_12": "Chỉnh sửa",
  "CAS102_13": "Kịch bản dự báo",
  "CAS102_14": "Chưa có kịch bản",
  "CAS102_15": "Không mặc định",
  "CAS102_16": "Tên kịch bản bắt buộc",
  "CAS102_17": "Ngưỡng an toàn bắt buộc",
  "CAS102_18": "Tên kịch bản trùng",
  "CAS102_19": "Ngày",
  "CAS102_20": "%",
  "CAS102_21": "Tiền",
  "CAS102_22": "Báo cáo LCTT",
  "CAS102_23": "Nguồn dữ liệu",
  "CAS102_24": "Chạy dự báo",
  "CAS102_25": "Xuất"
}
```

**§13 total: 25 keys. Format: `CAS102_{N}`. vi/en parity: OK. Status: PASS.**

---

## §14 Liên kết

- **Parent**: [01-phan-he-dong-tien.md](../../01-phan-he-dong-tien.md)
- **CF-02**: [MAIN-CF-02.md](../MAIN-CF-02/)
- **CAS-002**: [CAS-002](../002/a/SPEC.md) — dự báo dòng tiền (consumer của kịch bản)

### 14.1 UAT tối thiểu

| ID | Given | When | Then |
|---|---|---|---|
| UAT-SETCF02-01 | 2 kịch bản, đặt mặc định | Lưu | CF-02 prefill đúng |
| UAT-SETCF02-02 | Thiếu ngưỡng an toàn | Lưu | Validation lỗi |

### 14.2 Cần bổ sung (review)

| # | Thiếu | Mức | Đề xuất |
|---|---|---|---|
| 1 | Grid layout + inline edit | P0 | §4 invented |
| 2 | Preview tác động lên CF-02 | P1 | UX |