# CONSOLIDATION — Một SoT · Một runtime (2026-08-06 · Round 2)

> Mục tiêu: từ “nhiều lớp kiến thức chồng — →**một đường** cho doanh nghiệp vận hành insight.  
> **Router:** `.claude/fn-router.md` · **UI SoT:** `.claude/skills/uk-design/` · **Rules:** `.claude/skills/uk-design/RULES.md` · **Map:** `.claude/skills/uk-design/MAP.md`

---

## 0. Lane router (một task = một lane)

| Lane | Khi nào | Entry |
|------|---------|-------|
| **A — Product/BA** | scope, quyết định, công thức | `fn-sceen/MASTER.md` |
| **B — Research FIRDE** | decision graph — **không** SPA | `.claude/rules/09-product-ba/` |
| **C — Vue FE** | UI-only `uk.fn/**/view/**` | **U0** CHECKLIST + **U1** `09-uk-fn…` |
| **D — Screen Agent** | registry / BA→coder→test | `uk-design/workflow/` (Coder = U0+U1) |
| **E — Archive SPA** | «đềEquy» / `fn-screen/**` | `vn-financial-decision` |

### 0a. Slash commands (Lane C — lệnh ngắn)

Pattern: Deep-Research-style **trigger →workflow →artifacts →validate**.  
SoT vẫn U0/U1 + `.mdc`; skills mỏng chềEđiều hướng.

| Lệnh | Skill | Việc |
|------|-------|------|
| `/fn` · `/fn-fix` | `uk-design/implementation/commands.md` → `workflow/implementation.md` | Fix từ path hoặc queue |
| `/fn-set` | `uk-design/screen/form.md` | SET MD / form chrome |
| `/fn-main` | `uk-design/screen/dashboard.md` | Main analysis density |
| `/fn-audit` | `uk-design/qa/audit.md` | Scan residual (read-only) |
| `/fn-ui` | `uk-design/workflow/design.md` | Group reconstruct 1–2 |
| Artifacts | `.claude/archive/fn-run/` | `queue.example.yaml` · `VALIDATE.md` |

**Default view edit = C.**  
**UI-only →C.** **Bug có AGENT.md →D rồi Coder (U0+U1).**  
**Cấm** Gate SPA #0–9 trong C/D.  
**SEAL spa ≠ SEAL sản phẩm.** Seal UI SoI = **AP0**=0 — `vue-ui-components/_tools/MASTER-SEAL-REPORT.md`.

---

## 1. SoT bắt buộc (đọc / sửa)

| Vai trò | Path |
|---------|------|
| Nghiệp vụ + scope | `fn-sceen/MASTER.md` |
| Đặc tả màn (intent BA) | `fn-sceen/financial-screens/` |
| Vertical slice API | `fn-sceen/VERTICAL-SLICE.md` |
| Map taxonomy cũ→mới | `fn-sceen/TAXONOMY-MAP.md` |
| UI runtime (**SSOT**) | `uk.fn/.../view/{home,data,gov,cfo,cf,apar,form,sys}/` |
| Công thức | `uk.fn/fn.ctx/func` + catalog #CT |
| **Decision pack (P0/P1 product)** | `fn-sceen/DECISION-PACK-P0-P1.md` |
| Platform | `fn-sceen/ARCHITECTURE.md` + `vue-ui` / `screen-runtime` |
| Screen Agent registry | `projects/financial-app/registry.md` |

**Cấm** dùng `spa.html` / FIN001–48 / `fov|frp|frs|fst|fse` làm SoT UI mới.

### 1a. Hai bềEmặt đặc tả

| Artifact | Vai trò |
|----------|---------|
| `financial-screens/**/SPEC.md` | Intent BA / acceptance |
| `uk.fn/**/view/**` | **SSOT UI runtime** |
| `financial-screens/**/index.html` | Walkthrough **lịch sử** — không edit làm SoT |
| `.claude/archive/fn-screen/**` | Archive SPA — Lane **E** only |
| **`fn-sceen/SCREEN-ROLE-MAP.md`** | Surface role: `main` · `set-modal` · `tab-of` · `chrome` — chống Main giả |
| **UK fleet** | `_tools/UK-FLEET-INVENTORY.md` · `UK-FLEET-WAVE-PLAN.md` · `UK-FLEET-REFACTOR-LOG.md` |
| **UI Governance (chỉ /fn-ui-governance + /fn-ui)** | `docs/ui-governance/FINAL-UI-CONSTITUTION.md` v2 + `CORE-RULES.md` — KHÔNG áp dụng routine Lane C, xem Round 4 |
| **UK UI Grammar (`docs/ui-grammar`)** | Detail pack · Coverage 561 xhtml — required before “analyzed UK — |
| **Grammar Engine** | `skills/financial-ui-grammar-engine/` — procedure (not competing SoT) |
| **Financial UI principles** | `skills/financial-ui/` — SIMP/REL/SPACE + annex; Design Grammar = DERIVED |
| **`/fn-ui` reconstruct** | `uk-design/workflow/design.md` — Phases 1–2 under governance pack |

---

## 1b. UI Constitution (U0–U4 — không nhầm P0 product)

| U | Path | Vai trò |
|---|------|---------|
| **U0** | `fn-sceen/vue-ui-components/CHECKLIST-vue-edit.md` | Checklist ngắn Lane C |
| **U1** | `fn-sceen/vue-ui-components/09-uk-fn-vue-design-constitution.md` | Chi tiết/rationale Articles I–XII — reference dưới LAW.md (không MUST độc lập, xem Round 4) |
| **U1b** | `UniversalK-UI-Design-Constitution.md` | Evidence JSF — **không** copy vào Vue |
| **U2** | `00` · `00b` · `11` · `12` · `14` | On-demand khi U1 im |
| **U3** | `01`–`08`, `10`, `13`, `15` + catalog README | Layout / component |
| **U4** | `.claude/fn-router.md` (import qua CLAUDE.md) · `.claude/fn-uk-constitution.md` (reference, path-scoped, không auto-attach) · `fn-screen-shell` | Enforce `view/**` |

**Đọc U0 + U1 Articles I–III** khi touch `uk.fn/**/view/**`.  
**P0/P1** = ưu tiên Decision-Pack / product. **AP0** = audit shell blocker.

Legacy `frp/fov/ffr/siif/hbm` ngoài đại tu. Seal: `_tools/MASTER-SEAL-REPORT.md` (AP0=0).

---

## 2. ARCHIVE (Cursor không còn dùng — `.cursorignore` ở repo root chỉ còn giá trị lịch sử)

| Path | Lý do |
|------|--------|
| `.claude/legacy/` · `.claude/archive/` | Copy framework / merge cũ |
| `.claude/archive/fn-sceen/legacy-fn-financial-analysis/` | BềE32 màn cũ |
| `.claude/archive/fn-screen/src/**` · `spa/**` | FIN* / spa lab |
| `.claude/archive/fn-screen/reviews/` · `_tools/` | Review / probe |
| `.claude/_tools_merge/**` | Merge reports (seal đã copy sang vue-ui `_tools/`) |
| `vue-ui-components/_tools/*-report.md` | Báo cáo wave (giữ `MASTER-SEAL-REPORT.md` + audit scripts) |

Rules SPA = **không alwaysApply** — chềELane **E**.

---

## 3. Menu runtime

- **Hiện:** HOME · DATA · GOV · CFO · CF · APAR · FORM · SYS · FUNC (+ demo/ffr)
- **Ẩn:** GROUP_FOV / FRP / FRS / FST / FSE

---

## 4. Vertical slice — stub tầng App + JSON persist

```
DATA →GOV →CFO →HOME (+ CF lock, APAR aging)
         InsightAppService →.fn-insight/insight-store.json (optional)
```

- App: `func.app.insight.InsightAppService` + `InsightFileStore`
- WS: `ctx/func/insight/*`
- FE: `view/_shared/insight-api.ts`

---

## 5. Việc đã làm / còn lại

| # | Việc | TT |
|---|------|:--:|
| 1 —  | Consolidation … UI seal AP0=0 | Done |
| 9 | Router Round 1 (demote SPA · CHECKLIST · 15/00b) | Done |
| 10 | **Round 2** (lanes A–E · U0/U1 · MASTER registry · dead links · seal copy · mdc slim) | Done |
| 10b | **Round 2.1** (FIRDE bind · continuous-validation · spine 18/19 anchors · SPA label cleanup) | Done |
| 11 | Ký Scope G1 | Pending user |
| 12 | WACC SET → NPV CFO-03 | Next |
| 13 | Dom + Infra DB | Backlog |
| 14 | **Round 3** (2026-08-31): `.cursor/` → `.claude/` — Cursor không còn dùng, chuyển toàn bộ skills/framework/docs sang convention Claude Code native. `agents/framework` → `framework`, `agents/projects` → `projects` (tránh trùng tên `.claude/agents/` — thư mục Claude Code dành riêng cho subagent definitions). 5 rule `.mdc` (alwaysApply/glob) gấp vào `fn-router.md` (import `@.claude/fn-router.md` trong CLAUDE.md) + `fn-uk-constitution.md` + `fn-be-python-ddd.md` + ghi chú trong `skills/fn-screen/README.md`. `.mdc` gốc lưu tham chiếu tại `archive/cursor-rules-mdc-source/`. `skills/rules/**` (taxonomy Lane B/FIRDE, ~40 sub-skill lồng nhau) giữ nguyên cấu trúc dưới `.claude/skills/rules/` — không phải skill top-level thật (Claude Code chỉ tự nhận `skills/<tên>/SKILL.md` 1 cấp). Chưa dọn nội dung dư thừa (`legacy/`, `archive/`, `fn-screen` reviews/_tools) — đợt sau nếu cần. | Done |
| 15 | **Round 4** (2026-08-31): Thống nhất 3 file tự nhận SoT/authority cùng lúc cho `uk.fn/**/view/**` (`LAW.md` claim precedence #2 nhưng đồng thời U1 §15 tự nhận "SSOT for uk.fn screen development", `FINAL-UI-CONSTITUTION.md` §3 tự nhận "SOLE AUTHORITY" — mâu thuẫn trực tiếp, không file nào resolve khi 2 bên khác nhau). Quyết định: **`LAW.md` là SSOT duy nhất cho routine screen edit (Lane C)**. U1 (`09-uk-fn-vue-design-constitution.md`) hạ xuống reference/rationale chi tiết, không MUST độc lập — sửa lại §mở đầu, bỏ dòng tự nhận SSOT. `FINAL-UI-CONSTITUTION.md` hạ phạm vi xuống chỉ còn authority cho pipeline `/fn-ui-governance`+`/fn-ui` (group reconstruct), không còn "sole authority" toàn `uk.fn` — sửa lại §mở đầu. `LAW.md` PRECEDENCE #4 sửa lại (không còn `.mdc` glob-hard — đã mất cơ chế đó từ Round 3, giờ là path-scoped reference doc thường, đọc theo path match qua CLAUDE.md, không auto-attach). Bảng "1b. UI Constitution" (U1, U4) sửa khớp thực tế. Áp dụng thử nghiệm: 3 màn pilot (`apar/001/a`, `data/004/a`, `gov/001/a`) redo theo đúng `LAW.md` + U1 Articles I–XII, verify sống trên browser + unit test, user đang review trước khi mở rộng 61 màn còn lại. | Done |
| 16 | **Round 5** (2026-09-25): Hợp nhất `.claude/skills/` (15 skill + `rules/` + 2 index file) thành **một** skill duy nhất `.claude/skills/uk-design/`. **Vì sao:** `fn-*` (7) + `screen-*` (7) trùng trách nhiệm nặng — layout/density/spacing lặp 3–4 nơi; `rules/` là corpus FIRDE/SPA Lane B·E **không phải UI** nhưng nằm chung namespace làm mờ authority. **Quyết định:** `uk-design/SKILL.md` = entry point duy nhất · `RULES.md` = canonical rule source (136 ID, phân M/R/O, kèm §7 Conflict Register 8 mục) · `MAP.md` = migration map đầy đủ + 24 section file trong `design/ screen/ responsive/ workflow/ implementation/ qa/`. Không copy mù: EXTRACT → NORMALIZE → DEDUPLICATE → REORGANIZE → INTEGRATE (vd `HIER-004` merge vào `SIMP-004`; `CRITERIA-GAP-001` 3 nơi → 1; `BTN-HEIGHT-001` 3 nơi → 1; screen-type-map 2 nơi → 1). 7 conflict được resolve có bằng chứng: C-01 page width (LAW 1400 thắng `fn-screen-shell` 2400) · C-02 criteria gap (LAW 15px thắng 12px) · C-03 button height (không conflict — khác lane/token) · C-04 authority (LAW thắng `FINAL-UI-CONSTITUTION` claim) · C-05 responsive posture (cùng hướng) · C-06 scope `rules/` (không migrate) · C-07 scope `fn-formula` (không migrate) · C-08 repo path drift (**OPEN** — `.claude/projects/` đã bị xoá, `docs/ fn-sceen/ framework/ fn-run/` đã move sang `archive/`). **Không migrate** (có lý do, ghi trong MAP §5): `fn-formula` → `.claude/fn-formula.md` (Python BE, không có UI) · `rules/` → `.claude/rules/` (Lane B·E, ra khỏi skills namespace). Reference đã sync: `CLAUDE.md` · `AGENTS.md` · `fn-router.md` · `GUIDE.md` · `CONSOLIDATION.md` · `fn-be-python-ddd.md` · `CLAUDE_RULE_SKILL_REGISTRY.md`. **Precedence sau round này:** `LAW.md` > `uk-design` > `fn-uk-constitution.md` > `archive/`. | Done |