# DAT-001 — Domain Design

**Screen:** Trung tâm & Ma trận sẵn sàng dữ liệu
**Bounded Context:** Data Governance (DAT) — Data Readiness sub-domain
**Parent screen:** 04-nguon-du-lieu.md
**Damodaran Refs:** N/A — data governance context

---

## Ubiquitous Language

| Term | VN | Type | Definition |
|------|-----|------|------------|
| `KyPhanTich` | Kỳ phân tích | ValueObject | Kỳ được chọn để check readiness. Nạp từ SET-SYS-05. VD: "2026-Q2" |
| `BangSanSang` | Ma trận pack×source | ValueObject | Grid 2 chiều: hàng = analysis pack (Dupont, Z, CF, TS RANGE, APAR), cột = source (BCTC, NH, AR, AP, Vay). Mỗi ô hiển thị TrangThaiO |
| `TyLeSanSang` | % pack Đủ | ValueObject | Tỷ lệ pack đã "Đủ" trên tổng. VD: 6/8 = 75%. Dùng cho header summary |
| `DanhSachViecThieu` | Việc cần làm | ValueObject | Danh sách hành động cần thực hiện: nạp BCTC, nạp NH, cấu hình AR/AP. Deep-link tới màn DATA tương ứng |
| `CertificationBadge` | Nháp / Đã chốt | ValueObject | Badge trạng thái CERT: *Nháp* (amber) hoặc *Đã chốt* (green) theo GOV-001 |
| `TrangThaiO` | Trạng thái ô | ValueObject | Đủ (xanh ✓), Thiếu (đỏ ✗), Stale (vàng ⚠), Lỗi (đỏ !), Thiếu kỳ (xám —) |
| `TabLichSu` | Lịch sử đa kỳ | ValueObject | Tab 2 hiển thị spine đa kỳ: mỗi kỳ × tỷ lệ pack Đủ. Dùng cho trend analysis |

---

## Use Cases

### UC-DAT-011: Xem ma trận sẵn sàng kỳ hiện tại
- **Actor:** KTT, CFO (xem), QTV
- **Trigger:** Mở màn, đổi kỳ dropdown
- **Preconditions:** SYS đã cấu hình
- **Flow:**
  1. Load KyPhanTich từ SET-SYS-05
  2. Fetch readiness status cho mỗi pack × source từ DATA
  3. Tính TyLeSanSang = Đủ / Tổng pack
  4. Generate DanhSachViecThieu: những ô Thiếu/Stale/Lỗi → deep-link tới DATA tương ứng
  5. Vẽ ma trận pack × source với TrangThaiO color-coded
  6. Kiểm tra CertificationBadge từ GOV-001
- **Postconditions:** Ma trận hiển thị; DanhSachViecThieu có deep-link; header % Đủ

### UC-DAT-012: Publish nháp tổng
- **Actor:** KTT
- **Trigger:** Bấm "Publish nháp tổng"
- **Preconditions:** Đã có đủ pack nguồn cho kỳ
- **Flow:**
  1. Gọi POST `/data/readiness/publish-draft?periodId=`
  2. Backend gắn kỳ = nháp (chưa CERT)
  3. Update CertificationBadge = Nháp trên header
  4. Trigger refresh cho các màn đang dùng kỳ này
- **Postconditions:** Kỳ gắn trạng thái nháp; GOV-001 ready

### UC-DAT-013: Chốt số kỳ
- **Actor:** KTT
- **Trigger:** Bấm "Chốt số kỳ" khi pack đủ
- **Preconditions:** TyLeSanSang = 100% (tất cả pack Đủ)
- **Flow:**
  1. Validate: tất cả ô Đủ (không có Thiếu/Lỗi)
  2. Navigate tới GOV-001 prefill kỳ
  3. GOV-001 perform certification
- **Postconditions:** Navigate to GOV-001; sau CERT → CertificationBadge = Đã chốt

---

## Key Calculations / Business Rules

### Pack Definitions

| Pack | Required Sources | Consumer Screens |
|------|---------------|-----------------|
| Dupont | BCTC (DT, LNST, EBIT, TS, VCSH, NO, LN lũy kế, WC) | CFN-001 |
| Z-Score | BCTC (TS, VCSH, Nợ, LNST, EBIT) | CFN-002 |
| CF | BCTC (B03), NH (TK), AR (DAT-004), AP (DAT-004), Vay (DAT-005) | CAS-001, CAS-002, CAS-003 |
| TS RANGE | BCTC (nhiều kỳ liên tiếp) | CFN-001, CFN-002, TS-01 |
| APAR | AR + AP open items (DAT-004) | APAR-01, APAR-02 |

### TrangThaiO Logic

```
IF source exists AND data quality OK AND asOf fresh:
    TrangThaiO = "Đủ"
ELIF source exists AND asOf > threshold:
    TrangThaiO = "Stale"
ELIF source exists AND validation errors:
    TrangThaiO = "Lỗi"
ELIF NOT source exists:
    TrangThaiO = "Thiếu"
ELIF missing period in range:
    TrangThaiO = "Thiếu kỳ"
```

### Quy tắc chốt số

- Pack có ô bắt buộc Thiếu/Lỗi → "Chốt" disable + tooltip
- Stale vẫn chốt được nhưng modal xác nhận
- Thiếu ≥1 kỳ trong dải → banner link DATA-06

---

## Domain Events

| Event | Trigger | Consumers |
|-------|---------|-----------|
| `ReadinessMatrixRefreshed` | POST `/data/readiness/refresh` | All screens depending on data |
| `DraftPublished` | POST `/data/publish-draft` | GOV-001, HOME |
| `PeriodCertified` | GOV-001 certify | All analytics screens |

---

## API Contract

| Method | Resource | DTO |
|--------|----------|------|
| GET | `/data/readiness/matrix` | `ReadinessMatrixQuery` → `ReadinessMatrixDTO` |
| GET | `/data/readiness/history` | `ReadinessHistoryQuery` → `ReadinessHistoryDTO[]` |
| POST | `/data/readiness/refresh` | `RefreshCommand` → `ReadinessMatrixDTO` |
| POST | `/data/publish-draft` | `PublishDraftCommand` → `PublishResult` |

```typescript
interface ReadinessMatrixDTO {
  periodId: string
  packs: PackReadinessDTO[]
  overallReadyPct: number
  certificationStatus: 'DRAFT' | 'CERTIFIED'
  todoList: TodoItemDTO[]
}

interface PackReadinessDTO {
  packId: string         // 'Dupont', 'ZScore', 'CF', 'TS_RANGE', 'APAR'
  label: string
  sources: SourceReadinessDTO[]
  overallStatus: 'READY' | 'WARNING' | 'MISSING' | 'ERROR'
}

interface SourceReadinessDTO {
  sourceId: string        // 'BCTC', 'NH', 'AR', 'AP', 'Vay'
  status: 'OK' | 'STALE' | 'MISSING' | 'ERROR'
  asOf?: string           // ISO date
  errorCount?: number
  deepLink?: string       // URL to DATA screen
}

interface TodoItemDTO {
  action: string          // "Nạp BCTC kỳ trước"
  deepLink: string
  priority: 'HIGH' | 'MEDIUM'
}
```
