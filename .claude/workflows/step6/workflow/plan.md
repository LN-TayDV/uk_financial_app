# Architecture and Implementation Plan for Finora STEP-6

## Overview
This plan outlines the implementation tasks required to complete STEP-6, including domain model updates, screen SPEC updates, new screen creation, and implementation steps. The plan follows a dependency graph where domain artifacts and data contracts must be completed before screen implementation.

## Dependency Graph

The following dependencies must be respected:

1. **Domain Model Updates** → **Data Contracts (DTOs)** → **Screen SPEC Updates/Creation** → **Screen Implementation**
2. **Historical Data Domain Model** → **Historical Data Governance Screens** → **Historical Data Import Screens** → **Historical Data Source Screens**
3. **Business System Boundary Clarification** → **Screen Reassignment** → **Screen SPEC Updates**

## Task Categories

### 1. Domain Model Updates
- Update domain model to clearly separate Investment Portfolio Management and Corporate Financial Management bounded contexts.
- Clarify the historical data domain model (already done in .claude/step6/historical-data/historical_data_domain.md).
- Resolve inconsistencies (e.g., CAS screens incorrectly referencing BC-14 for Portfolio NAV/Liquidity when they are corporate cash flow).

### 2. Data Contract Updates
- Update DTOs in entity design.md files to reflect the clarified domain models.
- Ensure DTOs are consistent across screens within the same bounded context.

### 3. Screen SPEC Updates
- Update existing SPEC files to reflect the correct bounded context and system assignment.
- Update SPEC files to ensure domain traceability is correct (trace to updated domain/design.md).
- Update SPEC files to ensure algorithmic traceability is correct.

### 4. New Screen Creation
- Create SPEC files for new historical data governance screens:
  - DAT-104-a: Historical Data Validation Screen (completed)
  - DAT-105-a: Historical Data Correction Screen
  - DAT-106-a: Historical Data Audit Trail Screen
  - DAT-107-a: Historical Data Versioning Screen
- Create SPEC files for new historical data source screens:
  - SEC-004-a: Historical Price Screen
  - TSX-004-a: Historical Indicator Screen
  - CAS-103-a: Historical Exchange Rate Screen
- Create SPEC files for new business historical data screens:
  - PFL-003-a: Position History Screen
  - CAS-104-a: Generic Transaction History Screen
  - ORD-003-a: Order History Screen
- Create SPEC files for new computed historical data screens:
  - TSX-104-a: Historical Correlation Screen
  - TSX-105-a: Historical Regression Screen
- Create SPEC files for enhanced screens:
  - DAT-108-a: Import Management Dashboard
  - DAT-109-a: Historical Data Quality Screen

### 5. Screen Implementation
- Implement the updated and new screens in the frontend (Vue.js).
- Implement the backend APIs for the new screens.
- Update the data import and validation services to support the new screens.

### 6. Testing and Verification
- Write unit tests for new DTOs and services.
- Write integration tests for new screens.
- Perform user acceptance testing (UAT) for historical data management workflows.
- Verify I18N compliance (vi.json and en.json).
- Verify TypeScript compilation (no errors).
- Verify accessibility (WCAG 2.1 AA).

## Task Assignments and Order

### Wave 1: Domain and Data Contract Foundation
1. Update domain model files to clarify bounded contexts (Investment Portfolio Management, Corporate Financial Management, Shared Platform, Historical Data).
2. Update entity design.md files for all existing screens to reflect the correct DTOs.
3. Create the historical data domain model document (already done).

### Wave 2: Screen SPEC Updates
1. Update SPEC files for existing screens to correct bounded context and system assignment based on the boundary matrix.
2. Update SPEC files to ensure traceability to updated domain/design.md.
3. Create SPEC files for new historical data governance screens (DAT-104-a, DAT-105-a, DAT-106-a, DAT-107-a).
4. Create SPEC files for new historical data source screens (SEC-004-a, TSX-004-a, CAS-103-a).
5. Create SPEC files for new business historical data screens (PFL-003-a, CAS-104-a, ORD-003-a).
6. Create SPEC files for new computed historical data screens (TSX-104-a, TSX-105-a).
7. Create SPEC files for enhanced screens (DAT-108-a, DAT-109-a).

### Wave 3: Implementation
1. Implement the backend services for historical data validation, correction, audit trail, and versioning.
2. Implement the frontend for DAT-104-a (Historical Data Validation Screen).
3. Implement the frontend for DAT-105-a (Historical Data Correction Screen).
4. Implement the frontend for DAT-106-a (Historical Data Audit Trail Screen).
5. Implement the frontend for DAT-107-a (Historical Data Versioning Screen).
6. Implement the frontend for the historical data source screens.
7. Implement the frontend for the business historical data screens.
8. Implement the frontend for the computed historical data screens.
9. Implement the frontend for the enhanced screens (DAT-108-a, DAT-109-a).

### Wave 4: Testing and Verification
1. Write unit tests for new DTOs and services.
2. Write integration tests for the new screens.
3. Perform UAT for historical data management workflows.
4. Verify I18N compliance.
5. Verify TypeScript compilation.
6. Verify accessibility.

## Acceptance Criteria

### Domain Model
- [ ] Bounded contexts are clearly defined and separated.
- [ ] Historical data domain model is complete and consistent.
- [ ] Inconsistencies (e.g., CAS BC-14 reference) are resolved.

### Data Contracts
- [ ] DTOs are consistent across screens within the same bounded context.
- [ ] DTOs trace to the updated domain model.

### Screen SPEC
- [ ] All existing SPEC files have correct bounded context and system assignment.
- [ ] All SPEC files have correct domain traceability (trace to domain/design.md).
- [ ] All SPEC files have correct algorithmic traceability.
- [ ] All new SPEC files are created and follow the SDL.
- [ ] All SPEC files pass the canonical checklist (§36B).

### Implementation
- [ ] New screens are implemented in frontend and backend.
- [ ] APIs are functional and secure.
- [ ] Data flows correctly from import to validation to storage to retrieval.
- [ ] Historical data governance screens allow users to validate, correct, audit, and version historical data.

### Testing and Verification
- [ ] Unit test coverage > 80% for new code.
- [ ] Integration tests pass for all new screens.
- [ ] UAT passes for historical data management workflows.
- [ ] I18N keys are present and correct in vi.json and en.json.
- [ ] TypeScript compiles with no errors.
- [ ] Accessibility meets WCAG 2.1 AA.

## Timeline (Estimated)

- Wave 1: 2 weeks
- Wave 2: 3 weeks
- Wave 3: 6 weeks
- Wave 4: 2 weeks
- **Total: 13 weeks**

## Risks and Mitigations

- **Risk**: Domain model changes may break existing screens.
  - **Mitigation**: Update domain model first, then update all affected screens in a coordinated manner.
- **Risk**: Historical data volume may impact performance.
  - **Mitigation**: Implement partitioning and indexing strategies early.
- **Risk**: I18N migration may be incomplete.
  - **Mitigation**: Use automated scripts to migrate i18n keys and verify completeness.

## Conclusion

This plan provides a clear path to complete STEP-6 by establishing the two business systems, clarifying the historical data domain, updating existing screens, and creating new screens for historical data management. By following the dependency graph and completing tasks in the recommended order, we ensure that domain integrity is maintained throughout the process.
