# PROTOTYPE INVENTORY — P1 (re-counted 2026-11-05, authoritative; registry resync 2026-11-07)

> Disk truth on branch `feat/apa-101-impl-improvements` @ `71a0f9a2`.
> Counts re-verified this run; **2026-11-07**: `SCREEN_MASTER/REGISTRY.md` / `SCREEN_MASTER/MATRIX.md` / `SCREEN_MASTER/LAYOUT_INVENTORY.md`
> đã được **resync về disk truth** (M-02 DELETE SYS/107 · M-03 REGISTER AUTH) → không còn stale;
> file này vẫn là nguồn đếm chi tiết (per-group completeness).

## 1. Global totals

| Measure | Count |
|---|---|
| Contexts | **18** (HOM, PFL, SEC, ORD, ACC, TAX, ANL, SET, APA, CAS, CFN, DAT, FRM, GOV, SYS, TSX, UID, **AUTH** ← new) |
| Screen groups | **72** |
| `SPEC.md` files (variants) | **87** |
| Prototype views (`index.vue`) | **87** (mirrors SPEC variants) |
| View-models `.vm.ts` | 86 (AUTH has `auth.vm.ts`; 1 variant missing `.vm.ts`) |
| View style `.style.css` | 87 |
| Test files (`*.test.ts`) | **78** (65 trong `views/**` · 7 trong `components/ui/**` · 6 trong `domain/formula/**`) — đếm lại 2026-11-07; con số "71" cũ đã stale |
| Domain-service specs (`ALGO-*.md`) | **131** (14 book-traced, waves 1–4) |
| `uk-html` wireframes (legacy, read-only) | 13 (01–11 + extras) |

Per-context SPEC files (disk): ACC 8 · ANL 2 · APA 5 · AUTH 1 · CAS 5 · CFN 6 · DAT 14 ·
FRM 4 · GOV 2 · HOM 1 · ORD 3 · PFL 7 · SEC 4 · SET 7 · SYS 6 · TAX 2 · TSX 8 · UID 2.

## 2. Per-group completeness (variant `a` canonical)

Legend: SPEC · DOM(domain) · ENT(entity) · I18N(vi+en) · HTML(wire) · SDL(uk-design.md).
`service/` (ALGO) attached per-group elsewhere (131 total).

### Fully provisioned (SPEC+DOM+ENT+I18N+HTML)
ACC/001, ACC/002, ACC/005, ANL/001, ANL/002, APA/001–003, APA/101, CAS/001–003, CAS/101,
CAS/102, CFN/001–004, CFN/101, CFN/102, DAT/001–006, DAT/101–103, FRM/001–002, FRM/101–102,
HOM/001, ORD/001–002, PFL/001, PFL/002, SEC/001–003, SET/001, SYS/101–106, TAX/001–002,
TSX/001–003, TSX/101–102, UID/001–002 · (≈58 groups)

### PARTIAL / THIN — the register-worthy gaps
| Group | Present | Missing | Classification |
|---|---|---|---|
| **AUTH/001** | SPEC only | DOM, ENT, I18N, HTML | 🔶 **REGISTERED 2026-11-07** (M-03) — context #18 trong REGISTRY/MATRIX/LAYOUT; view tồn tại nhưng flat (`views/auth/`, không có `001/a`) + bypass ScreenTemplate → findings `UX-AUTH001-01/02`; provisioning domain → P9 |
| **DAT/007** | SPEC only | DOM, ENT, I18N, HTML | 🔶 **REGISTERED 2026-11-07** — NEW detail "DAT-001 import"; view `dat/007/a` tồn tại; provisioning → P9 |
| **DAT/200** | SPEC only | DOM, ENT, I18N, HTML | 🔶 **REGISTERED 2026-11-07** — "Dataset Detail" (D-02: sub-view của DAT-001); view tồn tại |
| **DAT/201** | SPEC only | DOM, ENT, I18N, HTML | 🔶 **REGISTERED 2026-11-07** — "Validation Detail" (D-02: sub-view của DAT-002); view tồn tại |
| **DAT/202** | SPEC only | DOM, ENT, I18N, HTML | 🔶 **REGISTERED 2026-11-07** — "Refresh Status" (D-02: sub-view của DAT-002); view tồn tại |
| **GOV/002** | SPEC + DOM | ENT, I18N, HTML | ⚠️ registered in MATRIX but never provisioned |
| **ACC/003, ACC/101, ACC/102, APA/102, DAT/104, SET/002–004, SYS/103–106, UID/001** | SPEC + DOM (+ENT part) | I18N and/or HTML | ⚠️ Tier 2/3 per MATRIX (validator FAIL group) |
| ~~SYS/107~~ | — | — | ✅ **RESOLVED 2026-11-07** (M-02 DELETE): row đã xoá khỏi MATRIX + LAYOUT + REGISTRY; không có dir trên disk; feature-flag service = 0 hit runtime |

### Structural outliers (layout audit input)
- `views/auth/index.vue` — flat, not `auth/001/a/index.vue` (naming violation vs tree convention).
- `views/screens/ScreenTemplate.vue` — shared template living *inside* the views tree (83/87 views import it; 4 bypass: `acc/003`, `auth`, `dat/007`, `pfl/002/b`).
- PFL/002 has 6 variants (a–f); only a–d had HTML stubs at step-5, e/f added later.
- TSX/002b "Variance Heatmap" + TSX/001b/c — claimed matrix/tab, but **0 ARIA grid/listbox/combobox semantics** in any view.

## 3. Shared-component adoption (layout-critical)
| Shared component | Views using it | Assessment |
|---|---|---|
| `views/screens/ScreenTemplate.vue` | 83/87 | good baseline frame |
| `components/ui/FinoraTable.vue` | **1** (ord/001) | 63 views hand-roll `<table>` instead |
| `components/ui/FinoraChart.vue` | 12 | charts mostly inline `<svg>` (4) or bespoke |
| `components/ui/FinoraMetrics.vue` | 1 | KPI strips per-view |
| `components/tsx/MetricDetailWorkspace.vue` | 8 | TSX-only |
| `components/BusinessModeSelector.vue` | few | ad hoc |
| **Combobox / matrix / checkbox shared controls** | **0** | no shared accessible combobox, matrix, or multi-select primitive exists |

## 4. Disposition input (feeds SCREEN_DISPOSITION_MATRIX.md)
- **KEEP** (provisioned, tested, Tier-1 tokens): ~40 groups in PFL/SEC/ORD/ACC/ANL/CAS/CFN core.
- **REWORK** (structure exists but layout/control debt): 63-raw-table, 49-raw-select, 5-matrix-ARIA, Tier-3 token screens.
- **SPLIT/REDESIGN** (pattern mismatch vs financial purpose): PFL-001 (list vs dashboard), CFN-001–004 (one SDL-B for 4 distinct analyses), ANL-001 (mixed tabs), ACC-001 (statement as list) — per LAYOUT_INVENTORY §6.1, still valid.
- **MERGE** candidates: DAT/200–202 (3 thin "Detail" specs vs DAT/001–006) → review if DAT/200–202 are new DAT/001 sub-tabs vs stand-alone. *(2026-11-07: đăng ký registry; D-02 xử ở P4 — kết luận "sub-view của DAT-001/002")*
- ~~**DELETE** candidates: SYS/107~~ → ✅ **đã DELETE 2026-11-07** (M-02; không có dir/view/ALGO, feature-flag service = 0 hit runtime).
- ~~**UNKNOWN**: AUTH/001~~ → ✅ **đã REGISTER 2026-11-07** (M-03; context #18). Còn lại (→ P9): provision domain/entity, i18n prefix `AUTH_N`↔`AUTH001_N` (`UX-AUTH001-01`), view flat `views/auth/` → `views/auth/001/a` (`UX-AUTH001-02`).
