<template>
    <screen-template screen-id="PFL002" title="Chi tiết Danh mục" subtitle="Xem trạng thái nắm giữ, giá vốn, giá thị trường và lãi/lỗ của từng tài sản.">
        <finora-metrics :metrics="kpis" :columns="4" />

        <!-- Holdings Table -->
        <finora-table
            :columns="columns"
            :data="positions"
            :loading="loading"
            title="Vị thế đang nắm giữ"
            subtitle="Dữ liệu mẫu · cập nhật giá giả lập 15:00, 12/10/2026"
            :show-search="true"
            :show-pagination="true"
            :page-size="10"
            row-clickable
            @row-click="viewPosition"
        >
            <template #header>
                <select class="select">
                    <option>Tất cả loại tài sản</option>
                    <option>Cổ phiếu</option>
                    <option>ETF / Quỹ</option>
                </select>
                <button class="btn" @click="refreshData">↻ Làm mới</button>
            </template>

            <template #cell-asset="{ row }">
                <div class="asset">
                    <div class="ticker" :style="getTickerStyle(row.ticker)">{{ row.ticker }}</div>
                    <div>
                        <b>{{ row.name }}</b>
                        <small>{{ row.exchange }} · VND</small>
                    </div>
                </div>
            </template>

            <template #cell-quantity="{ value }">
                <span class="num">{{ value.toLocaleString('vi-VN') }}</span>
            </template>

            <template #cell-avgCost="{ value }">
                <span class="num">{{ value.toLocaleString('vi-VN') }}</span>
            </template>

            <template #cell-currentPrice="{ value }">
                <span class="num">{{ value.toLocaleString('vi-VN') }}</span>
            </template>

            <template #cell-marketValue="{ value }">
                <span class="num font-semibold">{{ formatCurrency(value) }}</span>
            </template>

            <template #cell-unrealized="{ value }">
                <span :class="value >= 0 ? 'positive' : 'negative'">
                    {{ value >= 0 ? '+' : '' }}{{ formatCurrency(value) }}
                </span>
            </template>

            <template #cell-weight="{ value }">
                <span>{{ value.toFixed(1) }}%</span>
            </template>

            <template #cell-status>
                <span class="pill pill-green">Đang nắm giữ</span>
            </template>

            <template #footer>
                Hiển thị {{ positions.length }} vị thế mẫu · Giá và số liệu chỉ nhằm minh họa giao diện.
            </template>
        </finora-table>
    </screen-template>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import FinoraMetrics from '@/components/ui/FinoraMetrics.vue'
import FinoraTable from '@/components/ui/FinoraTable.vue'
import type { TableColumn } from '@/components/ui/FinoraTable.vue'

const route = useRoute()
const loading = ref(false)
const portfolioId = computed(() => route.params.id as string || 'PFL-001')

// KPIs
const kpis = computed(() => [
    { id: '1', label: 'Tổng giá trị thị trường', value: '1,12 tỷ', icon: '◫', footer: 'Không bao gồm tiền mặt' },
    { id: '2', label: 'Tổng giá vốn', value: '1,02 tỷ', icon: '▤', footer: 'Theo phương pháp giá vốn đang chọn' },
    { id: '3', label: 'Lãi/Lỗ chưa thực hiện', value: '+96,42 tr', icon: '↗', valueClass: 'positive', footer: '+9,45% trên giá vốn' },
    { id: '4', label: 'Số vị thế', value: '12', icon: '▦', footer: '8 cổ phiếu · 2 quỹ · 2 tài sản khác' }
])

// Table columns
const columns: TableColumn[] = [
    { key: 'asset', label: 'Tài sản', width: '220px' },
    { key: 'quantity', label: 'Số lượng', align: 'right' },
    { key: 'avgCost', label: 'Giá vốn TB', align: 'right' },
    { key: 'currentPrice', label: 'Giá hiện tại', align: 'right' },
    { key: 'marketValue', label: 'Giá trị thị trường', align: 'right' },
    { key: 'unrealized', label: 'Lãi/Lỗ', align: 'right' },
    { key: 'weight', label: 'Tỷ trọng', align: 'right' },
    { key: 'status', label: 'Trạng thái' }
]

// Mock data - MOCK
const positions = ref([
    { ticker: 'FPT', name: 'FPT Corporation', exchange: 'HOSE', quantity: 2100, avgCost: 115200, currentPrice: 136400, marketValue: 286440000, unrealized: 44520000, weight: 22.3 },
    { ticker: 'E1VF', name: 'ETF VN30', exchange: 'HOSE', quantity: 8000, avgCost: 22600, currentPrice: 24275, marketValue: 194200000, unrealized: 13400000, weight: 15.1 },
    { ticker: 'VNM', name: 'Vinamilk', exchange: 'HOSE', quantity: 2000, avgCost: 65200, currentPrice: 63850, marketValue: 127700000, unrealized: -2700000, weight: 9.9 },
    { ticker: 'MWG', name: 'Đầu tư Thế Giới Di Động', exchange: 'HOSE', quantity: 1500, avgCost: 58300, currentPrice: 66100, marketValue: 99150000, unrealized: 11700000, weight: 7.7 },
    { ticker: 'VCB', name: 'Vietcombank', exchange: 'HOSE', quantity: 1000, avgCost: 91000, currentPrice: 89500, marketValue: 89500000, unrealized: -1500000, weight: 7.0 },
    { ticker: 'HPG', name: 'Hòa Phát Group', exchange: 'HOSE', quantity: 3000, avgCost: 26100, currentPrice: 27450, marketValue: 82350000, unrealized: 4050000, weight: 6.4 }
])

function formatCurrency(value: number): string {
    if (Math.abs(value) >= 1000000) {
        return `${(value / 1000000).toFixed(0)} tr`
    }
    return value.toLocaleString('vi-VN')
}

function getTickerStyle(ticker: string): Record<string, string> {
    const colors: Record<string, string> = {
        'FPT': 'background:#4263eb;color:white',
        'E1VF': 'background:#e8f7f0;color:#16805e',
        'VNM': 'background:#fff3dd;color:#9b6a14',
        'MWG': 'background:#f0eaff;color:#7453b9',
        'VCB': 'background:#e9f4ff;color:#3475b7',
        'HPG': 'background:#fff0f1;color:#c2444c'
    }
    return { background: colors[ticker]?.split(';')[0] || '#4263eb', color: colors[ticker]?.split(';')[1]?.replace('color:', '') || 'white' }
}

function viewPosition(row: any) {
    console.log('View position:', row)
}

function refreshData() {
    console.log('Refresh')
}
</script>

<style lang="scss" scoped>
.asset {
    display: flex;
    align-items: center;
    gap: 10px;

    .ticker {
        min-width: 42px;
        height: 28px;
        border-radius: 6px;
        display: grid;
        place-items: center;
        font-size: 11px;
        font-weight: 750;
        padding: 0 6px;
    }

    b { display: block; font-size: 12px; }
    small { display: block; color: var(--text-muted); font-size: 10px; }
}

.num {
    font-variant-numeric: tabular-nums;
}

.positive { color: var(--success); font-weight: 600; }
.negative { color: var(--danger); font-weight: 600; }

.pill {
    display: inline-flex;
    align-items: center;
    padding: 3px 8px;
    border-radius: 6px;
    font-size: 11px;
    font-weight: 700;

    &.pill-green { background: var(--success-bg); color: var(--success); }
    &.pill-amber { background: var(--warning-bg); color: var(--warning); }
}
</style>
