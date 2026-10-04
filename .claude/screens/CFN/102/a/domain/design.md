# CFN-102 — Domain Design

**Screen:** Cam kết Tín dụng (Covenant)
**Bounded Context:** CFO Analytics — Settings (BC-3 sub-domain)
**Parent screen:** 05-phan-he-phan-tich-cfo.md
**Damodaran Refs:** BC-3 (#128 ICR, #397 Debt/EBITDA, #399 DSCR covenant thresholds)

---

## Ubiquitous Language

| Term | VN | Type | Definition |
|------|-----|------|------------|
| `TenNganHangVay` | Ngân hàng cho vay | ValueObject | Tên ngân hàng cho vay. Dùng để phân biệt các bộ covenant. Mỗi NH tối đa 1 bộ covenant active |
| `ICRToiThieu` | ICR tối thiểu | ValueObject | Interest Coverage Ratio minimum threshold từ hợp đồng vay. VD: ≥ 2.0 lần. Dùng cho CFN-002 tab headroom |
| `NoTrenEBITDAToiDa` | Nợ/EBITDA tối đa | ValueObject | Net Debt / EBITDA maximum threshold. VD: ≤ 3.5 lần. Dùng cho CFN-002 |
| `HeSoThanhToanToiThieu` | Hệ số thanh toán TT | ValueObject | Current ratio minimum threshold. VD: ≥ 1.2 lần |
| `NguongCanhBao` | Ngưỡng cảnh báo | ValueObject | % headroom còn lại trước khi HOME alert. Default: 90%. VD: nếu ICR = 2.2, ngưỡng = 2.0, headroom = (2.2-2.0)/2.0 = 10% < 10% → cảnh báo |
| `covenantId` | Mã covenant | ValueObject | UUID. Identifier của bộ covenant |
| `HeadroomPct` | % còn tới ngưỡng | ValueObject | Khoảng cách từ actual tới threshold: (actual - threshold) / threshold × 100% |

---

## Use Cases

### UC-CFO-121: Cấu hình covenant
- **Actor:** KTT, CFO, QTV
- **Trigger:** Bấm "Thêm covenant" hoặc "Sửa"
- **Preconditions:** User có quyền
- **Flow:**
  1. Validate: ICRToiThieu > 0; NoTrenEBITDAToiDa > 0; HeSoThanhToanToiThieu > 0; NguongCanhBao ∈ [0, 100]
  2. Validate: Mỗi TenNganHangVay chỉ có tối đa 1 covenant active
  3. Lưu vào `/settings/cfo/covenants`
  4. Trigger `CovenantUpdated` event
- **Postconditions:** CFN-002 tab headroom updated; HOME covenant widget cập nhật

### UC-CFO-122: Xem covenant headroom
- **Actor:** CFO, GD
- **Trigger:** HOME covenant widget hoặc CFN-002 tab headroom
- **Preconditions:** Có covenant đã cấu hình; có BCTC
- **Flow:**
  1. Load covenants từ SET-CFN-102
  2. Tính actual metrics từ BCTC: ICR (#128), Debt/EBITDA (#397), DSCR (#399)
  3. Tính HeadroomPct = (actual - threshold) / threshold × 100%
  4. So sánh HeadroomPct với NguongCanhBao → quyết định badge
  5. HOME đếm số covenant trong vùng cảnh báo
- **Postconditions:** Headroom table hiển thị; HOME badge nếu breach

---

## Key Calculations / Business Rules

### Covenant Headroom

```
ICR_headroom = (ICR_actual - ICRToiThieu) / ICRToiThieu × 100%
DebtEBITDA_headroom = (DebtEBITDA_actual - NoTrenEBITDAToiDa) / NoTrenEBITDAToiDa × 100%
CurrentRatio_headroom = (CurrentRatio_actual - HeSoThanhToanToiThieu) / HeSoThanhToanToiThieu × 100%
```

### Alert Threshold

```
IF HeadroomPct < (100% - NguongCanhBao):
    → Badge "Cảnh báo" (vàng)
    → HOME count tăng
IF actual < threshold:
    → Badge "Vi phạm" (đỏ)
```

### Validation Rules

| Rule | Constraint | Error |
|------|-----------|-------|
| Mỗi NH 1 covenant | COUNT(covenant WHERE bank = input.bank AND active = true) ≤ 1 after save | "Mỗi ngân hàng chỉ có 1 covenant active" |
| NguongCanhBao | ∈ [50, 100] | "Ngưỡng cảnh báo phải 50-100%" |
| Thresholds > 0 | ICRToiThieu > 0, NoTrenEBITDAToiDa > 0, HeSoThanhToanToiThieu > 0 | "Ngưỡng phải > 0" |

---

## Domain Events

| Event | Trigger | Consumers |
|-------|---------|-----------|
| `CovenantCreated` | Save new covenant | CFN-002 (headroom tab), HOME (covenant widget) |
| `CovenantUpdated` | Edit covenant | CFN-002, HOME |
| `CovenantDeleted` | Delete covenant | CFN-002, HOME |

---

## API Contract

| Method | Resource | DTO |
|--------|----------|------|
| GET | `/settings/cfo/covenants` | `CovenantDTO[]` |
| PUT | `/settings/cfo/covenants` | `UpdateCovenantCommand` → `CovenantDTO[]` |
| GET | `/analytics/covenant/headroom` | `HeadroomQuery` → `CovenantHeadroomDTO[]` |

```typescript
interface CovenantDTO {
  covenantId: string
  tenNganHangVay: string
  icrToiThieu: number
  noTrenEbitdaToiDa: number
  heSoThanhToanToiThieu: number
  nguongCanhBao: number  // 0-100, default 90
  active: boolean
  createdAt: string
  updatedAt: string
}

interface CovenantHeadroomDTO {
  covenantId: string
  tenNganHangVay: string
  metricName: string
  actual: number
  threshold: number
  headroomPct: number
  status: 'OK' | 'WARNING' | 'BREACH'
}
```
