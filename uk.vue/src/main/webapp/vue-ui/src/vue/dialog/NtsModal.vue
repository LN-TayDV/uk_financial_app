<script lang="ts" setup>
/** å¤§ãã„ãƒ—ãƒ¬ãƒ“ãƒ¥ãƒ¼å‘ã‘å…±é€šãƒ¢ãƒ¼ãƒ€ãƒ« â€Ents-dialog åŒåž‹ + width / height */
import {computed, nextTick, onBeforeUnmount, provide, ref, watch} from 'vue';
import {centerDialogElement, enableDialogDrag} from './dialog-drag';
import {resolveOverlayBoxStyle} from './dialog-overlay-size';
import {acquireLayoutModalLock, scheduleReleaseLayoutModalLock} from '../layout/layout-modal-lock';
import {beginModalErrors, endModalErrors, ERROR_SCOPE_KEY, getErrors} from '../errors';
import NtsErrorDialog from './NtsErrorDialog.vue';
import UiFunctionBar from '../layout/UiFunctionBar.vue';

defineOptions({name: 'NtsModal'});

const props = withDefaults(
    defineProps<{
        modelValue?: boolean;
        title?: string;
        width?: number | string;
        height?: number | string;
        modal?: boolean;
        /** ã‚¿ã‚¤ãƒˆãƒ«ãƒï¿½Eã§ãƒ‰ãƒ©ãƒEï¿½ï¿½ */
        draggable?: boolean;
        /** ã‚ªãƒ¼ãƒï¿½Eãƒ¬ã‚¤ã‚¯ãƒªãƒEï¿½ï¿½ã§é–‰ã˜ã‚E*/
        closeOnOverlayClick?: boolean;
        /** ui-dialog è¿½åŠ ã‚¯ãƒ©ã‚¹ */
        dialogClass?: string;
    }>(),
    {
        modelValue: false,
        modal: true,
        width: 'min(1120px, 94vw)',
        height: 'min(720px, 88vh)',
        draggable: true,
        closeOnOverlayClick: false,
        dialogClass: '',
    },
);

const emit = defineEmits<{
    'update:modelValue': [open: boolean];
    close: [];
}>();

provide(ERROR_SCOPE_KEY, 'modal');

const errorVm = getErrors();
const errorDialogOpen = ref(false);

watch(
    () => errorVm.showDialog.value,
    (dialogOpen) => {
        errorDialogOpen.value = dialogOpen;
    },
    {immediate: true},
);

watch(errorDialogOpen, (dialogOpen) => {
    if (dialogOpen) {
        errorVm.open();
    } else {
        errorVm.hide();
    }
});

const close = () => {
    emit('update:modelValue', false as any);
    emit('close');
};

const onOverlayClick = (): void => {
    if (props.closeOnOverlayClick) {
        close();
    }
};

const dialogStyle = computed(() => resolveOverlayBoxStyle(props.width, props.height));

const dialogRef = ref<HTMLElement | null>(null);
let destroyDrag: (() => void) | undefined;
let releaseLayoutLock: (() => void) | undefined;
let positionTimer: number | undefined;

const clearPositionTimer = () => {
    if (positionTimer != null) {
        clearTimeout(positionTimer);
        positionTimer = undefined;
    }
};

const setupDialogPosition = async () => {
    await nextTick();
    const dialog = dialogRef.value;
    if (!dialog || !props.modelValue) return;

    dialog.classList.add('disappear');
    clearPositionTimer();

    positionTimer = window.setTimeout(async () => {
        positionTimer = undefined;
        if (!props.modelValue || !dialogRef.value) return;
        centerDialogElement(dialogRef.value);
        dialogRef.value.classList.remove('disappear');
        if (props.draggable) {
            destroyDrag?.();
            destroyDrag = await enableDialogDrag(dialogRef.value);
        }
    }, 33);
};

watch(
    () => props.modelValue,
    (open, wasOpen) => {
        if (open) {
            beginModalErrors();
            if (props.modal) {
                releaseLayoutLock?.();
                releaseLayoutLock = acquireLayoutModalLock();
            }
            void setupDialogPosition();
            return;
        }

        if (wasOpen) {
            endModalErrors();
        }

        destroyDrag?.();
        destroyDrag = undefined;
        clearPositionTimer();
        if (props.modal) {
            releaseLayoutLock?.();
            releaseLayoutLock = undefined;
            scheduleReleaseLayoutModalLock();
        }
    },
    {immediate: true},
);

onBeforeUnmount(() => {
    if (props.modelValue) {
        endModalErrors();
    }
    clearPositionTimer();
    destroyDrag?.();
    destroyDrag = undefined;
    releaseLayoutLock?.();
    releaseLayoutLock = undefined;
    scheduleReleaseLayoutModalLock();
});

/** ntsDialogEx centerUp â€Eãƒã‚¹ãƒˆãƒ¢ãƒ¼ãƒ€ãƒ«ç”¨ */
function centerUp(winContainer?: { isRoot?: boolean; $dialog?: HTMLElement | null }): void {
    const dialog = (dialogRef.value?.closest("div[role='dialog']") ??
        dialogRef.value) as HTMLElement | null;
    if (!dialog) return;

    dialog.classList.add('disappear');

    window.setTimeout(() => {
        if (winContainer && !winContainer.isRoot && winContainer.$dialog) {
            const parentDialog = winContainer.$dialog.closest("div[role='dialog']") as HTMLElement | null;
            const offset = parentDialog?.getBoundingClientRect();
            if (offset) {
                centerDialogElement(dialog);
                const rect = dialog.getBoundingClientRect();
                dialog.style.top = `${offset.top + (offset.height - rect.height) / 2}px`;
                dialog.style.left = `${offset.left + (offset.width - rect.width) / 2}px`;
                dialog.classList.remove('disappear');
                return;
            }
        }
        centerDialogElement(dialog);
        dialog.classList.remove('disappear');
    }, 33);
}

defineExpose({centerUp, getDialogElement: () => dialogRef.value});
</script>

<template>
    <Teleport to="body">
        <div
            v-if="modelValue"
            class="nts-modal-layer"
            @click.self="onOverlayClick"
            @mousedown.self.prevent
        >
            <div
                v-if="modal"
                class="ui-widget-overlay ui-front"
                @click="onOverlayClick"
            />
            <div
                ref="dialogRef"
                :aria-modal="modal"
                :class="{ [dialogClass]: !!dialogClass }"
                :style="dialogStyle"
                class="ui-dialog ui-widget ui-widget-content ui-front nts-modal no-close-btn"
                role="dialog"
                tabindex="-1"
            >
                <div v-if="title || $slots.title" class="ui-dialog-titlebar ui-widget-header ui-corner-all">
                    <span class="ui-dialog-title">
                        <slot name="title">{{ title }}</slot>
                    </span>
                </div>
                <div class="ui-dialog-content ui-widget-content">
                    <slot/>
                </div>
                <div v-if="$slots.footer" class="ui-dialog-buttonpane ui-widget-content">
                    <UiFunctionBar
                        :show-error-button="true"
                        :title="false"
                        button-group
                        class="nts-modal-function-bar"
                        error-scope="modal"
                        position="bottom"
                    >
                        <slot name="footer"/>
                    </UiFunctionBar>
                </div>
            </div>
            <NtsErrorDialog
                v-model="errorDialogOpen"
                :errors="errorVm.displayErrors.value as any"
                compose="panel"
            />
        </div>
    </Teleport>
</template>
