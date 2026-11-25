# Domain–SPEC–API–BE–FE Traceability Matrix

Per screen chain: Domain concept → SPEC.md (§7 API contract) → BE domain service/repository (uk.fn/fn.ctx) → BE API (uk.core) → FE ViewModel (uk.fn/fn.web) → FE component.

## Contract convention (SPEC §7)

GET /api/{context}/{screen}/{id} → Query DTO
POST /api/{context}/{screen} → Command DTO
PUT /api/{context}/{screen}/{id} → Update DTO
DELETE /api/{context}/{screen}/{id} → Void
POST /api/{context}/{screen}/{id}/export?format=pdf|excel → Binary

OpenAPI 3.0 per context in `uk.fn/fn.ctx/{context}/api/`.

## Traceability columns

Screen ID | Bounded Context | Domain artifacts (entity/design.md, domain/design.md) | SPEC §7 contract | BE service | BE repository | BE API endpoint | FE ViewModel | FE component | i18n bundle | Tests

Populate per batch (S1–S5) as screens enter Workstream 3.
