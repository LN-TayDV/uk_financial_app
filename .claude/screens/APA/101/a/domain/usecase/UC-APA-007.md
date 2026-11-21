# UC-APA-007: ManageCreditLimits

> **Screen**: APA-101
> **Bounded Context**: Accounts Payable / Receivable (APAR)
> **Actor**: KTT, QTV
> **Trigger**: Open APA-101 screen

## Use Case Description

The actor manages partner credit limits and payment terms: creates new partners (customer/supplier), updates credit limits, payment days, early discount rates, and warning thresholds. Also manages aging bucket standards (read-only view).

## Precondition

User has admin permission; system initialized.

## Postcondition

Partner list displayed; upsert form available; PartnerCreated or PartnerUpdated events emitted on save.

## Flow

### Main Flow
1. Actor opens APA-101 screen.
2. System retrieves all Partner entities filtered by PartnerType (CUSTOMER or SUPPLIER).
3. System displays the partner list with credit limit, payment days, early discount rate, and warning threshold.
4. Actor selects a partner to edit or clicks "Add New Partner".
5. Actor fills in partner details: name, type, credit limit, payment days, early discount rate, warning percentage.
6. System validates inputs against business rules (BR-101-01 through BR-101-05).
7. System saves the partner (upsert).
8. System emits PartnerCreated (new) or PartnerUpdated (existing) domain event.
9. System refreshes the partner list.

### Alternative Flows
- **AF-1**: Actor selects "Aging Bucket Standards" tab → System displays AgingBucketStandard values (read-only); no edit available.
- **AF-2**: Actor filters by CUSTOMER or SUPPLIER → System filters the partner list accordingly.

### Exception Flows
- **EF-1**: Partner name already exists for same companyId + PartnerType → System displays validation error; save blocked.
- **EF-2**: creditLimit <= 0 → System displays validation error per BR-101-01.
- **EF-3**: paymentDays not in [1, 365] → System displays validation error per BR-101-02.
- **EF-4**: earlyDiscountRate not in [0, 100] → System displays validation error per BR-101-03.

## Domain Events Emitted

| Event | When |
|---|---|
| PartnerCreated | A new partner entity is persisted. |
| PartnerUpdated | An existing partner entity is modified. |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-APA-006 | Consumer; credit utilization reads from Partner data managed here. |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-101-01 | creditLimit > 0. |
| BR-101-02 | paymentDays in [1, 365]. |
| BR-101-03 | earlyDiscountRate in [0, 100]. |
| BR-101-04 | warningPct in [50, 100]. |
| BR-101-05 | partner name unique per companyId + partnerType. |
| BR-101-06 | Aging bucket cutoffs from AgingBucketStandard (readonly). |

## Notes

Partner upsert is idempotent: updating an existing partner with the same data does not re-emit PartnerUpdated.
