<template>
    <screen-template :title="t('SEC001_2')" screen-id="SEC001A">
        <div class="sec001">
            <!-- Action Toolbar -->
            <div class="sec001__toolbar">
                <div class="sec001__toolbar-left">
                    <strong>{{ t('SEC001_2') }}</strong>
                    <span aria-hidden="true">|</span>
                    <span>{{ results.length }} {{ t('SEC001_18') }}</span>
                </div>
                <div class="sec001__toolbar-right">
                    <button
                        class="sec001__btn sec001__btn--primary"
                        type="button"
                        @click="addToWatchlist(selectedSecurity)"
                        :disabled="!selectedSecurity"
                    >
                        + {{ t('SEC001_29') }}
                    </button>
                    <button
                        class="sec001__btn"
                        type="button"
                        @click="onExport()"
                    >
                        {{ t('SEC001_50') }}
                    </button>
                    <button
                        class="sec001__btn"
                        type="button"
                        @click="onBulkAction()"
                    >
                        {{ t('SEC001_51') }}
                    </button>
                </div>
            </div>

            <!-- Filter Toolbar -->
            <div class="sec001__filters" role="search">
                <div class="sec001__filter sec001__search">
                    <input
                        v-model="searchQuery"
                        :placeholder="t('SEC001_3')"
                        type="text"
                        @input="search()"
                    />
                </div>
                <div class="sec001__filter">
                    <label>{{ t('SEC001_21') }}</label>
                    <select v-model="exchange" @change="search()">
                        <option value="">{{ t('SEC001_5') }}</option>
                        <option value="HOSE">{{ t('SEC001_6') }}</option>
                        <option value="HNX">{{ t('SEC001_7') }}</option>
                        <option value="UPCOM">{{ t('SEC001_8') }}</option>
                    </select>
                </div>
                <div class="sec001__filter">
                    <label>{{ t('SEC001_13') }}</label>
                    <select v-model="assetType" @change="search()">
                        <option value="">{{ t('SEC001_13') }}</option>
                        <option value="stock">{{ t('SEC001_14') }}</option>
                        <option value="etf">{{ t('SEC001_15') }}</option>
                        <option value="bond">{{ t('SEC001_16') }}</option>
                    </select>
                </div>
            </div>

            <!-- Main split: table + detail panel -->
            <div class="sec001__main">
                <!-- Data Table -->
                <div class="sec001__table-wrap" role="region" aria-label="Kết quả tìm kiếm chứng khoán">
                    <table v-if="loading" class="sec001__data-table">
                        <tbody>
                            <tr>
                                <td colspan="7" class="sec001__empty">{{ t('SEC001_26') }}</td>
                            </tr>
                        </tbody>
                    </table>
                    <table v-else-if="results.length === 0" class="sec001__data-table">
                        <tbody>
                            <tr>
                                <td colspan="7" class="sec001__empty">{{ t('SEC001_27') }}</td>
                            </tr>
                        </tbody>
                    </table>
                    <table v-else class="sec001__data-table">
                        <thead>
                            <tr>
                                <th>{{ t('SEC001_19') }}</th>
                                <th>{{ t('SEC001_20') }}</th>
                                <th>{{ t('SEC001_21') }}</th>
                                <th class="cell-right">{{ t('SEC001_22') }}</th>
                                <th class="cell-right">{{ t('SEC001_23') }}</th>
                                <th class="cell-right">{{ t('SEC001_24') }}</th>
                                <th>{{ t('SEC001_52') }}</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr
                                v-for="sec in results"
                                :key="sec.ticker"
                                :class="{ 'row--selected': selectedSecurity?.ticker === sec.ticker }"
                                @click="selectSecurity(sec)"
                            >
                                <td>
                                    <span :style="getTickerStyle(sec.ticker)" class="ticker-badge">{{ sec.ticker }}</span>
                                </td>
                                <td><strong>{{ sec.name }}</strong></td>
                                <td>{{ sec.exchange }}</td>
                                <td class="cell-right num">{{ sec.price.toLocaleString('vi-VN') }}</td>
                                <td :class="sec.change >= 0 ? 'positive' : 'negative'" class="cell-right num">
                                    {{ sec.change >= 0 ? '+' : '' }}{{ sec.change.toFixed(2) }}%
                                </td>
                                <td class="cell-right num">{{ formatVolume(sec.volume) }}</td>
                                <td>
                                    <span :class="sec.change >= 0 ? 'badge--positive' : 'badge--negative'" class="badge">
                                        {{ sec.change >= 0 ? t('SEC001_53') : t('SEC001_54') }}
                                    </span>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <!-- Detail Panel -->
                <aside v-if="selectedSecurity" class="sec001__detail" aria-label="Chi tiết chứng khoán">
                    <div class="sec001__detail-header">
                        <h3 class="sec001__detail-title">{{ selectedSecurity.name }}</h3>
                        <button
                            class="sec001__btn"
                            type="button"
                            @click="selectedSecurity = null"
                        >
                            {{ t('SEC001_55') }}
                        </button>
                    </div>

                    <div class="sec001__detail-grid">
                        <div class="sec001__detail-label">{{ t('SEC001_19') }}</div>
                        <div class="sec001__detail-value">{{ selectedSecurity.ticker }}</div>

                        <div class="sec001__detail-label">{{ t('SEC001_20') }}</div>
                        <div class="sec001__detail-value">{{ selectedSecurity.name }}</div>

                        <div class="sec001__detail-label">{{ t('SEC001_21') }}</div>
                        <div class="sec001__detail-value">{{ selectedSecurity.exchange }}</div>

                        <div class="sec001__detail-label">{{ t('SEC001_22') }}</div>
                        <div class="sec001__detail-value">{{ selectedSecurity.price.toLocaleString('vi-VN') }}</div>

                        <div class="sec001__detail-label">{{ t('SEC001_23') }}</div>
                        <div class="sec001__detail-value">
                            {{ selectedSecurity.change >= 0 ? '+' : '' }}{{ selectedSecurity.change.toFixed(2) }}%
                        </div>

                        <div class="sec001__detail-label">{{ t('SEC001_24') }}</div>
                        <div class="sec001__detail-value">{{ formatVolume(selectedSecurity.volume) }}</div>

                        <div class="sec001__detail-label">{{ t('SEC001_25') }}</div>
                        <div class="sec001__detail-value">
                            <button
                                class="sec001__btn sec001__btn--primary"
                                type="button"
                                @click="addToWatchlist(selectedSecurity)"
                                :disabled="watchlist.some(s => s.ticker === selectedSecurity.ticker)"
                            >
                                {{ t('SEC001_29') }}
                            </button>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted, ref} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    addToWatchlist,
    assetType,
    exchange,
    formatVolume,
    loadData,
    loading,
    results,
    search,
    searchQuery,
    t,
    watchlist
} from './sec001.vm'

onMounted(() => {
    loadData()
})

function getTickerStyle(ticker: string): Record<string, string> {
    const colors: Record<string, { bg: string; color: string }> = {
        'FPT': {bg: 'var(--color-ticker-default)', color: 'var(--color-ticker-default-fg)'},
        'VNM': {bg: 'var(--color-ticker-vnm-bg)', color: 'var(--color-ticker-vnm-fg)'},
        'E1VFVN30': {bg: 'var(--color-ticker-e1-bg)', color: 'var(--color-ticker-e1-fg)'},
        'HPG': {bg: 'var(--color-ticker-hpg-bg)', color: 'var(--color-ticker-hpg-fg)'},
        'VCB': {bg: 'var(--color-ticker-vcb-bg)', color: 'var(--color-ticker-vcb-fg)'},
        'MWG': {bg: 'var(--color-ticker-mwg-bg)', color: 'var(--color-ticker-mwg-fg)'}
    }
    const style = colors[ticker] || {bg: 'var(--color-ticker-default)', color: 'var(--color-ticker-default-fg)'}
    return {background: style.bg, color: style.color}
}

// Detail panel state (layout standard: click row → detail panel)
const selectedSecurity = ref<any>(null)

function selectSecurity(sec: any): void {
    selectedSecurity.value = sec
}

function onExport(): void {
    // Placeholder for export
}

function onBulkAction(): void {
    // Placeholder for bulk actions
}

// Template-bound refs (read to satisfy noUnusedLocals; invoked in template)
void assetType
void exchange
void formatVolume
void loadData
void loading
void results
void search
void searchQuery
void t
void watchlist
</script>

<style scoped src="./sec001.style.css"></style>
