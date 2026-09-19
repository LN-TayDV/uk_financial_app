# 18 — Navigation Audit

**Status: RESEARCH — NO CODE CHANGED.** Source: the screen-inventory research agent, 2026-09-02
(`[SCREEN-AGENT]`), full detail in `03_SCREEN_REGISTRY.md`. This document states the navigation-
specific conclusions standalone, per the directive's file list.

## Result: zero orphan screens, zero dead nav entries (a real, measured improvement)

`programs.json`'s 61 `programId`s and `navigation_tree_builder.py`'s `_PROGRAMS` dict's 61 keys are
an exact 1:1 match. Every `_PROGRAMS` key is used inside `_GROUPS` (the actual menu tree) — none is
merely labeled but unreachable. This is a genuine change from `PRODUCT_FLEET_INVENTORY.md`'s
2026-09-01 baseline (12 true orphans + a `CFO003A`/`CFO004A` dead-end pair, all navigation-graph
findings, distinct from data-reality findings) — the CBM/FUNC002A/SBIZ nav-wiring work and the
CFO007/008 TODO-uncomment fix, both done earlier this session, are independently re-confirmed fresh
here rather than assumed to still hold.

## Two minor, non-blocking findings

1. **`fetch-navigation-tree.ts`'s `GROUP_ORDER` is a sort-order list, not a filter/whitelist** —
   contrary to how it reads at first glance. `normalizeNavigationTree`'s `orderIndex()` assigns any
   group title absent from `GROUP_ORDER` a fallback index of `GROUP_ORDER.length + 1` and sorts by
   it; it never removes a group. Consequence: the "Dev" group (holding `DEMO001A`) is absent from
   `GROUP_ORDER` and simply renders last, not hidden — `DEMO001A` remains reachable via the header
   menu. This is a latent risk (a future group added to `_GROUPS` without a matching `GROUP_ORDER`
   entry won't be silently dropped, just mis-ordered) rather than a current bug.
2. **`GROUP_ORDER` contains one dead entry**: `'Rủi ro Đầu tư Quốc gia (thăm dò)'` — no group with
   that title is ever produced by `navigation_tree_builder.py`'s `_GROUPS`. Inert code, not a
   functional bug (an order-list entry with nothing to match against is simply never used).

## Unregistered screens — correctly excluded, not orphaned

14 `demo/001/{b..o}` sub-screens and 4 `data/00{2,3,4,6}/b` `ScreenModal` dialog stubs have no
`programId` and are absent from `_PROGRAMS`/`_GROUPS` by design — reached only via internal
`navigateToScreenId` calls from their parent screen, not the header menu. This is the correct,
intentional pattern (confirmed in `03`), not a navigation gap.

## What remains unverified

Whether every `navigateToScreenId(...)` call site across the ~60 real screens resolves to a real,
live target (the 2026-09-01 fleet pass did this via grep for 47 non-SBIZ/CBM screens and found no
broken targets, only some commented-out TODO calls which have since been fixed) has not been
re-confirmed fresh for CBM/SBIZ/HOME this session beyond the specific edges this session itself
added and live-verified (SBIZ002A→003A→004A chain, HOME's notification-feed click-throughs). Treat
as **PENDING** a full fresh re-grep if a future pass needs certainty beyond what this session
already spot-checked live.
