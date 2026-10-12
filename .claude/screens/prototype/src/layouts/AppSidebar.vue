<template>
    <aside class="sidebar">
        <!-- Brand -->
        <div class="brand">
            <div class="logo">F</div>
            <div class="brand-text">
                <b>finora<span style="color:#6be0c4">.</span></b>
                <small>Investment workspace</small>
            </div>
        </div>

        <!-- Navigation Groups -->
        <div class="nav-content">
            <!-- KHÔNG GIAN ĐẦU TƯ -->
            <div class="navgroup">
                <label>KHÔNG GIAN ĐẦU TƯ</label>
                <nav class="nav">
                    <router-link to="/home" :class="{ active: isActive('/home') }">
                        <span class="ico">▦</span>
                        Tổng quan
                    </router-link>
                    <router-link to="/portfolio/list" :class="{ active: isActive('/portfolio') }">
                        <span class="ico">◫</span>
                        Danh mục đầu tư
                    </router-link>
                    <router-link to="/securities/search" :class="{ active: isActive('/securities') }">
                        <span class="ico">⌕</span>
                        Chứng khoán
                    </router-link>
                    <router-link to="/orders/list" :class="{ active: isActive('/orders') }">
                        <span class="ico">⇄</span>
                        Lệnh
                        <span class="badge">3</span>
                    </router-link>
                    <router-link to="/transactions/list" :class="{ active: isActive('/transactions') }">
                        <span class="ico">↔</span>
                        Giao dịch
                    </router-link>
                    <router-link to="/analytics/portfolio" :class="{ active: isActive('/analytics') }">
                        <span class="ico">⌁</span>
                        Hiệu quả đầu tư
                    </router-link>
                    <router-link to="/accounts/balance" :class="{ active: isActive('/accounts') }">
                        <span class="ico">▣</span>
                        Tài khoản
                    </router-link>
                    <router-link to="/cash/deposit" :class="{ active: isActive('/cash') }">
                        <span class="ico">▤</span>
                        Tiền & Thanh toán
                    </router-link>
                    <router-link to="/tax" :class="{ active: isActive('/tax') }">
                        <span class="ico">▤</span>
                        Thuế & Chi phí
                    </router-link>
                </nav>
            </div>

            <!-- NGHIÊN CỨU & HOẠCH ĐỊNH -->
            <div class="navgroup">
                <label>NGHIÊN CỨU & HOẠCH ĐỊNH</label>
                <nav class="nav">
                    <router-link to="/data/import" :class="{ active: isActive('/data') }">
                        <span class="ico">◈</span>
                        Quản trị dữ liệu
                    </router-link>
                    <router-link to="/approval/list" :class="{ active: isActive('/approval') }">
                        <span class="ico">✓</span>
                        Phê duyệt
                    </router-link>
                    <router-link to="/forms/list" :class="{ active: isActive('/forms') }">
                        <span class="ico">☰</span>
                        Biểu mẫu
                    </router-link>
                </nav>
            </div>

            <!-- QUẢN TRỊ HỆ THỐNG -->
            <div class="navgroup">
                <label>QUẢN TRỊ</label>
                <nav class="nav">
                    <router-link to="/system/users" :class="{ active: isActive('/system') }">
                        <span class="ico">⚙</span>
                        Hệ thống
                    </router-link>
                    <router-link to="/governance" :class="{ active: isActive('/governance') }">
                        <span class="ico">◎</span>
                        Quản trị
                    </router-link>
                    <router-link to="/settings/general" :class="{ active: isActive('/settings') }">
                        <span class="ico">⚙</span>
                        Cấu hình
                    </router-link>
                </nav>
            </div>

            <!-- THIẾT KẾ UI (không cần auth) -->
            <div class="navgroup">
                <label>PHÁT TRIỂN</label>
                <nav class="nav">
                    <router-link to="/design/prototype" :class="{ active: isActive('/design') }">
                        <span class="ico">◉</span>
                        Screen Registry
                    </router-link>
                </nav>
            </div>
        </div>

        <!-- Sidebar Footer -->
        <div class="sidebar-bottom">
            <div class="user-info">
                <div style="font-weight:800;color:#e5edf8;margin-bottom:5px">Không gian cá nhân</div>
                <div>Danh mục mô phỏng · VND</div>
            </div>
            <div class="user">
                <div class="avatar">{{ userInitials }}</div>
                <div class="user-details">
                    <b>{{ userName }}</b>
                    <small>{{ userRole }}</small>
                </div>
            </div>
        </div>
    </aside>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from '@/store/auth'

const route = useRoute()
const authStore = useAuthStore()

const userName = computed(() => authStore.user?.name || 'Người dùng')
const userRole = computed(() => authStore.user?.role || 'Quản trị hệ thống')

const userInitials = computed(() => {
    const name = userName.value
    if (!name) return 'U'
    const parts = name.split(' ')
    if (parts.length >= 2) {
        return parts[0][0] + parts[parts.length - 1][0]
    }
    return name[0]
})

function isActive(path: string): boolean {
    return route.path.startsWith(path)
}
</script>

<style lang="scss" scoped>
.sidebar {
    background: var(--nav);
    color: #dce4f2;
    padding: 22px 14px;
    display: flex;
    flex-direction: column;
    height: 100%;
    overflow-y: auto;
}

.brand {
    display: flex;
    align-items: center;
    gap: 11px;
    padding: 0 10px 22px;
    border-bottom: 1px solid #29364b;
    margin-bottom: 22px;
}

.logo {
    height: 38px;
    width: 38px;
    border-radius: 12px;
    display: grid;
    place-items: center;
    background: linear-gradient(140deg, #8da7ff, #57dbc0);
    color: #142238;
    font-weight: 900;
    font-size: 20px;
}

.brand-text {
    b {
        display: block;
        font-size: 16px;
        letter-spacing: -0.03em;
        color: white;
    }

    small {
        font-size: 11px;
        color: #9ba9bf;
    }
}

.nav-content {
    flex: 1;
    overflow-y: auto;
}

.navgroup {
    margin-bottom: 22px;

    label {
        display: block;
        font-size: 10px;
        color: #7f8da5;
        letter-spacing: 0.14em;
        font-weight: 800;
        margin: 0 11px 9px;
    }
}

.nav {
    display: grid;
    gap: 4px;

    a {
        border: 0;
        background: transparent;
        color: #b9c5d8;
        text-align: left;
        display: flex;
        align-items: center;
        gap: 11px;
        padding: 11px 12px;
        border-radius: 10px;
        font-size: 13px;
        text-decoration: none;
        transition: all 0.15s;

        &:hover {
            background: var(--nav2);
            color: white;
        }

        &.active {
            background: var(--nav2);
            color: white;
        }

        .ico {
            width: 20px;
            text-align: center;
            font-size: 16px;
        }

        .badge {
            margin-left: auto;
            background: #34445e;
            border-radius: 7px;
            padding: 2px 6px;
            font-size: 10px;
        }
    }
}

.sidebar-bottom {
    margin-top: auto;
    border: 1px solid #2b3a52;
    background: #18253a;
    border-radius: 13px;
    padding: 14px;
    font-size: 12px;
    color: #aab8cd;
}

.user {
    display: flex;
    align-items: center;
    gap: 9px;
    margin-top: 14px;
}

.avatar {
    height: 34px;
    width: 34px;
    border-radius: 50%;
    background: #dbe5ff;
    color: #334da8;
    display: grid;
    place-items: center;
    font-weight: 800;
    font-size: 14px;
}

.user-details {
    b {
        display: block;
        color: white;
        font-size: 12px;
    }

    small {
        color: #8e9cb3;
        font-size: 10px;
    }
}
</style>
