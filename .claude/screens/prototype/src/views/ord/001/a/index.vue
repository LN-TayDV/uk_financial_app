<template>
    <screen-template :title="t('ORD001_1')" :subtitle="t('ORD001_3')">
        <finora-metrics :columns="4" :metrics="kpis"/>

        <finora-table
            :columns="columns"
            :data="orders"
            :loading="loading"
            :page-size="15"
            :show-pagination="true"
            :show-search="true"
            :subtitle="t('ORD001_3')"
            :title="t('ORD001_2')"
            row-clickable
            @row-click="onRowClick"
        >
            <template #header>
                <select v-model="statusFilter" class="select">
                    <option value="">{{ t('ORD001_4') }}</option>
                    <option value="pending">{{ t('ORD001_5') }}</option>
                    <option value="filled">{{ t('ORD001_6') }}</option>
                    <option value="cancelled">{{ t('ORD001_7') }}</option>
                </select>
                <button class="btn btn-primary" @click="onCreateOrder">＋ {{ t('ORD001_8') }}</button>
            </template>

            <template #cell-orderId="{ row }">
                <span class="order-id">{{ row.id }}</span>
            </template>

            <template #cell-ticker="{ row }">
                <div :style="getTickerStyle(row.ticker)" class="ticker-badge">{{ row.ticker }}</div>
            </template>

            <template #cell-type="{ value }">
                <span :class="value === 'Mua' ? 'pill-green' : 'pill-red'" class="pill">{{ value }}</span>
            </template>

            <template #cell-quantity="{ value }">
                <span class="num">{{ fmtNum(value) }}</span>
            </template>

            <template #cell-price="{ value }">
                <span class="num">{{ fmtNum(value) }}</span>
            </template>

            <template #cell-filledPrice="{ value }">
                <span class="num">{{ fmtNum(value) }}</span>
            </template>

            <template #cell-value="{ value }">
                <span class="num font-semibold">{{ fmtNum(value) }} đ</span>
            </template>

            <template #cell-status="{ value }">
                <span :class="getStatusClass(value)" class="pill">{{ value }}</span>
            </template>

            <template #cell-date="{ value }">
                <span class="text-sm">{{ formatDate(value) }}</span>
            </template>
        </finora-table>
    </screen-template>
</template>

<script lang="ts" setup>
import {useRouter} from 'vue-router'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import FinoraMetrics from '@/components/ui/FinoraMetrics.vue'
import FinoraTable from '@/components/ui/FinoraTable.vue'
import {
    columns,
    formatDate,
    fmtNum,
    getStatusClass,
    getTickerStyle,
    kpis,
    loading,
    openNewOrder,
    orders,
    statusFilter,
    t,
    viewDetail as vmViewDetail
} from './ord001.vm'

const router = useRouter()

function onRowClick(row: any) {
    vmViewDetail(router, row)
}

function onCreateOrder() {
    router.push(openNewOrder())
}
</script>
<style scoped src="./ord001.style.css"></style>
