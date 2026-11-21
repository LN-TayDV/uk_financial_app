# P4 — Shared Component Integration Map

## 1. Identity
- **ID**: P4
- **Tên**: Shared Component Integration Map
- **Mục tiêu**: Ánh xạ prototype `Finora*` components sang shared library `Nts*` components trong `uk.vue`, và xác định impact khi promote. **Chỉ lập bản đồ + kiểm tra compatibility, KHÔNG refactor prototype.**
- **Trạng thái**: **TODO**

## 2. Business Rationale
Prototype dùng `Finora*` components (FinoraChart, FinoraMetrics, FinoraTable) độc lập với `uk.vue` `Nts*` library. Promotion yêu cầu mapping chính xác để không copy máy móc prototype vào production.

## 3. Dependencies
- **Tiên quyết**: P1 (Repository Discovery)
- **Có thể chạy song song**: P2, P3, P5, P6, P7 (sau P1)
- **Điều kiện mở khóa**: P1 = DONE ✓

## 4. Scope
- **Được phép sửa**: `../evidence/P04-shared-component-integration.md`, `STATUS.md` (chỉ evidence)
- **Loại trừ**: Không sửa prototype components, không sửa `uk.vue`, không sửa `uk.fn`

## 5. Sources of Truth
- `uk.vue/src/main/webapp/vue-ui/src/vue/components/registry.ts` — global registry (94 entries)
- `uk.vue/src/main/webapp/vue-ui/src/vue/components.ts` — named-export barrel
- `uk.vue/src/main/webapp/vue-ui/src/index.ts` — top-level barrel
- `uk.vue/src/main/webapp/vue-ui/src/vue/charts/NtsChart.vue` + `charts/chart-options.ts`
- `uk.vue/src/main/webapp/vue-ui/src/vue/grid/NtsGrid.vue` + `grid/NtsGridList.vue`
- `uk.vue/src/main/webapp/vue-ui/src/vue/tgrid/NtsTGrid.vue` (+ 14 sub-components)
- `uk.vue/src/main/webapp/vue-ui/src/vue/controls/forms/*.vue`
- `uk.vue/src/main/webapp/vue-ui/src/vue/controls/buttons/*.vue`
- `uk.vue/src/main/webapp/vue-ui/src/vue/controls/layout/*.vue`
- `uk.vue/src/main/webapp/vue-ui/src/vue/dialog/`, `feedback/`, `layout/`
- `uk.vue/src/main/webapp/vue-ui/src/vue/style/theme/_uk-app-tokens.scss` — token emitter
- `.claude/screens/prototype/src/components/ui/FinoraChart.vue` + các `Finora*` khác
- `.claude/screens/PROTOTYPE-LAW.md` §4 (đơn vị), §5 (chart)
- `README.md` §F — không sao chép prototype máy móc

## 6. Current State (from P04 evidence)
- **Prototype import verification**: No `uk.vue`/`nts.uk.vue.web` imports in prototype (only 2 comment matches in test file)
- **3 Finora components found**:
  1. `FinoraChart` → `NtsChart` (ADAPT: height default 320px vs 260px, emit name differs)
  2. `FinoraMetrics` → **NO_EQUIVALENT** (REWRITE needed)
  3. `FinoraTable` → `NtsGrid`/`NtsGridList`/`NtsTGrid` (ADAPT: significant API gap)
- **Token systems**: No overlap (prototype CSS vars vs uk.vue SCSS `--uk-app-*`/`--hr-*`/`--tg-*`)
- **Chart rule**: FinoraChart enforces 320px; NtsChart default 260px (needs alignment)
- **Impact**: FinoraMetrics used in ≥1 screen (ORD001a); FinoraChart ~25+ screens; FinoraTable in ORD001a

## 7. Execution Steps
1. Inventory all `Finora*` components in prototype (grep `Finora` in components/ui)
2. For each, find closest `Nts*` equivalent in uk.vue registry
3. Compare props, slots, emits, behavior
4. Classify compatibility: DIRECT / ADAPT / REWRITE / NO_EQUIVALENT
5. Verify prototype does NOT import uk.vue (grep)
6. Map token vocabulary: prototype CSS vars → uk.vue SCSS tokens
7. Verify chart rule: FinoraChart vs NtsChart min-height 320px, table‖chart pair
8. Document impact: screens using NO_EQUIVALENT components

## 8. Deliverables
- `../evidence/P04-shared-component-integration.md` with:
  - [C1] Full mapping table (component, file, Nts equivalent, prop/slot diff, compat)
  - [C2] Each row: prototype component, uk.vue equivalent, differences, compatibility
  - [C3] Grep verification: prototype does not import uk.vue
  - [C4] Token mapping table (prototype var → uk.vue token or NEEDS_NEW_TOKEN)
  - [C5] Chart rule verification (min-height 320px, pair table‖chart)
  - [C6] Impact list (screens affected by NO_EQUIVALENT)
- `STATUS.md` updated (P04 = DONE)

## 9. Acceptance Criteria
- [ ] C1: Mapping table complete for all Finora* components found
- [ ] C2: Each row has prototype component, Nts equivalent (or NO_EQUIVALENT), prop/slot diff, compat level
- [ ] C3: Grep output proves no uk.vue import in prototype
- [ ] C4: Token mapping table with status for each prototype CSS var
- [ ] C5: FinoraChart vs NtsChart min-height and pair rule verified
- [ ] C6: Impact list with screen IDs using NO_EQUIVALENT components
- [ ] C7: Evidence file created, STATUS.md updated

## 10. Tests
- No test commands (mapping only)

## 11. Evidence
- `../evidence/P04-shared-component-integration.md`

## 12. Exit Conditions
- **PASS**: All C1–C7 criteria met
- **FAIL**: Any criterion not met
- **BLOCKED**: If prototype imports uk.vue (unexpected) → STOP and report

## 13. Checkpoint
- Phase P4 = READY (depends only on P1 which is DONE)
- Can run in parallel with P5, P6, P7

## 14. Next Task
P9 (depends on P4 complete), P5, P6, P7 (independent)

## 15. Legacy Mapping
- P04-shared-component-integration.md (T12 Prompt Pack)
- FIN-005 (ECharts migration) → merged into P4 chart mapping
- FIN-006 (mock data centralize) → separate, not in P4