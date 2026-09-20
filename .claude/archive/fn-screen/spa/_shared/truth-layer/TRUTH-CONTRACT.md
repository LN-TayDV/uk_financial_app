# TruthStore Contract v1.1

**SSOT dữ liệu quyết định cho toàn SPA.** UI không tự invent decision state.

## Pipeline

```
Design Intelligence (M-003 / Belief / Delta / Evidence)
        ↓
TruthStore.loadDemo | loadVerified
        ↓
PresentationModel.toExecutiveView  (VI only)
        ↓
DecisionContext (.di-ctx) + HOME brief + OBSERVE
        ↓
Detail screens (CF / APAR / CFO / …) — supporting only
```

## Layers (payload shape)

| Layer | Keys | UI may show as |
|-------|------|----------------|
| `decision` | entityLabel, beliefBand*, decisionDelta*, drawdownEligible, facility* | Trạng thái · tin cậy · thay đổi · giải ngân |
| `evidence` | verificationStatus, primaryDocument, facts, publicContextRefs | Bằng chứng / căn cứ xác nhận |
| `rules` | FT definitions | Audit only (`?audit=1`) |
| `mission` | id, status, gate* | Trạng thái xử lý |
| `supporting` | optional overlays | Minh họa vận hành — **không** thành kết luận |

\* Internal codes mapped by PresentationModel — never raw on business UI.

## Forbidden on detail screens

Detail HTML **must not** invent or hard-code as authoritative:

- Trạng thái DN / recommendation / confidence / delta / evidence status  
- Any claim “đã xác nhận thực tế” while `mode === DEMO`

## API

| Method | Role |
|--------|------|
| `loadDemo(dataset)` | Hybrid / minh họa |
| `loadVerified(payload)` | M-003 Primary — `evidence.verificationStatus === 'primary'` |
| `getDecision/Evidence/Rules/Mission/Supporting` | Read |
| `getSnapshot()` | Export / audit |
| `getContract()` | Version + invariants |

Event: `truthstore:change` → `DecisionContext.refresh()` + banner/OBSERVE rebind.

## Acceptance

1. Mọi `section.screen-section` (trừ OBSERVE full-page) có Decision Context cùng View Model.  
2. `loadVerified` cập nhật HOME + OBSERVE + mọi `.di-ctx` — không rewrite HTML.  
3. Legacy Pulse/Radar/CERT chrome = supporting cue, không phải nguồn kết luận.
