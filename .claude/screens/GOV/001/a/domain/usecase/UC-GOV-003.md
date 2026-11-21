# UC-GOV-003: ApproveCertification

> **Screen**: GOV-001
> **Bounded Context**: Governance — Period Certification
> **Actor**: CFO
> **Trigger**: Click Approve CERT on a submitted period in GOV-001

## Use Case Description

The actor approves the certification of a reporting period. System commits the hash chain (ChuKySo), sets status to CERTIFIED, records the approver and timestamp, and locks the period from further data changes.

## Precondition

Period submitted (paramHash/dataHash computed); user has CFO role; all packs verified

## Postcondition

Period status set to CERTIFIED; hashes committed; data locked; event emitted

## Flow

### Main Flow
1. Actor views a submitted period (STAGED_FOR_CERT) in GOV-001
2. Actor clicks Approve CERT
3. System verifies actor has CFO role
4. System retrieves staged paramHash and dataHash
5. System commits hash chain by creating ChuKySo (digital signature block)
6. System updates TrangThai to CERTIFIED
7. System records NgayChot (certification date) and NguoiChot (approver identity)
8. System locks all pack data for the period from further edits
9. System emits PeriodCertified event
10. System displays success confirmation with certification details

### Alternative Flows
- **AF-1**: Actor declines to approve → System returns to GOV-001 without changes
- **AF-2**: Duplicate approval attempt on already CERTIFIED period → System displays info banner; no action taken

### Exception Flows
- **EF-1**: Unauthorized actor (non-CFO) → System blocks action; displays permission error
- **EF-2**: Hash data missing or corrupted → System blocks certification; prompts resubmission via UC-GOV-002
- **EF-3**: Commit hash chain failure → System rolls back; period remains STAGED_FOR_CERT; error displayed

## Domain Events Emitted

| Event | When |
|---|---|
| PeriodCertified | After hash chain committed and status set to CERTIFIED |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-GOV-001 | Accessed from to locate submitted period |
| UC-GOV-002 | Precedes this UC; provides staged hashes |
| UC-GOV-004 | Alternative flow; rejection returns period to DRAFT |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-GOV-9 | Only CFO role can approve certification |
| BR-GOV-10 | CERTIFIED periods are immutable; data cannot be modified |
| BR-GOV-11 | ChuKySo must be created as cryptographic commitment of paramHash + dataHash |
| BR-GOV-12 | Certification date (NgayChot) is recorded as authoritative close date |

## Notes

CERTIFIED status is the point of no return for financial data. Tamper-evident trail (Damodaran BC-3) is established at this point. Any subsequent data changes require REOPENING the period via authorized process.
