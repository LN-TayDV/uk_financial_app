---

## 6. Session S3 — ACC (8 màn) — kế hoạch & sự thật đã khảo sát

S2 DAT đã ✅ 14/14. Phase kế: **S3 ACC** (`acc/001/a`, `002/a`, `002/b`, `002/c`,
`003/a`, `005/a`, `101/a`, `102/a` — tổng 8 màn, lớn nhất trong 17 phase).

### 6.1 Sự thật đã xác minh cho ACC/001

| Hạng mục | Giá trị |
|---|---|
| SPEC | 811 dòng — đầy đủ (không phải placeholder như DAT/200–202) |
| Pattern | SDL-A / T1 + **FB-07 Financial Statement** (KPI strip + filter bar + statement table + 2 chart) |
| Zone | Z-CMD `[NAV Trang chủ][PRI Xuất Excel][SEC Làm mới]` · Z-SUB 4 KPI · Z-AUX filter bar · Z-WORK tabs `{Danh sách\|Phân bổ\|Xu hướng}` |
| State (§9) | `INITIAL, LOADING, LOADED, EMPTY, BREACH, PARTIAL_LOAD, ERROR, EXPORTING` |
| Field (§5) | 48 field — 4 KPI, 4 tab/filter chính, 8 cột bảng, pagination, 2 chart + 3 control chart |
| Action (§6) | 18 action — nav/export/refresh, prev/next period, tabSwitch, filter apply/clear/chip, rowSelect (→ ACC-002B modal), rowEdit (→ ACC-004), paginate, pageSize, chart click/viewMode, trend zoom/reset |
| Endpoint (§7.5) | `GET /api/cashflow/statement`, `GET /api/cashflow/movement/{id}`, `POST /api/cashflow/export`, `PUT /api/cashflow/movement/{id}/category` — **chưa tồn tại** trong `cashflow_router` (`uk.fn/fn.ctx` chỉ có bank-links, fx-policy, baselines/min-cash, scenarios, positions) → **mock + GAP-ACC001-01** |
| Chart | `nts-chart` (global `NtsChart`): prop `option: Record<string, unknown>` (ECharts option), `height`, `loading`, `deferUntilVisible` → **option do VM sinh ra dạng computed**, test được bằng assert trên object, không cần DOM |
| i18n §13 | ~40 key `ACC001_N` → đổi sang `ACC001A_N` |

**Quyết định port (theo tiền lệ DAT/200–202):** SPEC là SoT; prototype
`acc/001/a/acc001.vm.ts` (26 KB) + `index.vue` (23 KB) + CSS (16 KB) là bản
tham khảo bố cục, **không** bê nguyên state machine. Cần đọc prototype để lấy
mock data thật (danh mục, kỳ, giao dịch mẫu) rồi map sang DTO §7.2/§7.3.

### 6.2 Thứ tự chạy S3 (8 màn, mỗi màn 1 lượt verify)

1. `acc/001/a` — màn lớn nhất; làm trước để chốt pattern FB-07 (KPI strip, filter
   bar, tabs, `nts-chart` option, pagination, modal drill-down).
2. `acc/002/a`, `002/b`, `002/c` — cùng module 002, dùng lại pattern 001
   (danh sách / form / chi tiết — kiểm tra SPEC từng màn trước khi port).
3. `acc/003/a` — export modal (SPEC §7.5 `POST /api/cashflow/export`).
4. `acc/005/a`, `101/a`, `102/a` — chốt phase.

### 6.3 Việc phải làm cho mỗi màn ACC

1. Đọc `SPEC.md` (§4 zone, §5 field, §6 action, §7 DTO, §9 state) + prototype 4 file.
2. Đổi key bundle `ACCxxx_N` → `ACCxxxA_N` (dùng `.claude/work/tools/rename_i18n_keys.py`,
   rồi `sync_prototype_i18n_keys.py`, `fix_view_encoding.py`).
3. Viết `{acc}{num}.{var}.vm.ts` (state machine §9, BR local, mock + `GAP-ACCxxx-01`),
   `index.vue` (chỉ `getModel` + markup, mọi nhãn qua `i18n('KEY')`),
   `.style.css`, `.vm.test.ts`.
4. Verify: `uk.cjs sync --force` → `check_vm_bindings.py` → `vue-tsc fn.json` →
   `run-view-vm-tests.cjs` → `audit_i18n_keys.py` → `fix_view_encoding.py` →
   `gen-i18n-bundles.cjs --dry`.

### 6.4 Lỗi đã gặp, đừng lặp lại

- `{{ 'ACC001A_14' }}` **in key ra UI** → phải `{{ i18n('ACC001A_14') }}`.
- `vm.someComputed` trong test là `ComputedRef` → phải `.value`; nhưng field
  thường (không `computed`) thì **không** có `.value` (`vm.exportResult`).
- `formatDateTime` test phải dùng local time, không dùng `'...Z'`.
- Mock delay ≤ 120 ms, `flush` ≤ 220 ms: 70 test × 300 ms vượt `timeout: 30_000`
  của runner → file bị kill và **mất phần in chi tiết lỗi**.
- Không dùng component `nts-tab-panel`/`nts-tab-rounded` cho tab strip vì
  `NtsTabRounded` render `tab.title` **thô** (không resolve i18n) → tự dựng
  `<button role="tab" aria-selected>`.
- `check_prototype_parse.cjs` phải chạy bằng `node`, không phải `python`
  (`SyntaxError: invalid syntax` là do gọi sai interpreter).