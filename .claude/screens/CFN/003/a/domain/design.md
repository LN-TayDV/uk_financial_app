# CFN-003 — Domain Design

**Screen:** Thẩm định Dự án Đầu tư
**Bounded Context:** CFO Analytics — Investment Appraisal (BC-3 sub-domain)
**Parent screen:** 05-phan-he-phan-tich-cfo.md
**Damodaran Refs:** BC-3 (NPV, IRR, Payback period, WACC)

---

## Ubiquitous Language

| Term | VN | Type | Definition |
|------|-----|------|------------|
| `TenDuAn` | Tên dự án | ValueObject | Tên dự án đầu tư. Unique per DN per year |
| `MoTaDuAn` | Mô tả dự án | ValueObject | Mô tả chi tiết: quy mô, thời gian, địa điểm, mục tiêu |
| `ChiPhiDauTu` | Chi phí đầu tư ban đầu | ValueObject | CapEx ban đầu tại t=0. Dương. Đơn vị: VND |
| `LaiSuatChietKhau` | Lãi suất chiết khấu | ValueObject | Discount rate cho NPV và IRR. Mặc định = WACC. Đơn vị: % / năm |
| `DongTienNamN` | Dòng tiền năm N | ValueObject | Dòng tiền ròng dự kiến năm thứ N. Grid rows. Đơn vị: VND |
| `NPV` | Giá trị hiện tại ròng | ValueObject | Net Present Value = Σ [CF_t / (1+r)^t] - ChiPhiDauTu. NPV>0 → dự án tạo giá trị |
| `IRR` | Tỷ suất hoàn vốn nội bộ | ValueObject | Internal Rate of Return = r sao cho NPV=0. IRR > LaiSuatChietKhau → Nên đầu tư |
| `ThoiGianHoanVon` | Thời gian hoàn vốn | ValueObject | Payback period = số năm để tổng dòng tiền ròng = ChiPhiDauTu. Không chiết khấu |
| `KetLuan` | Khuyến nghị | ValueObject | *Nên đầu tư* (xanh) / *Cân nhắc* (vàng) / *Không nên* (đỏ) |
| `projectId` | Mã dự án | ValueObject | UUID dự án |

---

## Use Cases

### UC-CFO-031: Thẩm định một dự án
- **Actor:** CFO
- **Trigger:** Nhập thông tin dự án + bấm "Tính toán"
- **Preconditions:** WACC đã SET-CFN-101 (hoặc override bằng LaiSuatChietKhau nhập tay)
- **Flow:**
  1. Validate: ChiPhiDauTu > 0; ít nhất 1 DongTienNamN; LaiSuatChietKhau ∈ (0, 100)
  2. Tính NPV = -I₀ + Σ CF_t / (1+r)^t
  3. Tính IRR: tìm r sao cho NPV(r) = 0 (Newton-Raphson hoặc bisection)
  4. Tính ThoiGianHoanVon: tích lũy DongTien không chiết khấu
  5. Xác định KetLuan
  6. Nếu IRR không hội tụ → warning "IRR không hội tụ"
- **Postconditions:** NPV/IRR/Payback hiển thị; KetLuan badge màu

### UC-CFO-032: So sánh nhiều dự án
- **Actor:** CFO
- **Trigger:** Lưu ≥2 dự án + bấm "So sánh dự án"
- **Preconditions:** ≥2 dự án đã lưu
- **Flow:**
  1. Load tất cả dự án đã lưu
  2. Tính lại NPV/IRR cho mỗi dự án (dùng WACC hiện tại)
  3. Bảng so sánh: Tên | NPV | IRR | Payback | KetLuan
  4. Sort theo NPV giảm dần
- **Postconditions:** Bảng so sánh hiển thị

### UC-CFO-033: Lưu và tải dự án
- **Actor:** CFO
- **Trigger:** Bấm "Lưu dự án"; reload page
- **Preconditions:** Dự án đã tính toán
- **Flow:**
  1. POST `/cfo/projects` với full project data + computed results
  2. Backend lưu: TenDuAn, MoTaDuAn, ChiPhiDauTu, LaiSuatChietKhau, grid DongTien, NPV, IRR, ThoiGianHoanVon, KetLuan
  3. Trả về projectId
- **Postconditions:** Dự án persist; reload page → dự án vẫn có trong danh sách

---

## Key Calculations / Business Rules

### NPV — Net Present Value (BC-3 core)

```
NPV = -I₀ + Σ_{t=1}^{N} [CF_t / (1+r)^t]

Quy tắc quyết định:
  NPV > 0  → Dự án tạo giá trị → Nên đầu tư
  NPV = 0  → Hòa vốn → Cân nhắc
  NPV < 0  → Phá hủy giá trị → Không nên
```

### IRR — Internal Rate of Return

```
IRR = r*  sao cho  NPV(r*) = 0

Thuật toán: Newton-Raphson hoặc Bisection
  - Initial guess: r = 10%
  - Convergence: |NPV(r)| < ε (VD: 1 VND)
  - Fallback: nếu không hội tụ → trả về null + warning

Quy tắc quyết định:
  IRR > LaiSuatChietKhau(WACC)  → Nên đầu tư
  IRR = LaiSuatChietKhau          → Hòa vốn
  IRR < LaiSuatChietKhau          → Không nên
```

### Payback Period

```
Tích lũy(t) = Σ_{i=1}^{t} CF_i
Payback = t*  sao cho  Tích lũy(t*) ≥ ChiPhiDauTu
```

### Khuyến nghị

```
IF NPV > 0 AND IRR > LaiSuatChietKhau:
    KetLuan = "Nên đầu tư" (xanh)
ELIF NPV > 0 OR IRR > LaiSuatChietKhau:
    KetLuan = "Cân nhắc" (vàng)
ELSE:
    KetLuan = "Không nên đầu tư" (đỏ)
```

---

## Domain Events

| Event | Trigger | Consumers |
|-------|---------|-----------|
| `ProjectEvaluated` | Tính NPV/IRR | CFN-004, audit log |
| `ProjectSaved` | Save project | CFN-003 (list), CFN-004 |
| `ProjectDeleted` | Delete project | CFN-003 (list update) |

---

## API Contract

| Method | Resource | DTO |
|--------|----------|------|
| POST | `/cfo/projects/evaluate` | `EvaluateCommand` → `EvaluateResult` |
| GET | `/cfo/projects` | `ProjectDTO[]` |
| POST | `/cfo/projects` | `CreateProjectCommand` → `ProjectDTO` |
| PUT | `/cfo/projects/{id}` | `UpdateProjectCommand` → `ProjectDTO` |
| DELETE | `/cfo/projects/{id}` | `DeleteResult` |

```typescript
interface EvaluateCommand {
  initialInvestment: number
  discountRate: number
  cashFlows: number[]
  projectName?: string
}

interface EvaluateResult {
  npv: number
  irr: number | null
  paybackPeriod: number
  conclusion: 'NEN_DAU_TU' | 'CAN_NHAC' | 'KHONG_NEN'
  cashFlowSchedule: {
    year: number; cashFlow: number; discountFactor: number; presentValue: number; cumulative: number
  }[]
}

interface ProjectDTO {
  projectId: string
  tenDuAn: string; moTaDuAn: string
  initialInvestment: number; discountRate: number; cashFlows: number[]
  npv: number; irr: number | null; paybackPeriod: number; conclusion: string
  createdAt: string; updatedAt: string
}
```
