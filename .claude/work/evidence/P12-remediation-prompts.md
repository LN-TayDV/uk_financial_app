# P12 — Remediation Prompts

**Tên:** P12-remediation-prompts.md  
**Mục tiêu:** Các prompt sửa lỗi cho findings chưa xử lý tại P12 (không tự sửa code, chỉ viết prompt).  
**Định dạng:** objective · input · dependency · output · acceptance · verification · status  

---

## Prompt 1 — Khắc phục 13 BE pytest failures (pre-existing)

**objective:** Sửa 13 test thất bại trong `uk.core/tests/` (test_account, test_cashflow_statement, test_health::test_openapi_available, test_arc_task, test_cbm_runtime_api, test_ffr_valuation_dom, test_navigation_tree, test_uk_screen_audit) để `python -m pytest` exit 0.

**input:** 
- `uk.core/tests/test_account.py` — 404 trên `/webapi/ctx/ffr/cashflow/accounts/ACC001` và `/transactions`
- `uk.core/tests/test_cashflow_statement.py` — 404 trên `/webapi/ctx/ffr/cashflow/statement`
- `uk.core/tests/test_health.py` — openapi title key path (`general-info.title` vs `info.title`)
- `uk.core/tests/test_arc_task.py` — `FUNC001A` missing from ProgramsManager rows
- `uk.core/tests/test_cbm_runtime_api.py` — `pilot.bundle.json`, `assumptions.bundle.json` not found
- `uk.core/tests/test_ffr_valuation_dom.py` — `WACCModel.waccValue()` attribute missing
- `uk.core/tests/test_navigation_tree.py` — orphan programs (registered screens with no nav entry)
- `uk.core/tests/test_uk_screen_audit.py` — `audit_uk_screens.py --json` exit 1

**dependency:** P11 đã xác nhận đây là pre-existing failures (không phải regression từ P10 changeset). `uk.core` unmodified bởi P10/P11.

**output:** 13 test chuyển từ FAIL → PASS; `python -m pytest` exit 0.

**acceptance:** Tất cả 316+13 = 329 test PASS; exit code 0.

**verification:** Chạy lại `cd uk.core && python -m pytest` → exit 0.

**status:** TODO (pre-existing, không chặn P12 release)

---

## Prompt 2 — Khắc phục 22 FE build/test failures (pre-existing)

**objective:** Sửa 22 test thất bại trong `uk.vue/src/main/webapp/build/test/` (routing SSOT, view-import-paths, generate-screen-dev-loaders, test-coverage-manifest, startup-manifest, modules, routing-modules, demo-urls) để `npm run uk -- test` exit 0.

**input:** 
- `build/test/demo-urls.test.cjs` — `fn/home/001` không trong ProgramsManager
- `build/test/discover-screen-modules.test.cjs` — `ffr/001` không phải screen module; `resolveWebAppIdForModule` trả 'fn' thay 'com'
- `build/test/generate-screen-dev-loaders.test.cjs` — pattern `@view/ffr/001/b/ffr001.b.vm.ts` không khớp
- `build/test/test-coverage-manifest.test.cjs` — missing test for `resource/i18n-resource.ts`
- `build/test/view-import-paths.test.cjs` — `demo/001/a` không trong paths; `@view` import resolve lỗi
- `build/test/routing-modules.test.cjs` — `ffr/001` không phải screen module; `FUNC001A` unknown programId
- `build/test/modules.test.cjs` — `demo/001` không trong dev stack
- `build/test/startup-manifest.test.cjs` — default dev stack modules không match routing SSOT

**dependency:** P11 đã xác nhận đây là pre-existing failures (không phải regression từ P10 changeset). `uk.vue/src/main/webapp/build/test/` unmodified bởi P10/P11.

**output:** 22 test chuyển từ FAIL → PASS; `npm run uk -- test` exit 0.

**acceptance:** 117 test, 0 fail; exit code 0.

**verification:** Chạy lại `npm run uk -- test` → exit 0.

**status:** TODO (pre-existing, không chặn P12 release)

---

## Prompt 3 — Khắc phục verify-ports missing properties files (pre-existing)

**objective:** Tạo các file `application-local.properties`, `application-dev.properties`, `application-prod.properties` thiếu để `npm run uk -- check` → `[verify-ports] OK`.

**input:** 
- `npm run uk -- check` report: `[verify-ports] FAILED` — missing `application-local.properties`, `application-dev.properties`, `application-prod.properties`
- Các file properties nên nằm ở thư mục config của `uk.fn` hoặc `uk.core`

**dependency:** P11 đã xác nhận đây là pre-existing failure (không phải regression từ P10 changeset).

**output:** 3 file properties được tạo; `npm run uk -- check` → `[verify-ports] OK`; exit 0.

**acceptance:** `npm run uk -- check` exit 0.

**verification:** Chạy lại `npm run uk -- check` → exit 0.

**status:** TODO (pre-existing, không chặn P12 release)

---

## Prompt 4 — Tạo Q9 review record cho ACC001 và ACC002

**objective:** Tạo review record tại `.claude/screens/SCREEN_MASTER/review/screens/ACC001.md` và `.claude/screens/SCREEN_MASTER/review/screens/ACC002.md` để Q9 = PASS, cho phép promote ACC001/ACC002.

**input:** 
- P12 §4: ACC001/ACC002 là "promotion-ready candidates" per P9 (§4.8 added 2026-11-24) nhưng CHỪA review record → Q9 FAIL
- Review record template: 4 template (`SCREEN_MASTER/review/TEMPLATES/`) + §36E verdict
- 9 điều kiện Q9: checklist §1-§8 có verdict + evidence; ma trận component (không còn `NO`); §4.8 không rỗng; §5 critique có nội dung; 0 finding CRITICAL/HIGH mở trong `UX_UI_ISSUE_REGISTER.md`; 5 trạng thái nghiệm thu đã đánh dấu

**dependency:** P9 đã xác nhận ACC001 (11/11 tests, 64/64 i18n, §4.8) và ACC002 (6/6 tests, 35/35 i18n, §4.8) đạt technische criteria. Chỉ thiếu Q9 review record.

**output:** 2 file review record được tạo, mỗi file đủ 4 template + §36E verdict, Q9 = PASS.

**acceptance:** Q9 = PASS cho ACC001 và ACC002; có thể promote thêm 2 màn này.

**verification:** Kiểm tra file review record tồn tại, không rỗng, đủ 9 điều kiện Q9.

**status:** TODO (Q9 gate, chặn promote ACC001/ACC002 nhưng không chặn release của 3 màn đã promote)
