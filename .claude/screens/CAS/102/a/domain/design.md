# CAS-102 — Domain Design

**Screen:** Kịch bản Dự báo Dòng tiền
**Bounded Context:** Cash Flow (CF) — Settings sub-domain
**Parent screen:** 01-phan-he-dong-tien.md
**Damodaran Refs:** BC-14 (scenario stress-testing)

---

## Ubiquitous Language

| Term | VN | Type | Definition |
|------|-----|------|------------|
| `TenKichBan` | Tên kịch bản | ValueObject | Tên hiển thị. Unique per DN. VD: "Cơ sở", "Thận trọng Q3", "Lạc quan". Dùng trong CF-02 dropdown |
| `HeSoGiamDoanhThu` | Giảm doanh thu | ValueObject | % giảm doanh thu dự kiến so với kế hoạch. VD: 10% → DT thuần = DT_kế_hoạch × 0.9 |
| `SoNgayTreThu` | Trễ thu thêm | ValueObject | Số ngày thêm vào hạn thanh toán AR. VD: +15 ngày → thu chậm lại. Ảnh hưởng DSO effective |
| `BienDongLaiSuat` | Biến động lãi suất | ValueObject | % thay đổi lãi suất vay. VD: +2% → chi phí lãi vay tăng |
| `NguongTienMatAnToan` | Ngưỡng TM an toàn | ValueObject | Số tiền tối thiểu cần duy trì. Nếu forecast balance < ngưỡng → breach → alert HOME. > 0 bắt buộc |
| `MacDinh` | Mặc định | ValueObject | Boolean flag. Chỉ 1 kịch bản MacDinh=true per DN. Kịch bản mặc định prefill trong CF-02 |
| `scenarioId` | Mã kịch bản | ValueObject | UUID/ID nội bộ. Dùng trong CF-02 gọi `/cf/forecast/run` |
| `HeSoThanCao` | Hệ số thận trọng | ValueObject | Multiplier bổ sung cho SoNgayTreThu. VD: hệ số 1.2 + trễ 15 ngày → effective trễ = 18 ngày |

---

## Use Cases

### UC-CF-121: Tạo/sửa kịch bản
- **Actor:** KTT, CFO
- **Trigger:** Bấm "Thêm kịch bản" hoặc "Sửa"
- **Preconditions:** User có quyền
- **Flow:**
  1. Validate: TenKichBan chưa tồn tại trong DN
  2. Validate: NguongTienMatAnToan > 0
  3. Validate: HeSoGiamDoanhThu ∈ [0, 100] (%)
  4. Validate: SoNgayTreThu ∈ [0, 90] (ngày)
  5. Nếu MacDinh=true → backend set MacDinh=false cho tất cả kịch bản khác
  6. Lưu vào `/settings/cf/scenarios`
- **Postconditions:** CF-02 dropdown scenarios updated; default scenario prefill on CF-02

### UC-CF-122: Đặt kịch bản mặc định
- **Actor:** CFO
- **Trigger:** Bấm "Đặt mặc định" trên 1 kịch bản
- **Preconditions:** Kịch bản đó đang MacDinh=false
- **Flow:**
  1. Backend transaction: set MacDinh=false cho tất cả scenarios của DN
  2. Set MacDinh=true cho scenario được chọn
  3. CF-02 next load → prefills kịch bản mới default
- **Postconditions:** 1 kịch bản MacDinh=true; CF-02 prefill updated

---

## Key Calculations / Business Rules

### Tính effective inflow với kịch bản Thận trọng

**Giảm doanh thu:**
```
Thu_hieu_qua(w) = Σ(AR_entry where dueDate ∈ w) × (1 - HeSoGiamDoanhThu / 100)
```

**Trễ thu:**
```
AR effective due date = AR_entry.dueDate + SoNgayTreThu × HeSoThanCao
→ Thu được ghi nhận vào Week chứa effective due date
```

### Ngưỡng an toàn breach detection

```
∀ date d ∈ [forecast horizon]:
  if ClosingBalance(d) < NguongTienMatAnToan:
    NgayChamNguong = d
    TienThieuHutToiDa = min_d(ClosingBalance(d) - NguongTienMatAnToan)
```

### Quy tắc validation

| Rule | Constraint | Error |
|------|-----------|-------|
| TenKichBan unique | NOT EXISTS(scenario WHERE org AND TenKichBan = input) | "Tên kịch bản đã tồn tại" |
| NguongTienMatAnToan | > 0 | "Ngưỡng an toàn phải > 0" |
| MacDinh single | COUNT(scenario WHERE MacDinh=true) ≤ 1 after save | Backend enforces |
| HeSoGiamDoanhThu | ∈ [0, 100] | "Giá trị không hợp lệ" |
| SoNgayTreThu | ∈ [0, 90] | "Số ngày trễ thu không hợp lệ" |

---

## Domain Events

| Event | Trigger | Consumers |
|-------|---------|-----------|
| `ForecastScenarioCreated` | Save new scenario | CF-02 (add to dropdown) |
| `ForecastScenarioUpdated` | Edit scenario | CF-02 (refresh if editing) |
| `ForecastScenarioDeleted` | Delete scenario | CF-02 (remove from dropdown) |
| `DefaultScenarioChanged` | Set new default | CF-02 (update prefill) |

---

## API Contract

| Method | Resource | DTO |
|--------|----------|------|
| GET | `/settings/cf/scenarios` | `ForecastScenarioDTO[]` |
| PUT | `/settings/cf/scenarios` | `UpdateScenariosCommand` → `ForecastScenarioDTO[]` |

```typescript
interface ForecastScenarioDTO {
  scenarioId: string
  tenKichBan: string
  heSoGiamDoanhThu: number    // 0-100
  soNgayTreThu: number        // 0-90
  bienDongLaiSuat: number     // -10 to +10 (%)
  nguongTienMatAnToan: number // VND
  macDinh: boolean
  createdAt: string
  updatedAt: string
}

interface UpdateScenariosCommand {
  scenarios: ForecastScenarioDTO[]  // Full list replace (CRUD on FE)
}
```
