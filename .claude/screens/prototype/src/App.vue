<template>
    <div class="finora-app">
        <AppSidebar/>
        <div class="app-main">
            <AppHeader/>
            <main class="app-content">
                <router-view/>
            </main>
            <footer class="app-footer">
                <span>© 2026 UK Financial App — Finora Prototype</span>
            </footer>
        </div>
    </div>
</template>

<script lang="ts" setup>
import AppSidebar from '@/layouts/AppSidebar.vue'
import AppHeader from '@/layouts/AppHeader.vue'
</script>

<style lang="scss">
@use '@/assets/styles/global.scss';

.finora-app {
    min-height: 100vh;
    background: var(--bg);
    display: flex;
}

/* Sidebar is fixed, main takes remaining space */
.app-main {
    flex: 1;
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    margin-left: var(--sidebar-width);
    transition: margin-left 0.2s ease;
}

.finora-app .app-sidebar.collapsed + .app-main {
    margin-left: var(--sidebar-collapsed-width);
}

.app-header {
    /* Header is sticky within app-main */
    z-index: 10;
}

.app-content {
    flex: 1;
    overflow: auto;
    padding: var(--space-xl);
    max-width: 100%;
}

.app-footer {
    height: var(--footer-height);
    background: var(--card-bg);
    border-top: 1px solid var(--border);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: var(--font-size-xs);
    color: var(--text-muted);
    flex-shrink: 0;
}

/* Mobile */
@media (max-width: 1024px) {
    .app-main {
        margin-left: 0;
    }

    .finora-app .app-sidebar.collapsed + .app-main,
    .finora-app .app-sidebar.open + .app-main {
        margin-left: 0;
    }

    .app-content {
        padding: var(--space-lg);
    }
}

@media (max-width: 768px) {
    .app-content {
        padding: var(--space-md);
    }
}
</style>