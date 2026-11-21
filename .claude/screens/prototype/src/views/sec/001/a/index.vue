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
                        class="sec001__btn"
                        type="button"
                        @click="exportCsv"
                    >
                        {{ t('SEC001_50') }}
                    </button>
                    <button
                        class="sec001__btn"
                        type="button"
                        @click="onBulkAction"
                    >
                        {{ t('SEC001_51') }}
                    </button>
                </div>
            </div>

            <!-- Filter Toolbar -->
            <div class="sec001__filters" role="search" :aria-label="t('SEC001_ARIA_FILTERS')">
                <div class="sec001__filter sec001__search">
                    <input v-model="searchQuery" :aria-label="t('SEC001_4')" :placeholder="t('SEC001_3')" type="text" @input="search" />
                </div>
                <div class="sec001__filter">
                    <label for="sec001-exchange">{{ t('SEC001_21') }}</label>
                    <select id="sec001-exchange" v-model="exchange" @change="search">
                        <option value="">{{ t('SEC001_5') }}</option>
                        <option value="HOSE">{{ t('SEC001_6') }}</option>
                        <option value="HNX">{{ t('SEC001_7') }}</option>
                        <option value="UPCOM">{{ t('SEC001_8') }}</option>
                    </select>
                </div>
                <div class="sec001__filter">
                    <label for="sec001-asset">{{ t('SEC001_13') }}</label>
                    <select id="sec001-asset" v-model="assetType" @change="search">
                        <option value="">{{ t('SEC001_13') }}</option>
                        <option value="stock">{{ t('SEC001_14') }}</option>
                        <option value="etf">{{ t('SEC001_15') }}</option>
                        <option value="bond">{{ t('SEC001_16') }}</option>
                    </select>
                </div>
                <div class="sec001__filter sec001__filter--refresh">
                    <button
                        class="sec001__btn"
                        type="button"
                        @click="loadData"
                    >
                        {{ t('SEC001_66') }}
                    </button>
                </div>
            </div>

            <!-- Main split: table + detail panel -->
            <div class="sec001__main">
                <!-- Data Table -->
                <div class="sec001__table-wrap" role="region" :aria-label="t('SEC001_ARIA_TABLE')">
                    <table v-if="loading" class="sec001__data-table"><tbody><tr><td colspan="7" class="sec001__empty">{{ t('SEC001_26') }}</td></tr></tbody></table>
                    <table v-else-if="results.length === 0" class="sec001__data-table"><tbody><tr><td colspan="7" class="sec001__empty">{{ t('SEC001_27') }}</td></tr></tbody></table>
                    <table v-else class="sec001__data-table">
                        <caption class="sr-only">{{ t('SEC001_2') }} — {{ t('SEC001_MOCK') }}</caption>
                        <thead><tr>
                            <th scope="col">{{ t('SEC001_19') }}</th><th scope="col">{{ t('SEC001_20') }}</th><th scope="col">{{ t('SEC001_21') }}</th>
                            <th scope="col" class="cell-right">{{ t('SEC001_22') }}</th><th scope="col" class="cell-right">{{ t('SEC001_23') }}</th><th scope="col" class="cell-right">{{ t('SEC001_24') }}</th><th scope="col">{{ t('SEC001_52') }}</th>
                        </tr></thead>
                        <tbody>
                            <tr v-for="sec in results" :key="sec.ticker" tabindex="0" @click="navigateToSecurity(sec.ticker)" @keydown.enter.prevent="navigateToSecurity(sec.ticker)">
                                <td><span :style="getTickerStyle(sec.ticker)" class="ticker-badge">{{ sec.ticker }}</span></td>
                                <td><strong>{{ sec.name }}</strong></td><td>{{ sec.exchange }}</td>
                                <td class="cell-right num">{{ sec.price.toLocaleString('vi-VN') }}</td>
                                <td :class="sec.change >= 0 ? 'positive' : 'negative'" class="cell-right num">{{ sec.change >= 0 ? '+' : '' }}{{ sec.change.toFixed(2) }}%</td>
                                <td class="cell-right num">{{ formatVolume(sec.volume) }}</td>
                                <td><span :class="sec.change >= 0 ? 'sec001__badge--positive' : 'sec001__badge--negative'" class="sec001__badge">{{ sec.change >= 0 ? t('SEC001_53') : t('SEC001_54') }}</span></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- Toast container -->
            <div class="sec001__toasts" aria-live="polite">
                <div
                    v-for="toast in toastList"
                    :key="toast.id"
                    :class="'sec001__toast sec001__toast--' + (toast.isError ? 'error' : 'success')"
                >
                    {{ toast.message }}
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted} from 'vue'
import {useRouter} from 'vue-router'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    assetType,
    exchange,
    exportCsv,
    formatVolume,
    loadData,
    loading,
    results,
    search,
    searchQuery,
    t,
    toastList,
    watchlist
} from './sec001.vm'

onMounted(() => {
    loadData()
})

const router = useRouter()

function navigateToSecurity(ticker: string): void {
    router.push({name: 'SEC002A', query: {securityId: ticker}})
}

function getTickerStyle(ticker: string): Record<string, string> {
    const colors: Record<string, { bg: string; color: string }> = {
        'FPT': {bg: 'var(--sec001-ticker-default-bg)', color: 'var(--sec001-ticker-default-fg)'},
        'VNM': {bg: 'var(--sec001-ticker-vnm-bg)', color: 'var(--sec001-ticker-vnm-fg)'},
        'E1VFVN30': {bg: 'var(--sec001-ticker-e1-bg)', color: 'var(--sec001-ticker-e1-fg)'},
        'HPG': {bg: 'var(--sec001-ticker-hpg-bg)', color: 'var(--sec001-ticker-hpg-fg)'},
        'VCB': {bg: 'var(--sec001-ticker-vcb-bg)', color: 'var(--sec001-ticker-vcb-fg)'},
        'MWG': {bg: 'var(--sec001-ticker-mwg-bg)', color: 'var(--sec001-ticker-mwg-fg)'}
    }
    const style = colors[ticker] || {bg: 'var(--sec001-ticker-default-bg)', color: 'var(--sec001-ticker-default-fg)'}
    return {background: style.bg, color: style.color}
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
void toastList
void watchlist
</script>

<style scoped src="./sec001.style.css"></style>
