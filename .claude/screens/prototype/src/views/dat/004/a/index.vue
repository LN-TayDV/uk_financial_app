<template>
    <screen-template :title="t('DAT004_1')" screen-id="DAT004A">
        <div class="dat004">

            <!-- Z-CMD — filter + actions -->
            <div class="cmd-bar">
                <div class="cmd-bar__left">
                    <div class="cmd-tabs">
                        <button
                            v-for="tab in tabs"
                            :key="tab.value"
                            class="tab"
                            :class="{ 'tab--active': activeTab === tab.value }"
                            @click="setTab(tab.value)"
                        >
                            {{ tab.label }}
                        </button>
                    </div>
                    <div class="date-field">
                        <label>{{ t('DAT004_3') }}:</label>
                        <input v-model="asOfDate" type="date" class="filter-input" />
                    </div>
                </div>
                <div class="cmd-bar__right">
                    <button class="btn btn--outline" @click="exportErrors">
                        {{ t('DAT004_7') }}
                    </button>
                    <button class="btn btn--outline" @click="preview">
                        {{ t('DAT004_5') }}
                    </button>
                    <button
                        class="btn btn--primary"
                        :disabled="hasErrors || screenState === 'PUBLISHING'"
                        @click="publishDraft"
                    >
                        {{ screenState === 'PUBLISHING' ? '...' : t('DAT004_6') }}
                    </button>
                    <button class="btn btn--primary" @click="importFile">
                        + {{ t('DAT004_4') }}
                    </button>
                </div>
            </div>

            <!-- Loading -->
            <div v-if="screenState === 'INITIAL' || screenState === 'LOADING'" class="state-loading">
                {{ t('DAT004_15') }}...
            </div>

            <!-- Error -->
            <div v-else-if="screenState === 'ERROR'" class="state-error">
                <p>{{ t('DAT004_15') }} — failed</p>
                <button class="btn btn--primary" @click="retry">Thử lại</button>
            </div>

            <div v-else>
                <!-- Z-SUB — KPI summary -->
                <div class="kpi-strip">
                    <div class="kpi">
                        <div class="kpi__label">{{ t('DAT004_13') }} Tổng</div>
                        <div class="kpi__value">
                            {{ summary ? formatVND(summary.totalOutstanding) : '—' }}
                        </div>
                    </div>
                    <div class="kpi">
                        <div class="kpi__label">Số dòng</div>
                        <div class="kpi__value">{{ summary?.itemCount ?? '—' }}</div>
                    </div>
                    <div class="kpi" :class="{ 'kpi--alert': hasErrors }">
                        <div class="kpi__label">{{ t('DAT004_17') }}</div>
                        <div class="kpi__value" :class="{ 'kpi__value--red': hasErrors }">
                            {{ validationErrors.length }}
                        </div>
                    </div>
                    <div v-if="hasErrors" class="kpi-banner">
                        🔴 {{ validationErrors.length }} lỗi — Publish bị vô hiệu
                    </div>
                </div>

                <!-- Bucket breakdown -->
                <div v-if="summary" class="card buckets-card">
                    <div class="buckets-card__title">Bucket breakdown</div>
                    <div class="bucket-grid">
                        <div
                            v-for="b in summary.bucketBreakdown"
                            :key="b.bucket"
                            class="bucket-cell"
                        >
                            <div class="bucket-cell__id">{{ b.bucket }}</div>
                            <div class="bucket-cell__total">{{ formatVND(b.totalOutstanding) }}</div>
                            <div class="bucket-cell__count">{{ b.itemCount }} dòng</div>
                        </div>
                    </div>
                </div>

                <!-- Z-WORK — grid -->
                <div class="card work-card">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>{{ t('DAT004_8') }}</th>
                                <th>{{ t('DAT004_9') }}</th>
                                <th>{{ t('DAT004_10') }}</th>
                                <th>{{ t('DAT004_11') }}</th>
                                <th class="text-right">{{ t('DAT004_12') }}</th>
                                <th class="text-right">{{ t('DAT004_13') }}</th>
                                <th class="text-right">{{ t('DAT004_14') }}</th>
                                <th>Bucket</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr
                                v-for="item in openItems"
                                :key="item.openItemId"
                            >
                                <td><code>{{ item.openItemId }}</code></td>
                                <td>{{ item.tenDoiTuong }}</td>
                                <td>{{ formatDate(item.hanTra) }}</td>
                                <td>{{ formatDate(item.hanTra) }}</td>
                                <td class="text-right">{{ formatVND(item.soTienConNo) }}</td>
                                <td class="text-right">{{ formatVND(item.soTienConNo) }}</td>
                                <td class="text-right">
                                    <span :class="'tag tag--' + earTagColor(item.earTag)">
                                        {{ item.soNgayQuaHan }}
                                    </span>
                                </td>
                                <td>
                                    <span :class="'badge badge--' + earTagColor(item.earTag)">
                                        {{ bucketLabel(item.bucket) }}
                                    </span>
                                </td>
                            </tr>
                        </tbody>
                    </table>

                    <div v-if="openItems.length === 0" class="empty-state">
                        {{ t('DAT004_16') }}
                    </div>
                </div>

                <!-- Open APAR Insight -->
                <div class="card insight-card">
                    <button class="btn btn--primary" @click="openAPARInsight">
                        Mở {{ activeTab === 'AR' ? 'APAR-001' : 'APAR-002' }} insight →
                    </button>
                </div>
            </div>

        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    activeTab,
    asOfDate,
    bucketLabel,
    earTagColor,
    exportErrors,
    formatDate,
    formatVND,
    hasErrors,
    importFile,
    loadData,
    openItems,
    openAPARInsight,
    preview,
    publishDraft,
    retry,
    screenState,
    setTab,
    summary,
    t,
    validationErrors,
} from './dat004.vm'

import {onMounted} from 'vue'

const tabs = [
    {value: 'AR' as const, label: 'Phải thu'},
    {value: 'AP' as const, label: 'Phải trả'},
]

onMounted(() => { loadData() })
</script>

<style scoped src="./dat004.style.css"></style>
