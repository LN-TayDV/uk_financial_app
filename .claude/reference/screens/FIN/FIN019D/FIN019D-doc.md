# FIN019D — Hướng dẫn Intake NH

> Parent: MAIN-DATA-03 · role: modal D (guide)

## DATA_FLOW
- role: modal · parent_main: MAIN-DATA-03 · parent_fin: FIN019
- inputs: SET-DATA-03 floor · recon queue state
- outputs: audit steps for operator — không ghi số CERT

## FEATURE_DETAIL
- **role:** modal · **parent_main:** MAIN-DATA-03
- **name:** Hướng dẫn — Intake NH & publish gate
- **purpose:** interaction loop nghiệp vụ trước publish
- **representation:** ordered steps + click focus
- **live_effect:** click step → dd-row--focus
- **interaction_loop:** 1) Open guide 2) Click bước 3) Làm theo queue 4) Close
- **feeds_decision:** MAIN-DATA-03 readiness
- Sim ✕ TruthStore · Lưu nháp ≠ CERT
