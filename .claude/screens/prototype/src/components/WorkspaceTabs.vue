<template>
    <div class="tabs flex items-center border-b border-neutral-200">
        <!-- Tab List -->
        <div class="flex-1 overflow-x-auto space-x-1">
            <button
                v-for="tab in tabs"
                :key="tab.id"
                :class="{
          'tab-active': tab.active,
          'tab-inactive': !tab.active
        }"
                class="flex items-center justify-center px-4 py-2 text-sm font-medium transition-all hover:bg-neutral-50"
                @click="activateTab(tab.id)"
            >
                <template v-if="tab.icon">
                    <svg :class="{ 'text-primary': tab.active, 'text-neutral-400': !tab.active }" class="w-4 h-4 mr-1"
                         fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path :d="tab.icon" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/>
                    </svg>
                </template>
                <span class="truncate max-w-[150px]">{{ tab.label }}</span>
                <template v-if="tab.count > 0">
                    <span class="ml-2 badge badge-sm badge-primary">{{ tab.count }}</span>
                </template>
            </button>
        </div>

        <!-- Tab Actions -->
        <div class="flex items-center gap-2 px-4">
            <button class="flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md hover:bg-neutral-100"
                    @click="newWorkspace">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                     xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 4v16m8-8H4" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/>
                </svg>
                New Workspace
            </button>

            <div class="relative">
                <button class="flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md hover:bg-neutral-100">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                         xmlns="http://www.w3.org/2000/svg">
                        <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" stroke-linecap="round" stroke-linejoin="round"
                              stroke-width="2"/>
                    </svg>
                    Filters
                </button>
                <div class="absolute right-0 mt-2 w-48 bg-card border border-neutral-200 rounded-md shadow-lg z-20">
                    <div
                        class="flex items-center gap-2 px-3 py-2 border-b border-neutral-200 cursor-pointer hover:bg-neutral-50">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                             xmlns="http://www.w3.org/2000/svg">
                            <path d="M9 12l2 2 4-4M7 8h14M7 16h14" stroke-linecap="round" stroke-linejoin="round"
                                  stroke-width="2"/>
                        </svg>
                        Reset Filters
                    </div>
                    <div class="flex items-center gap-2 px-3 py-2 cursor-pointer hover:bg-neutral-50">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                             xmlns="http://www.w3.org/2000/svg">
                            <path d="M19 9l-7 7-7-7" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/>
                        </svg>
                        Save as Template
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
import {computed, ref} from 'vue'
import {useRouter, useRoute} from 'vue-router'
import {useWorkspaceStore} from '@/store/workspace'

const router = useRouter()
const route = useRoute()
const workspaceStore = useWorkspaceStore()

// Sync active tab with current route
function getActiveTabFromRoute(): number {
    const path = route.path
    if (path.startsWith('/home')) return 1
    if (path.startsWith('/portfolio')) return 2
    if (path.startsWith('/securities')) return 3
    if (path.startsWith('/orders')) return 4
    if (path.startsWith('/accounts')) return 5
    return 1
}

const tabs = ref([
    {id: 1, label: 'Trang chủ', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3', active: true, count: 0},
    {id: 2, label: 'Danh mục', icon: 'M9 12l2 2 4-4M7 8h14M7 16h14', active: false, count: 3},
    {
        id: 3,
        label: 'Chứng khoán',
        icon: 'M12 8c0 .684.31 1.256.789 1.544M6.642 12.083a9 9 0 1111.718-2.083m-8.389.458a3 3 0 102.658 4.016M4.5 12a9 9 0 1118-0m-1.359-6.564a3 3 0 104.778-2.496',
        active: false,
        count: 0
    },
    {
        id: 4,
        label: 'Lệnh',
        icon: 'M12 8c0 .684.31 1.256.789 1.544M6.642 12.083a9 9 0 1111.718-2.083m-8.389.458a3 3 0 102.658 4.016M4.5 12a9 9 0 1118-0m-1.359-6.564a3 3 0 104.778-2.496',
        active: false,
        count: 2
    },
    {
        id: 5,
        label: 'Tài khoản',
        icon: 'M12 8c0 .684.31 1.256.789 1.544M6.642 12.083a9 9 0 1111.718-2.083m-8.389.458a3 3 0 102.658 4.016M4.5 12a9 9 0 1118-0m-1.359-6.564a3 3 0 104.778-2.496',
        active: false,
        count: 0
    }
])

const activeTab = computed(() => tabs.value.find(tab => tab.active))

function activateTab(tabId: number) {
    tabs.value.forEach(tab => {
        tab.active = tab.id === tabId
    })

    // Update workspace store
    workspaceStore.setActiveTab(tabId)

    // Navigate to appropriate route based on tab
    const routeMap: Record<number, string> = {
        1: '/home',
        2: '/portfolio/list',
        3: '/securities/search',
        4: '/orders/list',
        5: '/accounts/balance'
    }

    const targetRoute = routeMap[tabId]
    if (targetRoute) {
        router.push(targetRoute)
    }
}

function newWorkspace() {
    // In a real app, this would open a dialog to create a new workspace
    alert('Create new workspace functionality would go here')
}
</script>

<style scoped>
.tabs {
    height: var(--workspace-tabs-height);
    background-color: var(--card-bg);
    /* Border bottom is applied in template */
}

.tab-active {
    background-color: var(--primary);
    color: white;

    svg,
    span {
        color: white;
    }

    .badge {
        background-color: var(--primary-dark);
        color: white;
    }
}

.tab-inactive {
    color: var(--text-secondary);

    svg {
        color: var(--text-muted);
    }

    &:hover {
        background-color: var(--neutral-50);
    }
}

.badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: var(--font-size-xs);
    font-weight: var(--font-weight-medium);
    height: 18px;
    min-width: 18px;
    padding: 0 var(--space-1);
    border-radius: var(--radius-full);
}

.badge-sm {
    height: 16px;
    min-width: 16px;
    font-size: var(--font-size-xs);
    padding: 0 var(--space-0-5);
}

.badge-primary {
    background-color: var(--primary);
    color: white;
}

.badge-primary[style*="background-color: var(--primary-dark)"] {
    background-color: var(--primary-dark);
}
</style>
