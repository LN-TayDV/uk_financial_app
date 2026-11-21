<template>
    <screen-template :title="t('ORD001_1')" screen-id="ORD001A">
        <div class="ord001">
            <p class="mock-note">{{ t('ORD001_MOCK') }}</p>
            <!-- Toast -->
            <div v-if="toast" :class="'toast--' + toast.type" class="toast">{{ toast.message }}</div>

            <!-- KPI Strip (giữ nguyên) -->
            <finora-metrics :columns="4" :metrics="kpis"/>

            <!-- Action Toolbar -->
            <div class="ord001__toolbar">
                <div class="ord001__toolbar-left">
                    <strong>{{ t('ORD001_1') }}</strong>
                    <span aria-hidden="true">|</span>
                    <span>{{ t('ORD001_18') }}: {{ orders.length }}</span>                </div>
                <div class="ord001__toolbar-right">
                    <button
                        class="ord001__btn ord001__btn--primary"
                        type="button"
                        @click="openNewOrder(router)"
                    >
                        ＋ {{ t('ORD001_8') }}
                    </button>
                    <button
                        class="ord001__btn"
                        type="button"
                        @click="onExport()"
                    >
                        {{ t('ORD001_50') }}
                    </button>
                </div>
            </div>

            <!-- Filter Toolbar -->
            <div class="ord001__filters" role="search" :aria-label="t('ORD001_ARIA_FILTERS')">
                <div class="ord001__filter ord001__search">
                    <input
                        v-model="searchInput"
                        :placeholder="t('ORD001_62')"
                        type="search"
                        :aria-label="t('ORD001_62')"
                    />
                </div>
                <div class="ord001__filter">
                    <label for="ord001-status">{{ t('ORD001_4') }}</label>
                    <select id="ord001-status" v-model="statusFilter">
                        <option value="">{{ t('ORD001_4') }}</option>
                        <option value="pending">{{ t('ORD001_5') }}</option>
                        <option value="filled">{{ t('ORD001_6') }}</option>
                        <option value="cancelled">{{ t('ORD001_7') }}</option>
                    </select>
                </div>
            </div>

            <!-- Main split: table + detail panel -->
            <div class="ord001__main">
                <!-- Data Table -->
                <div class="ord001__table-wrap" role="region" :aria-label="t('ORD001_59')">
                    <finora-table
                        :columns="columns"
                        :data="filteredOrders"
                        :loading="loading"
                        :page-size="15"
                        :show-pagination="true"
                        :show-search="true"
                        :subtitle="t('ORD001_3')"
                        :title="t('ORD001_2')"
                        row-clickable
                        @row-click="onRowClick"
                    >
                        <template #cell-ticker="{ row }">
                            <div :style="getTickerStyle(row.ticker)" class="ticker-badge">{{ row.ticker }}</div>
                        </template>

                        <template #cell-type="{ value }">
                            <span :class="value === 'Mua' ? 'pill-green' : 'pill-red'" class="pill">{{ value }}</span>
                        </template>

                        <template #cell-quantity="{ value }">
                            <span class="num">{{ value.toLocaleString('vi-VN') }}</span>
                        </template>

                        <template #cell-price="{ value }">
                            <span class="num">{{ value?.toLocaleString('vi-VN') || '—' }}</span>
                        </template>

                        <template #cell-filledPrice="{ value }">
                            <span class="num">{{ value?.toLocaleString('vi-VN') || '—' }}</span>
                        </template>

                        <template #cell-value="{ value }">
                            <span class="num font-semibold">{{ value?.toLocaleString('vi-VN') || '—' }} đ</span>
                        </template>

                        <template #cell-status="{ value }">
                            <span :class="getStatusClass(value)" class="pill">{{ value }}</span>
                        </template>

                        <template #cell-date="{ value }">
                            <span class="text-sm">{{ formatDate(value) }}</span>
                        </template>
                    </finora-table>

                    <!-- LOADING -->
                    <div v-if="screenState === 'LOADING' || screenState === 'INITIAL'" class="ord001__empty">
                        {{ t('ORD001_54') }}
                    </div>

                    <!-- ERROR -->
                    <div v-else-if="screenState === 'ERROR'" class="ord001__empty">
                        <p>{{ errorMessage }}</p>
                        <button class="ord001__btn" type="button" @click="retryLoad()">{{ t('ORD001_58') }}</button>
                    </div>

                    <!-- EMPTY / EMPTY_FILTER -->
                    <div v-else-if="filteredOrders.length === 0" class="ord001__empty">
                        <p>{{ hasFilters ? t('ORD001_56') : t('ORD001_55') }}</p>
                        <button v-if="hasFilters" class="ord001__btn" type="button" @click="clearFilters()">
                            {{ t('ORD001_4') }}
                        </button>
                    </div>
                </div>

                <!-- Detail Panel -->
                <aside v-if="selectedOrder" class="ord001__detail" :aria-label="t('ORD001_60')">
                    <div class="ord001__detail-header">
                        <h3 class="ord001__detail-title">{{ selectedOrder.id }}</h3>
                        <button
                            class="ord001__btn"
                            type="button"
                            @click="selectedOrder = null"
                        >
                            {{ t('ORD001_52') }}
                        </button>
                    </div>

                    <div class="ord001__detail-grid">
                        <div class="ord001__detail-label">{{ t('ORD001_10') }}</div>
                        <div class="ord001__detail-value">{{ selectedOrder.date }}</div>

                        <div class="ord001__detail-label">{{ t('ORD001_11') }}</div>
                        <div class="ord001__detail-value">{{ selectedOrder.ticker }}</div>

                        <div class="ord001__detail-label">{{ t('ORD001_12') }}</div>
                        <div class="ord001__detail-value">{{ selectedOrder.type }}</div>

                        <div class="ord001__detail-label">{{ t('ORD001_13') }}</div>
                        <div class="ord001__detail-value">{{ selectedOrder.quantity.toLocaleString('vi-VN') }}</div>

                        <div class="ord001__detail-label">{{ t('ORD001_14') }}</div>
                        <div class="ord001__detail-value">{{ selectedOrder.price?.toLocaleString('vi-VN') || '—' }}</div>

                        <div class="ord001__detail-label">{{ t('ORD001_15') }}</div>
                        <div class="ord001__detail-value">{{ selectedOrder.filledPrice?.toLocaleString('vi-VN') || '—' }}</div>

                        <div class="ord001__detail-label">{{ t('ORD001_16') }}</div>
                        <div class="ord001__detail-value">{{ selectedOrder.value?.toLocaleString('vi-VN') || '—' }} đ</div>

                        <div class="ord001__detail-label">{{ t('ORD001_17') }}</div>
                        <div class="ord001__detail-value">
                            <span :class="getStatusClass(selectedOrder.status)" class="pill">{{ selectedOrder.status }}</span>
                        </div>
                    </div>

                    <div style="margin-top: 12px; display: flex; gap: 8px;">
                        <button
                            class="ord001__btn ord001__btn--primary"
                            type="button"
                            @click="openNewOrder(router)"
                        >
                            {{ t('ORD001_8') }}
                        </button>
                        <button
                            class="ord001__btn"
                            type="button"
                            @click="onCancelOrder(selectedOrder.id)"
                        >
                            {{ t('ORD001_53') }}
                        </button>
                    </div>
                </aside>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {useRouter} from 'vue-router'
import {computed, onMounted, ref} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import FinoraMetrics from '@/components/ui/FinoraMetrics.vue'
import FinoraTable from '@/components/ui/FinoraTable.vue'
import {
    clearFilters,
    columns,
    errorMessage,
    exportCsv,
    filteredOrders,
    formatDate,
    getStatusClass,
    getTickerStyle,
    kpis,
    loadOrders,
    loading,
    openNewOrder,
    orders,
    retryLoad,
    screenState,
    searchInput,
    statusFilter,
    t,
    cancelOrder,
} from './ord001.vm'

const router = useRouter()

// Toast state
const toast = ref<{ message: string; type: 'success' | 'error' } | null>(null)
function showToast(message: string, type: 'success' | 'error' = 'success') {
    toast.value = {message, type}
    setTimeout(() => { toast.value = null }, 4000)
}

// Detail panel state (layout standard: click row → detail panel)
let selectedOrder: any = null

function onRowClick(row: any): void {
    selectedOrder = row
}

const hasFilters = computed(() => statusFilter.value.trim() !== '' || searchInput.value.trim() !== '')

onMounted(() => {
    void loadOrders()
})

function onExport(): void {
    exportCsv()
    showToast(t('ORD001_65'), 'success')
}

function onCancelOrder(orderId: string): void {
    const result = cancelOrder(orderId)
    showToast(result.message, result.ok ? 'success' : 'error')
    if (result.ok) selectedOrder = null
}

// Template-bound refs (read to satisfy noUnusedLocals; invoked in template)
void columns
void getStatusClass
void getTickerStyle
void kpis
void loading
void openNewOrder
void screenState
void searchInput
void statusFilter
void t
</script>

<style scoped src="./ord001.style.css"></style>
