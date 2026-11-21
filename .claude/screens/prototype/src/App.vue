<template>
    <div class="finora-app">
        <AppSidebar ref="sidebarRef"/>
        <div class="app-main">
            <AppHeader/>
            <main class="app-content">
                <AppBreadcrumb/>
                <router-view v-slot="{Component}">
                    <component :is="Component"/>
                </router-view>
            </main>
            <AppFooter/>
        </div>
        <ModalHost ref="modalHostRef"/>
    </div>
</template>

<script lang="ts" setup>
import {ref, onMounted} from 'vue'
import AppSidebar from '@/layouts/AppSidebar.vue'
import AppHeader from '@/layouts/AppHeader.vue'
import AppFooter from '@/layouts/AppFooter.vue'
import AppBreadcrumb from '@/components/ui/AppBreadcrumb.vue'
import ModalHost from '@/components/ui/ModalHost.vue'
import {provideModalHost, type ModalHostInstance} from '@/composables/useModalHost'

const sidebarRef = ref<InstanceType<typeof AppSidebar> | null>(null)
const modalHostRef = ref<InstanceType<typeof ModalHost> | null>(null)

onMounted(() => {
    if (modalHostRef.value) {
        provideModalHost(modalHostRef.value as ModalHostInstance)
    }
})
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
    padding: var(--space-lg);
    max-width: 100%;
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