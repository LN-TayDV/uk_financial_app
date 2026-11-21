<script setup lang="ts">
import { inject, onMounted } from 'vue';
import {
    SCREEN_DIALOG_FOOTER_HOST_KEY,
    SCREEN_DIALOG_REGISTER_FOOTER_KEY,
} from './screen-dialog-context';

defineOptions({ name: 'ScreenDialogFooter' });

const footerHost: any = inject(SCREEN_DIALOG_FOOTER_HOST_KEY, null);
const registerFooter = inject(SCREEN_DIALOG_REGISTER_FOOTER_KEY, null);

onMounted(() => {
    registerFooter?.();
});
</script>

<template>
    <Teleport v-if="footerHost" :to="footerHost">
        <slot />
    </Teleport>
</template>
