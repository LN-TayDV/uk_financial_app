<template>
    <aside class="sidebar flex flex-col h-full">
        <!-- Sidebar Header -->
        <div class="sidebar-header flex items-center justify-between px-4 py-3 border-b border-neutral-200">
            <div class="flex items-center gap-3">
                <div class="avatar">
                    <div
                        class="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-medium">
                        {{ userInitials }}
                    </div>
                </div>
                <div>
                    <p class="text-sm font-medium text-primary">{{ userName }}</p>
                    <p class="text-xs text-muted">{{ userRole }}</p>
                </div>
            </div>

            <!-- Collapse Button -->
            <button :aria-label="isCollapsed ? 'Mở rộng menu' : 'Thu gọn menu'"
                    class="p-2 rounded-md hover:bg-neutral-100 focus:outline-none focus:ring-2 focus-ring-primary focus-ring-offset-2"
                    @toggle="isCollapsed = !isCollapsed">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                     xmlns="http://www.w3.org/2000/svg">
                    <path :d="isCollapsed ? 'M9 5l7 7-7 7' : 'M16 12l-7-7 7-7'" stroke-linecap="round" stroke-linejoin="round"
                          stroke-width="2"/>
                </svg>
            </button>
        </div>

        <!-- Navigation -->
        <nav class="flex-1 overflow-y-auto">
            <ul class="space-y-1">
                <li v-for="item in mainMenu" :key="item.id" class="nav-item">
                    <router-link
                        :class="{ 'bg-primary text-white': $route.path.startsWith(item.path) && !item.children }"
                        :to="item.path"
                        class="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-neutral-50"
                        exact-active-class="active"
                    >
                        <svg :class="{ 'text-white': $route.path.startsWith(item.path) && !item.children, 'text-neutral-400': !$route.path.startsWith(item.path) || item.children }"
                             :fill="$route.path.startsWith(item.path) && !item.children ? 'white' : 'none'"
                             class="w-5 h-5"
                             stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path :d="item.icon" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/>
                        </svg>
                        <span class="flex-1 truncate">{{ item.label }}</span>
                        <template v-if="item.children && item.children.length > 0">
                            <svg :class="{ 'text-white': $route.path.startsWith(item.path) && !item.children, 'text-neutral-400': !$route.path.startsWith(item.path) || item.children }"
                                 class="w-4 h-4"
                                 fill="none" stroke="currentColor" viewBox="0 0 24 24"
                                 xmlns="http://www.w3.org/2000/svg">
                                <path :d="isCollapsed ? 'M9 5l7 7-7 7' : 'M19 9l-7 7-7-7'" stroke-linecap="round" stroke-linejoin="round"
                                      stroke-width="2"/>
                            </svg>
                        </template>
                    </router-link>

                    <!-- Submenu -->
                    <div v-if="item.children && item.children.length > 0 && !isCollapsed" class="ml-4">
                        <ul class="space-y-0.5 pl-2">
                            <li v-for="child in item.children" :key="child.id" class="nav-item">
                                <router-link
                                    :class="{ 'bg-primary/20 text-primary': $route.path === child.path }"
                                    :to="child.path"
                                    class="flex items-center gap-3 px-2 py-1 rounded-md text-xs font-medium transition-colors hover:bg-neutral-50"
                                    exact-active-class="active"
                                >
                                    <svg :class="{ 'text-primary': $route.path === child.path, 'text-neutral-400': $route.path !== child.path }"
                                         class="w-4 h-4"
                                         fill="none" stroke="currentColor" viewBox="0 0 24 24"
                                         xmlns="http://www.w3.org/2000/svg">
                                        <path :d="child.icon" stroke-linecap="round" stroke-linejoin="round"
                                              stroke-width="2"/>
                                    </svg>
                                    <span class="flex-1 truncate">{{ child.label }}</span>
                                </router-link>
                            </li>
                        </ul>
                    </div>
                </li>
            </ul>
        </nav>

        <!-- Sidebar Footer -->
        <div class="sidebar-footer flex items-center px-4 py-3 border-t border-neutral-200">
            <button class="flex items-center gap-2 text-sm text-muted hover:text-neutral-600" @click="logout">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                     xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 7.5V4.5m0 0l3-3m-3 3l3 3M7.5 9l7.5-7.5" stroke-linecap="round" stroke-linejoin="round"
                          stroke-width="2"/>
                </svg>
                Đăng xuất
            </button>
        </div>
    </aside>
</template>

<script lang="ts" setup>
import {computed, ref} from 'vue'
import {useRouter} from 'vue-router'
import {useAuthStore} from '@/store/auth'
import {useAppStore} from '@/store/app'

const router = useRouter()
const authStore = useAuthStore()
// const appStore = useAppStore()

const isCollapsed = ref(false)
const userName = ref(authStore.user?.name || 'Người dùng')
const userInitials = computed(() => {
    const name = userName.value
    if (!name) return 'U'
    const parts = name.split(' ')
    if (parts.length >= 2) {
        return parts[0][0] + parts[parts.length - 1][0]
    }
    return name[0]
})
const userRole = ref(authStore.user?.role || 'Quản trị hệ thống')

// Main menu items based on domains from MATRIX.md
const mainMenu = ref([
    {
        id: 1,
        label: 'Trang chủ',
        icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3',
        path: '/home',
        children: []
    },
    {
        id: 2,
        label: 'Danh mục',
        icon: 'M9 12l2 2 4-4M7 8h14M7 16h14',
        path: '/portfolio',
        children: [
            {
                id: 21,
                label: 'Danh mục đầu tư',
                icon: 'M12 8c0 .684.31 1.256.789 1.544M6.642 12.083a9 9 0 1111.718-2.083m-8.389.458a3 3 0 102.658 4.016M4.5 12a9 9 0 1118-0m-1.359-6.564a3 3 0 104.778-2.496',
                path: '/portfolio/list'
            },
            {id: 22, label: 'Chi tiết danh mục', icon: 'M9 12l2 2 4-4M7 8h14M7 16h14', path: '/portfolio/detail'}
        ]
    },
    {
        id: 3,
        label: 'Chứng khoán',
        icon: 'M12 8c0 .684.31 1.256.789 1.544M6.642 12.083a9 9 0 1111.718-2.083m-8.389.458a3 3 0 102.658 4.016M4.5 12a9 9 0 1118-0m-1.359-6.564a3 3 0 104.778-2.496',
        path: '/securities',
        children: [
            {
                id: 31,
                label: 'Tìm kiếm chứng khoán',
                icon: 'M21 21l-4.35-4.35M10.5 10.5a6 6 0 1012 0-6 6 0 00-12 0z',
                path: '/securities/search'
            },
            {id: 32, label: 'Chi tiết chứng khoán', icon: 'M9 12l2 2 4-4M7 8h14M7 16h14', path: '/securities/detail'}
        ]
    },
    {
        id: 4,
        label: 'Lệnh',
        icon: 'M12 8c0 .684.31 1.256.789 1.544M6.642 12.083a9 9 0 1111.718-2.083m-8.389.458a3 3 0 102.658 4.016M4.5 12a9 9 0 1118-0m-1.359-6.564a3 3 0 104.778-2.496',
        path: '/orders',
        children: [
            {id: 41, label: 'Danh sách lệnh', icon: 'M9 12l2 2 4-4M7 8h14M7 16h14', path: '/orders/list'},
            {
                id: 42,
                label: 'Chi tiết lệnh',
                icon: 'M12 8c0 .684.31 1.256.789 1.544M6.642 12.083a9 9 0 1111.718-2.083m-8.389.458a3 3 0 102.658 4.016M4.5 12a9 9 0 1118-0m-1.359-6.564a3 3 0 104.778-2.496',
                path: '/orders/detail'
            }
        ]
    },
    {
        id: 5,
        label: 'Tài khoản',
        icon: 'M12 8c0 .684.31 1.256.789 1.544M6.642 12.083a9 9 0 1111.718-2.083m-8.389.458a3 3 0 102.658 4.016M4.5 12a9 9 0 1118-0m-1.359-6.564a3 3 0 104.778-2.496',
        path: '/accounts',
        children: [
            {id: 51, label: 'Số dư tài khoản', icon: 'M9 12l2 2 4-4M7 8h14M7 16h14', path: '/accounts/balance'},
            {
                id: 52,
                label: 'Chi tiết tài khoản',
                icon: 'M12 8c0 .684.31 1.256.789 1.544M6.642 12.083a9 9 0 1111.718-2.083m-8.389.458a3 3 0 102.658 4.016M4.5 12a9 9 0 1118-0m-1.359-6.564a3 3 0 104.778-2.496',
                path: '/accounts/detail'
            }
        ]
    },
    {
        id: 6,
        label: 'Phân tích',
        icon: 'M12 8c0 .684.31 1.256.789 1.544M6.642 12.083a9 9 0 1111.718-2.083m-8.389.458a3 3 0 102.658 4.016M4.5 12a9 9 0 1118-0m-1.359-6.564a3 3 0 104.778-2.496',
        path: '/analytics',
        children: [
            {id: 61, label: 'Phân tích danh mục', icon: 'M9 12l2 2 4-4M7 8h14M7 16h14', path: '/analytics/portfolio'},
            {
                id: 62,
                label: 'Cân bằng lại danh mục',
                icon: 'M12 8c0 .684.31 1.256.789 1.544M6.642 12.083a9 9 0 1111.718-2.083m-8.389.458a3 3 0 102.658 4.016M4.5 12a9 9 0 1118-0m-1.359-6.564a3 3 0 104.778-2.496',
                path: '/analytics/rebalance'
            }
        ]
    },
    {
        id: 7,
        label: 'Cài đặt',
        icon: 'M12 8v4l3 3',
        path: '/settings',
        children: [
            {id: 71, label: 'Cài đặt chung', icon: 'M12 8v4l3 3', path: '/settings/general'},
            {
                id: 72,
                label: 'Thông báo',
                icon: 'M8.865 15.254A8.148 8.148 0 007.827 9.5C8 5.674 10.794 3 14 3h4a1 1 0 011 1v1.416A7.936 7.936 0 0119.5 8a7.936 7.936 0 014.796 2.089',
                path: '/settings/notifications'
            }
        ]
    }
])

function logout() {
    authStore.logout()
    router.push('/login')
}
</script>

<style scoped>
.sidebar {
    width: var(--sidebar-width);
    background-color: var(--card-bg);
    border-right: 1px solid var(--border);
    display: flex;
    flex-direction: column;

    @media (max-width: var(--breakpoint-md)) {
        width: var(--sidebar-collapsed-width);
    }
}

.sidebar-header,
.sidebar-footer {
    flex-shrink: 0;
}

.nav-item {
    &:hover {
        background-color: var(--neutral-50);
    }

    &.active {
        background-color: var(--primary);
        color: white;

        svg,
        span {
            color: white;
        }
    }

    svg {
        flex-shrink: 0;
    }

    span {
        flex-grow: 1;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
}

@media (max-width: var(--breakpoint-md)) {
    .sidebar {
        width: var(--sidebar-collapsed-width);

        .sidebar-header,
        .sidebar-footer {
            justify-content: center;
            padding: var(--space-2);
        }

        .sidebar-header .avatar {
            display: none;
        }

        .sidebar-header p,
        .sidebar-footer button span {
            display: none;
        }

        .nav-item {
            justify-content: center;
            padding: var(--space-2);

            span {
                display: none;
            }
        }

        .nav-item:hover {
            background-color: var(--neutral-50);
        }
    }
}
</style>
