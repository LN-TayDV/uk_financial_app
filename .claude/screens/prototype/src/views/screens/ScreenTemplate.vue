<template>
    <div class="screen-wrapper">
        <header v-if="title || subtitle || $slots.actions" class="screen-header">
            <div class="screen-header__meta">
                <h1 v-if="title" class="screen-header__title">{{ title }}</h1>
                <p v-if="subtitle" class="screen-header__subtitle">{{ subtitle }}</p>
            </div>
            <div v-if="$slots.actions" class="screen-header__actions">
                <slot name="actions"/>
            </div>
        </header>
        <main class="screen-content">
            <slot/>
        </main>
    </div>
</template>

<script lang="ts" setup>
interface Props {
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

.screen-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: var(--space-lg);
    padding: var(--space-lg) var(--space-xl) var(--space-sm); border-bottom: 1px solid var(--border, #e5e9f1); background: color-mix(in srgb, var(--card-bg, #fff) 88%, var(--bg, #f5f7fb));
    flex-wrap: wrap;
}

.screen-header__meta {
    min-width: 0;
    flex: 1 1 240px;
}

.screen-header__title {
    margin: 0;
    font-size: clamp(18px, 1.5vw, 22px); letter-spacing: -0.01em;
    font-weight: 700;
    color: var(--text);
    line-height: 1.2;
}

.screen-header__subtitle {
    margin: var(--space-xs) 0 0;
    font-size: var(--font-size-sm);
    color: var(--text-muted);
}

.screen-header__actions {
    display: flex;
    align-items: center;
    gap: var(--space-sm);
    flex-wrap: wrap;
    margin-left: auto;
}

.screen-content {
    flex: 1;
    overflow-y: auto;
    min-width: 0;
    padding: var(--space-xl);
}

.screen-header + .screen-content { padding-top: var(--space-lg); }

/* Responsive */
@media (max-width: 768px) {
    .screen-header {
        padding: var(--space-md) var(--space-md) 0;
    }
    .screen-content {
        padding: var(--space-md);
    }
}
</style>