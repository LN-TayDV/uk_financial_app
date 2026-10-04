# CAS-002 — Domain Design

**Screen:** Dự báo Dòng tiền
**Bounded Context:** Cash Flow (CF) — Forecasting sub-domain
**Parent screen:** 01-phan-he-dong-tien.md
**Damodaran Refs:** BC-14 (13-week cash flow projection)

---

## Ubiquitous Language

| Term | VN | Type | Definition |
|------|-----|------|------------|
| `KyDuBao` | Kỳ dự báo | ValueObject | Độ dài forward horizon: 30 ngày, 90 ngày (default), 180 ngày. Xác định số tuần trong bảng 13W |
| `KichBan` | Kịch bản | ValueObject | Tập hợp giả định (hệ số giảm doanh thu, trễ thu, Δ lãi suất, ngưỡng an toàn). Nạp từ SET-CF-02 |
| `SoDuDauKy` | Số dư đầu kỳ | ValueObject | Số dư khả dụng đầu kỳ dự báo = số dư CF-01 tại ngày bắt đầu. Dùng làm seed cho rolling forecast |
| `TongThuDuKien` | Tổng thu DK | ValueObject | Tổng tiền thu trong horizon = Σ(AR schedule entries with dueDate within horizon) × (1 - HeSoGiamDoanhThu) |
| `TongChiDuKien` | Tổng chi DK | ValueObject | Tổng tiền chi trong horizon = Σ(AP Due) + Σ(recurring active) + Σ(loan principal + interest) |
| `SoDuCuoiKyDuKien` | Số dư cuối DK | ValueObject | Số dư tại ngày cuối horizon = SoDuDauKy + TongThuDuKien - TongChiDuKien |
| `NgayChamNguong` | Ngày chạm ngưỡng | ValueObject | Ngày đầu tiên trong horizon mà số dư rơi xuống dưới NguongAnToan. Null nếu không chạm. Trigger E2 alert |
| `TienThieuHutToiDa` | Thiếu hụt lớn nhất | ValueObject | Min(số dư - NguongAnToan) trên tất cả các ngày trong horizon. Giá trị dương = thiếu hụt |
| `NguongAnToan` | Ngưỡng an toàn | ValueObject | Số tiền tối thiểu cần giữ = Ngưỡng TM an toàn từ SET-CF-02. Default: 0 VND |
| `ScenarioRunId` | Mã lần chạy | ValueObject | Identifier của một lần chạy forecast cụ thể. Dùng cho versioning và compare |
| `LockStatus` | Trạng thái khóa | ValueObject | `DANG_NHAP` | `DA_LUU` | `DA_KHOA`. Chỉ version ĐÃ KHÓA mới trigger HOME alert |
| `PublishToHome` | Đẩy alert HOME | ValueObject | Boolean flag: true khi LockStatus=ĐÃ KHÓA VÀ NgayChamNguong ≠ null |
| `FeedFromApAr` | Dùng lịch AR/AP | ValueObject | Badge: true khi forecast dùng AR schedule (thu) + AP (chi) |
| `HomeAlertPayload` | Payload E2 | ValueObject | JSON object gửi lên HOME khi alert E2 trigger |

---

## Use Cases

### UC-CF-021: Chạy dự báo dòng tiền
- **Actor:** CFO, KTT
- **Trigger:** Bấm "Chạy dự báo" sau khi chọn kỳ và kịch bản
- **Preconditions:** Đã SET-CF-02; có SET-CF-01; tùy chọn có AR/AP/DATA-05
- **Flow:**
  1. Lấy SoDuDauKy từ CF-01 (số dư TK NH tại ngày bắt đầu)
  2. Tính TongThuDuKien: với mỗi AR schedule entry, nếu dueDate trong horizon → thu = gốc × (1 - HeSoGiamDoanhThu)
  3. Tính TongChiDuKien: AP Due entries + recurring active + loan principal+interest từ DATA-05
  4. Rolling forward theo tuần: SoDu(t+1) = SoDu(t) + Thu(t) - Chi(t)
  5. Mỗi bước kiểm tra: nếu SoDu < NguongAnToan → ghi nhận NgayChamNguong + TienThieuHutToiDa
  6. Tính SoDuCuoiKyDuKien
- **Postconditions:** Bảng 13 tuần + chart line closing balance hiển thị

### UC-CF-022: Khóa phiên bản dự báo
- **Actor:** CFO, KTT
- **Trigger:** Bấm "Khóa phiên bản"
- **Preconditions:** Đã chạy dự báo (có ScenarioRunId); LockStatus ≠ DA_KHOA
- **Flow:**
  1. Tạo immutable snapshot: ScenarioRunId + kết quả forecast + timestamp + actor
  2. Nếu NgayChamNguong ≠ null → set PublishToHome = true; trigger event `HomeAlertPublished`
  3. Lưu trạng thái DA_KHOA
- **Postconditions:** Version snapshot bất biến; HOME nhận alert E2 nếu breach

### UC-CF-023: So sánh 2 phiên bản dự báo
- **Actor:** CFO
- **Trigger:** Bấm "So sánh 2 phiên bản"
- **Preconditions:** Có ≥ 2 version đã lưu cho cùng kỳ dự báo
- **Flow:**
  1. Load 2 version gần nhất hoặc chọn 2 version cụ thể
  2. Overlay closing balance line chart: version A vs version B
  3. Highlight divergence: hiệu số thu/chi tại mỗi tuần
- **Postconditions:** Chart overlay hiển thị 2 line; delta table bên dưới

---

## Key Calculations / Business Rules

### 13-Week Rolling Cash Flow

**Closing Balance per period:**
```
ClosingBalance(w) = OpeningBalance + Σ_Inflows(w) - Σ_Outflows(w)
OpeningBalance(w=0) = SoDuDauKy (từ CF-01)
OpeningBalance(w>0) = ClosingBalance(w-1)
```

**Inflows (Thu):**
```
Inflows(w) = Σ(AR_schedule where dueDate ∈ week w) × (1 - HeSoGiamDoanhThu)
           + Σ(recurring_inflows where dayOfMonth ∈ week w)
```

**Outflows (Chi):**
```
Outflows(w) = Σ(AP_entries where dueDate ∈ week w)
            + Σ(recurring_expenses where active = true AND dayOfMonth ∈ week w)
            + Σ(loan_payments where dueDate ∈ week w AND status = 'Due')
```

**Breach Detection:**
```
NgayChamNguong = first(date d ∈ horizon where ClosingBalance(d) < NguongAnToan)
TienThieuHutToiDa = min_d∈horizon (ClosingBalance(d) - NguongAnToan)
```

**Quy tắc alert HOME (E2):**
- Alert E2 trigger = `LockStatus = DA_KHOA` AND `NgayChamNguong ≠ null`
- Alert biến mất ngay = `LockStatus` chuyển từ `DA_KHOA` sang `DANG_NHAP` (Mở khóa)
- Mỗi org / period chỉ có 1 alert CF trên HOME tại một thời điểm

---

## Domain Events

| Event | Trigger | Consumers |
|-------|---------|-----------|
| `ForecastRun` | POST `/cf/forecast/run` | CF-02 (results) |
| `ForecastVersionSaved` | POST `/cf/forecast/versions` | CF-02 (version list) |
| `ForecastVersionLocked` | POST `/cf/forecast/versions/{id}/lock` | HOME (E2 alert) |
| `HomeAlertPublished` | Lock với breach | HOME (badge + CTA) |
| `HomeAlertRevoked` | Unlock | HOME (remove alert) |
| `ForecastUnlocked` | POST `/cf/forecast/versions/{id}/unlock` | HOME (revoke E2) |

---

## API Contract

| Method | Resource | DTO |
|--------|----------|------|
| POST | `/cf/forecast/run` | `ForecastRunCommand` → `ForecastRunResult` |
| POST | `/cf/forecast/versions` | `SaveVersionCommand` → `ScenarioVersionDTO` |
| POST | `/cf/forecast/versions/{id}/lock` | `LockCommand` → `LockResult` |
| POST | `/cf/forecast/versions/{id}/unlock` | `UnlockCommand` → `UnlockResult` |
| GET | `/cf/forecast/home-alert?periodId=` | `HomeAlertPayload` |
| GET | `/cf/forecast/compare?a=&b=` | `CompareResult` |

```typescript
interface ForecastRunCommand {
  scenarioId: string
  horizonDays: 30 | 90 | 180
  openingBalance: number
  feedFromApAr: boolean
  periodId: string
}

interface ScenarioVersionDTO {
  versionId: string
  scenarioId: string
  scenarioName: string
  lockStatus: 'DANG_NHAP' | 'DA_LUU' | 'DA_KHOA'
  runAt: string
  runs: number
  hasBreach: boolean
  firstBreachDate?: string
  maxShortfall?: number
}

interface HomeAlertPayload {
  periodId: string
  scenarioVersionId: string
  scenarioName: string
  version: number
  lockStatus: 'LOCKED'
  firstBreachDate: string
  maxShortfall: number
  safetyThreshold: number
  feedFromApAr: boolean
  href: string
}
```
