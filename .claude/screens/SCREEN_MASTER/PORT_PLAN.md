


# PORT-PROTOTYPE — Kế hoạch chạy nhiều session

> Mục tiêu: port toàn bộ prototype `.claude/screens/prototype/` sang `uk.fn` (contract `uk.vue` MVVM),
> rồi xoá prototype. Chia thành nhiều session độc lập, mỗi session verify được bằng lệnh cụ thể.
>
> Trạng thái: **31/89 màn xong** — tất cả PASS (`run-view-vm-tests.cjs`: 31/31 file, 853 test).
> SET 7 · DAT 14 (`dat/001..007/a`, `102..104/a`, `200..202/a`, `101/a`, `103/a`) · SYS 6 · ACC 4
> (`acc/001/a`, `acc/002/a`, `acc/002/b`, `acc/002/c`). Phase hiện tại: **S3 ACC** (còn 4 màn: `003/a`, `005/a`, `101/a`, `102/a`).

---

## 0. Sự thật đã xác minh (đọc trước khi làm)

### 0.1 Số lượng

| Chỉ số | Giá trị | Cách đếm |
|---|---|---|
| Prototype screen | **89** | `Get-ChildItem .claude/screens/prototype/src/views -Recurse -Filter *.vm.ts` |
| Đã port | **31** | có `index.vue` trong `uk.fn/.../view/{mod}/{num}/{var}/` |
| Còn lại | **58** | 89 − 31 |
| Tổng LOC prototype | **30.196** | cộng `wc -l` từng `.vm.ts` |

### 0.2 Backend — đã tồn tại thật (KHÔNG cần viết mới cho phần lớn màn)

Backend **không** nằm ở `uk.core` mà ở **`uk.fn/fn.ctx`** (wildcard import qua `config/api.py`).

| Router mount | Prefix | File |
|---|---|---|
| `sys_router` | `/api/v1/sys` | `fml/ws/syssettings/syssettings_web_service.py` — enterprise, tax, coa-defaults, rbac, period, locale (GET+PUT) |
| `cashflow_router` | `/api/v1/cf` | `ffr/ws/cashflow/cashflow_api.py` — bank-links, fx-policy, baselines/min-cash, scenarios, positions |
| `datahub_router` | `/api/v1/data` | `ffr/ws/datahub/` — readiness, sources, field-maps, quality-thresholds, bank/recon-queue, 4×import, bulk preview/publish |
| `apar_router` | `/api/v1/apar` | `ffr/ws/apar/` — aging, credit-limits/baselines, PUT credit-limits/{id} |
| `cfo_router` | `/api/v1/cfo` | `fml/ws/cfo/` — wacc/covenant/facility/vb15 (GET+PUT) + 7 analytics (dupont, zscore, npv, credit-room, liquidity, covenant, roic) |
| `cbm_router` | `/api/v1/cbm` | `fml/ws/cbm/` — series, runtime meta/pilot-bundle/assumptions/charts, resolve-live-inputs, extract |
| `ai_router` | `/api/v1/ai` | `fml/ws/ai/` — explain, analyze |
| `governance_router` | `/api/v1/governance` | `fml/ws/governance/` — certification/certify, certification/reopen |
| `accounts_router` | `/api/v1/auth` | `accounts/api.py` — login, me, logout, token |
| `insight`/`invoice`/`customer`/`sbiz`/`econometrics`/`formulas` | `/api/v1/{name}` | POST-only store CRUD |

**Thiếu (cần viết mới):** `/api/v1/order` (chỉ có `order_web_service.py` GET `/{id}`, **chưa mount** trong `api.py`).

### 0.3 Fixtures có sẵn — 23 file

`uk.core/fixtures/api_registry/`: `sys-*` (6), `data-*` (4), `cf-*` (4), `cfo-*` (4), `apar-*` (2), `form-*` (3).

### 0.4 Contract FE — pattern đã chốt (31 màn mẫu)

```
view/{mod}/{num}/{var}/
  {screen}.a.vm.ts        @Bean(REG) + extends ScreenModel + init/mount/destroy
  {screen}.a.vm.test.ts   node:test, runScreenModelLifecycle
  index.vue               <script setup> const vm = getModel('SYS101_A')
  {screen}.a.style.css    chỉ layout riêng
```

- `defineScreenRegistration({path, layout})` → sync sinh `routing-graph.generated.ts` + `screen-bean-ids.d.ts`
- BE gọi qua `fetch()` trực tiếp (không dùng `ajax()` vì helper đó luôn POST)
- `nts-combo-box` handler: `(v: string | number | boolean | null) => ...`
- `nts-checkbox` handler: `(v: unknown) => ...`
- Bảng: `<div class="uk-app-grid-host"><table class="... app-fin-table">`
- Actions: `.fn-actions.fn-actions--halves` > `.fn-actions__main` + `.fn-actions__support`

### 0.5 Ba lỗi đã biết phải sửa TRƯỚC khi port hàng loạt

| # | Lỗi | Bằng chứng | Sửa ở |
|---|---|---|---|
| **B-1** | `putFixtureData()` **xoá envelope** (`sourceClass`, `quality`, `links`) khi PUT | `uk.core/application/web/fixtures.py:57-63` — `doc["data"] = data` | `fixtures.py` |
| **B-2** | Thiếu i18n bundle → `NtsFormLabel` render thẳng key (`'SYS101_NAME'`) thay vì nhãn tiếng Việt | `uk.vue/.../i18n_resources_web_service.py` trả `resources: {}` | BE + build |
| **B-3** | `order` router chưa mount | `config/api.py` không có `order` | `config/api.py` |

### 0.6 Rủi ro đã biết

- **Converter tự động đã thất bại 2 lần** (`addThisRefs` no-op, `splitDeclarations` cắt `interface` đa dòng). **Không dùng converter** — port tay từng màn theo mẫu 7 màn đã xong.
- `PFL/003/a` và `PFL/004/a` **không có SPEC.md** (chỉ có thư mục rỗng) → phải suy từ `.vm.ts` + `PROTOTYPE_INVENTORY.md`.
- `AUTH/001/a` có SPEC nhưng **không có prototype VM** (chỉ `auth.vm.ts` ở `views/auth/`) → cần chuẩn hoá path.

---

## 1. Phân bổ session

Mỗi session = 1 module (hoặc 1 nhóm nhỏ). Lý do: module là đơn vị có SPEC + i18n + fixture chung,
verify độc lập được, không xung đột file giữa các session.

| # | Session | Màn | LOC | Ưu tiên | Ghi chú |
|---|---|---|---|---|---|
| S1 | **SET** | 7 | 1.846 | P0 | Có `syssettings` BE (period/locale/rbac) — dùng lại được |
| S2 | **DAT** (còn 13) | 13 | 2.094 | P0 | Có `datahub` BE đầy đủ nhất |
| S3 | **ACC** | 8 | 3.689 | P0 | Lớn nhất; `apar` BE |
| S4 | **CFN** | 6 | 1.856 | P0 | `cfo` analytics BE có sẵn 7 endpoint |
| S5 | **APA** | 5 | 2.724 | P1 | `apar` BE |
| S6 | **CAS** | 5 | 1.501 | P1 | Chưa có BE → mock (ghi DOMAIN_GAP) |
| S7 | **PFL** | 9 | 3.905 | P1 | 2 màn thiếu SPEC |
| S8 | **TSX** | 8 | 3.769 | P1 | Chưa có BE → mock |
| S9 | **SEC** | 4 | 1.214 | P2 | Chưa có BE → mock |
| S10 | **FRM** | 4 | 1.408 | P2 | `form-*` fixture có sẵn |
| S11 | **ORD** | 3 | 1.242 | P2 | Thiếu BE (B-3) |
| S12 | **TAX** | 2 | 468 | P2 | `sys/tax` BE có sẵn |
| S13 | **UID** | 2 | 453 | P2 | Panel giải thích KPI |
| S14 | **ANL** | 2 | 780 | P2 | `cfo/analytics` + `insight` |
| S15 | **GOV** | 2 | 579 | P2 | `governance/certification` |
| S16 | **HOM** | 1 | 510 | P3 | Dashboard |
| S17 | **AUTH** | 1 | 66 | P3 | `accounts/api.py` |
| — | **S0** | 0 | — | **P0** | **Dọn 3 lỗi B-1/B-2/B-3 trước S1** |

**Tổng: 17 session (S0 + S1..S17), 82 màn.**

---

## 2. Session S0 — Dọn nền (bắt buộc trước mọi session port)

### 2.1 Sửa B-1: `putFixtureData` giữ envelope

```python
# uk.core/application/web/fixtures.py
def putFixtureData(name: str, data: Any) -> Any:
    doc = loadFixture(name) or {"endpoint": name}
    if isinstance(doc, dict):
        doc = copy.deepcopy(doc)
        doc["data"] = data          # chỉ thay data — GIỮ sourceClass/quality/links
        return saveFixture(name, doc)
    return saveFixture(name, data)
```

Verify: `pytest uk.core/tests -k fixture`

### 2.2 Sửa B-2: i18n bundle

Hai lựa chọn — **chọn (a)**:

- **(a) FE bundle tĩnh** (nhanh, không cần BE): sinh `uk.vue/.../i18n/{screenId}.json` từ
  `.claude/screens/{MOD}/{NUM}/{VAR}/i18n/vi.json` + `en.json` (153 file đã có).
  Đăng ký vào `loadI18nResources()`.
- **(b) BE serve động**: implement `I18NResourcesWebService.getResourceForScreen()` đọc từ
  `.claude/screens/.../i18n/` — đúng kiến trúc hơn nhưng chậm hơn.

Verify: mở `sys/101/a`, label hiện "Doanh nghiệp & chuẩn BCTC" thay vì "SYS101_NAME".

### 2.3 Sửa B-3: mount `order` router

```python
# uk.core/config/api.py
from ffr.ws.order import router as order_router
api.add_router("/api/v1/order", order_router)
```

Verify: `curl localhost:8082/api/v1/order/{id}` không 404.

### 2.4 Chốt lệnh verify chuẩn (dùng cho mọi session)

```powershell
$w = "uk.vue\src\main\webapp"
node "$w\build\cli\uk.cjs" sync --force
node "$w\build\cli\run-view-vm-tests.cjs" "<mod>/<num>"
node "$w\node_modules\vue-tsc\bin\vue-tsc.js" --noEmit -p "$w\build\typescript\ts-config-modules\fn.json"
```

Điều kiện PASS của session:
1. `sync` báo đúng số screen tăng
2. Test `<mod>/<num>` PASS 100%
3. `vue-tsc` **0 lỗi trong `view/**`** (bỏ qua noise `dist-runtime/`)
4. `routing-graph.generated.ts` có entry mới với `navigable: true`

---

## 3. Quy trình 1 màn (lặp cho cả 82 màn)

### Bước 1 — Đọc
```
.claude/screens/prototype/src/views/{mod}/{num}/{var}/
    {name}.vm.ts       ← logic + mock data (nguồn sự thật nghiệp vụ)
    index.vue          ← cấu trúc template mong muốn
    {name}.style.css   ← CSS
.claude/screens/{MOD}/{NUM}/{VAR}/SPEC.md   ← §5 Fields, §6 Actions, §7 API/DTO
.claude/screens/{MOD}/{NUM}/{VAR}/i18n/vi.json  ← nhãn
```

### Bước 2 — Viết `{screen}.a.vm.ts`
- `@Bean(defineScreenRegistration({path, layout}))` + `extends ScreenModel`
- `init()` rỗng, `mount()` gọi `loadData()`, `destroy()` dọn timer/listener
- State machine giữ nguyên từ prototype (`INITIAL/LOADING/LOADED/DIRTY/SAVING/SAVED/ERROR`)
- BE: `fetch()` tới endpoint đã xác minh ở §0.2; **không bịa endpoint**
- Nếu chưa có BE → mock + comment `DOMAIN_GAP` rõ ràng
- Action nào cũng phải có `showToast`/`getDialogService()`

### Bước 3 — Viết `index.vue`
- `<script setup>` chỉ có `const vm = getModel('{SCREEN_ID}')`
- `app-page-layout` + `app-form-layout` + `<template #actions>`
- Bảng dùng `.uk-app-grid-host` + `.app-fin-table`
- Không hardcode chuỗi — dùng key i18n từ `vi.json`

### Bước 4 — Viết `{screen}.a.style.css`
Chỉ layout riêng của màn. Bảng dùng class chuẩn.

### Bước 5 — Viết `{screen}.a.vm.test.ts`
Tối thiểu: lifecycle (init/destroy), load (state → LOADED), 1 business rule, 1 action.

### Bước 6 — Verify
Chạy 4 lệnh ở §2.4. Commit nếu PASS.

---

## 4. Thứ tự chạy đề xuất

```
S0 (nền)  ──┬─> S1 SET  ──> S2 DAT  ──> S3 ACC  ──> S4 CFN
            ├─> S5 APA  ──> S6 CAS  ──> S7 PFL
            ├─> S8 TSX  ──> S9 SEC  ──> S10 FRM
            └─> S11 ORD ──> S12 TAX ──> S13 UID ──> S14 ANL ──> S15 GOV ──> S16 HOM ──> S17 AUTH
```

- **S0 trước tiên** — không sửa B-1/B-2 thì mọi màn PUT sẽ mất envelope và mọi label sẽ hiện key thô.
- Nhánh 1 (S1→S4): module có BE đầy đủ → làm trước để tạo thêm mẫu.
- Nhánh 2 (S5→S10): module có BE một phần.
- Nhánh 3 (S11→S17): module nhỏ / thiếu BE.

Mỗi session có thể chạy song song với session khác **trừ khi** cùng sửa `uk.core/config/api.py`
(S0, S11) hoặc cùng sửa i18n bundle (S0).

---

## 5. Xoá prototype — chỉ sau khi tất cả PASS

Điều kiện tiên quyết:
1. 89/89 màn có `index.vue` trong `uk.fn`
2. `run-view-vm-tests.cjs` PASS toàn bộ
3. `vue-tsc` 0 lỗi
4. `npm run build` thành công

Thao tác:
```powershell
Remove-Item -Recurse -Force ".claude\screens\prototype"
Remove-Item -Recurse -Force ".claude\screens\uk-html"   # 2 ref còn lại
```
Sau đó cập nhật `.claude/screens/SCREEN_MASTER/REGISTRY.md` (87 → 89, xoá mục prototype).

---

## 6. Bảng theo dõi tiến độ

| Session | Trạng thái | Test | Typecheck | Ghi chú |
|---|---|---|---|---|
| S0 | ✅ | — | — | B-1/B-2/B-3 xong |
| — | SYS mẫu | ✅ 6 màn | 97 pass | 0 lỗi | sys/101..106/a |
| — | ✅ 7 màn mẫu | 7/7 PASS | 0 lỗi | sys/101..106, dat/101 |
| S1 SET | ✅ 7/7 | 130 pass | 0 lỗi | set/001 a-d, 002/a, 003/a, 004/a |
| S2 DAT | ✅ 14/14 | 449 pass | 0 lỗi | dat/001..007/a, 101..104/a, 200..202/a |
| S3 ACC | 🔄 4/8 | 177 pass | 0 lỗi | acc/001/a, 002/a, 002/b, 002/c — còn 003/a, 005/a, 101/a, 102/a |
| S4 CFN | ⬜ | | | |
| S5 APA | ⬜ | | | |
| S6 CAS | ⬜ | | | |
| S7 PFL | ⬜ | | | 2 màn thiếu SPEC |
| S8 TSX | ⬜ | | | |
| S9 SEC | ⬜ | | | |
| S10 FRM | ⬜ | | | |
| S11 ORD | ⬜ | | | thiếu BE |
| S12 TAX | ⬜ | | | |
| S13 UID | ⬜ | | | |
| S14 ANL | ⬜ | | | |
| S15 GOV | ⬜ | | | |
| S16 HOM | ⬜ | | | |
| S17 AUTH | ⬜ | | | thiếu prototype VM |
---

### 6.5 S3 ACC — pattern & traps (đã chốt, dùng cho 002/c, 003/a, 005/a, 101/a, 102/a)

| # | Trap | Cách xử lý |
|---|---|---|
| 1 | `run-view-vm-tests.cjs` timeout **30 s/file** | mock delay ≤120 ms, `flush` 200 ms; không import thêm dependency |
| 2 | Test đọc plain field bằng `.value` | `exportResult` / `selectedTransactionId` / `lastCopied` là plain field → **không** `.value` |
| 3 | `computed` trả object trong test | phải `.value` (`vm.categoryChartOption.value.series`) |
| 4 | `cumulative`/số dư phải tính theo **thứ tự ngày**, không theo thứ tự bảng | sort riêng trước khi cộng dồn |
| 5 | Fixture thiếu số dư đầu kỳ → tổng không khớp card | thêm `OPENING_BALANCE` + test "chuỗi số dư liên tục từng dòng" |
| 6 | `nts-text-editor` **không có** `placeholder` | render hint text riêng (key i18n) |
| 7 | `nts-combo-box`: `options` là record `{text, value}`; handler nhận `string \| number \| boolean \| null` | dùng `pickXxx(raw)` để ép kiểu an toàn |
| 8 | `{{ 'KEY' }}` render raw key | luôn `{{ i18n('KEY') }}`; `:message` cũng phải `i18n(...)` |
| 9 | PowerShell làm hỏng UTF-8 khi ghi JSON | dùng `io.open(..., encoding='utf-8')` / Write tool, verify bằng `fix_view_encoding.py` |
| 10 | Tên file VM sai (`acc002b.a.vm.ts`) → screenId/loader sai | luôn `{mod}{num}.{variant}.vm.ts` |
| 11 | Modal không có host dùng chung | render dialog inline + thanh trigger, test bằng VM (xem §7) |
| 12 | `navigator.clipboard` không có trong test | `copy()` trả `false`; test chỉ assert không throw |

---

## 7. ACC/002 — B: Nạp tiền (modal) ✅ HOÀN TẤT — modal đầu tiên

| Màn | Files | Test | BR |
|---|---|---|---|
| acc/002/b | `acc002.b.vm.ts` (500 dòng) + `index.vue` (230) + `acc002.b.style.css` (170) + `acc002.b.vm.test.ts` (35 test) | 35 | BR-ACC002B-001…014 |

### 7.1 Điều đã làm

- **SDL-G / T6 Setting Dialog** (SPEC §4.1): Z-DLG-BODY = tài khoản nhận + số tiền +
  phương thức + nội dung CK + panel thông tin ngân hàng + lưu ý; Z-DLG-CMD =
  `[Hủy] [PRI Xác nhận nạp]` (success: chỉ `[PRI Đóng]`).
- **Pattern modal đầu tiên**: `uk.vue` không có modal host dùng chung (mỗi screen là 1
  route + `index.vue`) → dialog render inline trong page, kèm **thanh trigger** để mở
  lại sau khi đóng (deep-link được, test được bằng VM). Deviation ghi ở header VM.
- **State** §9 đủ 8: `INITIAL/LOADING/LOADED/IDLE/PROCESSING/SUCCESS/ERROR/CLOSED`.
  Tách `loadAccount()` (LOADING → LOADED/ERROR) khỏi `openModal()` (mở + reset form →
  IDLE) để `LOADED` quan sát được trong test.
- **ALGO-004 hiện thực hoá** trong `validate(amount, method)`: INV-DEP-001 (`>0`),
  INV-DEP-002 (`≤ dailyLimit − todayDeposit`), INV-DEP-003 (method required).
  `errors` là computed → đổi amount/method là validate lại ngay (BR-013).
- **`paymentMethod` cho phép `null`** (khác prototype luôn có default) để INV-DEP-003
  thực sự chặn được; `pickMethod` trả `null` cho giá trị lạ.
- **Reference tất định cho test**: `randomSource`/`nowSource` injectable
  (`NAP_{YYYYMMDD}_{rand4}`); test dùng mốc `2026-09-30` + `random=0.1234` →
  `NAP_20260930_2110`.
- **i18n**: bundle viết lại **38 key** `ACC002B_1…38` (bản cũ 32 key, thiếu
  `retry`/`copied`/`fee`/`reopen`/`closed`) — vi/en + prototype đồng bộ.

### 7.2 Sự thật chốt được (dùng cho ACC/002c, 003a)

- **Sửa tên file VM theo đúng `{mod}{num}.{variant}.vm.ts`**: lần đầu ghi
  `acc002b.a.vm.ts` → sai, `sync-codegen` sinh screenId `ACC002B_A` và loader trỏ
  sai. Đúng: `acc/002/b/acc002.b.vm.ts` → `ACC002_B` → `getModel('ACC002_B')`.
- **`symbol-char="₫"`** của `nts-number-editor` là chỗ đặt đơn vị tiền tệ (thay suffix
  `đ` của prototype). `min`/`max` dùng để chặn nhập tay, nhưng **validate vẫn phải ở VM**
  (control có thể nhận giá trị ngoài min/max qua `modelValue`).
- **`navigator.clipboard` không tồn tại trong test** → `copy()` trả `false`; test chỉ
  assert "không throw" + `lastCopied === null`. Muốn test copy thật thì phải mock
  `globalThis.navigator` trước khi import VM.
- **FI-DEP-005**: phí nạp = 0 (`fee: 0`, `netAmount = amount`) — đừng cộng phí như rút.
- **Available sau nạp** = `account.availableBalance + amount` (không dùng
  `totalBalance`, vì SPEC §12 ghi `availableBalance + amount`).

### 7.3 Verify ACC/002/b

```
uk.cjs sync --force       → 30 screens (screenId ACC002_B)
run-view-vm-tests.cjs     → 30/30 file PASS, tổng 818 test (acc002b: 35)
check_vm_bindings.py      → checked=1, 0 missing
vue-tsc fn.json           → 0 error trong view/acc
audit_i18n_keys.py        → 88/88 conforming, keys_total=3636, dup=0
check_names_vs_disk.py    → window.names=3735, only-in-names=0, only-on-disk=0
fix_view_encoding.py      → total=0
check_prototype_parse     → ALL 89 FILES PARSE OK
```

### 7.4 Còn lại của S3 ACC (5 màn)

`acc/002/c` (modal rút tiền — cùng pattern §7.6.2, thêm phí + hạn mức rút),
`acc/003/a` (modal xuất Excel), `acc/005/a`, `acc/101/a`, `acc/102/a`.
---

## 8. ACC/002 — C: Rút tiền (modal) ✅ HOÀN TẤT

| Màn | Files | Test | BR |
|---|---|---|---|
| acc/002/c | `acc002.c.vm.ts` (560 dòng) + `index.vue` (270) + `acc002.c.style.css` (185) + `acc002.c.vm.test.ts` (35 test) | 35 | BR-ACC002C-001…014 |

### 8.1 Điều đã làm

- **SDL-G / T6** (SPEC §4.1): Z-DLG-BODY = tài khoản nguồn + số dư khả dụng + số tiền +
  ngân hàng nhận + STK + tên chủ TK + phí/thực nhận (tính sống) + thời gian xử lý;
  Z-DLG-CMD = `[Hủy] [PRI Xác nhận rút]`.
- Dùng lại nguyên pattern modal của `acc/002/b` (trigger + dialog inline).
- **ALGO-003 (phí)**: `calculateFee()` = `clamp(amount × 0.001, 10.000, 50.000)`,
  `amount ≤ 0 → 0/0/0`. Fee là **computed** → đổi amount là cập nhật ngay.
- **ALGO-006 (validate)**: INV-WIT-001..005. `bankCode` bắt buộc nhưng SPEC không có mã
  INV → chặn qua `canConfirm`, ghi deviation trong header VM.
- **ALGO-007 (response)**: `status: PENDING`, `availableBalance = available − amount`,
  `processingTime = '1-3 ngày làm việc'`.
- **i18n**: bundle **35 key** `ACC002C_1…36` (bỏ `_26` "rút tối thiểu" — ALGO-006 chỉ
  yêu cầu `> 0`, không có min; ghi deviation). vi/en + prototype đồng bộ.

### 8.2 Sự thật chốt được

- **Bẫy phí**: `min = 10.000` nghĩa là **mọi amount < 10.000.000 đều trả phí 10.000**
  (5.000.000 × 0,1% = 5.000 < min). Đừng nhầm "0,1% của amount" — test phải bám biên:
  100.000 → 10.000, 10.000.000 → 10.000 (biên), 20.000.000 → 20.000, 100.000.000 → 50.000.
- **`amount ≤ 0` phải trả `{0,0,0}`**, nếu không `clamp(0)` cho ra phí min 10.000 và
  `netAmount` âm (test bắt được lỗi này).
- **`maxWithdrawable = min(available, dailyLimit − todayWithdraw)`** — hai ràng buộc độc
  lập, đừng gộp thành một.
- **Log `run-view-vm-tests.cjs` ghi UTF-16LE** khi redirect bằng PowerShell `*>` →
  phải decode `utf-16` trước khi parse (script `summarise_test_log.py` + bước chuẩn hoá).

### 8.3 Verify ACC/002/c

```
uk.cjs sync --force       → 31 screens (screenId ACC002_C)
run-view-vm-tests.cjs     → 31/31 file PASS, tổng 853 test (acc002c: 35)
check_vm_bindings.py      → checked=1, 0 missing
vue-tsc fn.json           → 0 error trong view/acc
audit_i18n_keys.py        → 88/88 conforming, keys_total=3639, dup=0
check_names_vs_disk.py    → window.names=3738, only-in-names=0, only-on-disk=0
fix_view_encoding.py      → total=0
check_prototype_parse     → ALL 89 FILES PARSE OK
```

### 8.4 Còn lại của S3 ACC (4 màn)

`acc/003/a` (modal xuất Excel), `acc/005/a`, `acc/101/a`, `acc/102/a` (chi tiết giao dịch).