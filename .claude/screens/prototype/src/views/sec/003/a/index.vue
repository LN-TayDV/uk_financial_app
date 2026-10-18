<template>
    <screen-template :title="t('SEC003_1')" screen-id="SEC003A">
        <div class="sec003">
            <!-- Action Toolbar -->
            <div class="sec003__toolbar">
                <div class="sec003__toolbar-left">
                    <strong>{{ t('SEC003_1') }}</strong>
                    <span aria-hidden="true">|</span>
                    <span v-if="selectedWatchlist">{{ selectedWatchlist.items.length }} {{ t('SEC003_12').replace('{count}', '') }}</span>
                </div>
                <div class="sec003__toolbar-right">
                    <button
                        class="sec003__btn sec003__btn--primary"
                        type="button"
                        @click="createWatchlist()"
                    >
                        ＋ {{ t('SEC003_2') }}
                    </button>
                    <button
                        class="sec003__btn"
                        type="button"
                        @click="onExport()"
                    >
                        {{ t('SEC003_50') }}
                    </button>
                    <button
                        class="sec003__btn"
                        type="button"
                        @click="onBulkAction()"
                    >
                        {{ t('SEC003_51') }}
                    </button>
                </div>
            </div>

            <!-- Watchlist Tabs -->
            <div class="watchlist-tabs">
                <button
                    v-for="wl in watchlists"
                    :key="wl.id"
                    :class="{ active: selectedWatchlist?.id === wl.id }"
                    class="watchlist-tab"
                    @click="selectWatchlist(wl)"
                >
                    {{ wl.name }}
                    <span v-if="wl.isDefault" class="badge badge--default" style="margin-left: 6px;">{{
                            t('SEC003_23')
                        }}</span>
                    <span style="margin-left: 6px; color: var(--text-light);">({{ wl.items.length }})</span>
                </button>
            </div>

            <div v-if="selectedWatchlist">
                <!-- Filter Toolbar -->
                <div class="sec003__filters" role="search">
                    <div class="sec003__filter sec003__search">
                        <input
                            v-model="searchQuery"
                            :placeholder="t('SEC003_19')"
                            type="text"
                            @input="onSearch"
                        />
                    </div>
                    <div class="sec003__filter">
                        <button
                            class="sec003__btn"
                            type="button"
                            @click="renameWatchlist(selectedWatchlist)"
                            :disabled="!selectedWatchlist?.isDefault"
                        >
                            {{ t('SEC003_3') }}
                        </button>
                        <button
                            v-if="!selectedWatchlist?.isDefault"
                            class="sec003__btn btn--danger"
                            type="button"
                            @click="deleteWatchlist(selectedWatchlist)"
                        >
                            {{ t('SEC003_4') }}
                        </button>
                        <button
                            class="sec003__btn btn--primary"
                            type="button"
                            @click="addSecurity('')"
                        >
                            {{ t('SEC003_5') }}
                        </button>
                    </div>
                </div>

                <!-- Main split: table + detail panel -->
                <div class="sec003__main">
                    <!-- Securities Table -->
                    <div class="sec003__table-wrap" role="region" aria-label="Danh sách chứng khoán trong watchlist">
                        <div v-if="loading" class="empty-state">
                            {{ t('SEC003_24') }}
                        </div>
                        <div v-else-if="selectedWatchlist.items.length === 0" class="empty-state">
                            <div class="empty-state__title">{{ t('SEC003_14') }}</div>
                            <button class="btn btn--primary" style="margin-top: 12px;" @click="addSecurity('')">
                                {{ t('SEC003_5') }}
                            </button>
                        </div>
                        <table v-else class="sec003__data-table">
                            <thead>
                                <tr>
                                    <th>{{ t('SEC003_7') }}</th>
                                    <th>{{ t('SEC003_8') }}</th>
                                    <th class="cell-right">{{ t('SEC003_9') }}</th>
                                    <th class="cell-right">{{ t('SEC003_10') }}</th>
                                    <th class="cell-right">{{ t('SEC003_11') }}</th>
                                    <th>{{ t('SEC003_52') }}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr
                                    v-for="item in selectedWatchlist.items"
                                    :key="item.ticker"
                                    :class="{ 'row--selected': selectedItem?.ticker === item.ticker }"
                                    @click="selectItem(item)"
                                >
                                    <td>
                                        <span :style="getTickerStyle(item.ticker)" class="ticker-badge">{{
                                                item.ticker
                                            }}</span>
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
                                        <span :class="item.change >= 0 ? 'badge--positive' : 'badge--negative'" class="badge">
                                            {{ item.change >= 0 ? t('SEC003_53') : t('SEC003_54') }}
                                        </span>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <!-- Detail Panel -->
                    <aside v-if="selectedItem" class="sec003__detail" aria-label="Chi tiết chứng khoán trong watchlist">
                        <div class="sec003__detail-header">
                            <h3 class="sec003__detail-title">{{ selectedItem.name }}</h3>
                            <button
                                class="sec003__btn"
                                type="button"
                                @click="selectedItem = null"
                            >
                                {{ t('SEC003_55') }}
                            </button>
                        </div>

                        <div class="sec003__detail-grid">
                            <div class="sec003__detail-label">{{ t('SEC003_7') }}</div>
                            <div class="sec003__detail-value">{{ selectedItem.ticker }}</div>

                            <div class="sec003__detail-label">{{ t('SEC003_8') }}</div>
                            <div class="sec003__detail-value">{{ selectedItem.name }}</div>

                            <div class="sec003__detail-label">{{ t('SEC003_9') }}</div>
                            <div class="sec003__detail-value">{{ fmtMoney(selectedItem.price) }}</div>

                            <div class="sec003__detail-label">{{ t('SEC003_10') }}</div>
                            <div class="sec003__detail-value">
                                {{ selectedItem.change >= 0 ? '+' : '' }}{{ fmtMoney(selectedItem.change) }}
                            </div>

                            <div class="sec003__detail-label">{{ t('SEC003_11') }}</div>
                            <div class="sec003__detail-value">
                                {{ selectedItem.changePct >= 0 ? '+' : '' }}{{ selectedItem.changePct.toFixed(2) }}%
                            </div>

                            <div class="sec003__detail-label">{{ t('SEC003_52') }}</div>
                            <div class="sec003__detail-value">
                                <button
                                    class="sec003__btn sec003__btn--danger"
                                    type="button"
                                    @click="removeSecurity(selectedItem.ticker)"
                                >
                                    {{ t('SEC003_6') }}
                                </button>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>

            <!-- No Watchlists -->
            <div v-else class="card">
                <div class="empty-state">
                    <div class="empty-state__title">{{ t('SEC003_13') }}</div>
                    <button class="btn btn--primary" style="margin-top: 12px;" @click="createWatchlist()">
                        {{ t('SEC003_2') }}
                    </button>
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted, ref} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    addSecurity,
    createWatchlist,
    deleteWatchlist,
    fmtMoney,
    loadData,
    loading,
    removeSecurity,
    renameWatchlist,
    selectedWatchlist,
    selectWatchlist,
    t,
    watchlists
} from './sec003.vm'

onMounted(() => {
    loadData()
})

function getTickerStyle(ticker: string): Record<string, string> {
    const colors: Record<string, { bg: string; color: string }> = {
        'FPT': {bg: 'var(--color-ticker-default)', color: 'var(--color-ticker-default-fg)'},
        'VNM': {bg: 'var(--color-ticker-vnm-bg)', color: 'var(--color-ticker-vnm-fg)'},
        'HPG': {bg: 'var(--color-ticker-hpg-bg)', color: 'var(--color-ticker-hpg-fg)'},
        'VCB': {bg: 'var(--color-ticker-vcb-bg)', color: 'var(--color-ticker-vcb-fg)'},
        'TCB': {bg: 'var(--color-ticker-tcb-bg)', color: 'var(--color-ticker-tcb-fg)'},
        'ACB': {bg: 'var(--color-ticker-acb-bg)', color: 'var(--color-ticker-acb-fg)'}
    }
    const style = colors[ticker] || {bg: 'var(--color-ticker-default)', color: 'var(--color-ticker-default-fg)'}
    return {background: style.bg, color: style.color}
}

// Detail panel state (layout standard: click row → detail panel)
const selectedItem = ref<any>(null)

const searchQuery = ref('')

function selectItem(item: any): void {
    selectedItem.value = item
}

function onSearch(): void {
    // Placeholder for search filtering
}

function onExport(): void {
    // Placeholder for export
}

function onBulkAction(): void {
    // Placeholder for bulk actions
}

// Template-bound refs (read to satisfy noUnusedLocals; invoked in template)
void addSecurity
void createWatchlist
void deleteWatchlist
void fmtMoney
void loadData
void loading
void removeSecurity
void renameWatchlist
void selectedWatchlist
void selectWatchlist
void t
void watchlists
</script>

<style scoped src="./sec003.style.css"></style>
