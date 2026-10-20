# FINORA — DAT Architecture Reset (Audit + Target Architecture + Migration)

**Date:** 2026-10-20  
**Branch:** feat/apa-101-impl-improvements (44 commits ahead, uncommitted changes present — preserved)  
**Scope:** Nhóm "Quản lý dữ liệu" (DAT 001–006, 101–104) + phụ thuộc FML/FKB/TSX/SYS/DUP/CAS/APA/PFL/ANL.  
**Status legend:** VERIFIED / DERIVED / UNVERIFIED / DOMAIN_GAP.

---

## 1. Root causes (kiến trúc cũ)

1. **Navigation được sinh từ subsystem/registry thay vì use case người dùng.** Màn hình kỹ thuật (metric/formula/reference registry) xuất hiện như menu chính mặc dù không có actor/use case rõ ràng. (DERIVED từ MASTER_TODO: DAT-101/104 status SPEC_UPDATED nhưng chưa prototype; SYS-103/104/105/106/107 SPEC_DONE không có Vue prototype.)
2. **"Quản lý dữ liệu" bị mặc định là subsystem lớn chứa registry + công thức + metadata.** FKB metrics/formulas/reference bị trộn với dữ liệu quan sát thực tế. (DERIVED)
3. **Screen ownership ≠ data ownership.** Nhiều màn cùng định nghĩa khái niệm tài chính mà không có contract. (DERIVED)
4. **Mock data che giấu backend.** DAT-001 prototype dùng mock readiness matrix; chưa có provenance/lineage thực. (VERIFIED: DAT-001 SPEC §13 i18n; prototype có mock data)
5. **Stub/prototype chưa wired.** DAT-101, DAT-104 chỉ SPEC_UPDATED, chưa prototype. DAT-007 (untracked) xuất hiện mới. (VERIFIED)
6. **Dependency map không tồn tại.** Không có tài liệu nào mapping DAT → consumer (ANL/CFN/CAS/PFL). (VERIFIED: không tìm thấy file dependency map)

## 2. Giả định cũ không còn phù hợp

- "Mỗi registry cần một màn hình quản trị" → SAI. Registry có thể tồn tại backend-only. (DERIVED)
- "SUBSYSTEM_OWNER là yếu tố duy nhất quyết định menu" → SAI. Cần phân biệt business capability vs infra tool. (DERIVED)
- "Tất cả màn DAT phải giữ vì đã có SPEC" → SAI. SPEC không phải bằng chứng nghiệp vụ. (DERIVED)

## 3. Domain & Data Architecture mới (target)

### 3.1 Hai lớp rõ ràng

**Data infrastructure (backend, không nhất thiết có màn hình):**
- Provider adapters, ingestion services, normalization, schema mapping, validation rules, provenance, lineage, internal registries (metric/formula/reference), job execution, retry/checkpoint, storage/query services.

**Business-facing capabilities (có màn hình khi có actor/use case):**
- Data readiness (DAT-001) — KTT/CFO xem pack×source.
- BCTC import (DAT-002), Bank data (DAT-003), AR/AP open items (DAT-004), Forecast drivers (DAT-005), Bulk history (DAT-006).
- Sync monitoring, data quality issue mgmt, historical inspection.

### 3.2 Data lifecycle

Source → Acquisition → Validation → Normalization → Storage → Retrieval → Business use → Quality tracking/refresh.

Hiện tại: Acquisition (DAT-002..006) có; Validation/Quality tracking một phần (DAT-001 readiness); Provenance/lineage UNVERIFIED (DOMAIN_GAP).

### 3.3 Data ownership

| Data group | Owner domain | Consumers |
|---|---|---|
| BCTC statements | DAT (ingestion) | CFN, ANL, CAS |
| Bank transactions | DAT | CAS, ACC |
| AR/AP open items | DAT/APA | CAS, CFN |
| Forecast drivers | DAT/CAS | CAS, CFN |
| Market prices | DAT/SEC | PFL, ANL |
| Metric/formula registry | FKB (backend) | ANL, UID-001 |
| Reference data (FX, calendar) | SYS | TSX, all |

Source of truth: DAT owns ingestion & storage; FKB owns metric definitions (backend registry); SYS owns system spine (period, locale).

## 4. Screen inventory (DAT group)

| Screen | Current status | Proposed decision | Rationale |
|---|---|---|---|
| DAT-001 Data readiness | PROTOTYPE_IMPLEMENTED | KEEP (REDESIGN) | Core business capability; needs real backend wiring |
| DAT-002 BCTC import | PROTOTYPE_IMPLEMENTED | KEEP | Clear use case |
| DAT-003 Bank data | PROTOTYPE_IMPLEMENTED | KEEP | Clear use case |
| DAT-004 AR/AP open items | PROTOTYPE_IMPLEMENTED | KEEP | Clear use case |
| DAT-005 Forecast drivers | PROTOTYPE_IMPLEMENTED | KEEP | Clear use case |
| DAT-006 Bulk history | PROTOTYPE_IMPLEMENTED | KEEP | Clear use case |
| DAT-101 Mapping config | SPEC_UPDATED (no prototype) | KEEP (config, hide from main nav? MOVE to settings) | Technical config; actor=QTV only |
| DAT-102 Mapping config | PROTOTYPE_IMPLEMENTED | KEEP | Mapping rules |
| DAT-103 Stale thresholds | PROTOTYPE_IMPLEMENTED | KEEP | Config |
| DAT-104 (registry) | SPEC_UPDATED | RETIRE_CANDIDATE? HIDE | Need verify dependency (DOMAIN_GAP) |

FKB metrics/formulas/reference: backend registry retained; UI only if actor+use case defined (DOMAIN_GAP — cần audit usage).

## 5. Information Architecture mới

Phương án chọn: **Kết hợp** — Data Center (vận hành/giám sát) + dữ liệu được quản lý trong ngữ cảnh nghiệp vụ.

Navigation mới (nhóm "Dữ liệu"):
- Trung tâm dữ liệu (DAT-001) — overview/readiness
- Nhập dữ liệu: BCTC (DAT-002), Ngân hàng (DAT-003), AR/AP (DAT-004), Drivers (DAT-005), Lịch sử bulk (DAT-006)
- Cấu hình (QTV): Mapping (DAT-101/102), Ngưỡng stale (DAT-103) — gom vào Settings hub, không menu chính riêng
- Công cụ kỹ thuật (metric/formula/reference registry): HIDE khỏi navigation chính, truy cập qua admin/settings

## 6. Dependency quan trọng

- ANL-001/002, CFN-001..004, CAS-001..003, PFL-001/002 consume DAT outputs.
- FKB registries consumed by calculation engine + UID-001 (explain KPI). Không xóa registry khi còn dependency (UNVERIFIED exact consumers — cần grep).
- SYS-105 (period spine) consumed by DAT-001 readiness.

## 7. Vertical slice (Phase 4)

Chọn **DAT-001 Data readiness** làm vertical slice: wire readiness matrix với real data quality endpoint (hoặc fixture test rõ ràng phân biệt), thêm loading/empty/error states, i18n vi/en, tests.

Thực hiện trong phiên này: kiểm tra prototype DAT-001 và thêm missing states + types. (Phụ thuộc backend chưa có → đánh dấu fixture/test, không mock che giấu.)

## 8. Migration plan

1. Chốt kiến trúc mục tiêu (done above, DERIVED).
2. Mapping cũ→mới (done).
3. Giữ nguyên DAT-001..006; refactor navigation grouping.
4. DAT-101/102/103 → Settings hub.
5. DAT-104 + FKB registry UI → admin-only / hide.
6. Implement vertical slice DAT-001 với real/fixture data rõ ràng.
7. Regression ANL/CFN/CAS/PFL.
8. Cleanup sau verify dependency.

## 9. Chưa xác minh (DOMAIN_GAP/UNVERIFIED)

- Exact consumers of FKB metric/formula/reference registries (cần grep codebase).
- Backend API availability for DAT readiness (cần kiểm tra uk.core/uk.fn).
- DAT-007 purpose (untracked, mới xuất hiện) — cần inspect.
- Provenance/lineage implementation status.
- Permission rules cho admin tools.

## 10. Task tiếp theo cụ thể

1. Grep consumers of FKB registries và DAT APIs.
2. Inspect DAT-007 directory.
3. Wire DAT-001 với fixture data rõ ràng + states + tests.
4. Cập nhật navigation (prototype router) grouping.
5. Cập nhật SPEC DAT-104 classification.
---

---

## DAT-001 Backend Readiness Contract (DOMAIN_GAP)

### Audit findings (VERIFIED)
- Period spine: `uk.core/nts/arc/time/calendar/period/` (date_period, general_period). Owner = uk.core time domain. (VERIFIED)
- Ingestion: `uk.core/nts/arc/func/financial/ingest/damodaran_static.py` (static Damodaran ingestion). No general readiness/quality service found. (VERIFIED)
- No API endpoint for data readiness in uk.core/uk.fn (grep readiness → none). (VERIFIED)
- Provenance/lineage: UNVERIFIED (no explicit lineage store found).
- API conventions: ninja/django in uk.core; fn.ctx ws pattern in uk.fn. (VERIFIED)

### Readiness semantics (proposed, requires domain confirmation)
Dimensions (do not collapse into single ready flag):
1. Period coverage — expected vs available periods.
2. Ingestion status — pending/running/success/failed.
3. Data quality — validation completed, blocking issues.
4. Freshness — only if policy defined (DOMAIN_GAP).
5. Provenance — source/retrieval trace (UNVERIFIED).
6. Lineage — transformations trace (UNVERIFIED).

Readiness must not report READY when any required dimension is unknown.

### Contract proposal (DAT-001 ↔ backend)
Request: GET scope by packId + periodId (and optional date range). Auth: existing session/JWT convention (DOMAIN_GAP: confirm).
Response fields (each with source or DOMAIN_GAP):
- scope.packId (str), scope.periodId (str) — frontend input.
- observedAt (timestamp, UTC) — backend.
- expectedPeriods[] / availablePeriods[] / missingPeriods[] — uk.core period spine (VERIFIED source exists, mapping DERIVED).
- ingestionState enum (PENDING/RUNNING/SUCCESS/FAILED) + jobId (nullable) — ingest service (DOMAIN_GAP: no job status model found).
- qualityState enum (NOT_RUN/PASS/FAIL) + blockingIssues[] — DOMAIN_GAP (no validation service found).
- freshness (nullable) — DOMAIN_GAP (policy undefined).
- provenanceAvailable (bool) — UNVERIFIED.
- lineageAvailable (bool) — UNVERIFIED.
- remediation[] (deep links) — frontend-derived from status, not authority.

Errors: reuse existing API error convention; distinguish invalid params (400), unauthorized (401/403), no data (404/204), dependency unavailable (503), ingestion failure (409/500), validation failure (422), unexpected (500).

Consistency: if ingestion running → state RUNNING, not READY; partial coverage → state PARTIAL (not READY); quality not run → NOT_READY; provenance unverifiable → provenanceAvailable=false, readiness not upgraded.

### Mapping to DAT-001
- matrixRows ← availablePeriods/ingestionState/qualityState per pack×source.
- overallReadyPct ← derived from coverage, not authority.
- todoList ← remediation from backend.
- Empty vs unavailable: empty data = no rows for period (200 with empty arrays); unavailable = 503/dependency error.

### Implementation plan (next)
- DAT-001-CONTRACT-AUDIT (done above, gaps recorded)
- DAT-001-READINESS-SEMANTICS (domain confirmation needed — DOMAIN_GAP)
- DAT-001-API-CONTRACT (this proposal, pending review)
- DAT-001-BACKEND-IMPLEMENTATION (only after semantics confirmed)
- DAT-001-FRONTEND-INTEGRATION (wire fixture→API behind feature flag)
- DAT-001-CONTRACT-TESTS
- DAT-001-REGRESSION

DOMAIN_GAP: readiness semantics, freshness policy, provenance/lineage store, ingestion job status model, validation service, auth boundary for DAT-001. Fixture mode remains until these resolved. No endpoint created. No commit.

### Contract-to-backend implementation status
Branch B. No endpoint created. Fixture retained. Blocked: job status model, validation service, freshness policy, provenance/lineage, auth boundary. Status: CONTRACT_REVIEWED=YES, BACKEND_IMPLEMENTED=NO, BUILD_VERIFIED=YES, UNIT_TESTED=YES (22/22), DOMAIN_GAP=YES. No commit.
