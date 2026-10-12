<template>
    <screen-template screen-id="ORD001" title="Danh sách Lệnh">
        <finora-metrics :metrics="kpis" :columns="4" />

        <finora-table
            :columns="columns"
            :data="orders"
            :loading="loading"
            title="Lệnh giao dịch"
            subtitle="Theo dõi trạng thái lệnh mua, bán và chuyển đổi"
            :show-search="true"
            :show-pagination="true"
            :page-size="15"
            row-clickable
            @row-click="viewDetail"
        >
            <template #header>
                <select v-model="statusFilter" class="select">
                    <option value="">Tất cả trạng thái</option>
                    <option value="pending">Chờ khớp</option>
                    <option value="filled">Đã khớp</option>
                    <option value="cancelled">Đã hủy</option>
                </select>
                <button class="btn btn-primary" @click="openNewOrder">＋ Tạo lệnh</button>
            </template>

            <template #cell-orderId>
                <span class="order-id">ORD-2026-048</span>
            </template>

            <template #cell-ticker="{ row }">
                <div class="ticker-badge" :style="getTickerStyle(row.ticker)">{{ row.ticker }}</div>
            </template>

            <template #cell-type="{ value }">
                <span class="pill" :class="value === 'Mua' ? 'pill-green' : 'pill-red'">{{ value }}</span>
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
                <span class="pill" :class="getStatusClass(value)">{{ value }}</span>
            </template>

            <template #cell-date>
                <span class="text-sm">12/10/2026</span>
            </template>
        </finora-table>
    </screen-template>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import FinoraMetrics from '@/components/ui/FinoraMetrics.vue'
import FinoraTable from '@/components/ui/FinoraTable.vue'
import type { TableColumn } from '@/components/ui/FinoraTable.vue'

const router = useRouter()
const loading = ref(false)
const statusFilter = ref('')

// KPIs
const kpis = computed(() => [
    { id: '1', label: 'Tổng lệnh', value: '48', icon: '◫', footer: '01/10 – 12/10/2026' },
    { id: '2', label: 'Lệnh đang chờ', value: '3', icon: '◷', footer: 'Cần theo dõi', footerClass: 'pill-amber' },
    { id: '3', label: 'Tổng mua', value: '128,5 tr', icon: '↗', valueClass: 'positive', footer: 'Đã ghi nhận' },
    { id: '4', label: 'Tổng bán', value: '64,2 tr', icon: '↘', footer: 'Đã ghi nhận' }
])

// Table columns
const columns: TableColumn[] = [
    { key: 'orderId', label: 'Mã lệnh', width: '140px' },
    { key: 'date', label: 'Ngày', width: '100px' },
    { key: 'ticker', label: 'Mã', width: '80px' },
    { key: 'type', label: 'Loại', width: '80px' },
    { key: 'quantity', label: 'Số lượng', align: 'right' },
    { key: 'price', label: 'Giá đặt', align: 'right' },
    { key: 'filledPrice', label: 'Giá khớp', align: 'right' },
    { key: 'value', label: 'Giá trị', align: 'right' },
    { key: 'status', label: 'Trạng thái' },
    { key: 'actions', label: '', width: '80px' }
]

// Mock data - MOCK
const orders = ref([
    { id: 'ORD-2026-048', ticker: 'FPT', type: 'Mua', quantity: 200, price: 135000, filledPrice: 135000, value: 27000000, status: 'Đã khớp' },
    { id: 'ORD-2026-047', ticker: 'HPG', type: 'Bán', quantity: 500, price: 27100, filledPrice: 27100, value: 13550000, status: 'Đã khớp' },
    { id: 'ORD-2026-046', ticker: 'E1VFVN30', type: 'Mua', quantity: 1000, price: 24000, filledPrice: 24000, value: 24000000, status: 'Đã khớp' },
    { id: 'ORD-2026-045', ticker: 'VCB', type: 'Mua', quantity: 300, price: 89000, filledPrice: null, value: null, status: 'Chờ khớp' },
    { id: 'ORD-2026-044', ticker: 'VNM', type: 'Bán', quantity: 300, price: 64200, filledPrice: 64200, value: 19260000, status: 'Đã khớp' }
])

function getTickerStyle(ticker: string): Record<string, string> {
    const colors: Record<string, { bg: string; color: string }> = {
        'FPT': { bg: '#4263eb', color: 'white' },
        'HPG': { bg: '#fff0f1', color: '#c2444c' },
        'E1VFVN30': { bg: '#e8f7f0', color: '#16805e' },
        'VCB': { bg: '#e9f4ff', color: '#3475b7' },
        'VNM': { bg: '#fff3dd', color: '#9b6a14' }
    }
    const style = colors[ticker] || { bg: '#4263eb', color: 'white' }
    return { background: style.bg, color: style.color }
}

function getStatusClass(status: string): string {
    if (status === 'Đã khớp') return 'pill-green'
    if (status === 'Chờ khớp') return 'pill-amber'
    if (status === 'Đã hủy') return 'pill-red'
    return 'pill-gray'
}

function viewDetail(row: any) {
    router.push({ name: 'ORD002', params: { id: row.id } })
}

function openNewOrder() {
    console.log('New order')
}
</script>

<style lang="scss" scoped>
.ticker-badge {
    min-width: 50px;
    height: 26px;
    border-radius: 6px;
    display: grid;
    place-items: center;
    font-size: 11px;
    font-weight: 750;
}

.order-id {
    font-family: monospace;
    font-size: 12px;
    color: var(--text-secondary);
}

.num {
    font-variant-numeric: tabular-nums;
}

.font-semibold {
    font-weight: 600;
}

.pill {
    display: inline-flex;
    align-items: center;
    padding: 3px 8px;
    border-radius: 6px;
    font-size: 11px;
    font-weight: 700;

    &.pill-green { background: var(--success-bg); color: var(--success); }
    &.pill-amber { background: var(--warning-bg); color: var(--warning); }
    &.pill-red { background: var(--danger-bg); color: var(--danger); }
    &.pill-gray { background: #f0f2f6; color: #687386; }
}

.btn {
    &.btn-primary {
        background: var(--primary);
        color: white;
        border-color: var(--primary);
    }
}

.select {
    height: 36px;
    padding: 0 11px;
    border: 1px solid var(--border);
    border-radius: 8px;
    font-size: 13px;
}
</style>
