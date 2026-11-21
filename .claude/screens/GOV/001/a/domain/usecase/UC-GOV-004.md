# UC-GOV-004: RejectCertification

> **Screen**: GOV-001
> **Bounded Context**: Governance — Period Certification
> **Actor**: CFO, KTT
> **Trigger**: Click Reject on a submitted period in GOV-001

## Use Case Description

The actor rejects the certification of a reporting period with a reason, returning it to DRAFT status and requiring corrections before resubmission.

## Precondition

Period is submitted (STAGED_FOR_CERT); user has authority to reject

## Postcondition

Period returned to DRAFT; rejection reason recorded; hashes cleared

## Flow

### Main Flow
1. Actor views a submitted period (STAGED_FOR_CERT) in GOV-001
2. Actor clicks Reject
3. System prompts actor to enter rejection reason (mandatory)
4. Actor enters and confirms rejection reason
5. System clears staged paramHash and dataHash
6. System clears NgayChot (staged timestamp)
7. System reverts TrangThai to DRAFT
8. System records rejection reason with actor identity and timestamp
9. System emits PeriodCertificationRejected event
10. System displays confirmation and returns to GOV-001

### Alternative Flows
- **AF-1**: Actor cancels rejection dialog → System returns to GOV-001; no changes made
- **AF-2**: Rejection reason left empty → System blocks submission; requires non-empty reason

### Exception Flows
- **EF-1**: Hash clear failure after reason entered → System retries; if persistent, logs incident; period remains in ambiguous state
- **EF-2**: Unauthorized actor (insufficient role) → System blocks action; displays permission error

## Domain Events Emitted

| Event | When |
|---|---|
| PeriodCertificationRejected | After period returned to DRAFT with reason recorded |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-GOV-001 | Accessed from to select period for rejection |
| UC-GOV-002 | Follows rejection; actor must resubmit after corrections |
| UC-GOV-003 | Alternative flow; approval instead of rejection |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-GOV-13 | Rejection reason is mandatory and must be recorded |
| BR-GOV-14 | Rejection clears all staged hash data |
| BR-GOV-15 | Rejected periods return to fully editable DRAFT state |
| BR-GOV-16 | Rejection history is auditable and immutable |

## Notes

Rejection is a corrective action, not a punishment. The period returns to DRAFT so KTT can make corrections and resubmit via UC-GOV-002. Full audit trail of rejections is maintained for governance transparency.
