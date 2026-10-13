<template>
    <screen-template screen-id="SEC001A" :title="t('SEC001_1')">
        <div class="sec001">
            <!-- Search Form -->
            <div class="search-card">
                <div class="search-form">
                    <div class="field">
                        <label>{{ t('SEC001_3') }}</label>
                        <input v-model="searchQuery" type="text" class="input" :placeholder="t('SEC001_3')" />
                    </div>
                    <div class="field">
                        <label>{{ t('SEC001_21') }}</label>
                        <select v-model="exchange" class="select">
                            <option value="">{{ t('SEC001_5') }}</option>
                            <option value="HOSE">{{ t('SEC001_6') }}</option>
                            <option value="HNX">{{ t('SEC001_7') }}</option>
                            <option value="UPCOM">{{ t('SEC001_8') }}</option>
                        </select>
                    </div>
                    <div class="field">
                        <label>{{ t('SEC001_13') }}</label>
                        <select v-model="assetType" class="select">
                            <option value="">{{ t('SEC001_13') }}</option>
                            <option value="stock">{{ t('SEC001_14') }}</option>
                            <option value="etf">{{ t('SEC001_15') }}</option>
                            <option value="bond">{{ t('SEC001_16') }}</option>
                        </select>
                    </div>
                    <button class="btn btn--primary" @click="search()">{{ t('SEC001_4') }}</button>
                </div>
            </div>

            <!-- Results -->
            <div class="card">
                <div class="card__header">
                    <h2 class="card__title">{{ t('SEC001_17') }} ({{ results.length }} {{ t('SEC001_18') }})</h2>
                </div>
                <div class="card__body">
                    <div v-if="loading" class="empty-state">
                        {{ t('SEC001_26') }}
                    </div>
                    <div v-else-if="results.length === 0" class="empty-state">
                        {{ t('SEC001_27') }}
                    </div>
                    <table v-else class="data-table">
                        <thead>
                            <tr>
                                <th>{{ t('SEC001_19') }}</th>
                                <th>{{ t('SEC001_20') }}</th>
                                <th>{{ t('SEC001_21') }}</th>
                                <th class="cell-right">{{ t('SEC001_22') }}</th>
                                <th class="cell-right">{{ t('SEC001_23') }}</th>
                                <th class="cell-right">{{ t('SEC001_24') }}</th>
                                <th>{{ t('SEC001_25') }}</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="sec in results" :key="sec.ticker">
                                <td>
                                    <span class="ticker-badge" :style="getTickerStyle(sec.ticker)">{{ sec.ticker }}</span>
                                </td>
                                <td><strong>{{ sec.name }}</strong></td>
                                <td>{{ sec.exchange }}</td>
                                <td class="cell-right num">{{ sec.price.toLocaleString('vi-VN') }}</td>
                                <td class="cell-right num" :class="sec.change >= 0 ? 'positive' : 'negative'">
                                    {{ sec.change >= 0 ? '+' : '' }}{{ sec.change.toFixed(2) }}%
                                </td>
                                <td class="cell-right num">{{ formatVolume(sec.volume) }}</td>
                                <td>
                                    <button class="btn btn--outline btn--sm" @click.stop="addToWatchlist(sec)">+ Watch</button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import { onMounted } from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    t,
    results,
    loading,
    searchQuery,
    exchange,
    assetType,
    loadData,
    search,
    addToWatchlist,
    formatVolume
} from './sec001.vm'

onMounted(() => {
    loadData()
})

function getTickerStyle(ticker: string): Record<string, string> {
    const colors: Record<string, { bg: string; color: string }> = {
        'FPT': { bg: '#4263eb', color: 'white' },
        'VNM': { bg: '#fff3dd', color: '#9b6a14' },
        'E1VFVN30': { bg: '#e8f7f0', color: '#16805e' },
        'HPG': { bg: '#fff0f1', color: '#c2444c' },
        'VCB': { bg: '#e9f4ff', color: '#3475b7' },
        'MWG': { bg: '#f0eaff', color: '#7453b9' }
    }
    const style = colors[ticker] || { bg: '#4263eb', color: 'white' }
    return { background: style.bg, color: style.color }
}
</script>

<style scoped src="./sec001.style.css"></style>
