# ADR — Blocked / new-logic nodes (SEAL NỢ có chủ đích)

> AUTO CONTINUE · Best-First recursive. Node blocked/new-logic → SEAL NỢ + 1 dòng ADR (không GATE).
> Mở lại khi điều kiện thoả. Nguồn quy tắc: `.claude/skills/rules/01-constitution/05_best-first-recursive/SKILL.md` §1.9.

| ID | Node | Màn | Loại | Lý do blocked | Điều kiện mở lại |
|----|------|-----|------|---------------|------------------|
| ADR-01 | CCC `#97` | HOME · APAR strip | blocked | Thiếu DIO (hàng tồn kho) toàn hệ → CCC = N/A, không bịa | Có nguồn tồn kho (DIO `#98`) trên DATA/BCTC |
| ADR-02 | AP 7 ngày `#19` (chính xác) | HOME KPI · APAR | **partial DONE G1** | Insight `openItemsAp` Σ cửa sổ 7N (=18 tỷ APAR-02); fallback 35% CURRENT nếu thiếu lines | SET-CF ngân sách chi tuần (tone §8.2) |
| ADR-03 | Plan vs Actual (G6) | HOME beat 5 | new-logic | Teaser grid trên tab priority — chưa Plan module | Bootstrap màn Plan/Budget |
| ADR-04 | G0 transmission (macro) | HOME beat 4 · R? | new-logic | Chưa bootstrap module macro/SIIF → teaser tĩnh | Bootstrap SIIF/macro |
| ADR-05 | R4 công nợ số thật | HOME priorities/radar | blocked→partial | APAR-01 đã bootstrap; số quá hạn nay lấy từ Insight open-items khi BE chạy | — (đã wire, còn phụ thuộc BE live) |
| ADR-06 | #88 WACC (SET-CFO-01) | CFO-01/03 | new-logic (P1) | Chưa có màn SET-CFO nhập Rf/ERP/β/Rd/Tc → WACC hard-code canonical 11,15% | Bootstrap SET-CFO-01 |
| ADR-07 | #62–67 NPV / CFO-03 · #456–495 APV / CFO-04 | màn mới | new-logic (P1) | Màn chưa tồn tại — ngoài P0 slice | Ticket bootstrap CFO-03/04 |
| ADR-08 | Chạy test/typecheck toàn FE | toolchain | env | ~~thiếu node_modules~~ → **UNLOCKED 2026-07-31** (`npm i` + bundled-node OK · `uk test --view-vm` 7/7 PASS) | — |
| ADR-09 | Gradle wrapper | toolchain | env | ~~file dangvantay / HTTPS PKIX~~ → local `gradle/wrapper/gradle-9.5.1-bin.zip` (gitignored) | — |
| ADR-10 | Decision-Pack `isProgram:false` | routing | tooling | ~~COM registry thiếu~~ → **UNLOCKED 2026-08-01** (đã đăng ký HOME/CFO/CF/APAR/DATA006/GOV vào COM ProgramsManager) | — |
| ADR-11 | i18n resource keys | 6 màn slice | debt | Chuỗi VN hard-code trong vm/vue — không `Msg_`/i18n catalog | Khi có pack i18n FN |
| ADR-12 | Legacy FOV…FSE views | menu/routing | cleanup | ~~còn trên đĩa / enum~~ → **DONE 2026-08-01** (xóa `view/fov|frp|frs|fst|fse`; SoI-only ProgramsManager FN+COM) | — |
| ADR-13 | Unit test layer `app` | toolchain | env | ~~`gradle/uk-module.gradle` chỉ cấp JUnit cho layer `dom` → `InsightAppServiceStubTest` chưa từng compile~~ → **UNLOCKED 2026-08-01** (thêm test deps cho layer `app`) | — |

## ADR-FE — uks.fe layout SoT FRONTIER (PROMPT 1b · 2026-08-01)

> SoT: `.claude/fn-sceen/vue-ui-components/00-uks-fe-layout-interaction-contract.md` §15.  
> Không migrate màn / không skill cho đến user xác nhận SoT.

| ID | Node | Màn | Loại | Lý do blocked | Điều kiện mở lại |
|----|------|-----|------|---------------|------------------|
| ADR-FE-01 | EmployeeFilter / EmployeeRange | ngoài Decision Pack | blocked | Filter nhân viên uks.fe không thuộc slice FN hiện tại | Màn FN cần lọc NV + BA OK |
| ADR-FE-02 | Dual-list 1:1 (SelectOutputItem) | component FN | new-logic | FN chưa có dual-list SoT; cấm port `swap-list` dead demo | Ticket component + BA |
| ADR-FE-03 | Copy StepProgress CSS (QET027) | wizard | policy | Map semantics → `nts-wizard`; không nhân bản CSS per-screen | — (đã có hướng map) |
| ADR-FE-04 | Audit script Number / `*-a-toolbar` / modal | tooling | **DONE 2026-08-01** (modal scan) | `_tools/audit_screen_shell.py` · `AP-modal-footer`/`AP-modal-inline` · SEALED mẫu · P0=0 | CI `--fail-on-p0` optional |
| ADR-FE-05 | Interaction Playbook sâu (I-nn) | docs | **DONE 2026-08-01** (re-verify) | [00b-uks-fe-interaction-playbook.md](../../../fn-sceen/vue-ui-components/00b-uks-fe-interaction-playbook.md) (I-01…I-10 + I-10b) | — |
| ADR-FE-06 | `app-dashboard-layout` HOME/CF-001 | layout | **ACTIVE — scope hẹp (2026-08-02)** · phần *card* DONE G1-SoT | Card tự chế đã bỏ (KPI Pulse = `app-metric-card` + link ?/Chi tiết). **Container** nested `app-dashboard-layout` vẫn là SoT cho tile density Pulse — [08](../../../fn-sceen/vue-ui-components/08-external-refs-gap-map.md) · [09](../../../fn-sceen/vue-ui-components/15-component-selection-matrix.md) R-comp-43. File viện dẫn `ADR-FE-06` → `audit_screen_shell.py` miễn `AP-dashboard-decision` | BA đổi family Pulse |
| ADR-FE-07 | HTML `<table>` matrix (vd CFO-002 Z-Score) | component | proposed | Ưu tiên migrate `nts-t-grid`+`fmt*` (09 R-comp-01/02); giữ table chỉ nếu TGrid không đủ header tương tác | Ticket migrate + thử TGrid trước |
| ADR-FE-08 | Tabs/GridList APG keyboard (roving · ↑↓) | vue-ui | **DONE 2026-08-01** | `NtsTabPanel` tablist/roving; `NtsGridList` ↑↓ replace (single) / focus+Space (multi) — [12](../../../fn-sceen/vue-ui-components/12-component-interaction-behavior.md) §5 | — |
| ADR-FE-09 | User-saved Launchpad View (persist layout) | FN P2 | **FRONTIER** | [13](../../../fn-sceen/vue-ui-components/13-financial-layout-systems-library.md) P-fin-10 — desk có save View; UK chưa | Ticket BA + storage model |
| ADR-FE-10 | FUNC-001 catalog hub chưa dùng `app-workspace-layout` | FUNC-001 | layout | Màn khai `R-fin-L-11` nhưng thân là div tự chế (`catalog-page-layout` + `catalog-ts-api-card component-catalog-demo`) với `nts-tab-panel` ngang. Đổi sang sidebar + main của `app-workspace-layout` là **đổi IA** (điều hướng 510 công thức theo phase) — vượt sửa layout, cần BA. Giữ nguyên màn; audit hiện không bắt | BA chốt IA hub công thức |

## PROMPT 4→8 shell pipeline (2026-08-01) — SEALED

| Phase | Kết quả |
|-------|---------|
| P4 | `cfo/001` · `cf/004` mẫu |
| P5 | Lot A/B/C migrate · residual list-actions→`#actions` · modal TCTD · audit **P0=0** (+ modal scan) |
| P6 | Playbook I-01…I-10 |
| P7 | Recursive — P0=0 · FRONTIER=ADR · distill §14 dialog/dashboard · `PROMPT7-recursive-report.md` |
| P8 | [08-external-refs-gap-map.md](../../../fn-sceen/vue-ui-components/08-external-refs-gap-map.md) — GAP→UK/ADR · re-verify sau P7 |
| Card | [PIPELINE-uks-fe-shell.md](../../../fn-sceen/vue-ui-components/PIPELINE-uks-fe-shell.md) |

Nợ giữ: ADR-FE-01…03 · ~~ADR-FE-06 (P1 dashboard)~~ **cleared 2026-08-01**.

## Wave FE+BE 2026-08-01 (siết stub, không mở scope mới)

| # | Lớp | Sửa | Bằng chứng |
|---|-----|-----|------------|
| W1 | BE | HOME CTA nhánh "chưa đủ pack Dupont" bỏ qua CF alert → dùng chung `resolvePrimaryDecision` (§8.1/§8.3) | `cfAlertWinsCtaEvenWithoutDupontPack` |
| W2 | BE | `IllegalStateException: Recursive update` — `seedCf/seedApar/seedCovenant` `put` bên trong `computeIfAbsent` ⇒ mọi org ≠ default lỗi 500. Tách factory thuần | test W1 (org mới) |
| W3 | BE | #12 Quick không còn mượn #11 Current khi thiếu TIEN/AR | `quickRatioEmptyWhenCashOrArMissing` |
| W4 | BE | `explain` mã lạ (#17/#19/#97/#399) trả nhầm giải thích ROE → thẻ "chưa có Explain" đúng mã | `explainUnknownCodeDoesNotFallBackToRoe` |
| W5 | BE | Công thức DSCR headroom gộp 1 chỗ (`dscrHeadroomPct`) | — |
| W6 | FE HOME | Quick #12 thiếu số hiện `0.00` → `—`; bảng chuỗi kỳ hết bịa DSO/tiền kỳ quá khứ | `home001.a.vm.test.ts` (7 test) |
| W7 | FE CFO-02 | Ngưỡng ICR/Nợ-EBITDA/DSCR nhận từ InsightStore thay vì hằng số cứng | `cfo002.a.vm.test.ts` (8 test) |
| W8 | FE APAR-01 | DSO kỳ hiện tại theo InsightStore, Δ/CAGR tính lại | `apar001.a.vm.test.ts` (8 test) |
| W9 | FE CF-02 | Đổi ngưỡng an toàn từ BE phải chạy lại forecast (E2 không lệch) | `cf002.a.vm.test.ts` (6 test) |
| W10 | Toolchain | JUnit cho layer `app` (ADR-13) | `:func.app:test` 12 test |

**VERIFY 2026-08-01:** `:func.app:test` BUILD SUCCESSFUL (12 test) · `npm run uk -- test --view-vm` **45/45 file PASS**.
NỢ giữ nguyên: WACC/SET-CFO-01 (ADR-06) · NPV-APV (ADR-07) · DIO→CCC (ADR-01) · AP 7N (ADR-02).

## Wave dev-startup 2026-08-01 (hệ quả cleanup ADR-12)

`uk run` vẫn smoke `/nts.uk.fn.web/view/ffr/001/a/` sau khi FFR ra khỏi `ProgramsManager` → timeout 30s, mở browser vào 404.
Màn mặc định nằm hard-code trong build CLI, không lấy từ routing SSOT.

| # | Lớp | Sửa |
|---|-----|-----|
| S1 | build CLI | `cli/lib/demo-urls.cjs` FN: `ffr/001/a` → `home/001/a` (HOME001A) · `run-screen.cjs` bỏ URL fallback cứng |
| S2 | build CLI | `DEFAULT_SCREEN_MODULE` `ffr/001` → `home/001`; help `uk.cjs` / `build-screen-module.cjs` theo cùng |
| S3 | build CLI | `requireModuleRef` chọn webapp theo `ProgramsManager` — trước đó `DEMO001A` bắt nhầm bản sao `demo/001` trong uk.fn |
| S4 | view | Xoá 12 module mồ côi trong uk.fn (408 file): bản sao `demo` + `hbm`, `ffr/001`, `ffr/003`, `cfo/005…009`, `cfo/103`, `cfo/104`, `siif/001`. View ↔ ProgramsManager khớp 1-1 |
| S5 | test | `build/test/demo-urls.test.cjs` chặn drift (màn mặc định phải có trong routing catalog + `@Bean`); các test hardcode `ffr/001` chuyển sang so với SSOT |

**VERIFY:** `npm run uk -- test --build` 110/113 PASS · `--view-vm` 37/37 file PASS · `gradlew runFe -PukWebApp=fn` → smoke `HOME 001 — A (FN) OK`, **Ready 1m 28s** (trước: 22m 29s + timeout).
Còn đỏ, **không do cleanup**: `formula-equation-latex` (latex rỗng cho `g`/`0`/`Interest`) · `test-coverage-manifest` (thiếu test `resource/i18n-resource.ts`) · `view-import-paths` (test còn chờ `extends ts-config-view.json`, generator đã đổi sang `ts-config-modules/{id}.json`).

## Ghi chú

- **P0 Decision-Pack slice** (HOME · CFO-01 · CFO-02 · CF-02 · APAR-01 · DATA/GOV) = *live stub* đủ #CT tối thiểu (DECISION-PACK §6). Node surgical P0 còn lại: **∅**.
- Node còn lại đều **new-logic / blocked / P1 / màn mới** → theo AUTO CONTINUE §1.9 = SEAL NỢ, không tự mở rộng kiến trúc.
- **VERIFY 2026-07-31:** `npm run uk -- test --view-vm --filter home001,cfo001,cfo002,data006,gov001,cf002,apar001` → **7/7 PASS**. Parser Bean chỉ đọc `defineScreenRegistration` (fix `HOME`→`CFO001_A`).
