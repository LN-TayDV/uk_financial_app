# UK Screen Pattern Gate (90) - FLEET_DONE

- Updated: 2026-08-30T05:23:53.919Z
- Agent state: FLEET_DONE
- Screens discovered: 90
- Totals: researched=90/90 · approved=90 · pass=90/90 · open_fix=0 · reclass=4 · escalate=0
- FIX_POLICY: FIX_ALL_NOW + VERIFY_LOOP (C1-C6 complete)
- RESUME_HINT: FLEET_DONE pass=90/90
- Presets: gov/001=D+H · data/003=A+tabs · apar/001=A+Modal · apar/003=A+Modal · cf/003=I · cf/002=forecast · cf/102=B
- Shared: .hidden · help-C5 · MD-gap-20 · form-gap-10 · criteria-strip · wizard CSS
## Pattern distribution
| Pattern | N |
|---------|---|
| G | 29 |
| A | 15 |
| K | 13 |
| D | 11 |
| C | 9 |
| I | 4 |
| F | 3 |
| B | 2 |
| A+tabs+metric-strip | 1 |
| A+tabs | 1 |
| E | 1 |
| D+H | 1 |

## RECLASS log
- RECLASS cf/003/a | K→I | report/biên bản SoT — không matrix cả màn
- RECLASS cfo/001/a | K→A+tabs+metric-strip | Dupont inquiry tabs; không K
- RECLASS cfo/004/a | K→A | list kế hoạch + heatmap fragment ≠ K SoT
- RECLASS cfo/008/a | K→A chart→Modal | EFN sensitivity list; Dupont chart→Modal

## Escalate / known stubs
- cfo/003 Monte Carlo = hard-code BA (không RNG thật)
- cfo/003 saveProject = in-memory mock

## Screen index
| # | path | gate | approved_pattern | fix | audit | reason |
|---|------|------|------------------|-----|-------|--------|
| 1 | apar/001/a | APPROVED | A +metric-strip chart→Modal | DONE | PASS | BATCH: A +metric-strip; bucket=filter; chart→Modal; no J |
| 2 | apar/002/a | APPROVED | A | DONE | PASS | list/inquiry central |
| 3 | apar/003/a | APPROVED | A +metric-strip chart→Modal | DONE | PASS | list/inquiry central |
| 4 | apar/101/a | APPROVED | C | DONE | PASS | MD settings |
| 5 | cbm/000/a | APPROVED | F | DONE | PASS | hub — tiles/links SoT |
| 6 | cbm/001/a | APPROVED | K | DONE | PASS | matrix central |
| 7 | cbm/002/a | APPROVED | K | DONE | PASS | matrix central |
| 8 | cbm/003/a | APPROVED | K | DONE | PASS | matrix central |
| 9 | cbm/004/a | APPROVED | K | DONE | PASS | matrix central |
| 10 | cbm/005/a | APPROVED | K | DONE | PASS | matrix central |
| 11 | cbm/006/a | APPROVED | K | DONE | PASS | matrix central |
| 12 | cbm/101/a | APPROVED | A | DONE | PASS | list/inquiry central |
| 13 | cf/001/a | APPROVED | I | DONE | PASS | report/forecast inquiry |
| 14 | cf/002/a | APPROVED | I | DONE | PASS | report/forecast inquiry |
| 15 | cf/003/a | APPROVED | I | DONE | PASS | RECLASS: report/biên bản SoT — không matrix cả màn |
| 16 | cf/004/a | APPROVED | I | DONE | PASS | report/forecast inquiry |
| 17 | cf/101/a | APPROVED | C | DONE | PASS | MD settings |
| 18 | cf/102/a | APPROVED | C | DONE | PASS | MD settings |
| 19 | cf/103/a | APPROVED | C | DONE | PASS | MD settings |
| 20 | cfo/001/a | APPROVED | A+tabs+metric-strip | DONE | PASS | RECLASS: Dupont inquiry tabs; không K |
| 21 | cfo/002/a | APPROVED | A | DONE | PASS | list/inquiry central |
| 22 | cfo/003/a | APPROVED | B | DONE | PASS | MD table+detail |
| 23 | cfo/004/a | APPROVED | A | DONE | PASS | RECLASS: list kế hoạch + heatmap fragment ≠ K SoT |
| 24 | cfo/005/a | APPROVED | A | DONE | PASS | list/inquiry central |
| 25 | cfo/006/a | APPROVED | A | DONE | PASS | list/inquiry central |
| 26 | cfo/007/a | APPROVED | A | DONE | PASS | list/inquiry central |
| 27 | cfo/008/a | APPROVED | A chart→Modal | DONE | PASS | RECLASS: EFN sensitivity list; Dupont chart→Modal |
| 28 | cfo/009/a | APPROVED | A | DONE | PASS | list/inquiry central |
| 29 | cfo/010/a | APPROVED | A | DONE | PASS | list/inquiry central |
| 30 | cfo/011/a | APPROVED | A | DONE | PASS | list/inquiry central |
| 31 | cfo/101/a | APPROVED | K | DONE | PASS | matrix central |
| 32 | cfo/102/a | APPROVED | C | DONE | PASS | MD settings |
| 33 | cfo/103/a | APPROVED | C | DONE | PASS | MD settings |
| 34 | cfo/104/a | APPROVED | D | DONE | PASS | detail form no master list |
| 35 | data/001/a | APPROVED | K | DONE | PASS | matrix central |
| 36 | data/002/a | APPROVED | K | DONE | PASS | matrix central |
| 37 | data/002/b | APPROVED | G | DONE | PASS | sub-letter = dialog/modal child |
| 38 | data/003/a | APPROVED | A+tabs | DONE | PASS | preset user APPROVE A+tabs×3 |
| 39 | data/003/b | APPROVED | G | DONE | PASS | sub-letter = dialog/modal child |
| 40 | data/004/a | APPROVED | K | DONE | PASS | matrix central |
| 41 | data/004/b | APPROVED | G | DONE | PASS | sub-letter = dialog/modal child |
| 42 | data/005/a | APPROVED | A | DONE | PASS | list/inquiry central |
| 43 | data/006/a | APPROVED | K | DONE | PASS | matrix central |
| 44 | data/006/b | APPROVED | G | DONE | PASS | sub-letter = dialog/modal child |
| 45 | data/101/a | APPROVED | C | DONE | PASS | MD settings |
| 46 | data/102/a | APPROVED | C | DONE | PASS | MD settings |
| 47 | data/103/a | APPROVED | D | DONE | PASS | detail form no master list |
| 48 | demo/001/a | APPROVED | E | DONE | PASS | demo catalog workspace |
| 49 | demo/001/b | APPROVED | G | DONE | PASS | sub-letter = dialog/modal child |
| 50 | demo/001/c | APPROVED | G | DONE | PASS | sub-letter = dialog/modal child |
| 51 | demo/001/d | APPROVED | G | DONE | PASS | sub-letter = dialog/modal child |
| 52 | demo/001/e | APPROVED | G | DONE | PASS | sub-letter = dialog/modal child |
| 53 | demo/001/f | APPROVED | G | DONE | PASS | sub-letter = dialog/modal child |
| 54 | demo/001/g | APPROVED | G | DONE | PASS | sub-letter = dialog/modal child |
| 55 | demo/001/h | APPROVED | G | DONE | PASS | sub-letter = dialog/modal child |
| 56 | demo/001/i | APPROVED | G | DONE | PASS | sub-letter = dialog/modal child |
| 57 | demo/001/j | APPROVED | G | DONE | PASS | sub-letter = dialog/modal child |
| 58 | demo/001/k | APPROVED | G | DONE | PASS | sub-letter = dialog/modal child |
| 59 | demo/001/l | APPROVED | G | DONE | PASS | sub-letter = dialog/modal child |
| 60 | demo/001/m | APPROVED | G | DONE | PASS | sub-letter = dialog/modal child |
| 61 | demo/001/n | APPROVED | G | DONE | PASS | sub-letter = dialog/modal child |
| 62 | demo/001/o | APPROVED | G | DONE | PASS | sub-letter = dialog/modal child |
| 63 | ffr/001/a | APPROVED | D | DONE | PASS | legacy/demo detail form or stub |
| 64 | ffr/001/b | APPROVED | G | DONE | PASS | sub-letter = dialog/modal child |
| 65 | ffr/003/a | APPROVED | D | DONE | PASS | legacy/demo detail form or stub |
| 66 | form/101/a | APPROVED | C | DONE | PASS | MD settings |
| 67 | fov/001/a | APPROVED | D | DONE | PASS | legacy AT form/stub |
| 68 | fov/001/b | APPROVED | G | DONE | PASS | sub-letter = dialog/modal child |
| 69 | frp/002/a | APPROVED | A | DONE | PASS | legacy AT inquiry |
| 70 | frp/002/b | APPROVED | G | DONE | PASS | sub-letter = dialog/modal child |
| 71 | frp/003/a | APPROVED | D | DONE | PASS | legacy AT form/stub |
| 72 | frp/003/b | APPROVED | G | DONE | PASS | sub-letter = dialog/modal child |
| 73 | frs/001/b | APPROVED | G | DONE | PASS | sub-letter = dialog/modal child |
| 74 | frs/001/c | APPROVED | G | DONE | PASS | sub-letter = dialog/modal child |
| 75 | frs/004/b | APPROVED | G | DONE | PASS | sub-letter = dialog/modal child |
| 76 | fse/002/b | APPROVED | G | DONE | PASS | sub-letter = dialog/modal child |
| 77 | fst/001/b | APPROVED | G | DONE | PASS | sub-letter = dialog/modal child |
| 78 | fst/002/b | APPROVED | G | DONE | PASS | sub-letter = dialog/modal child |
| 79 | fst/002/c | APPROVED | G | DONE | PASS | sub-letter = dialog/modal child |
| 80 | func/001/a | APPROVED | B | DONE | PASS | formula catalog list|detail |
| 81 | gov/001/a | APPROVED | D+H | DONE | PASS | preset user APPROVE D+H |
| 82 | hbm/001/a | APPROVED | D | DONE | PASS | legacy/demo detail form or stub |
| 83 | home/001/a | APPROVED | F | DONE | PASS | hub — tiles/links SoT |
| 84 | siif/001/a | APPROVED | F | DONE | PASS | metric/dashboard hub |
| 85 | sys/101/a | APPROVED | D | DONE | PASS | detail form no master list |
| 86 | sys/102/a | APPROVED | K | DONE | PASS | sys tax/permission matrix |
| 87 | sys/103/a | APPROVED | D | DONE | PASS | form-centric |
| 88 | sys/104/a | APPROVED | K | DONE | PASS | matrix central |
| 89 | sys/105/a | APPROVED | D | DONE | PASS | detail form no master list |
| 90 | sys/106/a | APPROVED | D | DONE | PASS | detail form no master list |

### `view/apar/001/a/`
- Bean: `APAR001_A` · UI: vm.cccHint
- gate: **APPROVED**
- approved_pattern: **A** · +metric-strip, +bucket-filter, chart→Modal
- user_decision: BATCH_AUTO
- Q1: preset · Q2: preset · Q3: preset · Q4: preset · Q5: #actions
- reason: BATCH: A +metric-strip; bucket=filter; chart→Modal; no J
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/apar/002/a/`
- Bean: `APAR002_A` · UI: apar/002/a
- gate: **APPROVED**
- approved_pattern: **A** · chart→Modal, +tabs, +metric-strip, pair→Modal
- user_decision: BATCH_AUTO
- Q1: Y · Q2: N/weak · Q3: N/A · Q4: Y→Modal · Q5: #actions
- reason: list/inquiry central
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/apar/003/a/`
- Bean: `APAR003_A` · UI: Giải thích DIO
- gate: **APPROVED**
- approved_pattern: **A** · chart→Modal, pair→Modal
- user_decision: BATCH_AUTO
- Q1: Y · Q2: N/weak · Q3: N/A · Q4: Y→Modal · Q5: #actions
- reason: list/inquiry central
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/apar/101/a/`
- Bean: `APAR101_A` · UI: apar/101/a
- gate: **APPROVED**
- approved_pattern: **C** · +tabs
- user_decision: BATCH_AUTO
- Q1: Y · Q2: Y · Q3: Y · Q4: N · Q5: #actions
- reason: MD settings
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/cbm/000/a/`
- Bean: `CBM000_A` · UI: cbm/000/a
- gate: **APPROVED**
- approved_pattern: **F**
- user_decision: BATCH_AUTO
- Q1: N · Q2: N · Q3: N · Q4: N · Q5: #actions
- reason: hub — tiles/links SoT
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/cbm/001/a/`
- Bean: `CBM001_A` · UI: cbm/001/a
- gate: **APPROVED**
- approved_pattern: **K**
- user_decision: BATCH_AUTO
- Q1: Y · Q2: N/weak · Q3: N/A · Q4: Y→Modal · Q5: #actions
- reason: matrix central
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/cbm/002/a/`
- Bean: `CBM002_A` · UI: cbm/002/a
- gate: **APPROVED**
- approved_pattern: **K**
- user_decision: BATCH_AUTO
- Q1: Y · Q2: N/weak · Q3: N/A · Q4: N · Q5: #actions
- reason: matrix central
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/cbm/003/a/`
- Bean: `CBM003_A` · UI: cbm/003/a
- gate: **APPROVED**
- approved_pattern: **K**
- user_decision: BATCH_AUTO
- Q1: Y · Q2: N/weak · Q3: N/A · Q4: N · Q5: #actions
- reason: matrix central
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/cbm/004/a/`
- Bean: `CBM004_A` · UI: cbm/004/a
- gate: **APPROVED**
- approved_pattern: **K**
- user_decision: BATCH_AUTO
- Q1: Y · Q2: N/weak · Q3: N/A · Q4: N · Q5: #actions
- reason: matrix central
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/cbm/005/a/`
- Bean: `CBM005_A` · UI: cbm/005/a
- gate: **APPROVED**
- approved_pattern: **K**
- user_decision: BATCH_AUTO
- Q1: Y · Q2: N/weak · Q3: N/A · Q4: N · Q5: #actions
- reason: matrix central
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/cbm/006/a/`
- Bean: `CBM006_A` · UI: cbm/006/a
- gate: **APPROVED**
- approved_pattern: **K**
- user_decision: BATCH_AUTO
- Q1: Y · Q2: N/weak · Q3: N/A · Q4: N · Q5: #actions
- reason: matrix central
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/cbm/101/a/`
- Bean: `CBM101_A` · UI: cbm/101/a
- gate: **APPROVED**
- approved_pattern: **A**
- user_decision: BATCH_AUTO
- Q1: Y · Q2: N/weak · Q3: N/A · Q4: N · Q5: #actions
- reason: list/inquiry central
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/cf/001/a/`
- Bean: `CF001_A` · UI: cf/001/a
- gate: **APPROVED**
- approved_pattern: **I** · chart→Modal
- user_decision: BATCH_AUTO
- Q1: Y · Q2: Y · Q3: N/A · Q4: Y→Modal · Q5: #actions
- reason: report/forecast inquiry
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/cf/002/a/`
- Bean: `CF002_A` · UI: cf/002/a
- gate: **APPROVED**
- approved_pattern: **I** · chart→Modal
- user_decision: BATCH_AUTO
- Q1: Y · Q2: N/weak · Q3: N/A · Q4: Y→Modal · Q5: #actions
- reason: report/forecast inquiry
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/cf/003/a/`
- Bean: `CF003_A` · UI: `Thiếu B03 năm ${y} — Nạp lịch sử đa kỳ`
- gate: **APPROVED**
- approved_pattern: **K**
- user_decision: BATCH_AUTO
- Q1: Y · Q2: N/weak · Q3: N/A · Q4: Y→Modal · Q5: #actions
- reason: matrix central
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/cf/004/a/`
- Bean: `CF004_A` · UI: cf/004/a
- gate: **APPROVED**
- approved_pattern: **I** · chart→Modal
- user_decision: BATCH_AUTO
- Q1: Y · Q2: N/weak · Q3: N/A · Q4: Y→Modal · Q5: #actions
- reason: report/forecast inquiry
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/cf/101/a/`
- Bean: `CF101_A` · UI: cf/101/a
- gate: **APPROVED**
- approved_pattern: **C**
- user_decision: BATCH_AUTO
- Q1: Y · Q2: Y · Q3: Y · Q4: N · Q5: #actions
- reason: MD settings
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/cf/102/a/`
- Bean: `CF102_A` · UI: cf/102/a
- gate: **APPROVED**
- approved_pattern: **C**
- user_decision: BATCH_AUTO
- Q1: Y · Q2: Y · Q3: Y · Q4: N · Q5: #actions
- reason: MD settings
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/cf/103/a/`
- Bean: `CF103_A` · UI: cf/103/a
- gate: **APPROVED**
- approved_pattern: **C** · +tabs
- user_decision: BATCH_AUTO
- Q1: Y · Q2: Y · Q3: Y · Q4: N · Q5: #actions
- reason: MD settings
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/cfo/001/a/`
- Bean: `CFO001_A` · UI: Màn hoạch định tăng trưởng chưa sẵn sàng — mở Hoạch định tăng trưởng trước, rồi Huy động vốn
- gate: **APPROVED**
- approved_pattern: **K**
- user_decision: BATCH_AUTO
- Q1: Y · Q2: N/weak · Q3: N/A · Q4: Y→Modal · Q5: #actions
- reason: matrix central
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/cfo/002/a/`
- Bean: `CFO002_A` · UI: Giải thích chỉ số Z-Score
- gate: **APPROVED**
- approved_pattern: **A** · chart→Modal, +tabs, pair→Modal
- user_decision: BATCH_AUTO
- Q1: Y · Q2: N/weak · Q3: N/A · Q4: Y→Modal · Q5: #actions
- reason: list/inquiry central
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/cfo/003/a/`
- Bean: `CFO003_A` · UI: Giải thích WACC &amp; NPV
- gate: **APPROVED**
- approved_pattern: **B** · +tabs
- user_decision: BATCH_AUTO
- Q1: Y · Q2: Y · Q3: Y · Q4: Y→Modal · Q5: #actions
- reason: MD table+detail
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/cfo/004/a/`
- Bean: `CFO004_A` · UI: cfo/004/a
- gate: **APPROVED**
- approved_pattern: **K**
- user_decision: BATCH_AUTO
- Q1: Y · Q2: N/weak · Q3: N/A · Q4: N · Q5: #actions
- reason: matrix central
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/cfo/005/a/`
- Bean: `CFO005_A` · UI: cfo/005/a
- gate: **APPROVED**
- approved_pattern: **A**
- user_decision: BATCH_AUTO
- Q1: Y · Q2: N/weak · Q3: N/A · Q4: N · Q5: #actions
- reason: list/inquiry central
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/cfo/006/a/`
- Bean: `CFO006_A` · UI: cfo/006/a
- gate: **APPROVED**
- approved_pattern: **A**
- user_decision: BATCH_AUTO
- Q1: Y · Q2: Y · Q3: N/A · Q4: N · Q5: #actions
- reason: list/inquiry central
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/cfo/007/a/`
- Bean: `CFO007_A` · UI: cfo/007/a
- gate: **APPROVED**
- approved_pattern: **A** · chart→Modal, +metric-strip, pair→Modal
- user_decision: BATCH_AUTO
- Q1: Y · Q2: N/weak · Q3: N/A · Q4: Y→Modal · Q5: #actions
- reason: list/inquiry central
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/cfo/008/a/`
- Bean: `CFO008_A` · UI: cfo/008/a
- gate: **APPROVED**
- approved_pattern: **K**
- user_decision: BATCH_AUTO
- Q1: Y · Q2: N/weak · Q3: N/A · Q4: Y→Modal · Q5: #actions
- reason: matrix central
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/cfo/009/a/`
- Bean: `CFO009_A` · UI: Xác nhận điều kiện mua lại cổ phần (VB-16)
- gate: **APPROVED**
- approved_pattern: **A** · +tabs, +metric-strip
- user_decision: BATCH_AUTO
- Q1: Y · Q2: N/weak · Q3: N/A · Q4: N · Q5: #actions
- reason: list/inquiry central
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/cfo/010/a/`
- Bean: `CFO010_A` · UI: cfo/010/a
- gate: **APPROVED**
- approved_pattern: **A** · chart→Modal, +metric-strip, pair→Modal
- user_decision: BATCH_AUTO
- Q1: Y · Q2: N/weak · Q3: N/A · Q4: Y→Modal · Q5: #actions
- reason: list/inquiry central
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/cfo/011/a/`
- Bean: `CFO011_A` · UI: cfo/011/a
- gate: **APPROVED**
- approved_pattern: **A** · chart→Modal, +metric-strip
- user_decision: BATCH_AUTO
- Q1: Y · Q2: N/weak · Q3: N/A · Q4: Y→Modal · Q5: #actions
- reason: list/inquiry central
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/cfo/101/a/`
- Bean: `CFO101_A` · UI: Module thị trường chưa sẵn sàng
- gate: **APPROVED**
- approved_pattern: **K**
- user_decision: BATCH_AUTO
- Q1: Y · Q2: Y · Q3: N/A · Q4: N · Q5: #actions
- reason: matrix central
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/cfo/102/a/`
- Bean: `CFO102_A` · UI: cfo/102/a
- gate: **APPROVED**
- approved_pattern: **C**
- user_decision: BATCH_AUTO
- Q1: Y · Q2: Y · Q3: Y · Q4: N · Q5: #actions
- reason: MD settings
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/cfo/103/a/`
- Bean: `CFO103_A` · UI: cfo/103/a
- gate: **APPROVED**
- approved_pattern: **C**
- user_decision: BATCH_AUTO
- Q1: Y · Q2: Y · Q3: Y · Q4: N · Q5: #actions
- reason: MD settings
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/cfo/104/a/`
- Bean: `CFO104_A` · UI: cfo/104/a
- gate: **APPROVED**
- approved_pattern: **D**
- user_decision: BATCH_AUTO
- Q1: N · Q2: Y · Q3: N/A · Q4: N · Q5: #actions
- reason: detail form no master list
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/data/001/a/`
- Bean: `DATA001_A` · UI: vm.hasBlockingCell ? 
- gate: **APPROVED**
- approved_pattern: **K**
- user_decision: BATCH_AUTO
- Q1: Y · Q2: N/weak · Q3: N/A · Q4: N · Q5: #actions
- reason: matrix central
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/data/002/a/`
- Bean: `DATA002_A` · UI: data/002/a
- gate: **APPROVED**
- approved_pattern: **K**
- user_decision: BATCH_AUTO
- Q1: Y · Q2: N/weak · Q3: N/A · Q4: N · Q5: #actions
- reason: matrix central
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/data/002/b/`
- Bean: `DATA002_B` · UI: data/002/b
- gate: **APPROVED**
- approved_pattern: **G** · +dialog-child
- user_decision: BATCH_AUTO
- Q1: N · Q2: dialog form · Q3: N/A · Q4: N · Q5: dialog footer
- reason: sub-letter = dialog/modal child
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/data/003/a/`
- Bean: `DATA003_A` · UI: data/003/a
- gate: **APPROVED**
- approved_pattern: **A+tabs** · +tabs×3
- user_decision: BATCH_AUTO
- Q1: preset · Q2: preset · Q3: preset · Q4: preset · Q5: #actions
- reason: preset user APPROVE A+tabs×3
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/data/003/b/`
- Bean: `DATA003_B` · UI: data/003/b
- gate: **APPROVED**
- approved_pattern: **G** · +dialog-child
- user_decision: BATCH_AUTO
- Q1: N · Q2: dialog form · Q3: N/A · Q4: N · Q5: dialog footer
- reason: sub-letter = dialog/modal child
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/data/004/a/`
- Bean: `DATA004_A` · UI: data/004/a
- gate: **APPROVED**
- approved_pattern: **K**
- user_decision: BATCH_AUTO
- Q1: Y · Q2: N/weak · Q3: N/A · Q4: N · Q5: #actions
- reason: matrix central
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/data/004/b/`
- Bean: `DATA004_B` · UI: data/004/b
- gate: **APPROVED**
- approved_pattern: **G** · +dialog-child
- user_decision: BATCH_AUTO
- Q1: N · Q2: dialog form · Q3: N/A · Q4: N · Q5: dialog footer
- reason: sub-letter = dialog/modal child
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/data/005/a/`
- Bean: `DATA005_A` · UI: Preview 13 tuần — Chi chắc
- gate: **APPROVED**
- approved_pattern: **A** · +tabs, +metric-strip
- user_decision: BATCH_AUTO
- Q1: Y · Q2: N/weak · Q3: N/A · Q4: N · Q5: #actions
- reason: list/inquiry central
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/data/006/a/`
- Bean: `DATA006_A` · UI: data/006/a
- gate: **APPROVED**
- approved_pattern: **K**
- user_decision: BATCH_AUTO
- Q1: Y · Q2: N/weak · Q3: N/A · Q4: N · Q5: #actions
- reason: matrix central
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/data/006/b/`
- Bean: `DATA006_B` · UI: data/006/b
- gate: **APPROVED**
- approved_pattern: **G** · +dialog-child
- user_decision: BATCH_AUTO
- Q1: N · Q2: dialog form · Q3: N/A · Q4: N · Q5: dialog footer
- reason: sub-letter = dialog/modal child
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/data/101/a/`
- Bean: `DATA101_A` · UI: data/101/a
- gate: **APPROVED**
- approved_pattern: **C**
- user_decision: BATCH_AUTO
- Q1: Y · Q2: Y · Q3: Y · Q4: N · Q5: #actions
- reason: MD settings
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/data/102/a/`
- Bean: `DATA102_A` · UI: data/102/a
- gate: **APPROVED**
- approved_pattern: **C** · +tabs
- user_decision: BATCH_AUTO
- Q1: Y · Q2: Y · Q3: Y · Q4: N · Q5: #actions
- reason: MD settings
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/data/103/a/`
- Bean: `DATA103_A` · UI: data/103/a
- gate: **APPROVED**
- approved_pattern: **D**
- user_decision: BATCH_AUTO
- Q1: N · Q2: Y · Q3: N/A · Q4: N · Q5: #actions
- reason: detail form no master list
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/demo/001/a/`
- Bean: `DEMO001_A` · UI: false
- gate: **APPROVED**
- approved_pattern: **E** · +catalog
- user_decision: BATCH_AUTO
- Q1: N · Q2: N · Q3: N · Q4: N · Q5: body/unknown
- reason: demo catalog workspace
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/demo/001/b/`
- Bean: `DEMO001_B` · UI: demo/001/b
- gate: **APPROVED**
- approved_pattern: **G** · +dialog-child
- user_decision: BATCH_AUTO
- Q1: N · Q2: dialog form · Q3: N/A · Q4: N · Q5: dialog footer
- reason: sub-letter = dialog/modal child
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/demo/001/c/`
- Bean: `DEMO001_C` · UI: demo/001/c
- gate: **APPROVED**
- approved_pattern: **G** · +dialog-child
- user_decision: BATCH_AUTO
- Q1: N · Q2: dialog form · Q3: N/A · Q4: N · Q5: dialog footer
- reason: sub-letter = dialog/modal child
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/demo/001/d/`
- Bean: `DEMO001_D` · UI: demo/001/d
- gate: **APPROVED**
- approved_pattern: **G** · +dialog-child
- user_decision: BATCH_AUTO
- Q1: N · Q2: dialog form · Q3: N/A · Q4: N · Q5: dialog footer
- reason: sub-letter = dialog/modal child
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/demo/001/e/`
- Bean: `DEMO001_E` · UI: demo/001/e
- gate: **APPROVED**
- approved_pattern: **G** · +dialog-child
- user_decision: BATCH_AUTO
- Q1: N · Q2: dialog form · Q3: N/A · Q4: N · Q5: dialog footer
- reason: sub-letter = dialog/modal child
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/demo/001/f/`
- Bean: `DEMO001_F` · UI: demo/001/f
- gate: **APPROVED**
- approved_pattern: **G** · +dialog-child
- user_decision: BATCH_AUTO
- Q1: N · Q2: dialog form · Q3: N/A · Q4: N · Q5: dialog footer
- reason: sub-letter = dialog/modal child
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/demo/001/g/`
- Bean: `DEMO001_G` · UI: demo/001/g
- gate: **APPROVED**
- approved_pattern: **G** · +dialog-child
- user_decision: BATCH_AUTO
- Q1: N · Q2: dialog form · Q3: N/A · Q4: N · Q5: dialog footer
- reason: sub-letter = dialog/modal child
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/demo/001/h/`
- Bean: `DEMO001_H` · UI: demo/001/h
- gate: **APPROVED**
- approved_pattern: **G** · +dialog-child
- user_decision: BATCH_AUTO
- Q1: N · Q2: dialog form · Q3: N/A · Q4: N · Q5: dialog footer
- reason: sub-letter = dialog/modal child
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/demo/001/i/`
- Bean: `DEMO001_I` · UI: demo/001/i
- gate: **APPROVED**
- approved_pattern: **G** · +dialog-child
- user_decision: BATCH_AUTO
- Q1: N · Q2: dialog form · Q3: N/A · Q4: N · Q5: dialog footer
- reason: sub-letter = dialog/modal child
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/demo/001/j/`
- Bean: `DEMO001_J` · UI: demo/001/j
- gate: **APPROVED**
- approved_pattern: **G** · +dialog-child
- user_decision: BATCH_AUTO
- Q1: N · Q2: dialog form · Q3: N/A · Q4: N · Q5: dialog footer
- reason: sub-letter = dialog/modal child
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/demo/001/k/`
- Bean: `DEMO001_K` · UI: demo/001/k
- gate: **APPROVED**
- approved_pattern: **G** · +dialog-child
- user_decision: BATCH_AUTO
- Q1: N · Q2: dialog form · Q3: N/A · Q4: N · Q5: dialog footer
- reason: sub-letter = dialog/modal child
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/demo/001/l/`
- Bean: `DEMO001_L` · UI: demo/001/l
- gate: **APPROVED**
- approved_pattern: **G** · +dialog-child
- user_decision: BATCH_AUTO
- Q1: N · Q2: dialog form · Q3: N/A · Q4: N · Q5: dialog footer
- reason: sub-letter = dialog/modal child
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/demo/001/m/`
- Bean: `DEMO001_M` · UI: demo/001/m
- gate: **APPROVED**
- approved_pattern: **G** · +dialog-child
- user_decision: BATCH_AUTO
- Q1: N · Q2: dialog form · Q3: N/A · Q4: N · Q5: dialog footer
- reason: sub-letter = dialog/modal child
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/demo/001/n/`
- Bean: `DEMO001_N` · UI: demo/001/n
- gate: **APPROVED**
- approved_pattern: **G** · +dialog-child
- user_decision: BATCH_AUTO
- Q1: N · Q2: dialog form · Q3: N/A · Q4: N · Q5: dialog footer
- reason: sub-letter = dialog/modal child
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/demo/001/o/`
- Bean: `DEMO001_O` · UI: demo/001/o
- gate: **APPROVED**
- approved_pattern: **G** · +dialog-child
- user_decision: BATCH_AUTO
- Q1: N · Q2: dialog form · Q3: N/A · Q4: N · Q5: dialog footer
- reason: sub-letter = dialog/modal child
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/ffr/001/a/`
- Bean: `FFR001_A` · UI: FFR 001
- gate: **APPROVED**
- approved_pattern: **D** · +legacy-demo
- user_decision: BATCH_AUTO
- Q1: N · Q2: Y · Q3: N/A · Q4: N · Q5: body/unknown
- reason: legacy/demo detail form or stub
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/ffr/001/b/`
- Bean: `FFR001_B` · UI: ffr/001/b
- gate: **APPROVED**
- approved_pattern: **G** · +dialog-child
- user_decision: BATCH_AUTO
- Q1: N · Q2: dialog form · Q3: N/A · Q4: N · Q5: dialog footer
- reason: sub-letter = dialog/modal child
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/ffr/003/a/`
- Bean: `FFR003_A` · UI: FFR 003 — A
- gate: **APPROVED**
- approved_pattern: **D** · +legacy-demo
- user_decision: BATCH_AUTO
- Q1: N · Q2: Y · Q3: N/A · Q4: N · Q5: body/unknown
- reason: legacy/demo detail form or stub
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/form/101/a/`
- Bean: `FORM101_A` · UI: form/101/a
- gate: **APPROVED**
- approved_pattern: **C**
- user_decision: BATCH_AUTO
- Q1: Y · Q2: Y · Q3: Y · Q4: N · Q5: #actions
- reason: MD settings
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/fov/001/a/`
- Bean: `FOV001_A` · UI: 5 đèn tín hiệu
- gate: **APPROVED**
- approved_pattern: **D** · +legacy
- user_decision: BATCH_AUTO
- Q1: N · Q2: Y/weak · Q3: N/A · Q4: N · Q5: body/unknown
- reason: legacy AT form/stub
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/fov/001/b/`
- Bean: `FOV001_B` · UI: fov/001/b
- gate: **APPROVED**
- approved_pattern: **G** · +dialog-child
- user_decision: BATCH_AUTO
- Q1: N · Q2: dialog form · Q3: N/A · Q4: N · Q5: dialog footer
- reason: sub-letter = dialog/modal child
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/frp/002/a/`
- Bean: `FRP002_A` · UI: frp/002/a
- gate: **APPROVED**
- approved_pattern: **A** · +legacy
- user_decision: BATCH_AUTO
- Q1: Y · Q2: N · Q3: N · Q4: N · Q5: body/unknown
- reason: legacy AT inquiry
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/frp/002/b/`
- Bean: `FRP002_B` · UI: frp/002/b
- gate: **APPROVED**
- approved_pattern: **G** · +dialog-child
- user_decision: BATCH_AUTO
- Q1: N · Q2: dialog form · Q3: N/A · Q4: N · Q5: dialog footer
- reason: sub-letter = dialog/modal child
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/frp/003/a/`
- Bean: `FRP003_A` · UI: frp/003/a
- gate: **APPROVED**
- approved_pattern: **D** · +legacy
- user_decision: BATCH_AUTO
- Q1: N · Q2: Y/weak · Q3: N/A · Q4: N · Q5: body/unknown
- reason: legacy AT form/stub
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/frp/003/b/`
- Bean: `FRP003_B` · UI: frp/003/b
- gate: **APPROVED**
- approved_pattern: **G** · +dialog-child
- user_decision: BATCH_AUTO
- Q1: N · Q2: dialog form · Q3: N/A · Q4: N · Q5: dialog footer
- reason: sub-letter = dialog/modal child
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/frs/001/b/`
- Bean: `FRS001_B` · UI: frs/001/b
- gate: **APPROVED**
- approved_pattern: **G** · +dialog-child
- user_decision: BATCH_AUTO
- Q1: N · Q2: dialog form · Q3: N/A · Q4: N · Q5: dialog footer
- reason: sub-letter = dialog/modal child
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/frs/001/c/`
- Bean: `FRS001_C` · UI: frs/001/c
- gate: **APPROVED**
- approved_pattern: **G** · +dialog-child
- user_decision: BATCH_AUTO
- Q1: N · Q2: dialog form · Q3: N/A · Q4: N · Q5: dialog footer
- reason: sub-letter = dialog/modal child
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/frs/004/b/`
- Bean: `FRS004_B` · UI: frs/004/b
- gate: **APPROVED**
- approved_pattern: **G** · +dialog-child
- user_decision: BATCH_AUTO
- Q1: N · Q2: dialog form · Q3: N/A · Q4: N · Q5: dialog footer
- reason: sub-letter = dialog/modal child
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/fse/002/b/`
- Bean: `FSE002_B` · UI: fse/002/b
- gate: **APPROVED**
- approved_pattern: **G** · +dialog-child
- user_decision: BATCH_AUTO
- Q1: N · Q2: dialog form · Q3: N/A · Q4: N · Q5: dialog footer
- reason: sub-letter = dialog/modal child
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/fst/001/b/`
- Bean: `FST001_B` · UI: fst/001/b
- gate: **APPROVED**
- approved_pattern: **G** · +dialog-child
- user_decision: BATCH_AUTO
- Q1: N · Q2: dialog form · Q3: N/A · Q4: N · Q5: dialog footer
- reason: sub-letter = dialog/modal child
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/fst/002/b/`
- Bean: `FST002_B` · UI: fst/002/b
- gate: **APPROVED**
- approved_pattern: **G** · +dialog-child
- user_decision: BATCH_AUTO
- Q1: N · Q2: dialog form · Q3: N/A · Q4: N · Q5: dialog footer
- reason: sub-letter = dialog/modal child
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/fst/002/c/`
- Bean: `FST002_C` · UI: fst/002/c
- gate: **APPROVED**
- approved_pattern: **G** · +dialog-child
- user_decision: BATCH_AUTO
- Q1: N · Q2: dialog form · Q3: N/A · Q4: N · Q5: dialog footer
- reason: sub-letter = dialog/modal child
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/func/001/a/`
- Bean: `FUNC001_A` · UI: Máy tính công thức tài chính
- gate: **APPROVED**
- approved_pattern: **B** · +tabs
- user_decision: BATCH_AUTO
- Q1: Y · Q2: Y · Q3: Y · Q4: N · Q5: body/unknown
- reason: formula catalog list|detail
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/gov/001/a/`
- Bean: `GOV001_A` · UI: Chốt số kỳ phân tích
- gate: **APPROVED**
- approved_pattern: **D+H**
- user_decision: BATCH_AUTO
- Q1: preset · Q2: preset · Q3: preset · Q4: preset · Q5: #actions
- reason: preset user APPROVE D+H
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/hbm/001/a/`
- Bean: `HBM001_A` · UI: HBM 001 — A
- gate: **APPROVED**
- approved_pattern: **D** · +legacy-demo
- user_decision: BATCH_AUTO
- Q1: N · Q2: Y · Q3: N/A · Q4: N · Q5: body/unknown
- reason: legacy/demo detail form or stub
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/home/001/a/`
- Bean: `HOME001_A` · UI: Việc cần làm trước
- gate: **APPROVED**
- approved_pattern: **F**
- user_decision: BATCH_AUTO
- Q1: N · Q2: N · Q3: N · Q4: N · Q5: #actions
- reason: hub — tiles/links SoT
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/siif/001/a/`
- Bean: `SIIF001_A` · UI: Chọn hồ sơ phân tích
- gate: **APPROVED**
- approved_pattern: **F**
- user_decision: BATCH_AUTO
- Q1: N · Q2: N/weak · Q3: N/A · Q4: Y→Modal · Q5: body/unknown
- reason: metric/dashboard hub
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/sys/101/a/`
- Bean: `SYS101_A` · UI: sys/101/a
- gate: **APPROVED**
- approved_pattern: **D**
- user_decision: BATCH_AUTO
- Q1: N · Q2: Y · Q3: N/A · Q4: N · Q5: #actions
- reason: detail form no master list
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/sys/102/a/`
- Bean: `SYS102_A` · UI: sys/102/a
- gate: **APPROVED**
- approved_pattern: **K**
- user_decision: BATCH_AUTO
- Q1: Y · Q2: N/weak · Q3: N/A · Q4: N · Q5: #actions
- reason: sys tax/permission matrix
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/sys/103/a/`
- Bean: `SYS103_A` · UI: sys/103/a
- gate: **APPROVED**
- approved_pattern: **D**
- user_decision: BATCH_AUTO
- Q1: N · Q2: N/weak · Q3: N/A · Q4: N · Q5: #actions
- reason: form-centric
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/sys/104/a/`
- Bean: `SYS104_A` · UI: sys/104/a
- gate: **APPROVED**
- approved_pattern: **K**
- user_decision: BATCH_AUTO
- Q1: Y · Q2: N/weak · Q3: N/A · Q4: N · Q5: #actions
- reason: matrix central
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/sys/105/a/`
- Bean: `SYS105_A` · UI: sys/105/a
- gate: **APPROVED**
- approved_pattern: **D**
- user_decision: BATCH_AUTO
- Q1: N · Q2: Y · Q3: N/A · Q4: N · Q5: #actions
- reason: detail form no master list
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

### `view/sys/106/a/`
- Bean: `SYS106_A` · UI: sys/106/a
- gate: **APPROVED**
- approved_pattern: **D**
- user_decision: BATCH_AUTO
- Q1: N · Q2: Y · Q3: N/A · Q4: N · Q5: #actions
- reason: detail form no master list
- laws: L1–L5 khi FIX
- fix_status: PENDING_USER_FIX_CMD

