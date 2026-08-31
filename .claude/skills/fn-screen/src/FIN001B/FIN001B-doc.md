# FIN001B — Modal Sim HOME

> Parent: HOME-00 · role: modal B (Sim)

## DATA_FLOW
role: modal · parent_main: HOME-00 · kind: sim  
inputs: SET-CFO-02 watch 15% · DSCR headroom 8% ref · transforms: shock DT → headroom adj · outputs: draft gate WATCH/OK (no TruthStore)

## FEATURE_DETAIL
- **role:** modal · **parent_main:** HOME-00
- **name:** Mô phỏng nhẹ headroom / kỳ
- **representation:** sliders + KPI
- **live_effect:** drag watch/shock → headroom & gate preview
- **interaction_loop:** 1) Open Sim 2) Kéo watch/shock 3) Preview WATCH/OK 4) Apply nháp · đóng → Main KPI nhất quán minh họa
- **source_fixture:** SET-CFO-02 watch 15%
