<template>
    <div class="screen-wrapper">
        <AppSidebar />
        <div class="screen-main">
            <AppHeader :title="title">
                <span v-if="screenId" class="screen-id-badge">{{ screenId }}</span>
            </AppHeader>
            <main class="screen-content">
                <div class="screen-breadcrumb" v-if="screenId">
                    <span>Home</span>
                    <span class="sep">/</span>
                    <span>{{ screenId }}</span>
                </div>
                <slot />
            </main>
        </div>
    </div>
</template>

<script lang="ts" setup>
import AppSidebar from '@/layouts/AppSidebar.vue'
import AppHeader from '@/layouts/AppHeader.vue'

interface Props {
    screenId?: string
    title?: string
}

withDefaults(defineProps<Props>(), {
    screenId: '',
    title: '',
})
</script>

<style scoped>
.screen-wrapper {
    display: flex;
    min-height: 100vh;
    background: var(--bg);
}

.screen-main {
    flex: 1;
    display: flex;
    flex-direction: column;
    min-width: 0;
}

.screen-content {
    flex: 1;
    padding: 24px;
    overflow-y: auto;
}

.screen-breadcrumb {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    color: var(--text-muted);
    margin-bottom: 16px;
}

.screen-breadcrumb .sep {
    color: var(--border);
}

.screen-id-badge {
    font-family: 'JetBrains Mono', Consolas, monospace;
    font-size: 11px;
    font-weight: 600;
    padding: 2px 8px;
    border-radius: 4px;
    background: var(--bg-secondary);
    color: var(--text-muted);
    letter-spacing: 0.05em;
}
</style>
