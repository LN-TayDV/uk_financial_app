<template>
    <div class="finora-app">
        <router-view />
    </div>
</template>

<script lang="ts" setup>
// App root component
</script>

<style lang="scss">
@import '@/assets/styles/global.scss';

.finora-app {
    min-height: 100vh;
    background: var(--bg);
}

// App Layout - Desktop with Sidebar
.app-layout {
    display: grid;
    grid-template-columns: var(--sidebar-width) 1fr;
    min-height: 100vh;
}

.app-main {
    display: flex;
    flex-direction: column;
    min-height: 100vh;

    .app-header {
        height: var(--header-height);
        background: rgba(255, 255, 255, 0.92);
        backdrop-filter: blur(12px);
        border-bottom: 1px solid var(--border);
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 30px;
        position: sticky;
        top: 0;
        z-index: 10;
    }

    .app-content {
        flex: 1;
        overflow: auto;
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
    }
}

// Mobile menu toggle
.mobile-menu-btn {
    display: none;
    height: 36px;
    width: 36px;
    border: 1px solid var(--border);
    border-radius: 10px;
    background: var(--card-bg);
    cursor: pointer;

    @media (max-width: 768px) {
        display: flex;
        align-items: center;
        justify-content: center;
    }
}

// Topbar right actions
.topbar-right {
    display: flex;
    align-items: center;
    gap: 10px;
}

.search-box {
    position: relative;

    input {
        width: 210px;
        border: 1px solid var(--border);
        border-radius: 9px;
        background: #f9fafc;
        padding: 9px 12px 9px 32px;
        font-size: var(--font-size-sm);
        outline: none;

        &:focus {
            border-color: var(--primary);
        }
    }

    span {
        position: absolute;
        left: 11px;
        top: 50%;
        transform: translateY(-50%);
        color: #8b95a8;
    }
}

// Breadcrumb
.breadcrumb {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: var(--font-size-sm);
    color: var(--text-muted);

    strong {
        color: var(--text);
    }
}

@media (max-width: 768px) {
    .app-layout {
        grid-template-columns: 1fr;
    }

    .app-sidebar {
        position: fixed;
        left: -270px;
        top: 0;
        width: var(--sidebar-width);
        z-index: 20;
        transition: left 0.2s;
        height: 100vh;

        &.open {
            left: 0;
            box-shadow: 15px 0 50px rgba(17, 27, 45, 0.3);
        }
    }

    .mobile-menu-btn {
        display: flex;
    }
}
</style>
