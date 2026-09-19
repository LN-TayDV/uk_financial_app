# UK Screen Migration Matrix

> Phase 5 · curated from audit + AT overrides · NO_CODE  
> Companion: [UK_UI_RECONSTRUCTION_PLAN.md](./UK_UI_RECONSTRUCTION_PLAN.md) · [UK_UI_DESIGN_RULES.md](./UK_UI_DESIGN_RULES.md)

## Legend

| Col | Meaning |
|-----|---------|
| Pattern | A–K primary (see RULES) |
| Gaps | Audit flags |
| Adjust | Required grammar fix |
| Risk | H / M / L |
| Wave | P0 foundation refs · P2 fleet · P3-N/A demo |

## Pattern counts (curated)

| Pattern | Count |
|---------|------:|
| A | 11 |
| B | 10 |
| D | 20 |
| F | 9 |
| G | 1 |
| I | 8 |
| J | 8 |
| K | 4 |
| OTHER (DEMO) | 15 |
| **Total** | **86** |

## Overrides vs raw heuristic

| Screen | Raw → Curated | Reason |
|--------|---------------|--------|
| CF101_A, CF102_A | C → **B** | Gold MD catalogs (kmk/003 twin) |
| CBM002–006 | K → **I** | Aggregated catalog desks + charts strip |
| FFR001_B | OTHER → **G** | Modal sub-screen |
| FFR003/FUNC/HBM | OTHER → **F** | Hub-like entry |
| DEMO001_* | OTHER | Intentional N/A |

## Matrix

| Screen | Pattern | FN layout | Gaps | Adjust | Risk | Wave |
|--------|---------|-----------|------|--------|------|------|
| APAR101_A | **B** | app-master-detail | — | fn-actions--halves DONE | L | P2-DONE |
| CF101_A | **B** | app-master-detail | — | — | L | P0 |
| CF102_A | **B** | app-master-detail | — | — | L | P2/P3 |
| CF103_A | **B** | app-master-detail | M1 | — | L | P2/P3 |
| CFO003_A | **B** | app-master-detail | M1,CHIP_TAB_VIOLATION | nts-tab-panel | H | P1-ref/P2 |
| CFO102_A | **B** | app-master-detail | ACTIONS_NOT_HALVES | fn-actions--halves | M | P2 |
| CFO103_A | **B** | app-master-detail | ACTIONS_NOT_HALVES | fn-actions--halves | M | P2 |
| DATA101_A | **B** | app-master-detail | ACTIONS_NOT_HALVES | fn-actions--halves | M | P2 |
| DATA102_A | **B** | app-master-detail | M1,ACTIONS_NOT_HALVES | fn-actions--halves | M | P2 |
| FORM101_A | **B** | app-master-detail | ACTIONS_NOT_HALVES | fn-actions--halves | M | P2 |
| CF004_A | **A** | app-page + nts-t-grid | M1,CHIP_TAB_VIOLATION,CHART_INLINE_REVIEW | nts-tab-panel;chart-btn-modal-or-J | H | P1-ref/P2 |
| CFO004_A | **K** | app-page + matrix | M1,CHIP_TAB_VIOLATION,ACTIONS_NOT_HALVES | fn-actions--halves;nts-tab-panel | H | P1-ref/P2 |
| CFO005_A | **A** | app-page + nts-t-grid | ACTIONS_NOT_HALVES | fn-actions--halves | M | P2 |
| CFO006_A | **A** | app-page + nts-t-grid | CHIP_TAB_VIOLATION,ACTIONS_NOT_HALVES | fn-actions--halves;nts-tab-panel | H | P1-ref/P2 |
| CFO008_A | **A** | app-page + nts-t-grid | M1,ACTIONS_NOT_HALVES,CHART_INLINE_REVIEW | fn-actions--halves;chart-btn-modal-or-J | M | P2 |
| CFO011_A | **A** | app-page + nts-t-grid | ACTIONS_NOT_HALVES,CHART_INLINE_REVIEW | fn-actions--halves;chart-btn-modal-or-J | M | P2 |
| CFO101_A | **D** | app-page|app-form | ACTIONS_NOT_HALVES | fn-actions--halves | M | P2 |
| CFO104_A | **D** | app-page|app-form | CHIP_TAB_VIOLATION,ACTIONS_NOT_HALVES | fn-actions--halves;nts-tab-panel | H | P1-ref/P2 |
| DATA001_A | **A/K** | app-page + criteria + matrix | — | halves+criteria strip DONE | L | P2-DONE |
| DATA002_A | **I+M1** | app-page + criteria + vertical tabs | HTML_TABLE_ADR | halves+criteria strip DONE | L | P2-DONE |
| DATA003_A | **A** | app-page + criteria + tabs | — | halves+criteria; orphan footer removed | L | P2-DONE |
| DATA004_A | **K** | app-page + matrix | M1,ACTIONS_NOT_HALVES | fn-actions--halves | M | P2 |
| DATA005_A | **A** | app-page + nts-t-grid | M1,ACTIONS_NOT_HALVES,CHART_INLINE_REVIEW | fn-actions--halves;chart-btn-modal-or-J | M | P2 |
| DATA006_A | **A** | app-page + nts-t-grid | ACTIONS_NOT_HALVES | fn-actions--halves | M | P2 |
| DATA103_A | **D** | app-page|app-form | ACTIONS_NOT_HALVES | fn-actions--halves | M | P2 |
| FFR001_A | **D** | app-page|app-form | ACTIONS_NOT_HALVES | fn-actions--halves | M | P2 |
| FOV001_B | **D** | app-page|app-form | ACTIONS_NOT_HALVES | fn-actions--halves | M | P2 |
| FRP002_A | **A** | app-page + nts-t-grid | M1,ACTIONS_NOT_HALVES | fn-actions--halves | M | P2 |
| FRP002_B | **D** | app-page|app-form | ACTIONS_NOT_HALVES | fn-actions--halves | M | P2 |
| FRP003_A | **D** | app-page|app-form | M1,ACTIONS_NOT_HALVES | fn-actions--halves | M | P2 |
| FRP003_B | **D** | app-page|app-form | ACTIONS_NOT_HALVES | fn-actions--halves | M | P2 |
| FRS001_B | **D** | app-page|app-form | ACTIONS_NOT_HALVES | fn-actions--halves | M | P2 |
| FRS001_C | **D** | app-page|app-form | ACTIONS_NOT_HALVES | fn-actions--halves | M | P2 |
| FRS004_B | **D** | app-page|app-form | ACTIONS_NOT_HALVES | fn-actions--halves | M | P2 |
| FSE002_B | **D** | app-page|app-form | ACTIONS_NOT_HALVES | fn-actions--halves | M | P2 |
| FST001_B | **D** | app-page|app-form | ACTIONS_NOT_HALVES | fn-actions--halves | M | P2 |
| FST002_B | **D** | app-page|app-form | ACTIONS_NOT_HALVES | fn-actions--halves | M | P2 |
| FST002_C | **D** | app-page|app-form | ACTIONS_NOT_HALVES | fn-actions--halves | M | P2 |
| GOV001_A | **K** | app-page + matrix | M1,ACTIONS_NOT_HALVES | fn-actions--halves | M | P2 |
| SYS101_A | **D** | app-page|app-form | ACTIONS_NOT_HALVES | fn-actions--halves | M | P0 |
| SYS102_A | **D** | app-page|app-form | ACTIONS_NOT_HALVES | fn-actions--halves | M | P2 |
| SYS103_A | **D** | app-page|app-form | ACTIONS_NOT_HALVES | fn-actions--halves | M | P2 |
| SYS104_A | **K** | app-page + matrix | ACTIONS_NOT_HALVES | fn-actions--halves | M | P0 |
| SYS105_A | **D** | app-page|app-form | ACTIONS_NOT_HALVES | fn-actions--halves | M | P2 |
| SYS106_A | **D** | app-page|app-form | ACTIONS_NOT_HALVES | fn-actions--halves | M | P2 |
| APAR001_A | **J** | app-pair-layout | M1,ACTIONS_NOT_HALVES | fn-actions--halves | M | P2 |
| APAR002_A | **J** | app-pair-layout | M1,CHIP_TAB_VIOLATION,ACTIONS_NOT_HALVES | fn-actions--halves;nts-tab-panel | H | P1-ref/P2 |
| APAR003_A | **J** | app-pair-layout | — | — | L | P2/P3 |
| CBM000_A | **F** | app-dashboard | — | — | L | P2/P3 |
| CBM001_A | **J** | app-pair-layout | — | — | L | P2/P3 |
| CBM002_A | **I** | app-page + table | — | — | L | P2/P3 |
| CBM003_A | **I** | app-page + table | — | — | L | P2/P3 |
| CBM004_A | **I** | app-page + table | — | — | L | P2/P3 |
| CBM005_A | **I** | app-page + table | — | — | L | P2/P3 |
| CBM006_A | **I** | app-page + table | — | — | L | P2/P3 |
| CBM101_A | **I** | app-page + table | — | — | L | P2/P3 |
| CF001_A | **F** | app-dashboard | M1,ACTIONS_NOT_HALVES | fn-actions--halves | M | P2 |
| CF002_A | **J** | app-pair-layout | ACTIONS_NOT_HALVES | fn-actions--halves | M | P2 |
| CF003_A | **I** | app-page + table | ACTIONS_NOT_HALVES | fn-actions--halves | M | P0 |
| CFO001_A | **J** | app-pair-layout | M1,ACTIONS_NOT_HALVES | fn-actions--halves | M | P2 |
| CFO002_A | **J** | app-pair-layout | M1 | — | L | P2/P3 |
| CFO007_A | **F** | app-dashboard | ACTIONS_NOT_HALVES | fn-actions--halves | M | P2 |
| CFO009_A | **I** | app-page + table | M1,ACTIONS_NOT_HALVES | fn-actions--halves | M | P2 |
| CFO010_A | **J** | app-pair-layout | ACTIONS_NOT_HALVES | fn-actions--halves | M | P2 |
| FFR003_A | **F** | app-dashboard | — | — | L | P2/P3 |
| FOV001_A | **F** | app-dashboard | ACTIONS_NOT_HALVES | fn-actions--halves | M | P2 |
| FUNC001_A | **F** | app-dashboard | — | — | L | P2/P3 |
| HBM001_A | **F** | app-dashboard | — | — | L | P2/P3 |
| HOME001_A | **F** | app-dashboard | ACTIONS_NOT_HALVES | fn-actions--halves | M | P0 |
| SIIF001_A | **F** | app-dashboard | ACTIONS_NOT_HALVES | fn-actions--halves | M | P2 |
| FFR001_B | **G** | ScreenDialog | — | — | L | P2/P3 |
| DEMO001_A | **OTHER** | review | DEMO_CATALOG | — | L | P3-N/A |
| DEMO001_B | **OTHER** | review | DEMO_CATALOG | — | L | P3-N/A |
| DEMO001_C | **OTHER** | review | DEMO_CATALOG | — | L | P3-N/A |
| DEMO001_D | **OTHER** | review | DEMO_CATALOG | — | L | P3-N/A |
| DEMO001_E | **OTHER** | review | DEMO_CATALOG | — | L | P3-N/A |
| DEMO001_F | **OTHER** | review | DEMO_CATALOG | — | L | P3-N/A |
| DEMO001_G | **OTHER** | review | DEMO_CATALOG | — | L | P3-N/A |
| DEMO001_H | **OTHER** | review | DEMO_CATALOG | — | L | P3-N/A |
| DEMO001_I | **OTHER** | review | DEMO_CATALOG | — | L | P3-N/A |
| DEMO001_J | **OTHER** | review | DEMO_CATALOG | — | L | P3-N/A |
| DEMO001_K | **OTHER** | review | DEMO_CATALOG | — | L | P3-N/A |
| DEMO001_L | **OTHER** | review | DEMO_CATALOG | — | L | P3-N/A |
| DEMO001_M | **OTHER** | review | DEMO_CATALOG | — | L | P3-N/A |
| DEMO001_N | **OTHER** | review | DEMO_CATALOG | — | L | P3-N/A |
| DEMO001_O | **OTHER** | review | DEMO_CATALOG | — | L | P3-N/A |
