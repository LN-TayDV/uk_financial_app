# CORE-RULES — Executable UI Grammar Cards

> Authority: `FINAL-UI-CONSTITUTION.md` v2.  
> Classification: **UK-CORE** | **UK-PATTERN** | **PROJECT-RULE** | **EXCEPTION**.  
> Strength: STRONG (≥40 hits or multi-family MEDIUM+) · MEDIUM (≥15) · WEAK (do not universalize).  
> UK root: `…/nts.uk.com.web/src/main/webapp/view`

Each card: **RULE-ID · NAME · WHEN · MUST · MUST NOT · RATIONALE · UK EVIDENCE · APPLICABILITY · EXCEPTIONS**.

---

## UI-SHELL-001 — Page Action / Content Split

| | |
|--|--|
| **Class** | UK-CORE · STRONG |
| **WHEN** | Screen is a primary work page (not pure embed). |
| **MUST** | Separate **page actions** from **workspace** (UK `#functions-area` / Financial `#actions` vs contents). |
| **MUST NOT** | Mix unrelated field controls into the page action strip; bury Save only inside nested card footers while Export floats elsewhere without ownership. |
| **RATIONALE** | Stable action discovery across fleet. |
| **UK EVIDENCE** | `#functions-area` ~404 · `#contents-area` ~465 · `cmm/001/a` · `cas/001/a` · `cas/003/a`. |
| **APPLICABILITY** | All main Vue screens via `app-page-layout` `#actions`. |
| **EXCEPTIONS** | Dialog may use `#functions-area-bottom` (UK `cas/001/d`). |

---

## UI-LAYOUT-001 — Table/List–Detail Direct Relationship

| | |
|--|--|
| **Class** | UK-CORE · STRONG |
| **WHEN** | Selectable list/table + detail of the **selected** item on the same page. |
| **MUST** | Use direct `[SELECTION | DETAIL]` layout; selected row visual state; detail reflects selection. |
| **MUST NOT** | Introduce an additional **decorative outer card/container** wrapping both panes; orphan detail far from selection. |
| **RATIONALE** | Preserve selection→inspect relationship; structure ≠ container. |
| **UK EVIDENCE** | `fixed-flex-layout` ~66 · LEFT_RIGHT_MD 27 · MD_LIST_FORM 31 · `cmm/001/a` (left grid + right form, **card=0**) · `cas/001/a` (content-left/right, **card=0**) · focus sample **200/202** screens without `card` token. |
| **APPLICABILITY** | Master maintenance, role/category config, CF SET MD, any select↔edit. |
| **EXCEPTIONS** | Detail-as-page (Case A) · modal detail (Case E) — see TABLE-DETAIL-GRAMMAR. |

---

## UI-LAYOUT-002 — Structure Before Container

| | |
|--|--|
| **Class** | UK-CORE · STRONG |
| **WHEN** | Adding section wrappers, cards, panels, frames. |
| **MUST** | Justify container by **interaction** or **semantic frame already in UK** (e.g. `panel-frame` around a policy block). |
| **MUST NOT** | Use cards to “fix hierarchy”; nest outer+inner cards around table\|detail; invent card walls for dashboard feel. |
| **RATIONALE** | Containers heal bad IA; they do not create grammar. |
| **UK EVIDENCE** | Deep MD/table exemplars card=0; form `cas/003/a` uses `panel panel-frame` for **policy groups**, not around list\|detail. |
| **APPLICABILITY** | All Vue groups. |
| **EXCEPTIONS** | PROJECT may use shell chrome; not decorative content cards. |

---

## UI-ACT-001 — Action Ownership

| | |
|--|--|
| **Class** | UK-CORE · STRONG |
| **WHEN** | Any button / link-button is placed. |
| **MUST** | Classify scope: **GLOBAL** (page strip) · **SELECTION** (near list/table) · **DETAIL** (near detail) · **FIELD** (near field). Place by ownership. |
| **MUST NOT** | Scatter buttons; put actions at bottom only to balance layout; float actions; overload toolbar with utility/nav competing with primary. |
| **RATIONALE** | Users act on objects they see in context. |
| **UK EVIDENCE** | `proceed` ~373 · functions-area pattern · `cas/001/a` Save/print in functions; category-local button in detail · `cmm/001/a` register in functions · dialog bottom actions `cas/001/d`. |
| **APPLICABILITY** | All screens. |
| **EXCEPTIONS** | Hub large mode buttons are GLOBAL navigation choices (UI-HUB-001). |

---

## UI-ACT-002 — Primary / Destructive Hierarchy

| | |
|--|--|
| **Class** | UK-CORE · STRONG |
| **WHEN** | ≥2 page actions exist. |
| **MUST** | One clear primary (`proceed` / `variant="primary"`); destructive separated (`danger`) and enable-gated. |
| **MUST NOT** | ≥3 equal-weight primaries; Delete adjacent to Save with same visual weight. |
| **RATIONALE** | Prevent irreversible mistakes; UK proceed/danger convention. |
| **UK EVIDENCE** | `proceed` ~373 · danger usage in CAS/CPS · `cmf/001/a` danger reset isolated with warning label. |
| **APPLICABILITY** | All. |
| **EXCEPTIONS** | None for equal triple-primary. |

---

## UI-ACT-003 — Function Area Button & Link Placement

| | |
|--|--|
| **Class** | UK-CORE / PROJECT · STRONG |
| **WHEN** | Page-level function buttons/links exist. |
| **MUST** | One Function Area row: **main cluster** (Primary→Secondary→Danger) with consistent gap; **supporting links immediately after** main (settings / explain / export / sibling Main). Use `.fn-actions` / `__main` / `__support` — one readable band. |
| **MUST NOT** | Scatter function buttons in content; wedge supporting links between main buttons; orphan support via `margin-left: auto` to chrome edge while body is narrower; footer “Nhóm:” sibling-nav under primary table; judge UI by “pretty” or “enough components”. |
| **RATIONALE** | UK `#functions-area` is a single action band; support sits with the cluster, not across empty viewport. Sibling screens live in top nav / one support link — not scroll-to-footer. |
| **UK EVIDENCE** | `#functions-area` ~404 · `cas/001/a` proceed cluster + goout float-right · gap between buttons in functions-area layout. |
| **APPLICABILITY** | All Financial Vue pages using `#actions` → `#functions-area`. |
| **EXCEPTIONS** | Dialog footer actions stay in dialog action area (UI-MOD-001). |

---

## UI-SRCH-001 — Search/Filter Bound to Result

| | |
|--|--|
| **Class** | UK-CORE · STRONG |
| **WHEN** | Search or filter narrows a collection. |
| **MUST** | Place search/filter in the **same unit** as the list/table it controls (typically master pane). |
| **MUST NOT** | Put filter on a disconnected page axis far from results; invent a second toolbar only for filters. |
| **RATIONALE** | Filter owns its result set. |
| **UK EVIDENCE** | `ntsSearchBox` ~78 · `cmm/001/a` search above gridCompany · `cas/001/a` search above category grid. |
| **APPLICABILITY** | List/MD/Search archetypes. |
| **EXCEPTIONS** | Global company/context chrome outside page (UK CCG embeds) — not page filter. |

---

## UI-MD-001 — Selection Width Subordinate

| | |
|--|--|
| **Class** | UK-CORE · STRONG |
| **WHEN** | Persistent master–detail; detail is the edit/inspect workspace. |
| **MUST** | Selection pane narrower / fixed-ish; detail flexible primary. |
| **MUST NOT** | Give selection ≥ detail when detail is the work; inflate empty detail with KPIs. |
| **RATIONALE** | Collection selects; detail works. |
| **UK EVIDENCE** | `fixed-flex-layout-left/right` · `cmm/001/a` left list · `cas/001/a` left ~220–270px panels. |
| **APPLICABILITY** | MD Case C. |
| **EXCEPTIONS** | Rare full-width table with short detail below (Case D). |

---

## UI-TAB-001 — Tabs Are Facets of Current Entity

| | |
|--|--|
| **Class** | UK-CORE · MEDIUM |
| **WHEN** | Using tabs. |
| **MUST** | Tabs group attributes/facets of the **currently selected** entity. |
| **MUST NOT** | Use tabs as per-entity navigation (one tab = one company/account). |
| **RATIONALE** | UK tab panels sit inside detail of selection. |
| **UK EVIDENCE** | `ntsTabPanel` ~20 · `cmm/001/a` vertical tabs inside right detail. |
| **APPLICABILITY** | MD detail, large forms. |
| **EXCEPTIONS** | Wizard steps ≠ tabs (separate archetype). |

---

## UI-FORM-001 — Label–Field Alignment

| | |
|--|--|
| **Class** | UK-CORE · STRONG |
| **WHEN** | Editable attributes. |
| **MUST** | Consistent label ‖ field column; group related fields by meaning. |
| **MUST NOT** | Zigzag unrelated origins; turn table into free-form dashboard of inputs. |
| **RATIONALE** | Scanability; UK form density. |
| **UK EVIDENCE** | `ntsFormLabel` ~282 · `cmm/001/a` th-col1/th-col2 · `cas/003/a` component-area rows. |
| **APPLICABILITY** | Form / MD detail. |
| **EXCEPTIONS** | Compact checkbox lines OK when UK-like. |

---

## UI-TBL-001 — Table Answers Selection/Comparison

| | |
|--|--|
| **Class** | UK-CORE · STRONG |
| **WHEN** | Presenting a table. |
| **MUST** | Answer: what is selected/compared? which columns are primary? where does detail open? |
| **MUST NOT** | Dump every field as columns; make table a dashboard; make table a form of all attributes. |
| **RATIONALE** | Table = compare/select tool. |
| **UK EVIDENCE** | `ntsGridList` ~141 · `igGrid` ~83 · MD left grids show identity columns; detail holds attributes. |
| **APPLICABILITY** | Table archetypes. |
| **EXCEPTIONS** | Report matrices (multi-year B03-like) may be wide — still one job. |

---

## UI-CHART-001 — Chart Requires Named Question

| | |
|--|--|
| **Class** | UK-PATTERN → PROJECT default **omit** · STRONG negative |
| **WHEN** | Considering a chart. |
| **MUST** | Name the business question; place as SECONDARY / progressive unless chart **is** the job. |
| **MUST NOT** | Default chart beside every table; chart as decoration; equal split chart‖table without PRIMARY declaration. |
| **RATIONALE** | UK almost never charts in `view/` (~16 string hits / 561). |
| **UK EVIDENCE** | Coverage chart/highcharts counts; FINANCIAL Vue may chart when CFO task requires — still declare PRIMARY. |
| **APPLICABILITY** | All; Financial may elevate when task is trend analysis. |
| **EXCEPTIONS** | Explicit analysis screens with chart as PRIMARY. |

---

## UI-MOD-001 — Dialog = Sub-task

| | |
|--|--|
| **Class** | UK-CORE · STRONG |
| **WHEN** | Modal/dialog. |
| **MUST** | Preserve parent context; use for picker / confirm / rare create; actions in dialog action area. |
| **MUST NOT** | Move primary page workflow entirely into stacked modals; decorative modal chrome. |
| **RATIONALE** | UK `dialogSize` ~269 · dialog template + bottom functions. |
| **UK EVIDENCE** | DIALOG + DIALOG_FORM ~189 · `cas/001/d` · `assy/*`. |
| **APPLICABILITY** | All. |
| **EXCEPTIONS** | Full-page wizard for multi-step import (WIZARD archetype). |

---

## UI-HUB-001 — Hub ≠ Metric Dashboard

| | |
|--|--|
| **Class** | UK-PATTERN · MEDIUM (count WEAK, meaning STRONG) |
| **WHEN** | Screen chooses exclusive workflow modes. |
| **MUST** | Large task buttons → navigate to mode screens. |
| **MUST NOT** | Replace hub with KPI/metric card walls. |
| **RATIONALE** | UK hubs are task launchers. |
| **UK EVIDENCE** | HUB_TASK 2 · `cmf/001/a` x-large import/setting buttons. |
| **APPLICABILITY** | Entry hubs only. |
| **EXCEPTIONS** | None for “dashboard of 12 metrics” as hub. |

---

## UI-MSG-001 — Message Does Not Steal Hierarchy

| | |
|--|--|
| **Class** | PROJECT-RULE (align to UK compact feedback) · MEDIUM |
| **WHEN** | Warning / error / info / sync status. |
| **MUST** | Classify message type; keep compact; icon + text + dismiss on one baseline; bind to owning region. |
| **MUST NOT** | Giant warning blocks as hero; misaligned icon/close; flatten metrics+warning+export in one strip. |
| **RATIONALE** | Feedback ≠ content. |
| **UK EVIDENCE** | Compact reset-warning-label under danger in `cmf/001/a`; validation via editors — not hero banners. |
| **APPLICABILITY** | All Vue (use existing alert/banner components). |
| **EXCEPTIONS** | Blocking system errors may center — still not KPI wallpaper. |

---

## UI-MSG-002 — Warning CSS Isolation (Shared Component)

| | |
|--|--|
| **Class** | PROJECT-RULE · STRONG |
| **WHEN** | Any use of `ui-notification` / Warning / Alert strip. |
| **MUST** | Treat Warning as a **shared component** with self-contained flex grammar (icon \| message \| close); own padding/height; message wraps in its region; close stays on the strip. Trace cascade overrides to the selector — fix foundation, not one screen. |
| **MUST NOT** | Let page/global CSS override Warning `display`/`position`/`flex`/`line-height`/`height`/`overflow`/…; reuse `#operation-info` on in-page instances; paper over with casual `!important`; hard-code height that clips content. |
| **RATIONALE** | Legacy absolute `#operation-info` layout is master chrome only. Page overrides break every screen that embeds the component. **Shared Component > Page CSS.** |
| **UK / IMPL EVIDENCE** | `NtsNotification.vue` scoped strip · mixin `ui-notification-strip-layout` · master via `UiMasterNotification` + `div#master-wrapper > #operation-info`. Grammar: `MESSAGE-GRAMMAR.md`. |
| **APPLICABILITY** | All Vue screens + demo hosts. |
| **EXCEPTIONS** | Intentional **named variants** in component grammar only — never ad-hoc page CSS. |

---

## UI-EMPTY-001 — Empty Is Compact

| | |
|--|--|
| **Class** | UK-PATTERN · MEDIUM |
| **WHEN** | No selection or no rows. |
| **MUST** | Compact empty copy in the owning pane. |
| **MUST NOT** | Fill empty detail with unrelated charts/KPIs “so it looks full”. |
| **RATIONALE** | Empty is a state, not a second product. |
| **UK EVIDENCE** | MD screens leave detail bound to selection; no empty-state dashboards in exemplars. |
| **APPLICABILITY** | MD / table. |
| **EXCEPTIONS** | First-run onboarding hubs (rare). |

---

## UI-NAV-001 — Journey Is Utility, Not Primary Action

| | |
|--|--|
| **Class** | PROJECT-RULE · MEDIUM |
| **WHEN** | Cross-links within a Functional Group. |
| **MUST** | Place as utility journey/nav (non-competing); keep `#actions` for mutations of **this** screen. |
| **MUST NOT** | Pack group navigation into the primary action strip equal to Save/Run. |
| **RATIONALE** | UK uses goback/goout at edge of functions-area — navigation ≠ proceed. |
| **UK EVIDENCE** | `cas/001/a` goback/goout · `cas/003/a` goback beside proceed. |
| **APPLICABILITY** | Financial groups (`cf-group-journey` pattern). |
| **EXCEPTIONS** | Single goback as only nav in functions-area OK. |

---

## UI-IA-001 — Flattened Information Ban

| | |
|--|--|
| **Class** | UK-CORE (principle) · STRONG |
| **WHEN** | Composing first viewport / detail body. |
| **MUST** | Separate PRIMARY / SECONDARY / SUPPORTING / STATUS / ACTION. |
| **MUST NOT** | Flat stack: Warning + Metric×N + Message + Export + Description + Transactions in one equal region. |
| **RATIONALE** | UK densifies by role, not by dumping available fields. |
| **UK EVIDENCE** | `cas/001/a` identity line → category config → rights grid; not metric strip. |
| **APPLICABILITY** | All. |
| **EXCEPTIONS** | None. |

---

## UI-IA-002 — Semantic Role Classification

| | |
|--|--|
| **Class** | PROJECT-RULE (global IA) · STRONG |
| **WHEN** | Any component is placed on a screen. |
| **MUST** | Assign exactly one role: INFORMATION · INPUT · SETTING · ACTION · RESULT · DETAIL · NAVIGATION. Place by role regions per `SEMANTIC-REGION-GRAMMAR.md`. |
| **MUST NOT** | Co-locate different roles on one flat plane because leftover row space remains; invent cards to fake grouping. |
| **RATIONALE** | Users must distinguish what to read vs enter vs configure vs act vs see as result. |
| **UK EVIDENCE** | functions-area (ACTION) vs contents (RESULT/FORM) · search⊏list (INPUT+RESULT unit) · detail forms separate from list. |
| **APPLICABILITY** | All `/fn-ui` screens. |
| **EXCEPTIONS** | Compact status chip inside CONTROL row when clearly STATUS, not competing with RESULT. |

---

## UI-FLOW-001 — Reading Order Before Placement

| | |
|--|--|
| **Class** | PROJECT-RULE · STRONG |
| **WHEN** | Designing or refactoring a screen. |
| **MUST** | Design order: USER TASK → INFORMATION HIERARCHY → LAYOUT → SEMANTIC REGION → COMPONENT → CSS. Pass 3-second purpose test. |
| **MUST NOT** | Design COMPONENT → collage → container → spacing → screen; force eye path hunt (up/down/left/right for action). |
| **RATIONALE** | Collage UI is the failure mode shown when Grammar is skipped. |
| **UK EVIDENCE** | Stable shell rhythm: actions → contents work → local detail. |
| **APPLICABILITY** | All. |
| **EXCEPTIONS** | None. |

---

## UI-TBL-002 — Column Width From Content (No Equal Split)

| | |
|--|--|
| **Class** | UK-CORE / PROJECT · STRONG |
| **WHEN** | Any data table/grid. |
| **MUST** | Size columns by data type, typical value length, header, importance. Short→narrow, long→wide. Give leftover width only to columns that need it. |
| **MUST NOT** | Equal % / equal flex distribution (`25%×4`, 3-way even split) for vanity full-width. |
| **RATIONALE** | Equal columns destroy scannability; months/codes must not share space with long labels/amounts. |
| **UK EVIDENCE** | Grid column defs with explicit widths (e.g. code narrow, name wider) in CAS/CMM masters. |
| **APPLICABILITY** | All tables (Financial Vue + future groups). |
| **EXCEPTIONS** | True matrix/report where equal year columns are the semantic (e.g. B03 year matrix — years comparable). |

---

## UI-TBL-003 — Column Alignment By Data Type

| | |
|--|--|
| **Class** | UK-CORE / PROJECT · STRONG |
| **WHEN** | Table columns of mixed types. |
| **MUST** | TEXT left · NUMBER/AMOUNT numeric-right · CODE compact · STATUS compact. |
| **MUST NOT** | One alignment for all columns by component default. |
| **RATIONALE** | Financial scan depends on numeric columns lining up. |
| **UK EVIDENCE** | Amount columns right-biased in operational grids. |
| **APPLICABILITY** | All tables. |
| **EXCEPTIONS** | None for amounts. |

---

## Rule strength / anti-proliferation

- Prefer **extend Applicability** of an existing card over a new ID.  
- WEAK UK counts → Observation in grammar file, not CORE.  
- Lint: … · **UI-ACT-003↔LAYOUT-019**.

## Reverse-test summary

See `SPA-VIOLATION-AUDIT.md`. Highest systemic fail: **decorative `-a-card` walls** (CFO), violating UI-LAYOUT-002 / LAYOUT-013. Equal-column tables = LAYOUT-016.
