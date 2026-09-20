# CHECKLIST — Vue edit (Lane C · U0)

> Đọc **trước** khi sửa `uk.fn/**/view/**`. Chi tiết sâu →link. Không thay U1.

**U1 (bắt buộc):** [09-uk-fn-vue-design-constitution.md](./09-uk-fn-vue-design-constitution.md) Articles I–III  
**Router:** `.claude/fn-router.md` (import trong `CLAUDE.md`) · **Rule:** `.claude/fn-uk-constitution.md`  
**Rebuild:** `/fn-ui XXXX` →`Skill(fn-ui-stack)` — **cả group cha** (XXXX chềElà entry), không polish 1 màn / CSS trước IA  
**Naming:** U0/U1 = UI hierarchy · P0/P1 = product · AP0 = audit blocker

## Trước diff

- [ ] Đúng màn / path trong ticket — không cleanup lan
- [ ] **SoT:** `docs/ui-governance/FINAL-UI-CONSTITUTION.md` v2 + `CORE-RULES.md` — no competing authority  
- [ ] **Cards:** Structure≠container (no decorative wrap of Table\|Detail); action ownership before placement  
- [ ] **UK coverage:** `docs/ui-grammar/UK-VIEW-COVERAGE.md` · `NOT_ANALYZED=0` · Pattern→Rule→Decision  
- [ ] **L2 + L1:** docs/ui-grammar + SIMP/REL/SPACE · UI-DECISION · no code before decision · LAYOUT lint · entire group
- [ ] Đã đọc U1 Articles I–III (shell, zones, primary/danger)
- [ ] Không mềE`spa.html` / FIN* / Gate SPA #0–9 / JSF UniversalK như luật Vue
- [ ] **Role** = `main` | `set-modal` | `tab-of` | `chrome` — xem [SCREEN-ROLE-MAP.md](../SCREEN-ROLE-MAP.md)
- [ ] **Main:** first viewport = task + context + action; KPI ≤3 **chềEkhi** cần quyết định; **1** viz chính — **trừ khi** TABLE-FIRST; không nhồi cho “đủ số — 
- [ ] Không tạo menu/Main mới cho “chỉnh tham sềE/ xem phụ từ màn X —  **không** gộp multi-job đềEgiảm sềEmàn
- [ ] Mỗi section/tab có **1 câu mục đích** (“ĐềE… —  + justification (SIMP-003)
- [ ] Không **2** metric-strip trên first viewport
- [ ] Danh sách N thực thềE= master-detail / t-grid + tìm — **cấm** 1 tab/chip mỗi entity
- [ ] Complexity C4 →redesign IA, không polish

## Shell & zones

- [ ] `screen-layout` + `app-*-layout` / `ScreenModal` — không chrome tự chế →[01-screen-layouts.md](./01-screen-layouts.md)
- [ ] Lệnh trong `#actions` →Teleport `#functions-area` (dialog: footer) — không orphan dưới grid (trừ wizard Prev/Next)
- [ ] Không `<h2 class="title">` tự viết (AP-01)

## Actions & feedback

- [ ] Affirmative = `primary` / convention “Lưu —  destructive = `danger`; nav-out = link button
- [ ] **BTN-HEIGHT-001:** mọi `nts-button` chuẩn `height: var(--uk-app-action-height, 30px)` — SoT only; **cấm** height/min-height trong `view/**/*.css` · [00 § BTN-HEIGHT-001](./00-uks-fe-layout-interaction-contract.md)
- [ ] Dialog / confirm / error qua `screenDialogService` / `ui-notification` / `ntsModal` — **không** `alert`/`confirm`
- [ ] Loading = `screenLoading` / `useAjax().loading` — không overlay tự chế trong màn

## Form & grid

- [ ] `nts-form-label` + editor; nhãn — control **ngang** (`.uk-app-field` / `.uk-app-form-row`)
- [ ] Business list = **`nts-t-grid`** + `createTGridOptions` — **cấm** `nts-grid-list`; không raw `<table>` (matrix ADR-FE-07 →DEFER + note)
- [ ] Master/catalog: `selectionMode: 'row'` + `selectedRowId` + `@row-click` trong `.uk-app-grid-host`
- [ ] SềEtiền/% = `fmt*` / `ensureGridColumnFormats` — [15-component-selection-matrix.md](./15-component-selection-matrix.md)

## Width & density (khi bảng hẹp / KPI đông)

- [ ] Grid chính: `align="start"` + `:max-width="2400"` + `width="100%"` →[10-fill-width-layout.md](./10-fill-width-layout.md)
- [ ] Chrome / KPI pack →[14-chrome-density-budget.md](./14-chrome-density-budget.md)
- [ ] Spacing thô / hex →[11-spatial-density-contract.md](./11-spatial-density-contract.md)

## On-demand (theo symptom)

| Symptom | Đọc |
|---------|-----|
| Dialog / focus / Enter-as-click | [00b-uks-fe-interaction-playbook.md](./00b-uks-fe-interaction-playbook.md) |
| Shell px / Area / Status / AP-01…20 | [00-uks-fe-layout-interaction-contract.md](./00-uks-fe-layout-interaction-contract.md) |
| Keyboard / selection trong control | [12-component-interaction-behavior.md](./12-component-interaction-behavior.md) |
| Loại màn Pulse/Inquiry/… | [13-financial-layout-systems-library.md](./13-financial-layout-systems-library.md) |
| Dashboard tone | [07-financial-dashboard-visual-patterns.md](./07-financial-dashboard-visual-patterns.md) |

## Cấm

- Touch `view/{frp,fov,ffr,siif,hbm}/**`
- Component dùng chung mới không hỏi user
- Copy `.xhtml` / Knockout từ U1b UniversalK
- Chạy `build-spa` / Gate SPA trong lane C

## Sau diff (hot screens)

Smoke: [`_tools/SMOKE-hot-screens.md`](./_tools/SMOKE-hot-screens.md) · Audit: `audit_screen_shell.py` (**AP0** SoI)
