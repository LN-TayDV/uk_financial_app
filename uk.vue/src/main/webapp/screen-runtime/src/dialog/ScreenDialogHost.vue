<script setup lang="ts">
/**
 * Host dialog toÃ n cá»¥c â€” mountScreen luÃ´n render cáº¡nh mÃ n chÃ­nh.
 *
 * Äá»c state tá»« ntsModal(); khi Ä‘Ã³ng: nháº£ layout lock + gá»i onClosed handlers.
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
