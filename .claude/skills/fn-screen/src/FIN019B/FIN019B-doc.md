# FIN019B — Sim Publish gate

> Parent: MAIN-DATA-03 · role: modal B (sim)

## DATA_FLOW
- role: modal · parent_main: MAIN-DATA-03 · parent_fin: FIN019
- inputs: live lệch 2,4% · SET-DATA-03 materiality slider
- transforms: gate = live > mat ? CHẶN : MỞ
- outputs: draft preview only — Sim ✕ TruthStore

## FEATURE_DETAIL
- **role:** modal · **parent_main:** MAIN-DATA-03
- **name:** Sim — Publish gate
- **purpose:** rehearsal materiality trước khi publish
- **representation:** range + feed preview + apply nháp
- **live_effect:** kéo mat% → CHẶN/MỞ
- **interaction_loop:** 1) Open Sim 2) Kéo mat 3) Preview gate 4) Áp nháp · đóng → Main vẫn đọc số live
- **feeds_decision:** giải thích Δ ngưỡng SET-DATA-03
- Sim ✕ TruthStore · Lưu nháp ≠ CERT
