<template>
    <screen-template :title="t('SEC003_1')" screen-id="SEC003A">
        <template #actions>
            <button class="btn btn--primary" @click="createWatchlist()">{{ t('SEC003_2') }}</button>
        </template>

        <div class="sec003">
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

            <!-- Selected Watchlist Content -->
            <div v-if="selectedWatchlist">
                <!-- Actions -->
                <div class="cmd-bar">
                    <div class="cmd-bar__left">
                        <span class="cmd-bar__title">{{ selectedWatchlist.name }}</span>
                        <span style="color: var(--text-light); font-size: 13px;">
                            {{ selectedWatchlist.items.length }} {{ t('SEC003_12').replace('{count}', '') }}
                        </span>
                    </div>
                    <div class="cmd-bar__actions">
                        <button class="btn btn--outline" @click="renameWatchlist(selectedWatchlist)">{{
                                t('SEC003_3')
                            }}
                        </button>
                        <button v-if="!selectedWatchlist.isDefault" class="btn btn--danger"
                                @click="deleteWatchlist(selectedWatchlist)">{{ t('SEC003_4') }}
                        </button>
                        <button class="btn btn--primary" @click="addSecurity('')">{{ t('SEC003_5') }}</button>
                    </div>
                </div>

                <!-- Securities Table -->
                <div class="card">
                    <div class="card__header">
                        <h2 class="card__title">{{ selectedWatchlist.name }}</h2>
                    </div>
                    <div class="card__body">
                        <div v-if="loading" class="empty-state">
                            {{ t('SEC003_24') }}
                        </div>
                        <div v-else-if="selectedWatchlist.items.length === 0" class="empty-state">
                            <div class="empty-state__title">{{ t('SEC003_14') }}</div>
                            <button class="btn btn--primary" style="margin-top: 12px;" @click="addSecurity('')">
                                {{ t('SEC003_5') }}
                            </button>
                        </div>
                        <table v-else class="data-table">
                            <thead>
                            <tr>
                                <th>{{ t('SEC003_7') }}</th>
                                <th>{{ t('SEC003_8') }}</th>
                                <th class="cell-right">{{ t('SEC003_9') }}</th>
                                <th class="cell-right">{{ t('SEC003_10') }}</th>
                                <th class="cell-right">{{ t('SEC003_11') }}</th>
                                <th>Hành động</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="item in selectedWatchlist.items" :key="item.ticker">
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
                                    <button class="btn btn--danger btn--sm" @click="removeSecurity(item.ticker)">
                                        {{ t('SEC003_6') }}
                                    </button>
                                </td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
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
import {onMounted} from 'vue'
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
        'FPT': {bg: '#4263eb', color: 'white'},
        'VNM': {bg: '#fff3dd', color: '#9b6a14'},
        'HPG': {bg: '#fff0f1', color: '#c2444c'},
        'VCB': {bg: '#e9f4ff', color: '#3475b7'},
        'TCB': {bg: '#e8f7f0', color: '#16805e'},
        'ACB': {bg: '#f0eaff', color: '#7453b9'}
    }
    const style = colors[ticker] || {bg: '#4263eb', color: 'white'}
    return {background: style.bg, color: style.color}
}
</script>

<style scoped src="./sec003.style.css"></style>
