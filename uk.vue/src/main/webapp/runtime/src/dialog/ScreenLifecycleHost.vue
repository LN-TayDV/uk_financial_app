<script setup lang="ts">
/**
 * Modal màn hình phụ — nối lifecycle (@Bean registerScreenView) với View.
 * Modal: getModel(screenId) + setupView() trong index.vue; constraints qua buildScreenLifecycle.
 */
import { getScreenMainLifecycle } from '../mvvm/lifecycle/screen-lifecycle-registry';
import { useScreenLifecycle } from '../mvvm/lifecycle/use-screen-lifecycle';

const props = defineProps<{
    screenPath: string;
}>();

const lifecycle = getScreenMainLifecycle(props.screenPath);

if (lifecycle) {
    useScreenLifecycle(lifecycle);
} else {
    console.warn(`[screen-lifecycle] No lifecycle registered for: ${props.screenPath}`);
}
</script>

<template>
    <slot />
</template>
