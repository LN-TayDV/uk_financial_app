# CFN-003 — Thẩm định Dự án Đầu tư

|                   |                                                                  |
|-------------------|------------------------------------------------------------------|
| **Loại**          | Main                                                             |
| **Phân hệ**       | CFO                                                              |
| **Parent**        | [05-phan-he-phan-tich-cfo.md](../../05-phan-he-phan-tich-cfo.md) |
| **Menu**          | Phân tích CFO → Thẩm định đầu tư                                 |
| **Persona chính** | CFO                                                              |
| **Priority MVP**  | P1                                                               |
| **Độ chín**       | B                                                                |

---

## 1. Mục đích (1–2 câu)

Tính NPV, IRR, thời gian hoàn vốn cho dự án đầu tư — lãi suất chiết khấu từ WACC (SET-CFO-01).

## 2. User story

> Là **CFO**, tôi muốn **nhập dòng tiền dự kiến và xem NPV/IRR**, để **quyết định có nên đầu tư dự án mới**.

## 3. Điều kiện vào / Deep-link

| Từ         | Điều kiện | Đến tiếp   |
|------------|-----------|------------|
| Menu CFO   | —         | CFO-03     |
| Thiếu WACC | Banner    | SET-CFO-01 |

## 4. Bố cục (wire)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Chọn pattern phù hợp từ §VII (SDL-A…I) dựa trên task.

```
┌─ Thông tin dự án ────────────────────┬─ Kết quả ──────────────────────────────┐
│ Tên dự án *                          │ NPV:  +3,2 tỷ ₫  ✓ Khả thi             │
│ Chi phí đầu tư ban đầu *             │ IRR:  22,5%                             │
│ Lãi suất chiết khấu * [WACC 12% ▼]   │ Thời gian hoàn vốn: 3,2 năm            │
├─ Dòng tiền dự kiến (grid) ───────────┴────────────────────────────────────────┤
│ Năm | Dòng tiền ròng (₫)                                                         │
└─ [Tính toán] [Lưu dự án] [So sánh dự án] [? Explain] ────────────────────────────┘
```

## 5. Trường & control

| Mã                 | Nhãn VN                | Kiểu     | BB | Nguồn / Ghi chú |
|--------------------|------------------------|----------|:--:|-----------------|
| `TenDuAn`          | Tên dự án              | Text     | ✓  |                 |
| `MoTaDuAn`         | Mô tả                  | Textarea |    |                 |
| `ChiPhiDauTu`      | Chi phí đầu tư ban đầu | Tiền     | ✓  | CapEx           |
| `LaiSuatChietKhau` | Lãi suất chiết khấu    | %        | ✓  | SET-CFO-01 WACC |
| `DongTienNamN`     | Dòng tiền từng năm     | Grid     | ✓  | N ≥ 1           |
| `NPV`              | NPV                    | Tiền out |    | Xanh nếu > 0    |
| `IRR`              | IRR                    | % out    |    |                 |
| `ThoiGianHoanVon`  | Thời gian hoàn vốn     | Năm out  |    |                 |
| `KetLuan`          | Khuyến nghị            | Label    |    | Nên / Không nên |

## 6. Table · Chart · Đa kỳ

|                       | Giá trị                 |
|-----------------------|-------------------------|
| AnalysisMode mặc định | N/A — dự án đơn         |
| Grain · Horizon       | Năm · N năm dự án       |
| Bảng                  | Grid dòng tiền theo năm |
| Chart                 | Bar/line dòng tiền (P1) |
| series_id             | N/A                     |
| TC-01…05              | N/A                     |

## 7. API / DTO

| Method   | Resource                 | DTO                                       |
|----------|--------------------------|-------------------------------------------|
| POST     | `/cfo/projects/evaluate` | `EvaluateCommand` → `EvaluateResult`      |
| GET/POST | `/cfo/projects`          | `ProjectQuery` → `ProjectDTO` / `ProjectCommand` |
| GET      | `/settings/cfo/wacc`     | → `WACCDTO`                               |

### 7.1 Request DTO

```typescript
interface ProjectQuery {
    organizationId?: string;
}

interface EvaluateCommand {
    initialInvestment: number;
    discountRate: number;
    cashFlows: number[];
    projectName?: string;
}

interface CreateProjectCommand {
    tenDuAn: string;
    moTaDuAn?: string;
    initialInvestment: number;
    discountRate: number;
    cashFlows: number[];
}

interface UpdateProjectCommand {
    projectId: string;
    tenDuAn?: string;
    moTaDuAn?: string;
    initialInvestment?: number;
    discountRate?: number;
    cashFlows?: number[];
}

interface DeleteProjectCommand {
    projectId: string;
}
```

### 7.2 Result DTO

```typescript
interface ProjectDTO {
    projectId: string;
    tenDuAn: string;
    moTaDuAn: string | null;
    initialInvestment: number;
    discountRate: number;
    cashFlows: CashFlowScheduleDTO[];
    npv: number | null;
    irr: number | null;
    paybackPeriod: number | null;
    conclusion: 'NEN_DAU_TU' | 'CAN_NHAC' | 'KHONG_NEN';
    createdAt: string;
    updatedAt: string;
}

interface CashFlowScheduleDTO {
    year: number;
    cashFlow: number;
    discountFactor: number;
    presentValue: number;
    cumulative: number;
}

interface EvaluateResult {
    npv: number;
    irr: number | null;
    paybackPeriod: number;
    conclusion: 'NEN_DAU_TU' | 'CAN_NHAC' | 'KHONG_NEN';
    cashFlowSchedule: CashFlowScheduleDTO[];
}

interface CompareResult {
    projects: ProjectDTO[];
    npvRank: number[];
    irrRank: number[];
    paybackRank: number[];
}
```

### 7.3 Enums

| Enum           | Values                                                                                   |
|----------------|----------------------------------------------------------------------------------------|
| `KetLuan`      | `NEN_DAU_TU` (Nên đầu tư), `CAN_NHAC` (Cân nhắc), `KHONG_NEN` (Không nên)            |
| `ProjectStatus`| `DRAFT` (Nháp), `EVALUATED` (Đã đánh giá), `APPROVED` (Đã duyệt)                   |

## 8. Hành động

| Nút               | Kết quả              | Quyền |
|-------------------|----------------------|-------|
| **Tính toán**     | Tính NPV/IRR/Payback | CFO   |
| **Lưu dự án**     | Persist entity       | CFO   |
| **So sánh dự án** | Tab so sánh 2+ dự án | CFO   |
| **? Explain**     | WACC + NPV lineage   | CFO   |

## 8. Quy tắc & validation

1. NPV > 0 và IRR > WACC → *Nên đầu tư* (xanh).
2. Lãi suất chiết khấu mặc định WACC; override được.
3. Grid dòng tiền ít nhất 1 năm.

## 9. API / dữ liệu

| Method   | Resource                 |
|----------|--------------------------|
| POST     | `/cfo/projects/evaluate` |
| GET/POST | `/cfo/projects`          |
| GET      | `/settings/cfo/wacc`     |

## §13 I18N Keys

| Key | Label |
|---|---|
| CFN003A_1 | Tính toán |
| CFN003A_2 | Lưu dự án |
| CFN003A_3 | So sánh dự án |
|CFN003A_4|Giải thích|
| CFN003A_5 | Giá trị |
| CFN003A_6 | Không áp dụng |
|CFN003A_7|Độ mịn · Dải kỳ|
| CFN003A_8 | Bảng |
|CFN003A_9|Biểu đồ|
|CFN003A_10|Phương pháp|
|CFN003A_11|Danh sách|
|CFN003A_12|Không tính được Tỷ suất hoàn vốn nội bộ — kiểm tra dòng tiền.|
| CFN003A_13 | Tải |
| CFN003A_14 | Thử lại |
| CFN003A_15 | Đóng |
| CFN003A_16 | Đang tải... |
| CFN003A_17 | Không có dữ liệu |
| CFN003A_18 | Đã xảy ra lỗi |

**§13 total: 18 keys. Format: `{BC}_{N}`. Status: PASS.**


## 10. Empty / Error / Stale

| State            | Copy VN                                       |
|------------------|-----------------------------------------------|
| Chưa WACC        | *"Chưa cấu hình WACC. [Tham số WACC]"*        |
| IRR không hội tụ | *"Không tính được IRR — kiểm tra dòng tiền."* |

## 11. UAT tối thiểu

| ID           | Given             | When      | Then                     |
|--------------|-------------------|-----------|--------------------------|
| UAT-CFO03-01 | NPV+ dòng tiền    | Tính toán | Khuyến nghị *Nên đầu tư* |
| UAT-CFO03-02 | WACC 12%, IRR 22% | Tính      | IRR > WACC xanh          |
| UAT-CFO03-03 | Lưu dự án         | Reload    | Giữ grid dòng tiền       |

## 12. Cần bổ sung? (review)

| # | Thiếu                          | Mức | Đề xuất     |
|---|--------------------------------|:---:|-------------|
| 1 | Chart dòng tiền tích lũy       | P1  | UX          |
| 2 | List dự án đã lưu (màn riêng?) | P1  | Entity list |

## 13. Liên kết

- Parent: [05-phan-he-phan-tich-cfo.md](../../05-phan-he-phan-tich-cfo.md)
- SET-CFO-01: [SET-CFO-01.md](../SET-CFO-01/)
