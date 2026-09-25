# Audit — `/fn-audit` + lint

> Nguồn: `fn-audit` + `principles/validators/*` + `principles/anti-patterns/*`.
> Canonical rule: [`../RULES.md`](../RULES.md) §6.

---

## 1. Default mode

`QA-01` — **Chỉ báo cáo.** Không sửa file trừ khi user nói rõ "fix" / "sửa theo audit".

Trigger: `/fn-audit` · `/fn-audit view/cf` · «chỉ scan» · «báo cáo residual».

---

## 2. Residual scan (ripgrep) — Lane C

Dưới `uk.fn/.../view/`:

| Triệu chứng | Pattern |
|-------------|---------|
| Main/SET quá rộng | `:max-width="2400"` **trên analysis desk** |
| Form tràn | `width:\s*max-content` trên detail/form |
| Label phải | `justify-self:\s*end` + form-row label |
| Header danh sách dài | `headerText:\s*vm\.codeLabel` với `width:\s*(1[0-2]\d\|9\d)` |
| KPI cao | `min-height:\s*(56\|72)px` gần metric-card |
| Text không cap | `nts-text-editor` + `maxLength` ≥ 40 mà không `:width` |
| Combo không width | `nts-combo-box` trong form-row mà không `:width` (SET) |
| Đơn vị ngoài ô | `symbol-char` / span đơn vị ngoài editor |
| Nested scroll | `overflow` lồng page + card + table + modal |
| Button height lệch | `height\|min-height` trên `button` khác `var(--uk-app-action-height)` |
| Orphan v-else | `v-else` không cặp `v-if` liền kề |

---

## 3. Lint — Layout

| Check | Signal | Severity |
|-------|--------|----------|
| LINT-L0 | Không có single primary job / màn nhiều job | P0 |
| LINT-L1 | Không có câu mục đích "Để …" | P0 |
| LINT-L2 | Primary region ≠ task đã tuyên bố | P0 |
| LINT-L3 | >1 `app-metric-strip` first fold | P0 |
| LINT-L4 | >3 decision KPI cùng fold **hoặc** KPI không qua SIMP-003 | P1 |
| LINT-L5 | >1 `nts-chart` cùng fold không switch | P0 |
| LINT-L6 | Multi-column ngang trọng số không giải thích hierarchy | P1 |
| LINT-L7 | FINAL-SIMP-TEST #14 YES (bớt 20–30% được) | P0 |
| LINT-L8 | Complexity C4 mà không có split plan | P0 |
| LINT-L9 | "Ít màn hơn" dùng để biện minh mega-merge | P1 |
| LINT-S1 | Không biện minh vị trí/kích thước khối lớn | P0 |
| LINT-S2 | Leftover stretch / detail hoặc table body rỗng khổng lồ | P0 |
| LINT-S3 | Form ngắn hoặc bảng 3–5 cột full-bleed | P1 |
| LINT-S4 | Filter sau result / context control rải rác | P1 |
| LINT-S5 | 10+ nút ngang hàng trong `#actions` không nhóm | P1 |
| LINT-R1 | Không PRIMARY anchor / chưa gọi tên role | P0 |
| LINT-R2 | Selection ≠ detail object · filter không gắn result | P0 |
| LINT-R3 | Table+chart+KPI+detail ngang visual weight | P0 |
| LINT-R4 | Chart domain ≠ table domain (không mode switch) | P1 |

---

## 4. Lint — Hierarchy

| Check | Signal | Severity |
|-------|--------|----------|
| LINT-H1 | Supporting detail cùng weight với decision | P0 |
| LINT-H2 | Squint = chỉ thấy card | P1 |
| LINT-H3 | Remove-one-thing fail (khối không dùng) | P1 |
| LINT-H4 | T4/T5 lộ cùng level với T1/T2 | P0 |
| LINT-H5 | FINAL-SIMP-TEST fail (đặc biệt #14) | P0 |

## 5. Lint — Density

| Check | Signal | Severity |
|-------|--------|----------|
| LINT-D1 | Thiếu phân loại D1–D4 trong design note | P2 |
| LINT-D2 | Executive spacing trên blotter / blotter trên Pulse | P1 |
| LINT-D3 | Quá nhiều whitespace rỗng ở L1 | P2 |
| LINT-D4 | Row density không đọc được mà không filter | P1 |

## 6. Lint — Financial UX

| Check | Signal | Severity |
|-------|--------|----------|
| LINT-F1 | Số không có kỳ/đơn vị | P0 |
| LINT-F2 | Biến động không có baseline | P0 |
| LINT-F3 | Raw number format trong template | P0 |
| LINT-F4 | Thiếu empty/loading/error ở vùng chính | P1 |
| LINT-F5 | Status chỉ bằng màu | P1 |

## 7. Lint — Information architecture

| Check | Signal | Severity |
|-------|--------|----------|
| IA-1 | Nhiều primary purpose | P0 |
| IA-2 | Mục đích mơ hồ / nhiều câu | P0 |
| IA-3 | Tabs che chức năng không liên quan | P0 |
| IA-4 | Supporting lấn át primary | P1 |
| IA-5 | Đường đi sâu: dashboard→7 filter→5 tab→nested modal | P1 |
| IA-6 | Nav theo DB thay vì mental model | P1 |
| IA-7 | Bỏ qua split trigger (`SIMP-008`) | P0 |
| IA-8 | Detail dump trên overview | P1 |
| IA-9 | Giảm số màn bằng cách mất clarity | P1 |
| IA-10 | Complexity C3 không ghi biện minh | P2 |
| IA-11 | Complexity C4 | P0 redesign |

---

## 8. Anti-pattern detection map

| Phát hiện | AP / Rule |
|-----------|-----------|
| Multi-job / không mô tả 1 câu | AP-001 · SIMP-001 |
| >1 strip hoặc >1 chart first fold | AP-001/004 |
| Nhiều metric card / KPI không biện minh | AP-002/003 · SIMP-003 |
| Số tab ≈ số entity | AP-008 |
| Tabs che job không liên quan | AP-008 · SIMP-008 |
| Phân tích nhét trong modal | AP-009 |
| Cột CSS bằng nhau vì "cho cân" | AP-010 |
| Nested overflow scroll | AP-007/018 |
| Ép mọi thứ lên fold | SIMP-006 |
| Completeness > task clarity | SIMP priority stack |
| Leftover stretch / panel rỗng khổng lồ | AP-021 · SPACE-007 |
| Vanity `width:100%` / field order DB | SPACE-008/010 |
| Detail mồ côi / filter rời / nhiều anchor | AP-022 · REL-\* |
| Button height 32/36/40 per-view | AP-023 · BTN-HEIGHT-001 |
| Card mọi thứ | AP-002 |
| Chart trang trí | AP-004 · CHART-004 |
| Bóng đổ / gradient / badge trang trí | AP-020 (visual noise) |

**Severity:** P0 = 001 · 002 · 003/011 · 004 · 008 · 021 · 022 · 023 · 006
P1 = 010 · 007/018 · 009 · 005
P2 = 020 (visual noise) · 012 duplicate info · 013/014 density extremes

---

## 9. Output

```markdown
# FN audit · {date}

## Scope
## Findings
| screenId | file | symptom | severity |
## Suggested next
- /fn-set …
- /fn-main …
- /fn-fix fleet
```

Có thể điền `queue.yaml` `items[]` `status: pending` để user duyệt trước khi `/fn-fix`.

**Không commit.**

---

## 10. UI-DECISION template

> Bắt buộc trước khi code trong [`../workflow/design.md`](../workflow/design.md).

```markdown
# UI Decision Record — {screen / family}

- **ID / route:**
- **Group:**
- **Primary Job:**

## User Flow
ENTRY → FILTER → SELECT → INSPECT → ACTION

## Component Inventory
| Component | Type | Purpose | Priority | Dependency | Frequency |

## Layout Pattern
(e.g. MASTER_DETAIL / TABLE_PRIMARY / FORM / HUB)

## Spatial Decision
LEFT / TOP / CENTER / RIGHT / BOTTOM = …

## Why (7+ câu)
- Task:
- Hierarchy level (L0–L8):
- Depends on / depended by:
- Look order / operate order:
- Cognitive-load reason:

## UK Evidence
| Screen | Pattern ID | Notes |
**Confidence:** HIGH / MED / LOW

## Alternatives Considered
### A — Diagram · Pros/Cons · Score /100
### B — …
### C — …

## Rejected Layouts
-

## Final Decision
- **Chosen:** A / B / C
- **Score:** /100
- **Hard fails cleared:** yes/no

## WHY HERE checklist
| Component | WHY HERE | WIDTH | BESIDE/ABOVE | NOT tab/modal/split |
```

---

## 11. Machine assist

| Script | Dùng cho |
|--------|----------|
| `vue-ui-components/_tools/audit_screen_shell.py` | Shell zoning |
| `vue-ui-components/_tools/audit_chrome_density.py` | Chrome budget |
| `audit_spatial_density.py` | Spatial density |
| `npm run audit:chrome-density` | Chrome density (Lane C) |
| `uk-viewport-reviews/_audit-r-recursive.js` | R-rule (Lane E) |

Fleet inventory: `_tools/UK-FLEET-INVENTORY.md`

---

## 12. Audit PASS

- [ ] `QA-03` — Mọi lint **P0** đã clear
- [ ] P1 đã xử lý hoặc ghi exception có lý do
- [ ] `QA-04` — Root cause đã sửa, không magic number
- [ ] `QA-05` — Không "visual patch component"
- [ ] `QA-06` — Không superficial compliance (chỉ đổi màu / resize / card đẹp / whitespace)
- [ ] `QA-07` — Có UK Pattern ID → Rule → Screen → Component → Decision
- [ ] Đã chạy `vite:common` + hard refresh nếu đụng SoT
- [ ] `report.md` đã ghi
