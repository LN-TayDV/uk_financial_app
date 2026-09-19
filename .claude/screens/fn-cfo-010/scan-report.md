# fn-cfo-010 (TENTATIVE — module/number not confirmed) — Code discovery report

> Generated: 2026-08-02 · Manifest: `projects/financial-app/manifest.yaml`
> Trigger: user follow-up to `docs/excel-analysis/10-ui-gap-analysis.md` — CAPEX/Fixed-Asset register is
> the second (and larger) of the two genuine gaps, after Inventory (`fn-apar-003`, delivered).

---

## 1. Screen ID parsed — ⚠️ NOT auto-decided, per D1 rule ("không khớp → hỏi user, không đoán")

Unlike Inventory (obviously a sibling of `fn-apar-001`/`002`), CAPEX/Fixed-Asset has **no obvious
module home**. `manifest.yaml` doesn't enumerate a fixed module list — modules are just directories.
Two plausible candidates found, neither clearly "correct":

| Candidate | Reasoning for | Reasoning against |
|---|---|---|
| `fn-cfo-010` (next free Main number in `cfo`, after `001`-`009`) | CFO module already owns cross-statement strategic analysis (DuPont connects 2 statements, `fn-cfo-004` Tab2/Tab3 touch capital structure/leasing) — matches source prompt's "must connect BS+IS+CF" framing | CFO module's existing screens are *decision* tools (what-if, appraisal, M&A) using canonical single-point baselines, not *trend/register* screens with historical roll-forwards — different shape from what CAPEX needs |
| New module or extend `data` (e.g. `fn-data-1xx` detail screen) | Structurally, a CAPEX register is closer to `fn-apar-001/002/003` (Main analysis screen behind a BCTC line item) than to `fn-cfo-*`'s decision-support pattern | `data` module (`001`-`006`, `101`-`103`) is about data ingestion/ readiness/mapping, not analysis — CAPEX register is an analysis screen, doesn't fit that module's purpose either |

**This scan does not pick one** — flagged as the first open question for you (see §5).

---

## 2. Branch FE

### F1 — Adjacent existing screen (closest analog, not a sibling)

| Path | Status | Notes |
|---|---|---|
| `view/cfo/004/a/cfo004.a.vm.ts` Tab3 ("Thuê vs Mua") | found, inspected | **Confirmed: this is a one-time lease-vs-buy decision calculator for a hypothetical NEW asset purchase** (`giaMuaNeuTuMua` = 5.2 tỷ, `lichThanhToanThue` = 5-year illustrative lease schedule) — it does **not** track the company's existing fixed-asset base, does **not** compute a CAPEX trend, and has no relationship to historical depreciation. Confirms: no CAPEX/asset-register functionality exists anywhere in the app, not even partially. |
| `view/apar/003/a/apar003.a.vm.ts` (`fn-apar-003`, just delivered) | reference pattern | Best template for "trend table + KPI strip + 2 real periods + illustrative history + badge labeling" — but Inventory's data gap was *small* (2 missing flat fields); CAPEX's gap is *structural* (see §2 below) — the pattern transfers, the data-sourcing story does not. |

### F2 — Data source screen (where fixed-asset values live today)

| Path | Status | Notes |
|---|---|---|
| `view/data/002/a/data002.a.vm.ts` | found, re-verified post-`fn-apar-003` | `B01_BREAKDOWN['2026-Q2']` group "B. Tài sản dài hạn" has **one line**: `{label: 'TSCĐ (nguyên giá − hao mòn)', value: 140_000_000_000}` (Q1: 135 tỷ) — already net of accumulated depreciation, no gross/accum-depreciation split, no CAPEX-vs-disposal breakdown. `B03_DATA` has **one lump investing-activities line**: `{label: 'II. Lưu chuyển tiền từ hoạt động đầu tư', value: -8_000_000_000}` (Q1: -7.5 tỷ) — not broken into CAPEX purchases vs asset disposals vs other investing. **No depreciation expense line exists separately in `B02_ROWS` (P&L)** either — SG&A is a single lump, EBIT is given directly with no D&A add-back shown. |

**Conclusion: unlike Inventory (2 missing flat fields, trivial addition), CAPEX would need genuinely new
data — Gross PP&E, Accumulated Depreciation, and a CAPEX/Disposal split — that doesn't exist in any
form anywhere in the current mock model, not even as an unstructured label/value pair.** This is a
bigger, more consequential BA decision than anything Inventory needed.

### F3-F5 — Store / API / Endpoints

Same as every other `fn-*` screen: no Vuex, no backend, no `@RestController` for this domain. Confirmed pattern-consistent.

---

## 3. Branch BE

Not applicable — matches every other screen in scope, FE-only mock, no backend exists.

---

## 4. API inventory (draft)

None — natural future extension point would be `GET /cfo/capex/register?asOf=` or `GET /apar/fixed-assets/analysis?asOf=` depending on which module wins (see §1).

---

## 5. Gaps & questions for user (bigger than Inventory's — please read before I write BA)

- [ ] **Module/screen key** — `fn-cfo-010` (CFO decision-tool neighborhood) vs. something else? No sibling
      precedent to copy, unlike Inventory's clean fit next to AR/AP.
- [ ] **Data-model scope — this is the big one.** Current mock has only a single net PP&E figure and a
      single lump investing-CF figure. To build anything resembling the Excel's real CAPEX register
      (`docs/excel-analysis/06-aggregate-roots.md` §3, TBL-09/TBL-10) would require **inventing** Gross
      PP&E, Accumulated Depreciation, and a CAPEX/Disposal split for `data002.a.vm.ts` — numbers that
      don't exist in ANY form today, unlike Inventory where the real figure already existed and just
      needed re-exposing. Two paths:
      - **(a) Thin version**: build a screen using only what already exists — Net PP&E trend (140→135,
        2 points) + lump investing-CF trend, i.e. a "CAPEX Trend" view, not a real register. Weaker
        analytically (no gross/depreciation split, no true CAPEX-vs-Depreciation comparison the way the
        Excel's `CAPEX_CHART` does it) but **zero new fabricated figures** — everything traces to a real
        existing line.
      - **(b) Full register**: design a full Gross PP&E → +CAPEX → −Disposals → Accumulated Depreciation
        → Net PP&E roll-forward, which means **inventing a full data breakdown** for `data002.a.vm.ts`
        that has no current real-world anchor at all (the current "140 tỷ" net figure would need to be
        split into a gross figure + an accumulated-depreciation figure by BA judgment call, not by
        reading an existing source). Much closer to the Excel's real depth, but a materially bigger
        "don't fabricate data" risk than anything done for Inventory — needs your explicit sign-off on
        which specific split numbers to use.
- [ ] **Depreciation expense visibility** — `B02_ROWS` (P&L) has no D&A line at all; EBIT is given
      directly. A CAPEX screen showing "CAPEX vs Depreciation" (the Excel's own chart pattern, per
      `09-chart-registry.md`) needs a depreciation figure to compare against — does BA get to add one to
      `data002.a.vm.ts`'s P&L tab too, expanding blast radius further?
- [ ] **Relationship to `fn-cfo-004` Tab3** — should the new screen link to/from the existing Lease-vs-Buy
      tab (e.g. "this is your CAPEX history; Tab3 helps decide on the next one"), or stay fully separate?

---

## 6. Recommended next step

Given the data-model gap is structurally bigger than Inventory's, recommend resolving §5's module +
scope-path (a/b) questions **before** drafting business-analysis.md — the BA content (field list, mock
values, formulas) depends entirely on which path is chosen, more so than Inventory did.

**⛔ User xác nhận discovery + trả lời §5 trước khi viết BA?**
