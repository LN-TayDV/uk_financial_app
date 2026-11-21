# P7 — Real Data, Lineage & Scientific Computing

## 1. Identity
- **ID**: P7
- **Tên**: Real Data, Lineage & Scientific Computing
- **Mục tiêu**: Phân loại nguồn dữ liệu của prototype thành 4 nhóm (quan sát thực / người dùng nhập / mô phỏng / kết quả tính), gắn nhãn provenance, và đảm bảo không có "phantom live data".
- **Trạng thái**: **DONE** (2026-10-23)

## 2. Business Rationale
60 MOCK screens (70%) hiển thị số liệu không có badge mock/simulated → rủi ro "phantom live data" HIGH. Cần phân loại rõ ràng để P9 gap closure biết màn nào cần gắn nhãn, màn nào cần wiring dữ liệu thật.

## 3. Dependencies
- **Tiên quyết**: P1 (Repository Discovery)
- **Có thể chạy song song**: P2, P3, P4, P5, P6 (sau P1)
- **Điều kiện mở khóa**: P1 = DONE ✓

## 4. Scope
- **Được phép sửa**: `../evidence/P07-data-realness.md`, `STATUS.md`
- **Loại trừ**: Không cài dependency Python, không sửa dataset/fixture JSON, không xóa mock data

## 5. Sources of Truth
- `.claude/work/audit/domain_reality/audit_data_reality.md` — 60 MOCK / 15 BACKEND / 0 EMPTY
- `.claude/screens/prototype/src/mocks/` — 4 mock directories (FIN-006: centralize)
- `.claude/screens/prototype/src/assets/data/` — `phase6_4_formula_registry.json` + datasets
- `uk.core/fixtures/api_registry/*.json` — 24 files, schema `fd-api-fixture`
- `uk.core/application/web/fixtures.py` — loader + in-memory overlay
- `scripts/ingest_damodaran.py`, `scripts/check_db.py`, `scripts/check_schema.py`, `scripts/verify_data.py`, `scripts/build_country_erp_dataset.py`
- `.claude/screens/prototype/src/views/dat/007/a/` — screen fetch real dataset
- `.claude/screens/prototype/src/views/dat/200/a|201/a|202/a/` — KnowledgeProvider screens
- `.claude/screens/prototype/src/services/KnowledgeProvider.ts`
- `README.md` §E — hard gate Q2 (backend wiring), Q3 (formula provenance)

## 6. Current State (Verified)
- **4-group classification**:
  1. **QUAN_SAT** (observed): DAT/007/a (Damodaran ERP), DAT/200-202 (KnowledgeProvider), SYS/101-106, TSX/* — provenance YES
  2. **NHAP** (user-entered): CFN/101/a, SET/*, UID/002/a — v-model inputs, no persisted backend
  3. **MO_PHONG** (simulated): CAS/002/a forecast scenarios — partial, assumptions not documented
  4. **TINH_TOAN** (computed): CFN/*, TAX/*, TSX/* — computed in VM, formula provenance via FRM module
- **60 MOCK screens**: All display MO_PHONG/TINH_TOAN numbers with **NO** user-facing mock/simulated badge
- **Phantom live data risk**: HIGH (60 screens); 36 FULL-depth MOCK screens look production-complete but hardcoded
- **5 JSON store paths**: `.insight-store.json`, `.econometrics-run-store.json`, `.sbiz-store.json`, `.invoice-store.json`, `.customer-store.json`
- **24 fixture files**: `uk.core/fixtures/api_registry/` (read-only seed data)
- **scripts/verify_data.py**: OK — COC profiles, firm valuations, FCFF projections, reconciliation, industry betas, country ERPs, synthetic ratings
- **scripts/check_schema.py**: OK — firm_valuations table columns verified
- **pandas/NumPy/scipy**: NOT needed — no verified use case

## 7. Execution Steps (Completed)
1. Classify each data source in prototype into 4 groups with provenance
2. Label 60 MOCK screens: data type + UI badge presence (all NO badge)
3. Identify phantom live data risk screens (60 screens, HIGH severity)
4. List 5 JSON store paths + 24 fixtures — which are written
5. Run verify_data.py + check_schema.py → output captured
6. Evaluate pandas/NumPy/scipy need → NOT needed

## 8. Deliverables
- `../evidence/P07-data-realness.md` with:
  - [D1] 4-group data source table (source → group → file → provenance)
  - [D2] 60 MOCK screens list + data type + UI badge (all NO)
  - [D3] Phantom live data risk list (60 screens, HIGH)
  - [D4] 5 JSON store paths + 24 fixtures listed
  - [D5] verify_data.py + check_schema.py output
  - [D6] pandas/NumPy/scipy: "KHÔNG cần thêm dependency"
  - [D7] Evidence file
- `STATUS.md` updated (P07 = DONE)

## 9. Acceptance Criteria
- [x] D1: 4-group table complete
- [x] D2: 60 MOCK screens classified, all NO badge
- [x] D3: Phantom live data risk documented (60 screens, HIGH)
- [x] D4: 5 JSON stores + 24 fixtures listed
- [x] D5: Both scripts ran OK, output captured
- [x] D6: pandas/NumPy/scipy = NOT needed
- [x] D7: Evidence file, STATUS.md updated

## 10. Tests
- `python scripts/verify_data.py`
- `python scripts/check_schema.py`

## 11. Evidence
- `../evidence/P07-data-realness.md`

## 12. Exit Conditions
- **PASS**: All criteria met (completed)
- **FAIL**: N/A
- **BLOCKED**: If scripts need DB/network not available → BLOCKED: ENV (not happened)

## 13. Checkpoint
- Phase P7 = DONE
- Critical finding: 60 MOCK screens need mock badges or real data wiring in P9
- Next unlockable: P9 (depends on P7)

## 14. Next Task
P9 (depends on P7), P4, P5, P6 (independent)

## 15. Legacy Mapping
- P07-data-realness.md (T12 Prompt Pack)
- FIN-006 (centralize mock data) → related but separate
- FIN-004 (i18n hardcoded) → separate