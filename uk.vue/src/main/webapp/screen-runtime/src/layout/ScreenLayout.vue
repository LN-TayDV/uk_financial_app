<script lang="ts" setup>
// Shell màn hình — cấu trúc DOM như demo001.a.vm, v.v.
import {computed, onMounted, provide, ref, useSlots, watch} from 'vue';
import {
  ERROR_SCOPE_KEY,
  getErrors,
  getParentDisplayErrors,
  hideParentErrorDialog,
  modalErrorsActive,
  openParentErrorDialog,
  parentErrorDialogOpen,
  pruneOrphanErrors,
} from 'nts.uk.vue.web';
import type {ScreenLayoutOptions} from './screen-layout.types';

defineOptions({name: 'ScreenLayout'});

const props = withDefaults(defineProps<ScreenLayoutOptions>(), {
  userName: 'ユーザー',
  companyName: '',
  screenTitle: true,
  showErrorButton: true,
  fixedHeight: true,
});

provide(ERROR_SCOPE_KEY, 'screen');

const slots = useSlots();

const errorVm = getErrors();
const screenErrorDialogOpen = ref(false);

const screenDisplayErrors = computed(() => {
  if (modalErrorsActive.value) {
    return getParentDisplayErrors();
  }
  return errorVm.displayErrors.value;
});

/** Thanh function phía trên — có toolbar, hoặc không footer (chỉ hàng lỗi) */
const showTopFunctionBar = computed(
    () => !!slots.toolbar || !slots.footer,
);

/** c-error — ưu tiên function area trên; không toolbar thì hiện ở footer */
const showErrorInTopFunctionBar = computed(
    () => props.showErrorButton && (!!slots.toolbar || !slots.footer),
);

const showErrorInFooterFunctionBar = computed(
    () => props.showErrorButton && !!slots.footer && !slots.toolbar,
);

watch(
    () =>
        modalErrorsActive.value
            ? parentErrorDialogOpen.value
            : errorVm.showDialog.value,
    (open) => {
      screenErrorDialogOpen.value = open;
    },
    {immediate: true},
);

watch(screenErrorDialogOpen, (open) => {
  if (modalErrorsActive.value) {
    if (open) {
      openParentErrorDialog();
    } else {
      hideParentErrorDialog();
    }
    return;
  }
  if (open) {
    errorVm.open();
  } else {
    errorVm.hide();
  }
});

const headerPgName = computed(() =>
    typeof props.screenTitle === 'string' ? props.screenTitle : undefined,
);

onMounted(() => {
  // HMR / SPA — dọn lỗi orphan ngoài DOM hiện tại
  pruneOrphanErrors();
});
</script>

<template>
  <ui-kiban-layout>
    <nts-error-dialog
        v-model="screenErrorDialogOpen"
        :errors="screenDisplayErrors as any"
    />
  </ui-kiban-layout>

  <ui-master-layout>
    <template #header>
      <slot name="header">
        <ui-header
            :company-name="companyName"
            :pg-name="headerPgName"
            :user-name="userName"
        />
        <header-navigation-menu/>
      </slot>
    </template>

    <ui-function-bar
        v-if="showTopFunctionBar"
        :show-error-button="showErrorInTopFunctionBar"
        :title="false"
        button-group
    >
      <slot v-if="$slots.toolbar" name="toolbar"/>
    </ui-function-bar>

    <ui-contents :fixed-height="fixedHeight">
      <div class="one-panel uk-app-screen-body">
        <div class="uk-app-shell-grid">
          <aside class="uk-app-shell-grid__notify">
            <uk-notification-widget/>
          </aside>
          <div class="uk-app-shell-grid__content">
            <slot/>
          </div>
        </div>
      </div>
    </ui-contents>

    <ui-function-bar
        v-if="$slots.footer"
        :show-error-button="showErrorInFooterFunctionBar"
        :title="false"
        button-group
        position="bottom"
    >
      <slot name="footer"/>
    </ui-function-bar>
  </ui-master-layout>
</template>
