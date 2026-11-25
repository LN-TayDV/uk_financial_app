# Batch Execution Roadmap

## Workstream 1 (Book Research): K1 DONE, K2–K5 pending (2+2+1+1 weeks).

## Workstream 2 (Domain/SPEC): S1–S5
| Batch | Contexts | Screens | Dependency |
|-------|----------|---------|------------|
| S1 | HOM, SET, SYS, UID | 15 | K1 partial, K5 |
| S2 | ACC, CAS, CFN, DAT | 31 | K2 |
| S3 | PFL, ANL, SEC, ORD | 16 | K1, K3 |
| S4 | APA, FRM, GOV, TAX, TSX | 19 | K2, K3, policy |
| S5 | AUTH | 1 | K5 |

## Workstream 3 (Production): P1–P8
| Batch | Contexts | Screens | Pre-req |
|-------|----------|---------|---------|
| P1 | HOM, SET, SYS, UID | 15 | S1 |
| P2 | ACC, CAS | 11 | S2 |
| P3 | CFN, DAT | 20 | S2, M-13 resolved |
| P4 | PFL, ANL | 8 | S3 |
| P5 | SEC, ORD | 7 | S3 |
| P6 | APA, FRM, TAX | 11 | S4 |
| P7 | GOV, TSX | 10 | S4 |
| P8 | AUTH | 1 | S5 |

DAG: K-batches → S-batches → P-batches. No cycles.
Gate per batch: type-check, pytest, vitest, sync, i18n audit, s13 evidence audit.
