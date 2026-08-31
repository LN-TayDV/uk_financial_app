<script lang="ts" setup>
/** dialog-ko-ext / ntsDialogEx centerUp  Ecấu trúc jQuery UI .ui-dialog */
import {computed, nextTick, onBeforeUnmount, ref, watch} from 'vue';
import {centerDialogElement, enableDialogDrag} from './dialog-drag';
import {resolveOverlayBoxStyle} from './dialog-overlay-size';
import {acquireLayoutModalLock, scheduleReleaseLayoutModalLock} from '../layout/layout-modal-lock';

defineOptions({name: 'NtsDialog'});

const props = withDefaults(
    defineProps<{
        modelValue?: boolean;
        title?: string;
        width?: number | string;
        modal?: boolean;
        /** Dialog lỗi (ui-dialog-error) */
        error?: boolean;
        /** Kéo bằng title bar (mặc định legacy jQuery UI dialog) */
        draggable?: boolean;
        /** Click overlay đềEđóng (mặc định: không đóng  EchềEnút rõ ràng) */
        closeOnOverlayClick?: boolean;
        /** Class bềEsung ui-dialog */
        dialogClass?: string;
        /**
         * layer  ETeleport + overlay�E�既定！E         * panel  E親モーダル layer 冁E�E前面パネル�E�Error list 等！E         */
        compose?: 'layer' | 'panel';
    }>(),
    {
        modelValue: false,
        modal: true,
        width: 480,
        error: false,
        draggable: true,
        closeOnOverlayClick: false,
        dialogClass: '',
        compose: 'layer',
    },
);

const emit = defineEmits<{
    'update:modelValue': [open: boolean];
    close: [];
}>();

const close = () => {
    emit('update:modelValue', false as any);
    emit('close');
};

const onOverlayClick = (): void => {
    if (props.closeOnOverlayClick) {
        close();
    }
};

const dialogStyle = computed(() => resolveOverlayBoxStyle(props.width));

const dialogRef = ref<any>(null);
let destroyDrag: (() => void) | undefined;
let releaseLayoutLock: (() => void) | undefined;
let positionTimer: ReturnType<typeof setTimeout> | undefined;

const clearPositionTimer = () => {
    if (positionTimer != null) {
        clearTimeout(positionTimer);
        positionTimer = undefined;
    }
};

const setupDialogPosition = async () => {
    await nextTick();
    const dialog = dialogRef.value as HTMLElement | null;
    if (!dialog || !props.modelValue) return;

    // Ẩn trước khi layout lần đầu ổn định  Etránh nhảy chiều cao contents-area phía sau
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
    (open) => {
        if (open) {
            if (props.modal) {
                releaseLayoutLock?.();
                releaseLayoutLock = acquireLayoutModalLock();
            }
            void setupDialogPosition();
        } else {
            destroyDrag?.();
            destroyDrag = undefined;
            clearPositionTimer();
            if (props.modal) {
                releaseLayoutLock?.();
                releaseLayoutLock = undefined;
                scheduleReleaseLayoutModalLock();
            }
        }
    },
    {immediate: true},
);

onBeforeUnmount(() => {
    clearPositionTimer();
    destroyDrag?.();
    destroyDrag = undefined;
    releaseLayoutLock?.();
    releaseLayoutLock = undefined;
    scheduleReleaseLayoutModalLock();
});

/** ntsDialogEx centerUp  Ecăn giữa dialog lồng / trong iframe */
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

defineExpose({centerUp, getDialogElement: () => dialogRef.value as HTMLElement | null});
</script>

<template>
    <div
        v-if="compose === 'panel' && modelValue"
        ref="dialogRef"
        :aria-modal="modal"
        :class="{ 'ui-dialog-error': error, [dialogClass]: !!dialogClass, 'nts-dialog-panel': true }"
        :style="dialogStyle"
        class="ui-dialog ui-widget ui-widget-content ui-front no-close-btn"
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
            <div class="ui-dialog-buttonset">
                <slot name="footer"/>
            </div>
        </div>
    </div>

    <Teleport v-else to="body">
        <div
            v-if="modelValue"
            class="nts-dialog-layer"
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
                :class="{ 'ui-dialog-error': error, [dialogClass]: !!dialogClass }"
                :style="dialogStyle"
                class="ui-dialog ui-widget ui-widget-content ui-front no-close-btn"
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
                    <div class="ui-dialog-buttonset">
                        <slot name="footer"/>
                    </div>
                </div>
            </div>
            <slot name="layer-front"/>
        </div>
    </Teleport>
</template>
