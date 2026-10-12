<template>
    <div class="app">
        <!-- App Header -->
        <app-header class="app-header"/>

        <!-- Main Content -->
        <div class="app-main flex flex-col h-full">
            <!-- Sidebar Navigation -->
            <app-sidebar class="app-sidebar"/>

            <!-- Workspace Area -->
            <div class="app-workspace flex-1 flex flex-col relative">
                <!-- Workspace Tabs -->
                <workspace-tabs class="workspace-tabs"/>

                <!-- Router View (Screen Content) -->
                <router-view class="flex-1 overflow-hidden"/>
            </div>

            <!-- Footer -->
            <app-footer class="app-footer"/>
        </div>
    </div>
</template>

<script lang="ts" setup>
import AppHeader from '@/layouts/AppHeader.vue'
import AppSidebar from '@/layouts/AppSidebar.vue'
import WorkspaceTabs from '@/components/WorkspaceTabs.vue'
import AppFooter from '@/layouts/AppFooter.vue'
</script>

<style lang="scss" scoped>
.app {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    background-color: var(--bg);
    color: var(--text);

    .app-header {
        height: var(--header-height);
        background-color: var(--card-bg);
        border-bottom: 1px solid var(--border);
        z-index: var(--z-fixed);
    }

    .app-main {
        display: flex;
        height: calc(100vh - var(--header-height) - var(--footer-height));

        .app-sidebar {
            width: var(--sidebar-width);
            background-color: var(--card-bg);
            border-right: 1px solid var(--border);

            @media (max-width: var(--breakpoint-md)) {
                width: var(--sidebar-collapsed-width);
            }
        }

        .app-workspace {
            flex: 1;
            display: flex;
            flex-direction: column;

            .workspace-tabs {
                height: var(--workspace-tabs-height);
                background-color: var(--card-bg);
                border-bottom: 1px solid var(--border);

                @media (max-width: var(--breakpoint-md)) {
                    display: none;
                }
            }

            > router-view {
                flex: 1;
                overflow: hidden;
                background-color: var(--bg);

                /* Mobile-only navigation */
                @media (max-width: var(--breakpoint-md)) {
                    display: flex;
                    flex-direction: column;

                    .mobile-nav {
                        height: 56px;
                        background-color: var(--card-bg);
                        border-bottom: 1px solid var(--border);
                        display: flex;
                        align-items: center;
                        padding: 0 var(--space-3);

                        .mobile-nav-toggle {
                            margin-right: auto;
                            font-size: 1.5rem;
                            color: var(--text-secondary);
                        }

                        .mobile-screen-title {
                            font-size: var(--font-size-lg);
                            font-weight: var(--font-weight-semibold);
                            color: var(--text-primary);
                        }
                    }
                }
            }
        }

        .app-footer {
            height: var(--footer-height);
            background-color: var(--card-bg);
            border-top: 1px solid var(--border);
            font-size: var(--font-size-sm);
            color: var(--text-muted);
            display: flex;
            align-items: center;
            justify-content: center;
        }
    }
}
</style>
