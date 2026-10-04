# ALGO-001 — getCertificationStatus

**Service:** CertificationService
**File:** domain/service/ALGO-001_get-certification-status.md
**Screen:** GOV-001

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| companyId | string | URL param | required, UUID format |
| periodId | string | period selector | required |

## Output

```typescript
interface CertificationStatus {
    periodId: string;
    companyId: string;
    status: 'UNCERIFIED' | 'SUBMITTED' | 'APPROVED' | 'REJECTED';
    certifiedBy: string | null;
    certifiedAt: string | null;
    signoffItems: SignoffItem[];
    validationChecks: ValidationCheck[];
    blockers: string[];         // VN language reasons preventing certification
}

interface SignoffItem {
    itemId: string;
    name: string;
    status: 'PENDING' | 'SIGNED' | 'REJECTED';
    certifiedBy: string | null;
    certifiedAt: string | null;
}

interface ValidationCheck {
    checkId: string;
    name: string;
    result: 'PASS' | 'FAIL' | 'WARNING';
    message: string;
}
```

## Algorithm

```
FUNCTION getCertificationStatus(input: { companyId, periodId }): CertificationStatus

1. VALIDATE inputs:
   1a. companyId and periodId required

2. LOAD certification record:
   2a. SELECT * FROM period_certifications
         WHERE company_id = input.companyId AND period_id = input.periodId
   2b. IF NOT FOUND → status = 'UNCERIFIED', all other fields = null
   2c. ELSE → map to CertificationStatus fields

3. LOAD signoff items from KTT sign-off process:
   3a. SELECT * FROM cert_signoffs
         WHERE company_id = input.companyId AND period_id = input.periodId
   3b. Signoff items typically:
         i.   "KTT xác nhận số liệu BCTC"
         ii.  "Kế toán tổng hợp duyệt"
         iii. "CFO phê duyệt"
         iv.  "Finance Director sign-off"
   3c. Map to SignoffItem[]

4. RUN validation checks:
   4a. Run each check and set result PASS/FAIL/WARNING:

       Check 1: Data Completeness (DATA-01)
         → PASS: TyLeSanSang = 100%
         → FAIL: any cell has TrangThaiO = 'Loi' or 'Thieu'
         → WARNING: any cell has TrangThaiO = 'Stale'

       Check 2: WACC Parameters Configured (SET-CFN-101)
         → PASS: WACC params exist and valid
         → FAIL: WACC params missing

       Check 3: No Stale Data
         → PASS: All data is FRESH or WARNING
         → WARNING: Any data is STALE

       Check 4: Hash Integrity
         → PASS: dataHash matches current data hash
         → FAIL: hash mismatch (data changed after cert)

       Check 5: User Has Certify Permission
         → PASS: current user has KTT or QTV role
         → FAIL: insufficient permissions

5. IDENTIFY blockers:
   5a. blockers = []
   5b. IF any check result = 'FAIL':
         → blockers.push(check.message)
   5c. IF any signoff status = 'PENDING':
         → blockers.push("Còn ${count} mục chưa ký duyệt")
   5d. Format blocker messages in Vietnamese:

       "Dữ liệu chưa đầy đủ: ô có trạng thái Lỗi hoặc Thiếu."
       "Tham số WACC chưa được cấu hình."
       "Còn 2/4 mục chưa ký duyệt."

6. RETURN CertificationStatus { periodId, companyId, status, certifiedBy, certifiedAt, signoffItems, validationChecks, blockers }
```

## Edge Cases

| Case | Handling |
|---|---|
| No certification record | status = 'UNCERIFIED', no certifiedBy/At |
| Partially signed off | blockers include pending signoff count |
| All checks pass but not all signed | blockers = ["Còn mục chưa ký duyệt"] |
| No data at all | Check 1 FAIL → blockers = ["Dữ liệu chưa có"] |
| Hash mismatch | Check 4 FAIL → blockers = ["Dữ liệu đã thay đổi sau khi chốt"] |

## Invariants

```
INV-001: status = APPROVED iff all signoffItems.status = SIGNED AND all checks PASS
INV-002: blockers = [] iff status != UNCERTIFIED
INV-003: validationChecks result ∈ {PASS, FAIL, WARNING}
INV-004: signoffItems[i].status ∈ {PENDING, SIGNED, REJECTED}
```

## Data Lineage

```
Input:  GOV-001 screen load / period selector
Source: period_certifications, cert_signoffs, DATA-01, SET-CFN-101
Output: CertificationStatus → GOV-001 status badge + validation table + blockers
```
