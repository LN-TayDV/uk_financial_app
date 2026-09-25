# FIN019A — Kết quả Tiền mặt & NH

> Parent: MAIN-DATA-03 · role: modal A (result)

## DATA_FLOW
- role: modal · parent_main: MAIN-DATA-03 · parent_fin: FIN019
- inputs: B NH recon · SET-DATA-03 materiality 2% · live lệch 2,4%
- transforms: matched/unmatched · gap vs floor
- outputs: result KPI → Main Position recon-queue / publish readiness

## FEATURE_DETAIL
- **role:** modal · **parent_main:** MAIN-DATA-03
- **name:** Kết quả — Tiền mặt & NH
- **purpose:** aggregate gate publish (không museum)
- **data_aggregated:** matched 847 · unmatched 12 · GL↔NH 2,4% vs 2%
- **representation:** KPI tiles + refresh
- **user_actions:** Làm mới số → live status + feed preview
- **interaction_loop:** 1) Open result 2) Đọc KPI 3) Refresh 4) Close → Main Position vẫn 2,4%/2%
- **feeds_decision:** MAIN-DATA-03 publish gate
- Sim ✕ TruthStore · Lưu nháp ≠ CERT
