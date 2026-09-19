# fn-apar-003 — Code discovery report

> Generated: 2026-08-02 · Manifest: `projects/financial-app/manifest.yaml`
> Method: [codebase-scan-method.md](../../../framework/discovery/codebase-scan-method.md)
> Trigger: user follow-up to `docs/excel-analysis/10-ui-gap-analysis.md` (Excel-vs-current-system reverse-engineering task) — Inventory analysis identified as the highest-priority genuine gap, sibling to `fn-apar-001`/`fn-apar-002`.

---

## 1. Screen ID parsed

| Field | Value |
|-------|-------|
| Screen ID | `fn-apar-003` (proposed — see §5, needs user confirm) |
| screenFolder | `fn-apar-003` |
| Route (expected) | `apar/003/a` |
| FE pages path | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/apar/003/a/` |
| Status | **empty** — folder does not exist yet, this is a brand-new screen |
| Working title | "Phân tích Hàng tồn kho" (Inventory Analysis) — MAIN-APAR-03, tentative |

This screen is **not** in `registry.md` (checked: `apar-001`, `apar-002`, `apar-101` exist; `apar-003`/`apar-102`+ do not). No `screens/fn-apar-003/` folder existed before this scan.

---

## 2. Branch FE

### F1 — Sibling screens (pattern source, since this is new-build not bug-fix)

| Path | Status | Notes |
|---|---|---|
| `view/apar/001/a/apar001.a.vm.ts` | found | AR aging — 5-bucket table, DSO 24-month table+chart, `Apar001BucketId`/`Apar001ArRow`/`Apar001DsoPoint` types. Already has a **CCC KPI card that renders `N/A`** (`vm.ccc`, `vm.cccHint`) — this is the exact slot Inventory/DIO would complete. |
| `view/apar/002/a/apar002.a.vm.ts` | found | AP aging — same shape as 001 plus a 7-day due-date window (`denHan7Ngay`) and early-payment-discount savings calc (`tietKiemCkSom`). |
| `view/apar/101/a/apar101.a.vm.ts` | found | Settings screen (SET-APAR-01) — credit limits + aging-bucket cutoffs, referenced by both 001 and 002. |
| `view/apar/001/a/index.vue`, `apar002/a/index.vue` | found | Both use `app-page-layout`, `app-metric-strip-layout` + `app-metric-card` (KPI strip), `nts-button`(-link), `nts-date-picker`, `nts-chart` (aging bar + trend line), tab/bucket-filter buttons — no custom one-off components. |
| `view/apar/*/a.style.css`, `*.vm.test.ts` | found | Every screen ships its own scoped CSS + a `.vm.test.ts` lifecycle-spy test file (per `AGENTS.md` P4 convention). |

### F2 — Data source screens (where Inventory's underlying values live today)

| Path | Status | Notes |
|---|---|---|
| `view/data/002/a/data002.a.vm.ts` | found | `B01_GROUPS['2026-Q2']` group `A. Tài sản ngắn hạn` has a line `{label: 'Hàng tồn kho', value: 40_000_000_000}` (Q1: 38 tỷ). **This value is NOT part of the 15-field flat union** (`DT, LNST, EBIT, TS, VCSH, NO, TS_NHANH, NO_NHANH, AR, AP, TIEN, LN_GIU_LAI, WC, B03_OCF, B03_FCF` — lines 75-89) that other screens read cross-module. Also: `B02_ROWS` (P&L) has `Giá vốn hàng bán` (COGS) = 210 tỷ/199.5 tỷ — needed for turnover/DIO calc, also not in the flat union yet. |
| `view/data/004/a/data004.a.vm.ts` | not yet inspected in this pass | `fn-apar-001`/`002` source their AR/AP invoice-level detail from here (`AR_INVOICES`, `AP_INVOICES`). Inventory has no invoice-level equivalent (it's a balance, not a set of open items) — a roll-forward view (Beg+In−Out=End, per `docs/excel-analysis/06-aggregate-roots.md` §2) would need period-over-period balances, which `data002` already has (Q1 vs Q2), not a new invoice-style dataset. |
| `view/data/102/a/data102.a.vm.ts` | found | `Data102MapRow`/`Data102PackRule` — the mapping table that would need a new row (`id: 'TON_KHO'` or similar) if Inventory joins the flat-field union properly. Currently only has the original 10 Dupont/Z fields mocked (not all 15 from `data002`) — pre-existing partial gap, not caused by this screen, noted for BA awareness. |

### F3 — Vuex / Store

N/A — this app's screens are FE-only mock (`ScreenModel` + `ref`/`computed`, no Vuex store found in any `apar`/`data` screen inspected). Confirmed pattern-consistent with all 44 existing `fn-*` screens (per prior UI audit).

### F4 — API files / F5 — ENDPOINTS block

**not_found** — no backend exists for `apar` or `data` modules (`grep -rn "@RestController\|@Path" uk.fn --include=*WebService.java` scoped to these modules returns nothing relevant; confirmed by every sibling screen's own doc header: "Phase 0 — chưa có BE ... domain new-logic"). This is expected and matches every screen this task would sibling.

---

## 3. Branch BE

Not applicable at this stage — matches `apar-001`/`002`/`101`, all of which are FE-only mock ("fe-built" status, no backend). No WebService/Entity/table search performed; would be premature before BA scope is fixed.

---

## 4. API inventory (draft)

None — no backend calls exist yet for this module. When a backend is eventually built, the natural extension point is `GET /apar/inventory/analysis?asOf=` (mirroring the `TODO BE: GET /apar/ar/aging?asOf=` comment pattern already used in `apar001.a.vm.ts`).

---

## 5. Gaps & questions for user

- [ ] **Screen ID** — is `fn-apar-003` correct? (Next free number in the `apar` module after `001`/`002`/`101`; module choice follows the Excel-analysis recommendation of "sibling to AR/AP" — confirm before Phase 0 file generation.)
- [ ] **Data plumbing scope** — Inventory value + COGS already exist in `data002.a.vm.ts` mock but aren't in the 15-field flat union or `data102.a.vm.ts` mapping table. Does this screen's BA get to add a `TON_KHO` (and reuse existing `col_COGS`-equivalent, currently absent too) field to those two files, or should it read the B01/B02 group data directly without touching the flat-field union? (Affects blast radius — touching `data002`/`data102` means this task isn't purely additive, it edits 2 existing screens' mock data files.)
- [ ] **DIO formula** — confirmed nowhere in the codebase or the source Excel (see `docs/excel-analysis/07-kpi-registry.md` "Cross-cutting metric NOT found"). Needs fresh formula design in BA: standard `DIO = (Avg Inventory / COGS) × 365`, averaging convention to decide (period-end vs 2-point average — `fn-apar-001`'s DSO/`fn-apar-002`'s DPO use a self-designed illustrative 24-month series since no canonical exists either; same treatment likely appropriate here).
- [ ] **CCC closure** — once DIO exists, `fn-apar-001`'s `vm.ccc`/`vm.cccHint` (currently hardcoded to render "N/A") could be updated to compute `DSO + DIO − DPO`. Is that in-scope for this same task, or a separate follow-up touching `fn-apar-001`? (This would be the second existing screen touched, beyond `data002`/`data102`.)
- [ ] **Roll-forward vs point-in-time view** — Excel's Inventory aggregate root is a period roll-forward (Beg+In−Out=End, `docs/excel-analysis/06-aggregate-roots.md` §2 / TBL-08). Current mock data only has 2 snapshot periods (Q1/Q2), not the transaction-level detail a true roll-forward needs. Does BA want a simpler period-over-period trend table instead (matches what the data can actually support today, per the "don't fabricate data" rule)?

---

## 6. Recommended Phase 0 plan

| Step | Action |
|---|---|
| 1 | User answers §5 gaps (screen ID, data-plumbing blast radius, DIO formula stance, CCC-closure scope, roll-forward vs trend-table framing) |
| 2 | Copy templates → `screens/fn-apar-003/` (AGENT.md, workflow.md, workflow-coder-map.md, workflow-fe-map.md, risk-matrix.md, test-matrix.md, test-case-catalog.md, business-analysis.md, skills/{ba-requirements,coder,code-review,unit-test}/SKILL.md) — same 9-file/4-subagent structure as `fn-apar-001` |
| 3 | Fill `workflow.md` §1-2 from this scan (FE-only, no API layer) |
| 4 | `risk-matrix.md` — flag `data002.a.vm.ts`/`data102.a.vm.ts` (and possibly `apar001.a.vm.ts`) as shared entities this screen touches, since it isn't purely additive |
| 5 | Proceed to BA (`Skill(screen-ba)` / `fn-apar-003-ba-requirements` subagent once created) |

---

**⛔ User xác nhận discovery trước khi viết full agent docs (9-file Phase 0 structure)?** (OK / sửa / thêm path)
