<template>
    <div class="screen-wrapper">
        <main class="screen-content">
            <slot/>
        </main>
    </div>
</template>

<script lang="ts" setup>
interface Props {
    // Kept for backward compatibility but no longer rendered
    screenId?: string
    title?: string
    subtitle?: string
}

withDefaults(defineProps<Props>(), {
    screenId: '',
    title: '',
    subtitle: '',
})
</script>

<style scoped>
.screen-wrapper {
    display: flex;
    flex-direction: column;
    min-height: 100%;
    background: var(--bg);
}

.screen-content {
    flex: 1;
    overflow-y: auto;
    min-width: 0;
    padding: var(--space-xl);
}

/* Responsive */
@media (max-width: 768px) {
    .screen-content {
        padding: var(--space-md);
    }
}
</style>