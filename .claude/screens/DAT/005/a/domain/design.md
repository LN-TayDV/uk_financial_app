# DAT-005 — Domain Design

**Screen:** Giả định vận hành dự báo
**Bounded Context:** Data Governance (DAT) — Forecast Assumptions sub-domain
**Parent screen:** 04-nguon-du-lieu.md
**Damodaran Refs:** BC-3 (#397 Debt/EBITDA, growth rate assumptions)

---

## Ubiquitous Language

| Term | VN | Type | Definition |
|------|-----|------|------------|
| `KyNhap` | Kỳ nhập | ValueObject | Kỳ giả định: Q1-Q4 hoặc tháng. Grid rows |
| `MucTieuDoanhThu` | Mục tiêu doanh thu | ValueObject | Target revenue cho kỳ. Đơn vị: VND. Dùng cho CAS-002 forecast inflow |
| `MucTieuLoiNhuan` | Mục tiêu lợi nhuận | ValueObject | Target EBIT/LNST cho kỳ. Đơn vị: VND |
| `TyLeTangTruong` | Tốc độ tăng trưởng | ValueObject | % growth rate so với kỳ trước. Tự động tính từ MucTieuDoanhThu |
| `GiaTriCoDinh` | Chi phí cố định | ValueObject | Fixed costs cho kỳ. Đơn vị: VND |
| `GiaTriBienDoi` | Chi phí biến đổi | ValueObject | Variable costs % of revenue. Đơn vị: % hoặc VND |
| `HeSoThuHoi` | Hệ số thu hồi | ValueObject | Collection rate cho AR: % doanh thu thu được trong kỳ. Dùng cho CAS-002 inflow |
| `driverId` | Mã driver | ValueObject | UUID. Identifier của dòng giả định |
| `NguongCanhBao` | Ngưỡng cảnh báo | ValueObject | % thay đổi so với baseline. Nếu > ngưỡng → warn banner |

---

## Use Cases

### UC-DAT-051: Nhập giả định vận hành
- **Actor:** KTT, CFO
- **Trigger:** Bấm "Thêm dòng" hoặc edit existing row
- **Preconditions:** Đã có spine từ SET-TS-02
- **Flow:**
  1. Validate: MucTieuDoanhThu ≥ 0; TyLeTangTruong ∈ [-50, 100]; HeSoThuHoi ∈ [0, 100]
  2. Tự động tính MucTieuLoiNhuan từ MucTieuDoanhThu - GiaTriCoDinh - GiaTriBienDoi
  3. Tự động tính TyLeTangTruong = (MucTieuDoanhThu_hien_tai / MucTieuDoanhThu_ky_truoc - 1) × 100%
  4. So sánh với baseline (nếu có) → tính Δ%
  5. Nếu |Δ%| > NguongCanhBao → warn banner "Thay đổi lớn so với baseline"
  6. Lưu vào `/data/forecast/drivers`
- **Postconditions:** Grid update; CAS-002 forecast auto-update

### UC-DAT-052: Import giả định (bulk)
- **Actor:** KTT, QTV
- **Trigger:** Upload JSON/Excel file
- **Preconditions:** File đúng schema V-FCAST-01
- **Flow:**
  1. Parse file → validate V-FCAST-01, V-FCAST-02 (số dương), V-FCAST-03 (ký hiệu hợp lệ)
  2. Preview: grid với KyNhap, MucTieuDoanhThu, MucTieuLoiNhuan, TyLeTangTruong
  3. Nếu lỗi → highlight per row
  4. Nếu OK → enable "Publish nháp"
- **Postconditions:** Preview hiển thị

### UC-DAT-053: Publish nháp
- **Actor:** KTT
- **Trigger:** Bấm "Publish nháp"
- **Preconditions:** Import OK; chưa CERT
- **Flow:**
  1. Validate: tất cả KyNhap ∈ spine SET-TS-02
  2. Lưu vào `/data/forecast/drivers/publish-draft`
  3. Update DATA-01 Vay cell = Đủ (nếu driver cho vay)
  4. Trigger `ForecastDriversUpdated`
- **Postconditions:** CAS-002 forecast inputs updated

---

## Key Calculations / Business Rules

### Auto-computed fields

```
TyLeTangTruong(N) = (MucTieuDoanhThu(N) / MucTieuDoanhThu(N-1) - 1) × 100%

MucTieuLoiNhuan(N) = MucTieuDoanhThu(N) × (1 - GiaTriBienDoi_pct) - GiaTriCoDinh(N)

HeSoThuHoi_chuan = 80%
```

### Warning Threshold

```
Δ% = |MucTieuDoanhThu(N) - MucTieuDoanhThu_baseline(N)| / MucTieuDoanhThu_baseline(N) × 100%

IF Δ% > NguongCanhBao (SET-DATA-05):
    → Banner "Thay đổi lớn: {Δ%}%" (vàng)
```

### CAS-002 Mapping

| DAT-005 Field | CAS-002 Input | Formula |
|---|---|---|
| MucTieuDoanhThu × HeSoThuHoi | AR inflow | Revenue × Collection rate |
| MucTieuLoiNhuan | EBIT projection | From driver |
| GiaTriCoDinh | COGS fixed | From driver |
| GiaTriBienDoi | COGS variable % | From driver |

### Validation Rules (V-FCAST-*)

```
V-FCAST-01: KyNhap phải nằm trong spine SET-TS-02
V-FCAST-02: MucTieuDoanhThu ≥ 0; MucTieuLoiNhuan có thể âm (lỗ)
V-FCAST-03: TyLeTangTruong ∈ [-50, 200]
V-FCAST-04: HeSoThuHoi ∈ [0, 100]
```

---

## Domain Events

| Event | Trigger | Consumers |
|-------|---------|-----------|
| `ForecastDriversUpdated` | PUT `/data/forecast/drivers` | CAS-002 (forecast auto-update) |
| `ForecastDriversImported` | POST `/data/forecast/import` | CAS-002 |
| `ForecastDriversPublished` | POST `/data/forecast/drivers/publish-draft` | DAT-001 |

---

## API Contract

| Method | Resource | DTO |
|--------|----------|------|
| GET | `/data/forecast/drivers` | `DriverQuery` → `ForecastDriverDTO[]` |
| PUT | `/data/forecast/drivers` | `UpdateDriverCommand` → `ForecastDriverDTO` |
| POST | `/data/forecast/import` | `ImportDriverCommand` → `ImportResult` |
| POST | `/data/forecast/drivers/publish-draft` | `PublishDraftCommand` → `PublishResult` |

```typescript
interface ForecastDriverDTO {
  driverId: string
  kyNhap: string
  mucTieuDoanhThu: number
  mucTieuLoiNhuan: number
  tyLeTangTruong: number
  giaTriCoDinh: number
  giaTriBienDoi: number
  heSoThuHoi: number
  deltaBaseline: number
  status: 'DRAFT' | 'CERTIFIED'
}
```
