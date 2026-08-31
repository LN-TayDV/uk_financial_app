/**
 * Catalog — Dialog / Modal code snippets（実装と同期）
 * @common/vue-ui: NtsDialog / NtsModal
 * @common/screen: ntsModal / useScreenModal
 */

/** nts-dialog — 確認・通知・小フォーム（既定 width 480） */
export const NTS_DIALOG_USAGE = `import { getDialogService, getErrors } from 'nts.uk.vue.web';

<!-- 汎用ダイアログ — 背面は自動ブロック（close は明示ボタン推奨） -->
<nts-dialog
    v-model="open"
    title="Confirm"
    :width="400"
    :close-on-overlay-click="false"
>
  <p>Continue?</p>
  <template #footer>
    <button type="button" class="yes large" @click="onYes">Yes</button>
    <button type="button" class="no large" @click="open = false">No</button>
  </template>
</nts-dialog>

<!-- エラー一覧 -->
<nts-error-dialog v-model="open" :errors="errorVm.displayErrors.value" />

<!-- 通知 API（ホストで setDialogService 登録後） -->
await getDialogService().info({ message: 'Saved.' });
await getDialogService().caution({ message: 'Cannot undo.' });
await getDialogService().error({ message: 'Invalid input.' });
const ok = await getDialogService().confirm({ message: 'Run?' });`;

/** nts-modal — 大きいプレビュー（width + height） */
export const NTS_MODAL_BASIC_USAGE = `<nts-modal
    v-model="previewOpen"
    title="Layout preview"
    width="min(1120px, 94vw)"
    height="min(720px, 88vh)"
    :modal="true"
    :draggable="true"
    :close-on-overlay-click="false"
    dialog-class="optional-extra-class"
>
  <!-- プレビュー本体 -->
  <app-page-layout title="Account inquiry">
    <nts-t-grid ... />
  </app-page-layout>

  <template #footer>
    <button type="button" class="no large" @click="previewOpen = false">Close</button>
  </template>
</nts-modal>`;

/** コンポーネント比較 */
export const DIALOG_MODAL_COMPARE = `Component          | Use case                    | Layer
-------------------|-----------------------------|------------------
nts-dialog         | Confirm / alert / small form| .nts-dialog-layer
nts-modal          | Wide layout preview         | .nts-modal-layer
ntsModal()         | Imperative sub-screen       | ScreenDialogHost
getDialogService() | info / caution / error      | (service overlay)`;

/** 副画面 — imperative API */
export const NTS_MODAL_IMPERATIVE_USAGE = `// 呼び出し側（メイン画面 VM / handler）
import { ntsModal } from '@common/screen';

ntsModal('ffr/001/b', { voucherId: 'PV-1001' }, { width: 720 }).onClosed((data) => {
  // data — TResult tự suy từ path + ScreenModal<...> của màn phụ
  if (data?.saved) this.reloadGrid();
});

// 副画面 VM — setupView() で毎回 bind（registerOnly: true）
import { useScreenModal } from '@common/screen';

setupView(): void {
  const { params, close } = useScreenModal<
    { voucherId: string },
    { saved: boolean }
  >();
  // params.value.voucherId
  // close({ saved: true }) → onClosed に渡る
}`;

/** Catalog — FINANCIAL LAYOUTS 大モーダル配線 */
export const FIN_LAYOUT_MODAL_WIRING_USAGE = `// index.vue
const vm = getModel('DEMO001_A');
const finLayoutModalOpen = vmModel(vm, 'finLayoutModalOpen');
const finLayoutModalNavId = vmReadonly(() => vm.finLayoutModalNavId);

<CatalogFinLayoutModal
    v-model="finLayoutModalOpen"
    :nav-item-id="finLayoutModalNavId"
/>

// demo001.a.vm.ts
readonly finLayoutModalOpen = ref(false);
readonly finLayoutModalNavId = ref<string | null>(null);

onNavSelect(item: CatalogNavItem): void {
  if (this.finLayoutModalOpen.value) return; // モーダル中は nav 無効

  if (isFinLayoutNavItem(item)) {
    this.finLayoutModalNavId.value = item.id;
    this.finLayoutModalOpen.value = true;
    return;
  }
  this.finLayoutModalOpen.value = false;
  this.finLayoutModalNavId.value = null;
  // ... 通常ページ遷移
}

// CatalogFinLayoutModal.vue
<nts-modal
    :model-value="modelValue"
    :title="title"
    width="min(1120px, 94vw)"
    height="min(720px, 88vh)"
    dialog-class="catalog-fin-layout-modal"
    :close-on-overlay-click="false"
    @update:model-value="emit('update:modelValue', $event)"
>
  <CatalogFinLayoutPreviewHost
      v-if="modelValue && navItemId"
      :nav-item-id="navItemId"
  />
  <template #footer>
    <button type="button" class="no large" @click="close">Close</button>
  </template>
</nts-modal>`;

/** モーダル表示中の挙動（@common/vue-ui layout-modal-lock） */
export const MODAL_BEHAVIOR_NOTES = `Blocking behavior (NtsDialog / NtsModal / ntsModal):
• open + modal:true → acquireLayoutModalLock()
• html.uk-vue-modal-open + #app[inert] + #app * pointer-events:none
• Overlay — .nts-dialog-layer / .nts-modal-layer cover full viewport (z-index 10000001)
• close-on-overlay-click — default false; catalog uses explicit Close only
• Demo CSS — catalog-theme.scss: padding/width only (visual style = common)

Props (NtsModal):
  modelValue, title, width, height, modal, draggable,
  closeOnOverlayClick, dialogClass`;

/** Feedback & Dialog page — 全文 snippet */
export const DIALOG_CATALOG_USAGE = `${NTS_DIALOG_USAGE}

---

${NTS_MODAL_BASIC_USAGE}

---

${DIALOG_MODAL_COMPARE}

---

${MODAL_BEHAVIOR_NOTES}`;

/** Financial layouts modal — inject 用全文 */
export const FIN_LAYOUT_MODAL_USAGE = `${NTS_MODAL_BASIC_USAGE}

---

${FIN_LAYOUT_MODAL_WIRING_USAGE}

---

${NTS_MODAL_IMPERATIVE_USAGE}

---

${MODAL_BEHAVIOR_NOTES}`;
