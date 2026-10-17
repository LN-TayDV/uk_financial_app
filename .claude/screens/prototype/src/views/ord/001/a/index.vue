<template>
    <screen-template :title="t('ORD001_1')" screen-id="ORD001A">
        <div class="ord001">
            <!-- Toast -->
            <div v-if="toast" :class="'toast--' + toast.type" class="toast">{{ toast.message }}</div>

            <!-- KPI Strip (giữ nguyên) -->
            <finora-metrics :columns="4" :metrics="kpis"/>

            <!-- Action Toolbar -->
            <div class="ord001__toolbar">
                <div class="ord001__toolbar-left">
                    <strong>{{ t('ORD001_1') }}</strong>
                    <span aria-hidden="true">|</span>
                    <span>{{ t('ORD001_18') }}: {{ orders.length }}</span>
                </div>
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
                    <button
                        class="ord001__btn"
                        type="button"
                        @click="onBulkAction()"
                    >
                        {{ t('ORD001_51') }}
                    </button>
                </div>
            </div>

            <!-- Filter Toolbar -->
            <div class="ord001__filters" role="search">
                <div class="ord001__filter ord001__search">
                    <input
                        v-model="statusFilter"
                        :placeholder="t('ORD001_4')"
                        type="search"
                        aria-label="Lọc trạng thái"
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
                <div class="ord001__table-wrap" role="region" aria-label="Danh sách lệnh">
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

                        <template #cell-date>
                            <span class="text-sm">12/10/2026</span>
                        </template>
                    </finora-table>

                    <div v-if="orders.length === 0" class="ord001__empty">
                        {{ t('ORD001_3') }} — không có lệnh khớp
                    </div>
                </div>

                <!-- Detail Panel -->
                <aside v-if="selectedOrder" class="ord001__detail" aria-label="Chi tiết lệnh">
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
import {ref} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import FinoraMetrics from '@/components/ui/FinoraMetrics.vue'
import FinoraTable from '@/components/ui/FinoraTable.vue'
import {
    columns,
    getStatusClass,
    getTickerStyle,
    kpis,
    loading,
    openNewOrder,
    orders,
    statusFilter,
    t,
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

function onExport(): void {
    // Placeholder for export
}

function onBulkAction(): void {
    // Placeholder for bulk actions
}

function onCancelOrder(orderId: string): void {
    showToast('Đã hủy lệnh ' + orderId, 'success')
}

// Template-bound refs (read to satisfy noUnusedLocals; invoked in template)
void columns
void getStatusClass
void getTickerStyle
void kpis
void loading
void openNewOrder
void orders
void statusFilter
void t
</script>

<style scoped src="./ord001.style.css"></style>
