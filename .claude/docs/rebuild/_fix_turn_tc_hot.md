# TC HOT fix turn — dod=YES batch

Date: 2026-08-30  
SoT: `docs/rebuild/UK_UI_TESTCASE_MATRIX_90.json`  
No commit.

## Result

**dod_yes = 9**/90 (was 3 before this HOT batch including prior gov/001 · apar/001 · data/003).

| Path | dod | Fix / verify |
|------|-----|----------------|
| `gov/001/a` | YES | Re-verify prior: D1 title removed, approval `Kỳ {id}`, M2 wizard `v-show` one-panel |
| `apar/001/a` | YES | Re-verify prior: M4 Aging\|DSO, desk min 10, chart modal |
| `apar/002/a` | YES | M4 tabs Tuổi nợ AP \| DPO 24 tháng; desk min 10; chart modal; Giải thích `#actions` only |
| `apar/003/a` | YES | Desk min 10; chart modal H1–H4; no page `title` prop; ADR → A+Modal |
| `cf/002/a` | YES | C1 `uk-app-criteria-strip`; L2/L5/D1 OK; ADR → I+Modal; C2 N/A |
| `cf/003/a` | YES | C1 criteria strip class; D1 OK; charts modal; C2 N/A |
| `cf/004/a` | YES | H/C OK; C2 KPI form-row gap 10px restored; ADR → A+tabs+Modal |
| `cf/102/a` | YES | M1 gap 20px explicit; C2 form gap 10; E1 shared help shim |

## Cells (after tick `--all-pass-applicable`)

### gov/001/a — dod=YES
PASS: P1,P3,L1–L6,D1–D4,B1–B5,C1–C3,T1–T6,H1–H3,M2–M4,E1  
N/A: P2, C4, H4, M1

### apar/001/a — dod=YES
PASS: P1,P3,L1–L6,D1–D4,B1–B5,C1,C3,C4,T1–T6,H1–H4,M4  
N/A: P2, C2, M1–M3, E1

### apar/002/a — dod=YES
PASS: P1,L1–L6,D1–D4,B1–B5,C1,C3,C4,T1–T6,H1–H4,M4  
N/A: P2, P3, C2, M1–M3, E1

### apar/003/a — dod=YES
PASS: P1,P3,L1–L6,D1–D4,B1–B3,B5,C1–C3,T1–T6,H1–H4,E1  
N/A: P2, B4, C4, M1–M4

### cf/002/a — dod=YES
PASS: P1,L1–L6,D1–D4,B1–B3,B5,C1,C3,C4,T1–T6,H1–H4,E1  
N/A: P2, P3, B4, C2 (no form-row stack), M1–M4

### cf/003/a — dod=YES
PASS: P1,P2,L1–L4,L6,D1–D4,B1–B3,B5,C1,C3,C4,T1–T6,H1–H4  
N/A: P3, L5, B4, C2 (no form-row stack), M1–M4, E1

### cf/004/a — dod=YES
PASS: P1,P3,L1–L4,L6,D1–D4,B1–B5,C1–C3,T1–T6,H1–H4,M4  
N/A: P2, L5, C4, M1–M3, E1

### cf/102/a — dod=YES
PASS: P1,P3,L1–L5,D1–D4,B1–B3,B5,C2,C3,T1–T6,M1,E1  
N/A: P2, L6, B4, C1, C4, H1–H4, M2–M4

## Files touched

- `view/apar/002/a/index.vue` (+ `uk-design.md`)
- `view/apar/003/a/index.vue`, `apar003.a.style.css`, `uk-design.md`
- `view/cf/002/a/index.vue`, `uk-design.md`
- `view/cf/003/a/index.vue`, `uk-design.md`
- `view/cf/004/a/cf004.a.style.css`, `uk-design.md`
- `view/cf/102/a/cf102.a.style.css`
- `docs/rebuild/UK_UI_TESTCASE_MATRIX_90.json` (+ synced `.md`)
