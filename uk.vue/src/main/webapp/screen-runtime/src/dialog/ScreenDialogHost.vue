<script setup lang="ts">
/**
 * Host dialog toàn cục — mountScreen luôn render cạnh màn chính.
 *
 * Đọc state từ ntsModal(); khi đóng: nhả layout lock + gọi onClosed handlers.
 */
import {onBeforeUnmount, watch} from 'vue';
import ScreenDialog from './ScreenDialog.vue';
import {finishClose, unlockScreenModalBackdrop, useScreenModalState} from './screen-modal-service';

const state = useScreenModalState();

watch(
    () => state.open,
    (open) => {
        if (open) {
            return;
        }

        unlockScreenModalBackdrop();
        finishClose();
    },
);

onBeforeUnmount(() => {
    unlockScreenModalBackdrop();
});
</script>

<template>
    <ScreenDialog
        v-if="state.screen"
        v-model="state.open"
        :draggable="state.draggable"
        :error="state.error"
        :modal="state.modal"
        :params="state.params"
        :screen="state.screen"
        :width="state.width"
    />
</template>
