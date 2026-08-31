# FIN019C — Số kiểm chứng recon queue

> Parent: MAIN-DATA-03 · role: modal C (evidence)

## DATA_FLOW
- role: modal · parent_main: MAIN-DATA-03 · parent_fin: FIN019
- inputs: B NH recon rows · SET-DATA-03 mat 2% · live 2,4%
- transforms: filter warn/ok · focus exception rows
- outputs: evidence table → Main Position exception-first

## FEATURE_DETAIL
- **role:** modal · **parent_main:** MAIN-DATA-03
- **name:** Số kiểm chứng — recon queue
- **purpose:** đào sâu unmatched / lệch trước quyết định publish
- **representation:** table + filter
- **live_effect:** lọc warn/ok → flash status
- **interaction_loop:** 1) Open evidence 2) Lọc cảnh báo 3) Đọc 2,4% vs 2% 4) Close → Main vẫn exception-first
- **feeds_decision:** MAIN-DATA-03 recon-queue
- Sim ✕ TruthStore · Lưu nháp ≠ CERT
