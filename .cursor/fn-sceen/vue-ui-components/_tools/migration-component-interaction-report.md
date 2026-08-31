# Migration — Component Interaction Behavior (file 12)

**SoT:** [12-component-interaction-behavior.md](../12-component-interaction-behavior.md)  
**Rule:** `.cursor/rules/fn-component-interaction.mdc` · `Skill(fn-component-interaction)`  
**Ngày:** 2026-08-01

## Gate (mọi PR đụng view/**)

Agent **bắt buộc** đọc 12 + checklist §3 trước khi sửa màn. Được chỉnh SoT 12 (CHANGELOG) nếu APG/uk.vue lệch — không vá keyboard trong `view/`.

## Wave áp dụng

| Wave | Phạm vi | Trạng thái |
|------|---------|------------|
| **G2-IX-docs** | Seal 12 + mdc + skill + wire README/skills | **DONE 2026-08-01** |
| **G2-IX-DATA** | Verify DATA 001–103 vs §3 (tag/nav/dialog) | **DONE verify** — đạt layout SoT; keyboard Tabs/Grid = vue-ui (ADR-FE-08) |
| **G2-IX-vue-ui** | `NtsTabPanel` roving · `NtsGridList` ↑↓ replace | **DONE 2026-08-01** — ADR-FE-08 sealed |
| **G2-IX-fleet** | CFO/CF/APAR/HOME/GOV checklist khi đại tu từng lot | Theo ticket đại tu — không lan |

## Verify DATA (2026-08-01)

| Check §3 | DATA |
|----------|------|
| `nts-link-button` / `#actions` `nts-button` | OK (G2-UX) |
| Tabs = `nts-tab-panel` | OK (002 vertical; 001/003… horizontal) |
| Master = list / GridList replace | OK — 001 = `app-master-detail__list-btn` (native button); 101/102 = GridList |
| Chi tiết ≥5 cột = TGrid | OK (G2-GRID) |
| Không click-only div navigate | OK |
| Không `@keydown` homemade trong view | OK |
| `uk-app-page--fill` | OK (trừ 103 form hẹp) |
| Tabs/Grid APG keyboard trong vue-ui | **DONE** — `NtsTabPanel`/`NtsGridList` · ADR-FE-08 sealed |

## Cách đại tu màn khác

1. Mở ticket lot (vd Lot A HOME/CFO).  
2. Agent: `Skill(fn-component-interaction)` + checklist §3.  
3. Diff chỉ màn lot — gap control mới → ADR / sửa vue-ui, không fork.  
4. Cập nhật AGENT màn + dòng nhật ký.
