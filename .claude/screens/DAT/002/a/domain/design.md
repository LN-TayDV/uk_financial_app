# DAT-002 — Domain Design

## 1. Bounded Context & Sub-domain
| Field | Value |
|---|---|
| Bounded Context | Data Governance (DAT) |
| Sub-domain | Financial Statement Import |
| Sub-domain Type | Supporting |
| Business Logic Pattern | Transaction Script |
| Architecture | Layered (FE Vue-TS + BE Django DDD) |
| Screen mapping | `04-nguon-du-lieu.md` (parent) |

## 2. Domain Events
| Event | Description |
|---|---|
| `BCTCImported` | BCTC data was imported from JSON/Excel file |
| `BCTCPublished` | BCTC data was published as draft |
| `BCTCCertified` | BCTC data was certified by GOV-001 |

## 3. Core Domain Concepts
| Concept | Description | Consistent with parent |
|---|---|---|
| `KyBaoCao` | Reporting period (e.g., "2026-Q2"). Must exist in spine SET-TS-02 | SET-TS-02 |
| `CheDoKeToan` | Accounting standard: TT133/2016 (active) or TT200/2014 (superseded) | SET-SYS-01 |
| `MaChiTieu` | Financial metric identifier: DT, LNST, EBIT, TS, VCSH, NO, etc. | — |
| `NhanVN` | Vietnamese label per ThongTu (e.g., "Doanh thu thuần") | — |
| `GiaTri` | Metric value. Currency (VND), ratio (times), or percentage | — |
| `DonVi` | Unit: VND, lần (times), % | — |
| `PackBatBuoc` | Required analysis packs for each metric (e.g., "Dupont, ZScore") | — |
| `NguonCotFile` | Source column name in import file | — |
| `DeltaKyTruoc` | % change vs same period prior year: (cur - prior) / |prior| x 100% | — |
| `VersionHistory` | Each publish creates a new version (v1, v2, v3...) tracked by hash | — |

## 4. Value Objects

### BCTCItem
```typescript
interface BCTCItemDTO {
  maChiTieu: string;    // 'DT', 'LNST', 'EBIT', 'TS', 'VCSH', 'NO', 'TS_NHANH', ...
  nhanVN: string;
  giaTri: number | null;
  donVi: '₫' | 'lần' | '%';
  packBatBuoc: string[]; // 'Dupont', 'ZScore', etc.
  nguonCotFile: string;
  loiValidate?: string;
  deltaKyTruoc?: number;
}
```

### CheDoKeToan
```typescript
type CheDoKeToan = 'TT133' | 'TT200';
// TT133: Thong Tu 133/2016 (current active)
// TT200: Thong Tu 200/2014 (superseded)
```

### ValidationError
```typescript
interface ValidationErrorDTO {
  rowIndex: number;
  maChiTieu: string;
  errorCode: 'V-BCTC-01' | 'V-BCTC-02' | 'V-BCTC-03' | 'V-BCTC-04';
  message: string;
}
```

## 5. Entity & Aggregate Root

### BCTCReport (Aggregate Root)

> Represents a single period's financial statement (B01/B02/B03). Serves as the source of truth for all financial KPIs in CFN-001, CFN-002, CAS-003.

```typescript
class BCTCReport {
  periodId: string;
  accountingStandard: CheDoKeToan;
  items: BCTCItem[];
  version: number;
  status: 'DRAFT' | 'CERTIFIED';
  hash: string;          // hash of data payload for version comparison
  importedAt: string;
  importedBy: string;

  // Methods
  getMandatoryItems(): BCTCItem[];   // items required by any pack
  validate(): ValidationErrorDTO[];
  computeDeltaKyTruoc(priorReport: BCTCReport): BCTCItem[];
}
```

### Mandatory Fields by Pack

| MaChiTieu | NhanVN | B01/B02 Source | Required by Pack |
|---|---|---|---|
| DT | Doanh thu thuần | B02 row 01 | Dupont, ZScore |
| LNST | Lợi nhuận sau thuế | B02 row 60 | Dupont, ZScore |
| EBIT | Lợi nhuận trước thuế và lãi vay | B02 row 51 | Dupont, ZScore |
| TS | Tổng tài sản | B01 row 100 | Dupont, ZScore |
| VCSH | Vốn chủ sở hữu | B01 row 410 | Dupont, ZScore |
| NO | Tổng nợ phải trả | B01 row 330 | Dupont, ZScore |
| TS_NHANH | Tài sản ngắn hạn | B01 row 112 | Dupont |
| NO_NHANH | Nợ ngắn hạn | B01 row 311 | Dupont |
| LN_GIU_LAI | Lợi nhuận giữ lại / lũy kế | B02 | Dupont |
| WC | Vốn lưu động | = TS_NHANH - NO_NHANH | Dupont |

## 6. Business Rules & Invariants

| ID | Rule | Severity |
|---|---|---|
| BR-DAT002-001 | MaChiTieu must be in allowed list per CheDoKeToan (V-BCTC-01) | CRITICAL |
| BR-DAT002-002 | GiaTri must be a valid number — not NaN, not Infinity (V-BCTC-02) | CRITICAL |
| BR-DAT002-003 | If PackBatBuoc contains 'Dupont': MaChiTieu ∈ {DT, LNST, EBIT, TS, VCSH, NO, LN_GIU_LAI, WC} (V-BCTC-03) | CRITICAL |
| BR-DAT002-004 | LNST must be ≤ Doanh thu (V-BCTC-04) | WARNING |
| BR-DAT002-005 | KyBaoCao must be in SpineKy from SET-TS-02 | CRITICAL |
| BR-DAT002-006 | Each publish creates a new version increment | INVARIANT |
| BR-DAT002-007 | After CERT (GOV-001): no override allowed — must reopen GOV first | CRITICAL |
| BR-DAT002-008 | DeltaKyTruoc: denominator must not be zero | WARNING |

### Validation Rules (V-BCTC-*)
```
V-BCTC-01: MaChiTieu must be in allowed list per CheDoKeToan
V-BCTC-02: GiaTri must be a valid number (not NaN, not Infinity)
V-BCTC-03: If 'Dupont' in PackBatBuoc → MaChiTieu ∈ {DT, LNST, EBIT, TS, VCSH, NO, LN_GIU_LAI, WC}
V-BCTC-04: LNST ≤ DT (sanity check)
```

## 7. Domain State (LOCKED scenario)

| State | Description |
|---|---|
| `INITIAL` | Page loaded, no file selected |
| `PARSING` | File being parsed |
| `VALIDATING` | Validation rules running |
| `PREVIEW` | Grid preview displayed with validation errors highlighted |
| `PUBLISHING` | POST `/data/bctc/{id}/publish-draft` in-flight |
| `ERROR` | Validation error — publish disabled |
| `CERTIFIED` | Read-only mode — must reopen GOV to modify |

## 8. Domain Service
```typescript
// TypeScript signatures
interface BCTCDTO {
  periodId: string;
  accountingStandard: string;
  items: BCTCItemDTO[];
  version: string;
  status: 'DRAFT' | 'CERTIFIED';
  hash: string;
}
interface ImportBCTCCommand {
  periodId: string;
  accountingStandard: CheDoKeToan;
  fileContent: string;   // JSON or parsed Excel
}
interface BCTCImportResult {
  success: boolean;
  rowCount: number;
  errors: ValidationErrorDTO[];
}
interface PublishDraftCommand { periodId: string }
interface CompareQuery { periodId: string; comparePeriodId: string }
interface CompareDTO { items: BCTCItemDTO[]; deltaKyTruoc: number; }

interface IBCTCService {
  getBCTC(periodId: string): Promise<BCTCDTO>;
  importBCTC(cmd: ImportBCTCCommand): Promise<BCTCImportResult>;
  publishDraft(cmd: PublishDraftCommand): Promise<PublishResult>;
  getVersions(periodId: string): Promise<BCTCVersionDTO[]>;
  compare(query: CompareQuery): Promise<CompareDTO>;
}
```

## 9. Data Lineage

```
DAT-002: BCTCReport
  ├─ KyBaoCao → SET-TS-02 (period spine)
  ├─ CheDoKeToan → SET-SYS-01 (accounting standard)
  ├─ MaChiTieu → ThongTu line mapping (B01/B02/B03 rows)
  └─ Published BCTC → DAT-001 BCTC cell (DU)
      ├─ Dupont → CFN-001
      ├─ Z-Score → CFN-002
      ├─ CF → CAS-003
      ├─ TS RANGE → DAT-006 (multi-period), CFN-001, CFN-002, TS-01
      └─ APAR → DAT-004 (AR+AP open items)

Version History:
  BCTCReport v1 (hash) → v2 (hash) → v3 (hash)
  Comparison: hash difference → deltaKyTruoc display
```

## §6.1 Screen Item Traceability
> Deferred — DAT-002 SPEC.md not yet created.

## §6.2 Domain Traceability Summary
> DAT-002 is the primary source of financial statement data. All downstream ratio analysis (Dupont, Z-Score) and cash flow models depend on BCTCReport quality.

## §6.3 I18N Key Coverage
> Deferred — DAT-002 SPEC.md not yet created.

## 10. Service Algorithm Index
| ALGO-ID | Method | Input | Output | File |
|---|---|---|---|---|
| ALGO-DAT002-001 | getBCTC | periodId | BCTCDTO | fn.ctx/dat/ |
| ALGO-DAT002-002 | importBCTC | ImportBCTCCommand | BCTCImportResult | fn.ctx/dat/ |
| ALGO-DAT002-003 | publishDraft | PublishDraftCommand | PublishResult | fn.ctx/dat/ |
| ALGO-DAT002-004 | getVersions | periodId | BCTCVersionDTO[] | fn.ctx/dat/ |
| ALGO-DAT002-005 | compare | CompareQuery | CompareDTO | fn.ctx/dat/ |
| ALGO-DAT002-006 | validateRow | BCTCItem, CheDoKeToan | ValidationErrorDTO[] | fn.ctx/dat/ |
