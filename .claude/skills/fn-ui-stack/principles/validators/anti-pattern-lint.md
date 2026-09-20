# Anti-pattern lint

Map detections → `anti-patterns/*` · Kinjirou gate = `constitution/00-simplicity.md`.

| Detect | AP / Rule |
|--------|-----------|
| Multi-job / cannot one-sentence | 001 · SIMP-001 |
| strips>1 OR charts>1 fold | 001/004 |
| Many metric-cards / unjustified KPI | 002/003 · SIMP-003 |
| Tab count ≈ entity count | 008 |
| Tabs hide unrelated jobs | 008 · SIMP-008 |
| Analysis in modal | 009 |
| Equal CSS columns vanity | 010 |
| Nested overflow scrolls | 007/018 |
| Everything forced above fold | SIMP-006 |
| Completeness > task clarity | SIMP priority stack |
| Leftover stretch / empty giant panel | 021 · SPACE-007 |
| Vanity width:100% / DB field order UI | SPACE-008/010 |
| Orphan detail / unbound filter / equal anchors | 022 · REL-* |
| Per-view button height 32/36/40 / criteria ≠ #actions | 023 · BTN-HEIGHT-001 |

Fleet inventory scan: `_tools/UK-FLEET-INVENTORY.md`
