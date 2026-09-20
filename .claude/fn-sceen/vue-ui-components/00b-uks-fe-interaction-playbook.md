# 00b — uks.fe Interaction Playbook (FN coders)

> **Renamed 2026-08-06** từ `01-uks-fe-…` để tránh trùng `01-screen-layouts.md`.  
> **PHASE:** PROMPT 6 — JS/state machine chi tiết cho Coder.  
> **SoT hành vi:** [00-uks-fe-layout-interaction-contract.md](./00-uks-fe-layout-interaction-contract.md) (§0–§15).  
> **SoT tên component FN:** [01-screen-layouts.md](./01-screen-layouts.md) · [04-dialog-feedback-layout.md](./04-dialog-feedback-layout.md).  
> **Skill gate:** `Skill(fn-ui-stack)` · rule `.claude/rules/fn-screen-shell.mdc`.  
> **ADR-FE-05:** ✅ DONE — file này thay FRONTIER “Interaction Playbook sâu (I-nn)”.

---

## 0. Meta

| Field | Value |
|-------|-------|
| Corpus uks.fe | `uk.pr/uks.fe` — `components/common/{dialog,area,status-message}`, `layouts/default.vue`, `store/modules/{settings,dialogSetup}` |
| Corpus FN | `uk.vue/screen-runtime` (`ScreenLayout`, `AppPageLayout`, `AppShellDialog`, `shell-dialog.ts`), `vue-ui` (`getDialogService`, `NtsDialog`, `NtsErrorDialog`, `useErrors`) |
| Ngày seal | 2026-08-01 |
| Cấm trong playbook | Migrate màn · port EmployeeFilter (ADR-FE-01) · tự chế overlay/banner |

### Evidence index (file cốt lõi)

| Chủ đề | uks.fe | FN |
|--------|--------|-----|
| Local dialog | `templates/qmo029/index.vue:308-316` (`isOpenDeleteDialog`) | `CFN/001/a/a/index.vue:266-309` (`app-shell-dialog` + `ref`) |
| Store notify | `layouts/default.vue:36-46`, `store/modules/settings/index.ts:482-487` | `getDialogService()` / host inject — `dialog-service.ts` |
| Stack z-index | `default.vue:58-73` (`9999 + index`, offset) | `NtsDialog` modal stack — tránh 2 host song song |
| Delete confirm | `dialog/index.vue:137-161` (`isConfirmDelete`, `btn-delete-yes`) | `shellConfirm` + `app-shell-dialog` + `variant="danger"` |
| Enter-as-click | `area/index.vue:47-81` | `#actions` `@keydown.enter` hoặc `useEnterAsClick` pattern trong VM |
| Loading keyboard | `default.vue:229-235,290-295` | `useAjax().loading` + disable nút `#actions` (platform chưa global lock — xem I-05) |
| Focus sau đóng | `default.vue:218-227`, `settings/index.ts:476-480` | `NtsErrorDialog` + `error-focus.ts`; notify → callback + `focusFieldByKey` tương đương |
| Disable proceed | `qet002/index.vue:11-14` | `:disabled="errors.occurs \|\| loading"` trên `nts-button` proceed |
| EmployeeFilter | `qmf003/index.vue:60-103` `@on-filter` | **ADR-FE-01 — không port** |
| Tab cycle footer | `dialog/index.vue:566-618`, `149-160` | `NtsDialog` retain-focus; custom footer `#actions` gán `tabindex` |

### Luật chung — `#actions` vs nội dung inline

**Nút trong `#actions` (Teleport → `#functions-area`) chỉ được:** gọi handler mở dialog (`openModal` / `v-model` dialog / `getDialogService`) hoặc toggle state dialog — **không** expand/collapse khối giải thích inline trong `.content-area`.

- **Evidence SoT:** R-dlg-01 · AP-06 (confirm/explain quan trọng → dialog); PROMPT 4 `CFN/001/a/a`: nút “Giải thích chỉ số” → `vm.toggleExplain()` → `<app-shell-dialog>`, không phình panel L1.
- **FN map:** `AppPageLayout` slot `#actions` + `<app-shell-dialog>` bên trong layout (ngoài `#actions`), xem [01-screen-layouts.md](./01-screen-layouts.md) § AppPageLayout mapping.
- **Cấm:** `@click` trên `#actions` set `showExplainPanel = true` để hiện `<section v-if>` full-width dưới grid.

---

## I-01 — Mở dialog: local ref vs store notify

- **Trigger UI**
  - **Local (màn):** nút Area / `#actions` → mở dialog gắn màn (confirm xóa, option, explain).
  - **Store notify (global):** BE/permission/message bus → một dialog host layout (permission deny, business notify).

- **State machine (open → submit → close → focus)**
  ```
  idle
    → [trigger] open (local: ref=true | store: SETTINGS_SET_NOTIFY / getDialogService)
    → opened (retainFocus, optional buttonFocus @300ms)
    → [user: Yes/No/OK/Esc] submit | cancel
    → closing (emit action / dispatch state=false)
    → idle (+ optional elementFocus @500ms clear — I-06)
  ```

- **Pseudo-code map to FN**
  ```ts
  // Local — pattern ưu tiên màn FN (PROMPT 3/4)
  const deleteOpen = ref(false);
  function onDeleteClick() { deleteOpen.value = true; }
  async function onDeleteYes() {
    deleteOpen.value = false;
    await vm.deleteRow();
  }
  // template: <app-shell-dialog v-model="deleteOpen" ... />

  // Imperative — message đơn, không custom body
  import { shellConfirm, shellInfo } from '@common/screen';
  const ok = await shellConfirm('Xóa bản ghi?', 'Msg_18');
  if (ok) await vm.deleteRow();

  // Global — permission / platform (uks.fe: default.vue notify)
  await getDialogService().error({ message: t('Msg_1103'), messageId: 'Msg_1103' });
  ```

- **Cấm**
  - Nhân bản `DialogComponent` notify trong từng màn khi đã có `ScreenLayout` + `getDialogService` host.
  - `window.confirm` / `alert` JS.
  - Mở dialog bằng cách inject DOM overlay CSS trong `index.vue`.

- **Test thủ công 3 bước**
  1. Click nút màn → dialog local mở; đóng → quay idle, không ghost overlay.
  2. Gọi flow permission/error platform → **một** dialog global; không stack trùng local cùng lúc (trừ I-02).
  3. Sau đóng notify có callback (redirect/focus) — xem I-06.

**Evidence:** uks.fe `R-js-03`; FN `shell-dialog.ts`, `AppShellDialog.vue`, `CFN/001/a/a/index.vue`.

---

## I-02 — Stacked dialogs (z-index / overlay)

- **Trigger UI**
  - Dialog thứ hai mở khi dialog đầu còn visible (confirm lồng confirm; notify queue; StatusMessage dialog trên confirm).

- **State machine**
  ```
  dialog[0] open (z=9999, overlay=true)
    → dialog[1] open (z=10000, overlay chỉ index===0 hoặc topmost)
    → close [1] → dialog[0] regains focus trap
    → close [0] → idle
  ```

- **Pseudo-code map to FN**
  ```ts
  // uks.fe: default.vue v-for notifyDialogs — z-index 9999+index, margin index*100/50
  // FN: tránh 2 modal host — 1 app-shell-dialog + 1 getDialogService cùng lúc
  // Pattern: đóng dialog con trước khi mở dialog cha mới
  explainOpen.value = false;
  await nextTick();
  confirmOpen.value = true;
  ```

- **Cấm**
  - Tự set `z-index: 99999` rải SCSS màn.
  - Mở `getDialogService().confirm` **trong khi** `<app-shell-dialog v-model>` cùng màn còn `true` (double scrim / focus trap xung đột).

- **Test thủ công 3 bước**
  1. Mở dialog A → mở dialog B → B nằm trên A; click scrim không đóng khi `modal=true` / `persistent`.
  2. Đóng B → focus quay footer A.
  3. DevTools: chỉ top dialog có overlay full (uks.fe: `showOverLay` index===0).

**Evidence:** uks.fe `default.vue:58-73`, `dialog/index.vue:11-18`; FN `NtsDialog` `modal` prop.

---

## I-03 — Confirm xóa (danger Yes)

- **Trigger UI**
  - Nút `type: 'danger'` / `#actions` “Xóa” → dialog Yes/No; Yes destructive.

- **State machine**
  ```
  idle → [Delete click] confirmOpen=true
    → [Yes] await delete API → confirmOpen=false → toast/info (optional)
    → [No/Esc] confirmOpen=false (no mutation)
  ```

- **Pseudo-code map to FN**
  ```ts
  // uks.fe: isConfirmDelete + btn-delete-yes (danger) unless isPrimary
  // QMO029: dialog Msg_18, button-focus="btn-no" (focus safe default)

  const deleteOpen = ref(false);
  async function onDeleteYes() {
    deleteOpen.value = false;
    await vm.deleteHealthInsurance(); // business
  }
  ```
  ```vue
  <app-shell-dialog v-model="deleteOpen" title="Xác nhận" :error="false">
    <p>{{ msgDelete }}</p>
    <template #actions>
      <nts-button text="Có" variant="danger" @click="onDeleteYes"/>
      <nts-button text="Không" @click="deleteOpen = false"/>
    </template>
  </app-shell-dialog>
  ```
  Hoặc: `const ok = await shellConfirm(msg, 'Msg_18');`

- **Cấm**
  - `variant="primary"` cho nút Yes xóa (AP-13 ngược: danger cho destructive).
  - Xóa không confirm (R-dlg-01).
  - Đặt Yes/No trong `.content-area` thay footer dialog.

- **Test thủ công 3 bước**
  1. Click Xóa → dialog; Yes đỏ/danger; No xám/secondary.
  2. No → không gọi API; data giữ nguyên.
  3. Yes → API chạy; dialog đóng; không còn row (hoặc refresh list).

**Evidence:** uks.fe `dialog/index.vue:137-161`, `qmo029/index.vue:308-316`; FN `AppShellDialog` `#actions`.

---

## I-04 — Enter-as-click trên proceed

- **Trigger UI**
  - Focus trên nút proceed trong Area / `#actions`; user nhấn Enter.

- **State machine**
  ```
  button focused
    → [Enter] preventDefault
    → mouseDown (optional) → callback (same as click)
    → (loading?) → I-05 blocks repeat
  ```

- **Pseudo-code map to FN**
  ```ts
  // uks.fe: AreaComponent useEnterAsClick + handleKeydown Enter
  function onProceedKey(e: KeyboardEvent) {
    if (e.key === 'Enter') {
      e.preventDefault();
      void onProceed();
    }
  }
  ```
  ```vue
  <nts-button
    text="Thực hiện"
    variant="primary"
    :disabled="vm.blocked"
    @click="onProceed"
    @keydown="onProceedKey"
  />
  ```

- **Cấm**
  - Enter global trên document khi focus đang ở input text (chỉ bind trên nút proceed).
  - Enter trigger proceed khi `isDisabled` / validation errors (I-07).

- **Test thủ công 3 bước**
  1. Tab tới nút proceed → Enter → cùng handler với click.
  2. Focus input form → Enter → **không** fire proceed (browser default / field submit only).
  3. Proceed disabled → Enter không chạy callback.

**Evidence:** uks.fe `area/index.vue:74-81`, `R-area-06`.

---

## I-05 — Loading khóa tương tác (keyboard + proceed)

- **Trigger UI**
  - AJAX dài / submit batch → loading overlay (layout) hoặc `loading` trên nút.

- **State machine**
  ```
  idle
    → [submit] loading=true → addEventListener keydown capture preventDefault (uks.fe layout)
    → [complete] loading=false → removeListener
    → idle
  ```

- **Pseudo-code map to FN**
  ```ts
  const { loading, post } = useAjax<Response>();
  async function onProceed() {
    await post('/api/...', payload);
  }
  ```
  ```vue
  <nts-button
    text="Thực hiện"
    variant="primary"
    :disabled="loading || errors.occurs"
    :loading="loading"
    @click="onProceed"
  />
  ```
  **GAP FN:** chưa có listener `keydown` global như `default.vue` — Coder **bắt buộc** `:disabled` + `:loading` mọi `#actions` proceed khi `useAjax().loading`; không tự `v-overlay` trong màn (R-shell-03).

- **Cấm**
  - Loading overlay trong `.content-area` màn.
  - Proceed vẫn click được khi `loading===true`.
  - Double-submit (không guard async handler).

- **Test thủ công 3 bước**
  1. Click proceed → nút disabled/spinner; click lại không gửi request thứ hai.
  2. Trong lúc loading, phím tắt không kích hoạt nút khác (best-effort: Tab vẫn được, Enter không fire disabled).
  3. Request xong → nút enable lại.

**Evidence:** uks.fe `default.vue:229-235`, `R-status-03`; FN `useAjax.ts`.

---

## I-06 — Focus sau đóng dialog / notify

- **Trigger UI**
  - Đóng error notify; đóng confirm; click dòng lỗi trong StatusMessage / error dialog.

- **State machine**
  ```
  dialog open
    → [close] callback?(messageId)
    → SETTINGS_SET_ELEMENT_FOCUS(id) | focusFieldByKey(key)
    → [500ms] clear elementFocus (uks.fe store)
    → field focused + optional select text
  ```

- **Pseudo-code map to FN**
  ```ts
  // uks.fe: onCloseDialogNotify → SETTINGS_SET_ELEMENT_FOCUS
  // uks.fe: qet002 StatusMessage @item-focus → setFocus(refInput)
  // FN ScreenLayout: nts-error-dialog @ row click → focusErrorControl (error-focus.ts)

  function onCloseErrorDialog() {
    errorVm.hide();
    nextTick(() => focusFieldByKey(lastErrorFieldKey));
  }

  // getDialogService notify with redirect (permission)
  await getDialogService().error({ message, messageId: 'Msg_1103' });
  router.push('/');
  ```

- **Cấm**
  - Đóng dialog không trả focus (user Tab “mù” vào body).
  - Focus vào nút proceed khi lỗi field chưa sửa (ưu tiên field lỗi đầu tiên).

- **Test thủ công 3 bước**
  1. Validation fail → mở error list → click dòng → focus vào control tương ứng.
  2. Đóng global notify có `elementFocus` → focus đúng id (DevTools `document.activeElement`).
  3. Sau 500ms uks.fe clear — FN: field vẫn focused, không nhảy random.

**Evidence:** uks.fe `default.vue:218-227`, `helper.ts:183-201`, `settings/index.ts:476-480`; FN `ScreenLayout.vue:93-96`, `NtsErrorDialog.vue`.

---

## I-07 — Disable proceed khi còn lỗi validation

- **Trigger UI**
  - User sửa form → `errorList.length > 0` → nút proceed/default phụ disabled; StatusMessage / `#alert` hiện nút lỗi.

- **State machine**
  ```
  editing
    → [validate fail] errors.occurs=true → proceed disabled
    → [user fix] errors cleared → proceed enabled
    → [proceed click] only when !errors.occurs && !loading
  ```

- **Pseudo-code map to FN**
  ```ts
  // uks.fe QET002:
  // isDisabled: synthesizeValidation.length > 0 || isLoading

  const errors = useErrors();
  const blocked = computed(() => errors.occurs.value || loading.value);
  ```
  ```vue
  <template #alert>
    <c-error v-if="errors.occurs"/>
  </template>
  <template #actions>
    <nts-button text="Thực hiện" variant="primary" :disabled="blocked" @click="submit"/>
  </template>
  ```

- **Cấm**
  - Banner full-width thay `#alert` / `c-error` (R-status-01 · AP-04).
  - Proceed enabled khi `errors.occurs` (AP-11).
  - Submit API bỏ qua validate phía client khi BA yêu cầu hiển thị lỗi trước.

- **Test thủ công 3 bước**
  1. Để trống field bắt buộc → proceed disabled; `#alert` / `c-error` visible.
  2. Sửa đủ → proceed enable.
  3. Click proceed khi disabled → không gọi API.

**Evidence:** uks.fe `qet002/index.vue:11-45`, `R-status-04`; FN `ScreenLayout` + `useErrors`.

---

## I-08 — EmployeeFilter `@on-filter` (pattern only — ADR-FE-01)

- **Trigger UI**
  - Drawer/filter nhân viên giữa toolbar và body; user chọn điều kiện → “Lọc” → `@on-filter` emit payload.

- **State machine**
  ```
  drawer closed
    → [open handle] drawer open (top:142px, z-index 999)
    → [on-filter] loading? → fetch list → update master/table
    → [click-outside / close] drawer closed → focus không steal toolbar Area
  ```

- **Pseudo-code map to FN (tài liệu — KHÔNG implement)**
  ```ts
  // uks.fe QMF003 — pattern tham chiếu khi BA mở ADR-FE-01
  async function onFilterEmployee(data: FilterResult, payload: FilterPayload) {
    await store.loadEmployees(payload);
    refreshGrid(data);
  }
  ```
  **FN hiện tại:** không có `EmployeeFilter` trong Decision Pack — dùng `nts-search-box` / `app-inquiry-layout` criteria cho slice FN; **cấm** copy `employee-range` SCSS/drawer cho đến ticket + BA OK.

- **Cấm**
  - Port component `EmployeeFilter` / drawer `top:142px` vào `uk.fn/**/view/**` (ADR-FE-01 blocked).
  - Thay `#actions` bằng filter drawer.
  - Drawer che toolbar (`top` phải ≥ `heightFixedHeader` 142px uks.fe).

- **Test thủ công 3 bước** *(chỉ khi ADR-FE-01 unlocked)*
  1. Mở filter → không che nút proceed toolbar.
  2. Lọc → grid cập nhật; Area vẫn hoạt động.
  3. Click-outside → drawer đóng.

**Evidence:** uks.fe `qmf003/index.vue:59-103`, `R-drawer-01`, `R-body-08`; ADR [ADR-BLOCKED-NODES.md](../../projects/financial-app/ADR-BLOCKED-NODES.md) ADR-FE-01.

---

## I-09 — Tabindex: Area buttons + dialog footer cycle

- **Trigger UI**
  - Tab/Shift+Tab giữa nút toolbar và footer Yes/No/Cancel; StatusMessage nút lỗi ↔ field (`tabIndex` / `shiftTabIndex`).

- **State machine**
  ```
  focus on Area button[i]
    → Tab → button[i+1] | dialog opens → buttonFocus @300ms on Yes/No
    → Tab cycle footer: Yes → No → Cancel (skip disabled) — isTabInDefault
    → Esc → emit handleKeyDownEsc (optional close)
  ```

- **Pseudo-code map to FN**
  ```vue
  <!-- Area / #actions: explicit tabindex order when >1 proceed/default -->
  <nts-button id="btn-register" tabindex="1" ... />
  <nts-button id="btn-export" tabindex="2" ... />

  <!-- app-shell-dialog footer -->
  <template #actions>
    <nts-button id="dlg-yes" tabindex="1" text="Có" @keydown.tab="cycleFooter"/>
    <nts-button id="dlg-no" tabindex="2" text="Không"/>
  </template>
  ```
  ```ts
  // uks.fe dialog: handleCancelKeydown Tab between btn-yes ↔ btn-no
  // StatusMessage: handleKeydown Tab → tabIndex field id
  ```

- **Cấm**
  - `tabindex="-1"` trên proceed duy nhất của màn (trừ grid internal).
  - Footer actions lệch layout không ở `#actions` slot (R-dlg-04).
  - Phá `retain-focus` modal khi chưa có cycle thay thế.

- **Test thủ công 3 bước**
  1. Tab qua `#actions` theo thứ tự trái→phải; Shift+Tab ngược.
  2. Mở confirm → focus vào `button-focus` target (Yes hoặc No per BA).
  3. Tab chỉ cycle footer, không nhảy ra scrim (3 nút default footer).

**Evidence:** uks.fe `area/area.i.ts:8`, `dialog/index.vue:566-618,698-722`, `status-message/index.vue:232-242`; FN `NtsDialog` retain-focus.

---

## I-10 — `#actions` chỉ mở dialog (explain / detail / confirm)

- **Trigger UI**
  - Nút “Giải thích”, “Chi tiết”, “Tùy chọn”, “Xóa” trên function bar.

- **State machine**
  ```
  idle
    → [action click] toggle dialog ref | shellConfirm | getDialogService
    → dialog opened (content in app-shell-dialog body)
    → [close] ref=false — content-area unchanged layout
  ```

- **Pseudo-code map to FN**
  ```vue
  <template #actions>
    <nts-button text="Giải thích chỉ số" @click="() => vm.toggleExplain()"/>
  </template>
  <app-shell-dialog v-model="vm.explainOpen" :title="explainTitle()">
    <!-- body explain — NOT v-if panel in grid -->
    <template #actions>
      <nts-button text="Đóng" variant="primary" @click="() => vm.closeExplain()"/>
    </template>
  </app-shell-dialog>
  ```

- **Cấm**
  - `#actions` set `inlineExplainOpen=true` expand dưới KPI/grid (AP-06).
  - Duplicate title+paragraph inline thay dialog khi nội dung > 2 câu hoặc có bảng.
  - Wizard step nav trong `#actions` (dùng `layout="wizard"` + `nts-wizard` body — ADR-FE-03).

- **Test thủ công 3 bước**
  1. Click “Giải thích” → dialog mở; body màn không giãn chiều cao.
  2. Đóng dialog → layout grid/metric giữ nguyên scroll position.
  3. Grep màn: không `v-if="showExplain"` khối lớn trong default slot khi đã có dialog.

**Evidence:** `CFN/001/a/a/index.vue:77-94,266-294`; `AppPageLayout.vue` `#actions` Teleport; contract AP-06 · R-dlg-01.

### I-10b — Master-detail CRUD: Thêm/Xóa trên `#actions` (không list-actions)

- **Trigger UI**
  - Màn master-detail (CF-101/102/103, DATA-101, FORM-101, CFO-102…): Thêm / Xóa bản ghi.

- **State machine**
  ```
  idle
    → [#actions Thêm] openAdd | select empty form | modalOpen=true (nếu form dialog)
    → [#actions Xóa] shellConfirm | danger dialog → delete → refresh list
    → detail body chỉ edit fields + Lưu (in-panel OK) — không chứa primary list CRUD
  ```

- **Pseudo-code map to FN**
  ```vue
  <template #actions>
    <nts-button text="Thêm …" @click="() => vm.addNew()"/>
    <nts-button text="Xóa …" variant="danger" :disabled="!vm.selectedId"
                @click="() => vm.selectedId && vm.deleteRow(vm.selectedId)"/>
  </template>
  <!-- KHÔNG: <div class="*-a-list-actions"> trong #master -->
  ```
  Form edit phức tạp (TCTD CF-103): `#actions` Thêm + `app-shell-dialog` Lưu/Hủy/Xóa (I-01 · I-03).

- **Cấm**
  - Hàng nút `*-a-list-actions` cạnh grid master (P5 residual).
  - Primary “Thêm” chỉ trong `#master-header` tách khỏi function-bar.

- **Test thủ công 3 bước**
  1. Thêm/Xóa hiện trên function-bar (`#functions-area`), không trong cột list.
  2. Xóa → confirm danger (I-03) rồi mới mutate.
  3. Grep: không còn class `list-actions` trên màn đã migrate.

**Evidence:** `cf/103/a` dialog · `CAS/101/a|102`, `CFN/102/a`, `DAT/101/a`, `FRM/101/a` `#actions`; audit `AP-modal-*`.

---

## Appendix — Bảng map nhanh uks.fe → FN

| Pattern | uks.fe | FN |
|---------|--------|-----|
| Dialog local | `DialogComponent :dialog="ref"` | `<app-shell-dialog v-model>` |
| Dialog imperative | `SETTINGS_SET_NOTIFY` | `getDialogService()` / `shellInfo\|Error\|Confirm` |
| Error list | `StatusMessage` → table dialog | `#alert` + `c-error` + `ScreenLayout` → `nts-error-dialog` |
| Modal screen | `dialogSetup` feature header | `@Bean({ registerOnly: true })` + `ScreenModal` |
| Focus field | `SETTINGS_SET_ELEMENT_FOCUS` / `focusFieldByKey` | `error-focus.ts` / `focusFieldByKey` util (đề xuất mirror helper.ts) |
| Area | `AreaComponent` + `ButtonItem[]` | `#actions` + `nts-button` |

---

## TERMINATION PROMPT 6

- [x] I-01 … I-10 (≥ I-09 theo scope) + I-10b (CRUD `#actions` sau P5)
- [x] Evidence uks.fe + map FN (re-verify 2026-08-01: `default.vue:58-73`, `dialog/index.vue:137-161`, `AppShellDialog`, `CFN/001/a`)
- [x] ADR-FE-05 → DONE (path file này)
- [x] Link README + `fn-screen-shell` skill + rule `.mdc`
- [x] User review — **cấm** migrate màn chỉ vì playbook (chỉ sửa khi ticket / P4–5)

*End of Interaction Playbook — SEAL 2026-08-01 · re-verify session P6*
