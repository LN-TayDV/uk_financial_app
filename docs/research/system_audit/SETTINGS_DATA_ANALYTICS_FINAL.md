# Settings → Data → Analytics Dependency (FINAL)

**Status: RESEARCH — READ-ONLY, NO CODE CHANGED.** Per the review directive's §11 template, for
every settings domain named in the directive's own list. Every link verified from source, not
assumed.

| Setting | Persistence | Consumers | Analytics affected | Reports affected | Alerts affected |
|---|---|---|---|---|---|
| WACC | `fixtures.py` overlay (non-durable) | **Intended**: `CFO001,003,004,006A`. **Actual**: none — all 4 use their own independent mock input instead | `#88` (real formula, fake input regardless of what `CFO101A` holds) | `CFO001A`'s CSV export inherits whatever the screen shows | none |
| CAPM (β) | Same overlay, part of `CFO101A` | Same as WACC (β feeds `#89/90` Hamada relevering) | `#89`/`#90` | same | none |
| Z-Score configuration | **No settings screen owns this** — `CFO002A`'s weights are inline constants, not read from any settings screen | N/A | Inline arithmetic, not `#256`/`#257` | `CFO002A`'s export | `CFO_ZSCORE_DISTRESS_ZONE` (fake, P0) |
| Covenant configuration | 3 independent copies (`CANONICAL_DOMAIN_MODEL_FINAL.md`) — `CFO102A` (overlay, real-shaped but unread), `InsightService._newCovenant()` (stub), `CFO002A`'s own hardcode | `CFO002A` reads none of the 3 | Inline ratio math | none confirmed | `CFO_COVENANT_HEADROOM_NARROW` (fake, P0) |
| Credit limits | `APAR101A` (no backend at all, `06_SETTINGS_CRUD_AUDIT.md`) | **Intended**: `APAR001A`. **Actual**: `APAR001A`'s `CREDIT_LIMITS` is a separate hardcoded constant | none (thresholding only, not a formula) | `APAR001A`'s export | `AR_CREDIT_LIMIT_NEAR_THRESHOLD` (fake, P0) |
| Liquidity thresholds | `DATA103A` (no backend) | **None** — zero consumer of any kind found anywhere (an `ORPHAN SETTING` in the strictest sense: not even a fake consumer exists) | none | none | none — the setting exists specifically to configure an alert that doesn't read it |
| System configuration (company info, tax rate, bank default, RBAC, period, locale — `SYS101-106A`) | In-memory (`SYS101-105A`) / overlay (`SYS106A`, one PUT-comment references a real endpoint that doesn't exist) | None found for any of the 6 | none | none | none |

## Cross-cutting finding: every "Analytics affected" cell above is either "inline arithmetic disconnected from any settings screen" or "a real formula fed by data that ignores the settings screen." **Zero settings domains in this table currently have a working Setting→Persistence→Consumer→Analytics→Output chain.**

This matches `CROSS_SCREEN_DEPENDENCY_MATRIX.md`'s finding exactly, now organized by settings
domain instead of by screen pair — same root cause (no settings screen's saved value, real or fake,
is actually read by its intended analytics consumer), independently re-confirmed by walking the
directive's own named list rather than the screen inventory.

## The one settings domain worth fixing first, and why

**WACC** — because (uniquely in this table) fixing its persistence (`FINAL_IMPLEMENTATION_ORDER.md`
Phase 1) is *sufficient* to make its downstream analytics genuinely real, with no Transaction
Capture blocker (`SYSTEM_DATA_BACKBONE_FINAL.md` §3, rank #2). Every other row in this table either
has zero real consumers (System configuration, Liquidity thresholds) or is blocked on Transaction
Capture regardless of settings work (Covenant, Credit limits) — fixing those settings screens'
persistence alone would not make their downstream analytics real, only their own CRUD honest.
