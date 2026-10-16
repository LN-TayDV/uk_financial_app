<template>
    <div class="screen-wrapper">
        <header v-if="title || subtitle || breadcrumb?.length" class="page-header">
            <nav v-if="breadcrumb?.length" aria-label="Breadcrumb" class="page-breadcrumb">
                <ol>
                    <li v-for="(item, idx) in breadcrumb" :key="idx">
                        <router-link v-if="item.to" :to="item.to">{{ item.label }}</router-link>
                        <span v-else>{{ item.label }}</span>
                        <span v-if="idx < breadcrumb.length - 1" aria-hidden="true" class="bc-sep">›</span>
                    </li>
                </ol>
            </nav>

            <div class="page-header__row">
                <div class="page-header__left">
                    <h1 v-if="title" class="page-title">{{ title }}</h1>
                    <p v-if="subtitle" class="page-subtitle">{{ subtitle }}</p>
                </div>
                <div v-if="$slots.actions" class="page-header__actions">
                    <slot name="actions"/>
                </div>
            </div>
        </header>

        <main class="screen-content">
            <slot/>
        </main>
    </div>
</template>

<script lang="ts" setup>
interface BreadcrumbItem {
    label: string
    to?: string
}

interface Props {
    /** Business title — shown as the page H1. Avoid passing a technical screen id here. */
    title?: string
    /** Short description under the title. */
    subtitle?: string
    /** Optional breadcrumb. Each item is {label, to?}. */
    breadcrumb?: BreadcrumbItem[]
}

withDefaults(defineProps<Props>(), {
    title: '',
    subtitle: '',
    breadcrumb: () => [],
})
</script>

<style scoped>
.screen-wrapper {
    display: flex;
    flex-direction: column;
    min-height: 100%;
    background: var(--bg);
}

.page-header {
    padding: 20px var(--space-xl) 0;
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.page-breadcrumb ol {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    font-size: var(--font-size-xs);
    color: var(--text-muted);
}

.page-breadcrumb li {
    display: inline-flex;
    align-items: center;
    gap: 6px;
}

.page-breadcrumb a {
    color: var(--text-muted);
    text-decoration: none;
}

.page-breadcrumb a:hover {
    color: var(--primary);
    text-decoration: underline;
}

.bc-sep {
    color: var(--text-lv3);
}

.page-header__row {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 16px;
    flex-wrap: wrap;
}

.page-header__left {
    min-width: 0;
    flex: 1 1 auto;
}

.page-title {
    font-size: var(--font-size-2xl);
    font-weight: 700;
    line-height: 1.2;
    letter-spacing: -0.02em;
    color: var(--text);
    margin: 0;
}

.page-subtitle {
    font-size: var(--font-size-base);
    color: var(--text-muted);
    margin-top: 4px;
}

.page-header__actions {
    display: flex;
    gap: 8px;
    align-items: center;
    flex-wrap: wrap;
}

.screen-content {
    flex: 1;
    overflow-y: auto;
    min-width: 0;
    padding: var(--space-xl);
}

/* Responsive */
@media (max-width: 768px) {
    .page-header {
        padding: 16px var(--space-md) 0;
    }
    .screen-content {
        padding: var(--space-md);
    }
}
</style>