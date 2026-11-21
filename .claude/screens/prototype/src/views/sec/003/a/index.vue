<template>
    <screen-template :title="t('SEC003_1')" screen-id="SEC003A">
        <div class="sec003">
            <!-- ===== ACTION TOOLBAR: Watchlist-level actions ===== -->
            <div class="sec003__toolbar">
                <div class="sec003__toolbar-left">
                    <strong>{{ t('SEC003_1') }}</strong>
                    <span aria-hidden="true">|</span>
                    <span v-if="selectedWatchlist" class="sec003__watchlist-info">
                        {{ selectedWatchlist.name }} · {{ selectedWatchlist.items.length }} {{ t('SEC003_12').replace('{count}', '') }}
                    </span>
                </div>
                <div class="sec003__toolbar-right">
                    <button
                        class="sec003__btn sec003__btn--primary"
                        type="button"
                        @click="openCreateWatchlistDialog"
                        :aria-label="t('SEC003_2')"
                    >
                        ＋ {{ t('SEC003_2') }}
                    </button>
                    <button
                        class="sec003__btn"
                        type="button"
                        @click="onExport"
                        :disabled="!selectedWatchlist || selectedWatchlist.items.length === 0"
                    >
                        {{ t('SEC003_50') }}
                    </button>
                </div>
            </div>

            <!-- ===== WATCHLIST TABS ===== -->
            <div class="watchlist-tabs" role="tablist" :aria-label="t('SEC003_1')">
                <button
                    v-for="wl in watchlists"
                    :key="wl.id"
                    :class="[
                        'watchlist-tab',
                        { active: selectedWatchlist?.id === wl.id },
                        { 'watchlist-tab--default': wl.isDefault }
                    ]"
                    role="tab"
                    :aria-selected="selectedWatchlist?.id === wl.id"
                    @click="selectWatchlist(wl)"
                    @contextmenu.prevent="openWatchlistContextMenu($event, wl)"
                >
                    <span class="watchlist-tab__name">{{ wl.name }}</span>
                    <span v-if="wl.isDefault" class="badge badge--default">{{ t('SEC003_23') }}</span>
                    <span class="watchlist-tab__count">({{ wl.items.length }})</span>
                    <button
                        class="watchlist-tab__menu"
                        type="button"
                        :aria-label="t('SEC003_ACTIONS_MENU')"
                        @click.stop="openWatchlistContextMenu($event, wl)"
                    >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="12" cy="12" r="1"/>
                            <circle cx="19" cy="12" r="1"/>
                            <circle cx="5" cy="12" r="1"/>
                        </svg>
                    </button>
                </button>
            </div>

            <!-- Watchlist Context Menu -->
            <Teleport to="body">
                <div
                    v-if="contextMenu.watchlist"
                    class="sec003__context-menu"
                    :style="{ top: contextMenu.y + 'px', left: contextMenu.x + 'px' }"
                    @click.outside="closeContextMenu"
                    role="menu"
                >
                    <button
                        class="context-menu__item"
                        role="menuitem"
                        @click="openRenameWatchlistDialog(contextMenu.watchlist); closeContextMenu()"
                    >
                        {{ t('SEC003_3') }}
                    </button>
                    <button
                        v-if="!contextMenu.watchlist.isDefault"
                        class="context-menu__item context-menu__item--danger"
                        role="menuitem"
                        @click="openDeleteWatchlistDialog(contextMenu.watchlist); closeContextMenu()"
                    >
                        {{ t('SEC003_4') }}
                    </button>
                </div>
            </Teleport>

            <!-- ===== MAIN CONTENT ===== -->
            <div v-if="selectedWatchlist" class="sec003__content">
                <!-- Filter Toolbar: Securities-level actions -->
                <div class="sec003__filters" role="search" :aria-label="t('SEC003_FILTER_LABEL')">
                    <div class="sec003__filter sec003__search">
                        <label for="sec003-search" class="sr-only">{{ t('SEC003_19') }}</label>
                        <input
                            id="sec003-search"
                            v-model="searchQuery"
                            :placeholder="t('SEC003_19')"
                            type="search"
                            @input="filterSecurities"
                        />
                    </div>
                    <div class="sec003__filter sec003__filter-actions">
                        <button
                            class="sec003__btn sec003__btn--primary"
                            type="button"
                            @click="openAddSecurityDialog"
                            :disabled="selectedWatchlist.items.length >= 50"
                        >
                            ＋ {{ t('SEC003_5') }}
                        </button>
                    </div>
                </div>

                <!-- Main split: table + detail panel -->
                <div class="sec003__main">
                    <!-- Securities Table -->
                    <div class="sec003__table-wrap" role="region" :aria-label="t('SEC003_TABLE_LABEL')">
                        <div v-if="loading" class="empty-state">
                            <div class="loading-spinner"></div>
                            <span>{{ t('SEC003_24') }}</span>
                        </div>
                        <div v-else-if="filteredSecurities.length === 0" class="empty-state">
                            <div class="empty-state__title">
                                {{ searchQuery ? t('SEC003_NO_SEARCH_RESULTS') : t('SEC003_14') }}
                            </div>
                            <button
                                v-if="!searchQuery"
                                class="sec003__btn sec003__btn--primary"
                                style="margin-top: 12px;"
                                @click="openAddSecurityDialog"
                            >
                                {{ t('SEC003_5') }}
                            </button>
                        </div>
                        <table v-else class="sec003__data-table">
                            <thead>
                                <tr>
                                    <th scope="col">{{ t('SEC003_7') }}</th>
                                    <th scope="col">{{ t('SEC003_8') }}</th>
                                    <th scope="col" class="cell-right">{{ t('SEC003_9') }}</th>
                                    <th scope="col" class="cell-right">{{ t('SEC003_10') }}</th>
                                    <th scope="col" class="cell-right">{{ t('SEC003_11') }}</th>
                                    <th scope="col">{{ t('SEC003_52') }}</th>
                                    <th scope="col" class="cell-center" style="width: 48px;">
                                        <span class="sr-only">{{ t('SEC003_ACTIONS') }}</span>
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr
                                    v-for="item in filteredSecurities"
                                    :key="item.ticker"
                                    tabindex="0"
                                    @click="navigateToSecurity(item.ticker)"
                                    @keydown.enter.prevent="navigateToSecurity(item.ticker)"
                                >
                                    <td>
                                        <span :style="getTickerStyle(item.ticker)" class="ticker-badge">{{ item.ticker }}</span>
                                    </td>
                                    <td><strong>{{ item.name }}</strong></td>
                                    <td class="cell-right num">{{ fmtMoney(item.price) }}</td>
                                    <td :class="item.change >= 0 ? 'positive' : 'negative'" class="cell-right num">
                                        {{ item.change >= 0 ? '+' : '' }}{{ fmtMoney(item.change) }}
                                    </td>
                                    <td :class="item.changePct >= 0 ? 'positive' : 'negative'" class="cell-right num">
                                        {{ item.changePct >= 0 ? '+' : '' }}{{ item.changePct.toFixed(2) }}%
                                    </td>
                                    <td>
                                        <span :class="item.change >= 0 ? 'sec003__badge--positive' : 'sec003__badge--negative'" class="sec003__badge">
                                            {{ item.change >= 0 ? t('SEC003_53') : t('SEC003_54') }}
                                        </span>
                                    </td>
                                    <td class="cell-center">
                                        <button
                                            class="sec003__row-action"
                                            type="button"
                                            :aria-label="t('SEC003_6') + ' ' + item.ticker"
                                            @click.stop="removeSecurity(item.ticker)"
                                            title="{{ t('SEC003_6') }}"
                                        >
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                                <polyline points="3 6 5 6 21 6"/>
                                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                                            </svg>
                                        </button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                </div>
            </div>

            <!-- No Watchlists State -->
            <div v-else class="sec003__empty-state card">
                <div class="empty-state">
                    <div class="empty-state__icon">
                        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                            <path d="M11 4a2 2 0 1 1 4 0v1a1 1 0 0 0 1 1h3a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1a2 2 0 0 0 0 4h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1v-1a2 2 0 1 0-4 0v1a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1a2 2 0 0 0 0-4H7a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v1z"/>
                        </svg>
                    </div>
                    <div class="empty-state__title">{{ t('SEC003_13') }}</div>
                    <p class="empty-state__desc">{{ t('SEC003_EMPTY_DESC') }}</p>
                    <button class="sec003__btn sec003__btn--primary" style="margin-top: 16px;" @click="openCreateWatchlistDialog">
                        ＋ {{ t('SEC003_2') }}
                    </button>
                </div>
            </div>

            <!-- ===== TOAST CONTAINER ===== -->
            <Teleport to="body">
                <div class="sec003__toasts" aria-live="polite">
                    <div
                        v-for="toast in toastList"
                        :key="toast.id"
                        :class="'sec003__toast sec003__toast--' + (toast.isError ? 'error' : 'success')"
                    >
                        {{ toast.message }}
                    </div>
                </div>
            </Teleport>

            <!-- ===== DIALOGS (Teleport to body for proper z-index) ===== -->
            <Teleport to="body">
                <!-- Create / Rename Watchlist Dialog -->
                <div v-if="createDialogOpen" class="sec003__dialog-overlay" role="dialog" aria-modal="true" :aria-labelledby="renameTargetId ? 'sec003-rename-title' : 'sec003-create-title'">
                    <div class="sec003__dialog__backdrop" @click="closeCreateDialog"></div>
                    <div class="sec003__dialog__content">
                        <h3 :id="renameTargetId ? 'sec003-rename-title' : 'sec003-create-title'" class="sec003__dialog__title">
                            {{ renameTargetId ? t('SEC003_3') : t('SEC003_2') }}
                        </h3>
                        <label class="sec003__dialog__label" for="sec003-watchlist-name">{{ t('SEC003_18') }}</label>
                        <input
                            id="sec003-watchlist-name"
                            v-model="createWatchlistName"
                            :placeholder="t('SEC003_18')"
                            type="text"
                            class="sec003__dialog__input"
                            @keyup.enter="confirmDialogAction"
                            autofocus
                        />
                        <p v-if="createWatchlistName && watchlists.some(w => w.id !== renameTargetId && w.name === createWatchlistName)" class="sec003__dialog__error">
                            {{ t('SEC003_A2') }}
                        </p>
                        <div class="sec003__dialog__actions">
                            <button class="sec003__btn" type="button" @click="closeCreateDialog">{{ t('SEC003_20') }}</button>
                            <button
                                class="sec003__btn sec003__btn--primary"
                                type="button"
                                @click="confirmDialogAction"
                                :disabled="!createWatchlistName.trim() || watchlists.some(w => w.id !== renameTargetId && w.name === createWatchlistName)"
                            >
                                {{ renameTargetId ? t('SEC003_3') : t('SEC003_2') }}
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Delete Watchlist Confirm Dialog -->
                <div v-if="deleteConfirmOpen" class="sec003__dialog-overlay" role="dialog" aria-modal="true" aria-labelledby="sec003-delete-title">
                    <div class="sec003__dialog__backdrop" @click="closeDeleteDialog"></div>
                    <div class="sec003__dialog__content">
                        <h3 id="sec003-delete-title" class="sec003__dialog__title">{{ t('SEC003_16') }}</h3>
                        <p class="sec003__dialog__message">{{ t('SEC003_17') }}</p>
                        <p v-if="deleteConfirmTarget" class="sec003__dialog__target"><strong>{{ deleteConfirmTarget.name }}</strong></p>
                        <div class="sec003__dialog__actions">
                            <button class="sec003__btn" type="button" @click="closeDeleteDialog">{{ t('SEC003_20') }}</button>
                            <button class="sec003__btn sec003__btn--danger" type="button" @click="confirmDeleteWatchlist">{{ t('SEC003_4') }}</button>
                        </div>
                    </div>
                </div>

                <!-- Add Security Dialog - with searchable selection -->
                <div v-if="addDialogOpen" class="sec003__dialog-overlay sec003__dialog--wide" role="dialog" aria-modal="true" aria-labelledby="sec003-add-title">
                    <div class="sec003__dialog__backdrop" @click="closeAddDialog"></div>
                    <div class="sec003__dialog__content sec003__dialog__content--wide">
                        <h3 id="sec003-add-title" class="sec003__dialog__title">{{ t('SEC003_5') }}</h3>

                        <div class="sec003__add-security-search">
                            <label for="sec003-security-search" class="sr-only">{{ t('SEC003_19') }}</label>
                            <input
                                id="sec003-security-search"
                                v-model="securitySearchQuery"
                                :placeholder="t('SEC003_19')"
                                type="search"
                                class="sec003__dialog__input"
                                @input="filterAvailableSecurities"
                                autofocus
                            />
                        </div>

                        <div class="sec003__available-securities" role="listbox" :aria-label="t('SEC003_AVAILABLE_SECURITIES')">
                            <div
                                v-for="sec in filteredAvailableSecurities"
                                :key="sec.ticker"
                                class="sec003__available-item"
                                :class="{ selected: securityTickerInput === sec.ticker }"
                                role="option"
                                @click="securityTickerInput = sec.ticker"
                            >
                                <span :style="getTickerStyle(sec.ticker)" class="ticker-badge">{{ sec.ticker }}</span>
                                <span class="sec003__available-name">{{ sec.name }}</span>
                                <span class="sec003__available-price">{{ fmtMoney(sec.price) }}</span>
                            </div>
                            <div v-if="filteredAvailableSecurities.length === 0" class="sec003__available-empty">
                                {{ t('SEC003_NO_AVAILABLE') }}
                            </div>
                        </div>

                        <div class="sec003__dialog__actions">
                            <button class="sec003__btn" type="button" @click="closeAddDialog">{{ t('SEC003_20') }}</button>
<button
    class="sec003__btn sec003__btn--primary"
    type="button"
    @click="confirmAddSecurity"
    :disabled="!securityTickerInput || (selectedWatchlist?.items.some((i: any) => i.ticker === securityTickerInput) ?? false)"
>
    {{ t('SEC003_5') }}
</button>
                        </div>
                    </div>
                </div>
            </Teleport>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted, onUnmounted, ref, computed} from 'vue'
import {useRouter} from 'vue-router'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    addDialogOpen,
    closeAddDialog,
    closeCreateDialog,
    closeDeleteDialog,
    confirmAddSecurity,
    confirmDeleteWatchlist,
    confirmDialogAction,
    createDialogOpen,
    createWatchlistName,
    deleteConfirmOpen,
    deleteConfirmTarget,
    fmtMoney,
    loadData,
    loading,
    openCreateDialog,
    openDeleteDialog,
    openRenameDialog,
    renameTargetId,
    removeSecurity,
    selectedWatchlist,
    selectWatchlist,
    securityTickerInput,
    toastList,
    t,
    watchlists
} from './sec003.vm'

onMounted(() => {
    loadData()
    document.addEventListener('keydown', handleGlobalKeydown)
})

onUnmounted(() => {
    document.removeEventListener('keydown', handleGlobalKeydown)
})

function handleGlobalKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape') {
        if (createDialogOpen.value) closeCreateDialog()
        else if (deleteConfirmOpen.value) closeDeleteDialog()
        else if (addDialogOpen.value) closeAddDialog()
        else if (contextMenu.value.watchlist) closeContextMenu()
    }
}

function getTickerStyle(ticker: string): Record<string, string> {
    const colors: Record<string, { bg: string; color: string }> = {
        'FPT': {bg: 'var(--sec003-ticker-default-bg)', color: 'var(--sec003-ticker-default-fg)'},
        'VNM': {bg: 'var(--sec003-ticker-vnm-bg)', color: 'var(--sec003-ticker-vnm-fg)'},
        'HPG': {bg: 'var(--sec003-ticker-hpg-bg)', color: 'var(--sec003-ticker-hpg-fg)'},
        'VCB': {bg: 'var(--sec003-ticker-vcb-bg)', color: 'var(--sec003-ticker-vcb-fg)'},
        'TCB': {bg: 'var(--sec003-ticker-tcb-bg)', color: 'var(--sec003-ticker-tcb-fg)'},
        'ACB': {bg: 'var(--sec003-ticker-acb-bg)', color: 'var(--sec003-ticker-acb-fg)'},
        'MWG': {bg: 'var(--sec003-ticker-mwg-bg)', color: 'var(--sec003-ticker-mwg-fg)'},
        'VHM': {bg: 'var(--sec003-ticker-vnm-bg)', color: 'var(--sec003-ticker-vnm-fg)'},
        'VIC': {bg: 'var(--sec003-ticker-default-bg)', color: 'var(--sec003-ticker-default-fg)'},
        'GAS': {bg: 'var(--sec003-ticker-vnm-bg)', color: 'var(--sec003-ticker-vnm-fg)'},
        'STB': {bg: 'var(--sec003-ticker-default-bg)', color: 'var(--sec003-ticker-default-fg)'},
        'VPB': {bg: 'var(--sec003-ticker-default-bg)', color: 'var(--sec003-ticker-default-fg)'},
        'CTG': {bg: 'var(--sec003-ticker-default-bg)', color: 'var(--sec003-ticker-default-fg)'},
        'BID': {bg: 'var(--sec003-ticker-default-bg)', color: 'var(--sec003-ticker-default-fg)'},
        'MBB': {bg: 'var(--sec003-ticker-default-bg)', color: 'var(--sec003-ticker-default-fg)'}
    }
    const style = colors[ticker] || {bg: 'var(--sec003-ticker-default-bg)', color: 'var(--sec003-ticker-default-fg)'}
    return {background: style.bg, color: style.color}
}

// ============================================================
// LOCAL UI STATE
// ============================================================
const searchQuery = ref('')

const router = useRouter()

function navigateToSecurity(ticker: string): void {
    router.push({name: 'SEC002A', query: {securityId: ticker}})
}

// Available securities for "Add Security" dialog (mock data - in real app from API)
const availableSecurities = ref([
    {ticker: 'FPT', name: 'FPT Corporation', price: 136400, change: 1650, changePct: 1.24},
    {ticker: 'VNM', name: 'Vinamilk', price: 63850, change: -290, changePct: -0.45},
    {ticker: 'HPG', name: 'Hòa Phát Group', price: 27450, change: 578, changePct: 2.15},
    {ticker: 'VCB', name: 'Vietcombank', price: 89500, change: 294, changePct: 0.33},
    {ticker: 'TCB', name: 'Techcombank', price: 42800, change: 612, changePct: 1.45},
    {ticker: 'ACB', name: 'Á Châu Bank', price: 32400, change: 295, changePct: 0.92},
    {ticker: 'MWG', name: 'Mobile World', price: 58200, change: 1200, changePct: 2.10},
    {ticker: 'VHM', name: 'Vinhomes', price: 38500, change: -850, changePct: -2.16},
    {ticker: 'VIC', name: 'Vingroup', price: 42100, change: -300, changePct: -0.71},
    {ticker: 'GAS', name: 'Petrovietnam Gas', price: 78500, change: 450, changePct: 0.58},
    {ticker: 'STB', name: 'Sacombank', price: 28900, change: 400, changePct: 1.40},
    {ticker: 'VPB', name: 'VPBank', price: 21500, change: 250, changePct: 1.18},
    {ticker: 'CTG', name: 'VietinBank', price: 31200, change: 180, changePct: 0.58},
    {ticker: 'BID', name: 'BIDV', price: 45800, change: 300, changePct: 0.66},
    {ticker: 'MBB', name: 'MBBank', price: 24600, change: -150, changePct: -0.61},
])

const securitySearchQuery = ref('')

const filteredAvailableSecurities = computed(() => {
    if (!securitySearchQuery.value) return availableSecurities.value
    const q = securitySearchQuery.value.toLowerCase()
    return availableSecurities.value.filter(s =>
        s.ticker.toLowerCase().includes(q) || s.name.toLowerCase().includes(q)
    )
})

const filteredSecurities = computed(() => {
    if (!selectedWatchlist.value) return []
    const items = selectedWatchlist.value.items
    if (!searchQuery.value) return items
    const q = searchQuery.value.toLowerCase()
    return items.filter(s =>
        s.ticker.toLowerCase().includes(q) || s.name.toLowerCase().includes(q)
    )
})

// Context menu state
const contextMenu = ref<{ watchlist: any | null; x: number; y: number }>({
    watchlist: null,
    x: 0,
    y: 0
})

function openWatchlistContextMenu(event: MouseEvent, wl: any) {
    event.preventDefault()
    contextMenu.value = { watchlist: wl, x: event.clientX, y: event.clientY }
}

function closeContextMenu() {
    contextMenu.value = { watchlist: null, x: 0, y: 0 }
}

// Close context menu on outside click
document.addEventListener('click', () => closeContextMenu())

function filterSecurities(): void {
    // Reactive via computed
}

function filterAvailableSecurities(): void {
    // Reactive via computed
}

function addSecurityPrompt(): void {
    addDialogOpen.value = true
    securityTickerInput.value = ''
    securitySearchQuery.value = ''
}

function onExport(): void {
    // Placeholder for export
}

function openCreateWatchlistDialog(): void {
    openCreateDialog()
}

function openRenameWatchlistDialog(wl: any): void {
    openRenameDialog(wl)
}

function openDeleteWatchlistDialog(wl: any): void {
    openDeleteDialog(wl)
}

function openAddSecurityDialog(): void {
    addSecurityPrompt()
}
</script>

<style scoped src="./sec003.style.css"></style>