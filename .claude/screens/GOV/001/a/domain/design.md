# GOV-001 — Domain Design

**Screen:** Chốt kỳ báo cáo
**Bounded Context:** Governance (GOV) — Period Certification sub-domain
**Parent screen:** 06-quan-tri-he-thong.md
**Damodaran Refs:** BC-3 (tamper-evident audit trail for financial data)

---

## Ubiquitous Language

| Term | VN | Type | Definition |
|------|-----|------|------------|
| `KyBaoCao` | Kỳ báo cáo | ValueObject | Kỳ được chốt. Nạp từ SET-SYS-05. VD: "2026-Q2" |
| `TrangThai` | Trạng thái | ValueObject | `DRAFT` (nháp), `CERTIFIED` (đã chốt), `REOPENED` (mở lại) |
| `NgayChot` | Ngày chốt | ValueObject | ISO timestamp khi CERT xảy ra |
| `NguoiChot` | Người chốt | ValueObject | User display name của người thực hiện CERT. Audit field |
| `paramHash` | Hash tham số | ValueObject | SHA-256 của WACC inputs tại thời điểm CERT. Dùng cho tamper-evident verification |
| `dataHash` | Hash dữ liệu | ValueObject | SHA-256 của packed data (BCTC + NH + AR + AP) tại thời điểm CERT |
| `certId` | Mã chứng nhận | ValueObject | UUID. Identifier của mỗi CERT action |
| `PackDaChot` | Pack đã chốt | ValueObject | Danh sách pack đã CERT cho kỳ: BCTC, NH, AR, AP, VAY |
| `ChuKySo` | Chuỗi hash | ValueObject | prevHash ⊕ dataHash ⊕ paramHash → currentHash. Blockchain-style chain cho audit |

---

## Use Cases

### UC-GOV-011: Xem trạng thái kỳ
- **Actor:** CFO, KTT, QTV, GD
- **Trigger:** Mở màn
- **Preconditions:** System initialized
- **Flow:**
  1. Load spine từ SET-TS-02
  2. Load trạng thái CERT cho mỗi kỳ từ `/gov/periods`
  3. Hiển thị timeline: kỳ × trạng thái (DRAFT/CERTIFIED/REOPENED)
  4. Kiểm tra paramHash vs current WACC params (SET-CFN-101)
  5. Kiểm tra dataHash vs current DATA hashes
  6. Nếu mismatch → warn: "Tham số đã thay đổi sau khi chốt"
- **Postconditions:** Timeline displayed; status badges; hash verification

### UC-GOV-012: Chốt kỳ báo cáo
- **Actor:** KTT, QTV
- **Trigger:** Bấm "Chốt kỳ" trên 1 kỳ
- **Preconditions:**
  - KyBaoCao đang DRAFT
  - DATA-01: TyLeSanSang = 100% cho tất cả pack
  - User có role KTT hoặc QTV
- **Flow:**
  1. Validate: tất cả pack Đủ; không có lỗi validation
  2. Tính dataHash = SHA-256(packed DATA tất cả sources)
  3. Tính paramHash = SHA-256(sorted WACC inputs từ SET-CFN-101)
  4. Fetch prevHash = last cert's currentHash (hoặc GENESIS nếu kỳ đầu)
  5. Tính ChuKySo: currentHash = SHA-256(prevHash ⊕ dataHash ⊕ paramHash)
  6. Lưu: certId, KyBaoCao, TrangThai=CERTIFIED, NgayChot, NguoiChot, dataHash, paramHash, ChuKySo
  7. Lock WACC params: không cho sửa (hoặc warn nếu sửa)
  8. Update DATA-01 CertificationBadge = Đã chốt
  9. Trigger `PeriodCertified`
- **Postconditions:** Kỳ = CERTIFIED; DATA-01 badge green; hash chain updated

### UC-GOV-013: Mở lại kỳ đã chốt
- **Actor:** QTV
- **Trigger:** Bấm "Mở lại"
- **Preconditions:** KyBaoCao đang CERTIFIED; user là QTV; có lý do
- **Flow:**
  1. Confirm modal: nhập lý do mở lại (bắt buộc)
  2. Validate: không có downstream CERT phụ thuộc
  3. Update: TrangThai = REOPENED
  4. Lưu lý do vào audit log
  5. Trigger `PeriodReopened`
  6. Unlock WACC params
- **Postconditions:** Kỳ = REOPENED; WACC params editable; DATA-01 badge = Nháp

### UC-GOV-014: Xác minh tính toàn vẹn
- **Actor:** QTV, GD (audit)
- **Trigger:** Bấm "Xác minh" trên kỳ CERTIFIED
- **Preconditions:** KyBaoCao đang CERTIFIED
- **Flow:**
  1. Recompute dataHash từ current DATA
  2. Recompute paramHash từ current WACC params
  3. Recompute ChuKySo
  4. Compare: stored dataHash vs recomputed → hash OK/FAIL
  5. Compare: stored paramHash vs recomputed → param OK/FAIL
  6. Compare: stored ChuKySo vs recomputed → chain OK/FAIL
  7. Display: 3 checkmarks green/red
- **Postconditions:** Verification result displayed; audit log entry

---

## Key Calculations / Business Rules

### Hash Computation

```
dataHash = SHA-256(
  sorted(
    BCTC_hash(periodId) ⊕
    NH_hash(periodId) ⊕
    AR_hash(periodId) ⊕
    AP_hash(periodId) ⊕
    VAY_hash(periodId)
  )
)

paramHash = SHA-256(sorted(
  Rf, (Rm-Rf), Beta, D/V, Rd, T
))

ChuKySo:
  genesisHash = SHA-256("GENESIS" + KyBaoCao + NgayChot)
  currentHash = SHA-256(prevHash ⊕ dataHash ⊕ paramHash)
```

### CERT Prerequisites

```
Để chốt kỳ KyBaoCao:
  ✓ DATA-01: TyLeSanSang(KyBaoCao) = 100%
  ✓ DATA-01: không ô nào có TrangThaiO = "Lỗi" hoặc "Thiếu"
  ✓ DATA-01: không ô nào có TrangThaiO = "Stale" (warn + confirm)
  ✓ SET-CFN-101: WACC đã cấu hình
  ✓ SET-CFN-102: Covenants đã cấu hình (nếu có)
  ✓ User.role ∈ {KTT, QTV}
```

### WACC Lock on CERT

```
Sau CERT:
  → SET-CFN-101 params bị lock (không cho edit)
  → Banner: "WACC đã bị khóa bởi GOV-001. Mở lại kỳ để sửa."
  → Muốn sửa → phải UC-GOV-013 reopen trước
```

### Reopen Rules

```
REOPENED kỳ KyBaoCao:
  → Tất cả downstream CERT (Ky > KyBaoCao) cũng bị REOPENED (cascade)
  → DATA hashes become invalid
  → Hash chain breaks → hiển thị "Chain broken at Ky"
```

---

## Domain Events

| Event | Trigger | Consumers |
|-------|---------|-----------|
| `PeriodCertified` | POST `/gov/periods/{kyBaoCao}/certify` | All screens (lock data), DATA-001, HOME |
| `PeriodReopened` | POST `/gov/periods/{kyBaoCao}/reopen` | All screens (unlock), DATA-001 |
| `WACCParamHashComputed` | On CERT | SET-CFN-101 (paramHash display) |
| `DataIntegrityVerified` | GET `/gov/periods/{kyBaoCao}/verify` | Audit log, GD |

---

## API Contract

| Method | Resource | DTO |
|--------|----------|------|
| GET | `/gov/periods` | `PeriodQuery` → `PeriodStatusDTO[]` |
| GET | `/gov/periods/{kyBaoCao}` | `PeriodDetailDTO` |
| POST | `/gov/periods/{kyBaoCao}/certify` | `CertifyCommand` → `CertResultDTO` |
| POST | `/gov/periods/{kyBaoCao}/reopen` | `ReopenCommand` → `ReopenResultDTO` |
| GET | `/gov/periods/{kyBaoCao}/verify` | `VerifyResultDTO` |

```typescript
interface PeriodStatusDTO {
  kyBaoCao: string
  trangThai: 'DRAFT' | 'CERTIFIED' | 'REOPENED'
  ngayChot?: string
  nguoiChot?: string
  dataHash?: string
  paramHash?: string
  chainStatus: 'OK' | 'BROKEN'
}

interface PeriodDetailDTO extends PeriodStatusDTO {
  certId: string
  packsCertified: string[]
  prevHash: string
  currentHash: string
  reopenReason?: string
  auditTrail: AuditEntryDTO[]
}

interface CertifyCommand {
  kyBaoCao: string
  reason?: string
}

interface CertResultDTO {
  success: boolean
  certId: string
  dataHash: string
  paramHash: string
  currentHash: string
  certifiedAt: string
}

interface VerifyResultDTO {
  kyBaoCao: string
  dataHashMatch: boolean
  paramHashMatch: boolean
  chainValid: boolean
  storedDataHash: string
  recomputedDataHash: string
  storedParamHash: string
  recomputedParamHash: string
  verifiedAt: string
}
```
