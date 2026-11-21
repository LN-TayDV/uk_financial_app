# P4 — Shared Component Integration Map

## C3 Grep verification
Prototype does NOT import `uk.vue` / `nts.uk.vue.web` (only 2 comment matches in `__runtime_sim__/sys106.compatibility.test.ts`, no import statements).

## C1/C2 Mapping table

| Prototype component | File | Nts equivalent | Props/slots diff | Compat |
|---|---|---|---|---|
| FinoraChart | components/ui/FinoraChart.vue | NtsChart (uk.vue charts) | option/loading/minHeight default 320px/autoResize; emit `chart-ready`. NtsChart default 260px, different emit name | ADAPT (min-height 320 vs 260; align rule) |
| FinoraMetrics | components/ui/FinoraMetrics.vue | NO_EQUIVALENT | metric cards 4-col grid; no Nts metrics component | REWRITE |
| FinoraTable | components/ui/FinoraTable.vue | NtsGrid / NtsGridList / NtsTGrid | significant API gap (col model, slots) | ADAPT |

## C4 Token mapping
Prototype CSS vars (`--color-*`, `--primary`, `--space-*`, `--font-*`) vs uk.vue SCSS tokens (`--uk-app-*`/`--hr-*`/`--tg-*`): **no overlap**. Each prototype var → NEEDS_NEW_TOKEN (or manual alignment) at promotion time. No token auto-mapping performed (read-only scope).

## C5 Chart rule
FinoraChart enforces minHeight default 320px; NtsChart default 260px. Rule (PROTOTYPE-LAW §5): min-height 320px + table‖chart pair. Alignment required in P9: set NtsChart minHeight 320px or override. Pair rule: screens using FinoraChart in table‖chart layout (HOM001a, ANL001a, CAS*, CFN*, PFL002a, APA001a, SEC002a, ACC001a, ORD001a) must preserve pairing.

## C6 Impact list (NO_EQUIVALENT = FinoraMetrics)
- ORD001a uses FinoraMetrics + FinoraTable.
FinoraChart used in ≥25 screens (listed via grep): HOM001a, ANL001a, CAS001a, CAS002a, CAS003a, CFN001a, CFN002a, CFN003a, PFL002a, APA001a, SEC002a, ACC001a, and others.

## C7
Evidence file created. STATUS.md updated.