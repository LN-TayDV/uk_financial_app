<script setup lang="ts">
/**
 * Dialog mÃ n hÃ¬nh â€” hai cháº¿ Ä‘á»™:
 * - `screen="ffr/001/b"` â€” load VM mÃ n phá»¥ + lifecycle host
 * - KhÃ´ng cÃ³ screen â€” nts-dialog thÆ°á»ng (slot tÃ¹y Ã½)
 *
 * Luá»“ng má»Ÿ modal:
 * [1] watch screen â†’ load/cache SFC + prepareModalScreenVm
 * [2] ScreenLifecycleHost â†’ init/mount/destroy @Bean
 * [3] provide params/close â†’ useScreenModal trong VM
 * [4] Ä‘Ã³ng â†’ setScreenModalCloseData â†’ finishClose (Host)
 */
import { NtsDialog, NtsErrorDialog, ERROR_SCOPE_KEY, getErrors } from 'nts.uk.vue.web';
import type { Component } from 'vue';
import { computed, onBeforeUnmount, provide, ref, shallowRef, watch } from 'vue';
import { resolveScreenDialogTitle } from './screen-dialog-title';
import { loadScreenVm } from '../mvvm/view/loaders/load-screen-vm';
import { prepareModalScreenVm } from '../mvvm/view-model/prepare-modal-screen-vm';
import { getCachedScreenVm } from '../mvvm/assets/screen-cache';
import { beginScreenModalErrors, endScreenModalErrors } from './screen-modal-errors';
import {
    SCREEN_DIALOG_CLOSE_KEY,
    SCREEN_DIALOG_FOOTER_HOST_KEY,
    SCREEN_DIALOG_PARAMS_KEY,
    SCREEN_DIALOG_REGISTER_FOOTER_KEY,
} from './screen-dialog-context';
import ScreenLifecycleHost from './ScreenLifecycleHost.vue';
import { setScreenModalCloseData } from './screen-modal-service';

defineOptions({ name: 'ScreenDialog', inheritAttrs: false });

const props = withDefaults(
    defineProps<{
        modelValue?: boolean;
        /** Path mÃ n hÃ¬nh phá»¥ â€” vÃ­ dá»¥: `ffr/001/b` */
        screen?: string;
        /** Param truyá»n cho mÃ n hÃ¬nh phá»¥ (tham sá»‘ thá»© 2 cá»§a ntsModal imperative) */
        params?: unknown;
        title?: string;
        width?: number | string;
        modal?: boolean;
        error?: boolean;
        draggable?: boolean;
        closeOnOverlayClick?: boolean;
    }>(),
    {
        modelValue: false,
        modal: true,
        width: 520,
        error: false,
        draggable: true,
        closeOnOverlayClick: false,
    },
);

const open = defineModel<boolean>({ default: false });

provide(ERROR_SCOPE_KEY, 'modal');

const errorVm = getErrors();
const errorDialogOpen = ref(false);

watch(
    () => errorVm.showDialog.value,
    (dialogOpen) => {
        errorDialogOpen.value = dialogOpen;
    },
    { immediate: true },
);

watch(errorDialogOpen, (dialogOpen) => {
    if (dialogOpen) {
        errorVm.open();
    } else {
        errorVm.hide();
    }
});

const loadedVm: any = shallowRef<Component | null>(null);
const footerHostRef = ref<HTMLElement | null>(null);
const hasCustomFooter = ref(false);

const isScreenMode = computed(() => Boolean(props.screen));

/** Chá»‰ hiá»ƒn thá»‹ sau khi load xong VM mÃ n hÃ¬nh phá»¥ â€” trÃ¡nh nháº£y chiá»u cao */
const dialogVisible = computed({
    get: () => open.value && (!isScreenMode.value || loadedVm.value != null),
    set: (visible: boolean) => {
        if (!visible) {
            open.value = false as any;
        }
    },
});

const resolvedTitle = computed(() => {
    if (props.screen) {
        return resolveScreenDialogTitle(props.screen);
    }
    return props.title ?? '';
});

const closeDialog = (data?: unknown): void => {
    setScreenModalCloseData(data);
    open.value = false as any;
};

provide(SCREEN_DIALOG_PARAMS_KEY, computed(() => props.params));
provide(SCREEN_DIALOG_CLOSE_KEY, closeDialog);
provide(SCREEN_DIALOG_FOOTER_HOST_KEY, footerHostRef);
provide(SCREEN_DIALOG_REGISTER_FOOTER_KEY, () => {
    hasCustomFooter.value = true;
});

watch(
    () => props.screen,
    async (viewPath) => {
        hasCustomFooter.value = false;
        if (!viewPath) {
            loadedVm.value = null;
            return;
        }
        // [1] SFC cache â€” VM váº«n recreate (trÃ¡nh state/param cÅ©)
        const cached = getCachedScreenVm(viewPath);
        if (cached) {
            prepareModalScreenVm(viewPath);
            loadedVm.value = cached;
            return;
        }
        loadedVm.value = null;
        try {
            loadedVm.value = await loadScreenVm(viewPath);
        } catch (error) {
            console.error(`[ntsModal] Failed to load screen: ${viewPath}`, error);
            open.value = false as any;
        }
    },
    { immediate: true },
);

watch(
    () => open.value,
    (active, wasActive) => {
        if (active) {
            beginScreenModalErrors();
            return;
        }
        if (wasActive) {
            endScreenModalErrors();
        }
    },
    { immediate: true },
);

onBeforeUnmount(() => {
    if (open.value) {
        endScreenModalErrors();
    }
});
</script>

<template>
    <NtsDialog
        v-model="dialogVisible"
        :close-on-overlay-click="closeOnOverlayClick"
        :draggable="draggable"
        :error="error"
        :modal="modal"
        :title="isScreenMode ? resolvedTitle : title"
        :width="width"
    >
        <template #layer-front>
            <NtsErrorDialog
                v-model="errorDialogOpen"
                :errors="errorVm.displayErrors.value as any"
                compose="panel"
            />
        </template>

        <ScreenLifecycleHost v-if="isScreenMode && loadedVm && screen" :screen-path="screen">
            <component :is="loadedVm" v-model="open" />
        </ScreenLifecycleHost>
        <slot v-else />

        <template v-if="!isScreenMode && $slots.title" #title>
            <slot name="title" />
        </template>

        <template v-if="isScreenMode || $slots.footer" #footer>
            <template v-if="isScreenMode">
                <ui-function-bar
                    :show-error-button="true"
                    :title="false"
                    button-group
                    class="screen-dialog-function-bar"
                    error-scope="modal"
                    position="bottom"
                >
                    <div ref="footerHostRef" class="screen-dialog-footer-host" />
                    <button
                        v-if="!hasCustomFooter"
                        type="button"
                        class="normal large"
                        @click="closeDialog"
                    >
                        é–‰ã˜ã‚‹
                    </button>
                </ui-function-bar>
            </template>
            <ui-function-bar
                v-else
                :show-error-button="true"
                :title="false"
                button-group
                class="screen-dialog-function-bar"
                error-scope="modal"
                position="bottom"
            >
                <slot name="footer" />
            </ui-function-bar>
        </template>
    </NtsDialog>
</template>
