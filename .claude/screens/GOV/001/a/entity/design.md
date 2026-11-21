# GOV-001 — Entity Design

**Screen:** Chốt kỳ báo cáo
**Bounded Context:** N/A (Governance — Period Certification sub-domain)
**Spec:** `../SPEC.md` §5 · Domain: `../domain/design.md`

---

## Entity: Certification (Aggregate Root)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| certId | string | PK, required | VD: "CERT-2026-Q2-v1" | system |
| periodId | string | required | Kỳ báo cáo VD: "2026-Q2" | user / DATA-01 |
| periodLabel | string | computed | "Q2/2026" | system |
| status | CertificationStatus | required | DRAFT / CERTIFIED / REOPENED | UC-GOV-012 |
| certifierId | string | conditional | User id người chốt | UC-GOV-012 |
| certifierName | string | conditional | Tên người chốt | UC-GOV-012 |
| certifiedAt | datetime | conditional | Thời điểm chốt | UC-GOV-012 |
| reopenedAt | datetime | conditional | Thời điểm mở lại | UC-GOV-013 |
| reopenedBy | string | conditional | Người mở lại | UC-GOV-013 |
| reopenReason | string | conditional | Lý do mở lại (min 10 chars) | UC-GOV-013 |
| dataHash | string | required | SHA-256(packed DATA) | UC-GOV-012 |
| paramHash | string | required | SHA-256(WACC inputs) | UC-GOV-012 |
| prevHash | string | conditional | Hash của CERT trước | UC-GOV-012 |
| currentHash | string | required | Chuỗi hash hiện tại | UC-GOV-012 |
| kpiFreezeList | KpiFreezeItem[] | required | KPI snapshot tại cert | UC-GOV-012 |
| sourceVersions | SourceVersion[] | required | Version mỗi nguồn | UC-GOV-012 |

**Invariant:**
- CERTIFIED kỳ không thể sửa dữ liệu trực tiếp
- Muốn sửa phải reopen (UC-GOV-013) trước
- certId uniqueness: "CERT-{year}-{period}-{version}"

---

## Entity: KpiFreezeItem (Owned by Certification)

| Field | Type | Description | Source |
|---|---|---|---|
| metricId | string | "ROE", "Z", "DSO", "DPO"... | computed |
| metricLabel | string | "Tỷ suất lợi nhuận"... | domain |
| value | number | Giá trị tại cert time | FormulaCatalog |
| unit | string | "%", "ngày", "tỷ"... | domain |

---

## Entity: SourceVersion (Owned by Certification)

| Field | Type | Description | Source |
|---|---|---|---|
| sourceType | SourceType | BCTC / AR / AP / NH / WACC | domain |
| version | string | v1, v2, v3... | DATA layer |
| importedAt | datetime | Thời điểm import | DATA layer |
| importedBy | string | Người import | DATA layer |

---

## Value Objects

### ChuKySo (Hash Chain)

| Field | Type | Description |
|---|---|---|
| prevHash | string | Hash của CERT trước |
| dataHash | string | SHA-256 packed DATA |
| paramHash | string | SHA-256 WACC inputs |
| currentHash | string | SHA-256(prevHash ⊕ dataHash ⊕ paramHash) |

### ReadinessChecklist

| Field | Type | Description |
|---|---|---|
| overallStatus | string | ready / partial / not_ready |
| items | ChecklistItem[] | Mỗi item: import / validation / balance |
| blockedReasons | string[] | Lý do không chốt được |

### ChecklistItem

| Field | Type | Description |
|---|---|---|
| id | string | Mã item |
| category | string | import / validation / balance |
| label | string | Nhãn VN |
| status | string | pass / fail / warning / pending |
| detail | string | Chi tiết |
| sourceRef | string | Link tới DATA-001 |

---

## Enums

### CertificationStatus

| Value | i18n | Description |
|---|---|---|
| DRAFT | Nháp | Chưa chốt |
| CERTIFIED | Đã chốt | Đã cert, dữ liệu đóng băng |
| REOPENED | Mở lại | Đã mở lại sau khi chốt |

### SourceType

| Value | i18n | Description |
|---|---|---|
| BCTC | BCTC | Báo cáo tài chính |
| AR | AR | Phải thu |
| AP | AP | Phải trả |
| NH | NH | Tiền mặt ngân hàng |
| WACC | WACC | Tham số WACC |

---

## Relationships

```
Certification (aggregate root)
  1──n KpiFreezeItem
  1──n SourceVersion
  ├── ChuKySo (value object)
  ├── ReadinessChecklist (value object)
  ├── CertificationStatus (enum)
  └── SourceType (enum)
```

---

## DTOs

### Query DTOs

| DTO | Fields | Usage |
|---|---|---|
| `GetCertificationRequest` | periodId | GET /api/certifications?periodId= |
| `BulkPreviewQuery` | from, to, grain | GET /api/readiness/bulk-preview |

### Result DTOs

| DTO | Fields | Source |
|---|---|---|
| `CertificationDTO` | certId, periodId, periodLabel, status, certifierId?, certifierName?, certifiedAt?, reopenedAt?, reopenedBy?, reopenReason?, dataHash, paramHash, kpiFreezeList[], sourceVersions[] | Certification |
| `ReadinessChecklistDTO` | periodId, items[], overallStatus, blockedReasons[] | computed from DATA-001 |
| `SummaryKPIDTO` | transactionCount, adjustmentCount, lastModifiedAt, lastModifiedBy, status | computed |
| `PeriodMatrixRow` | periodId, periodLabel, checklistStatus, bctc, arAp, nh, wacc, willCert, skip | bulk wizard |
| `WizardSummary` | readyCount, warningCount, missingCount, totalSelected | computed |
| `VerifyResultDTO` | dataHashMatch, paramHashMatch, chainValid, storedDataHash, recomputedDataHash... | UC-GOV-014 |

### Command DTOs

| DTO | Fields | Usage |
|---|---|---|
| `CertifyRequest` | periodId | POST /api/certifications |
| `ReopenRequest` | reason (min 10 chars) | PUT /api/certifications/{id}/reopen |
| `BulkCertifyRequest` | periodIds[], acceptStale | POST /api/certifications/bulk |
| `BulkReopenRequest` | periodIds[], reason | PUT /api/certifications/bulk/reopen |

---

## Data Source

- **Certification records**: persisted audit of certified periods with tamper-evident hash chain
- **KPI freeze**: snapshot from FormulaCatalog at cert time (immutable)
- **Source versions**: snapshot of DATA layer version hashes at cert time
- **Hash chain**: blockchain-style prevHash ⊕ dataHash ⊕ paramHash → currentHash
- **BC Reference:** BC-3 (tamper-evident audit trail for financial data)
