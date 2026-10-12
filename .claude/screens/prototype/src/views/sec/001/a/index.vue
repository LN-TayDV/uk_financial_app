<template>
    <screen-template screen-id="SEC001" title="Tìm kiếm Chứng khoán">
        <!-- Search Form -->
        <div class="card search-card">
            <div class="search-form">
                <div class="field">
                    <label>Mã / Tên chứng khoán</label>
                    <input v-model="searchQuery" type="text" placeholder="Ví dụ: FPT, Vinamilk..." class="input" />
                </div>
                <div class="field">
                    <label>Sàn giao dịch</label>
                    <select v-model="exchange" class="select">
                        <option value="">Tất cả</option>
                        <option value="HOSE">HOSE</option>
                        <option value="HNX">HNX</option>
                        <option value="UPCOM">UPCOM</option>
                    </select>
                </div>
                <div class="field">
                    <label>Loại tài sản</label>
                    <select v-model="assetType" class="select">
                        <option value="">Tất cả</option>
                        <option value="stock">Cổ phiếu</option>
                        <option value="etf">ETF / Quỹ</option>
                        <option value="bond">Trái phiếu</option>
                    </select>
                </div>
                <button class="btn btn-primary" @click="search">Tìm kiếm</button>
            </div>
        </div>

        <!-- Results -->
        <finora-table
            :columns="columns"
            :data="results"
            :loading="loading"
            title="Kết quả tìm kiếm"
            subtitle="Giá minh họa, không phải dữ liệu thị trường thời gian thực"
            :show-search="true"
            :show-pagination="true"
            :page-size="15"
            row-clickable
            @row-click="viewDetail"
        >
            <template #cell-ticker="{ row }">
                <div class="ticker-badge" :style="getTickerStyle(row.ticker)">{{ row.ticker }}</div>
            </template>

            <template #cell-name="{ row }">
                <b>{{ row.name }}</b>
            </template>

            <template #cell-price="{ value }">
                <span class="num">{{ value.toLocaleString('vi-VN') }}</span>
            </template>

            <template #cell-change="{ value }">
                <span :class="value >= 0 ? 'positive' : 'negative'">
                    {{ value >= 0 ? '+' : '' }}{{ value.toFixed(2) }}%
                </span>
            </template>

            <template #cell-volume="{ value }">
                <span class="num">{{ formatVolume(value) }}</span>
            </template>

            <template #cell-marketCap="{ value }">
                <span class="num">{{ formatCurrency(value) }}</span>
            </template>

            <template #cell-actions="{ row }">
                <button class="btn btn-sm" @click.stop="addToWatchlist(row)">＋ Watch</button>
            </template>
        </finora-table>
    </screen-template>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import FinoraTable from '@/components/ui/FinoraTable.vue'
import type { TableColumn } from '@/components/ui/FinoraTable.vue'

const router = useRouter()
const loading = ref(false)
const searchQuery = ref('')
const exchange = ref('')
const assetType = ref('')

// Table columns
const columns: TableColumn[] = [
    { key: 'ticker', label: 'Mã', width: '80px' },
    { key: 'name', label: 'Tên' },
    { key: 'exchange', label: 'Sàn' },
    { key: 'price', label: 'Giá', align: 'right', sortable: true },
    { key: 'change', label: 'Thay đổi', align: 'right', sortable: true },
    { key: 'volume', label: 'Khối lượng', align: 'right' },
    { key: 'marketCap', label: 'Vốn hóa', align: 'right' },
    { key: 'actions', label: '', width: '100px' }
]

// Mock data - MOCK
const results = ref([
    { ticker: 'FPT', name: 'FPT Corporation', exchange: 'HOSE', price: 136400, change: 1.24, volume: 4820000, marketCap: 149000000000000, type: 'stock' },
    { ticker: 'VNM', name: 'Vinamilk', exchange: 'HOSE', price: 63850, change: -0.45, volume: 2100000, marketCap: 55000000000000, type: 'stock' },
    { ticker: 'E1VFVN30', name: 'ETF VN30', exchange: 'HOSE', price: 24275, change: 0.82, volume: 3200000, marketCap: 18000000000000, type: 'etf' },
    { ticker: 'HPG', name: 'Hòa Phát Group', exchange: 'HOSE', price: 27450, change: 2.15, volume: 8900000, marketCap: 85000000000000, type: 'stock' },
    { ticker: 'VCB', name: 'Vietcombank', exchange: 'HOSE', price: 89500, change: 0.33, volume: 1200000, marketCap: 520000000000000, type: 'stock' },
    { ticker: 'MWG', name: 'Đầu tư Thế Giới Di Động', exchange: 'HOSE', price: 66100, change: -1.12, volume: 3400000, marketCap: 45000000000000, type: 'stock' },
    { ticker: 'SSI', name: 'Chứng khoán SSI', exchange: 'HOSE', price: 31200, change: 0.65, volume: 5600000, marketCap: 32000000000000, type: 'stock' },
    { ticker: 'VIC', name: 'Vingroup', exchange: 'HOSE', price: 184500, change: -0.78, volume: 1800000, marketCap: 420000000000000, type: 'stock' },
    { ticker: 'TCB', name: 'Techcombank', exchange: 'HOSE', price: 42800, change: 1.45, volume: 4200000, marketCap: 310000000000000, type: 'stock' },
    { ticker: 'ACB', name: 'Á Châu Bank', exchange: 'HOSE', price: 32400, change: 0.92, volume: 2800000, marketCap: 95000000000000, type: 'stock' }
])

function formatCurrency(value: number): string {
    if (value >= 1000000000000) {
        return `${(value / 1000000000000).toFixed(1)} nghìn tỷ`
    }
    if (value >= 1000000000) {
        return `${(value / 1000000000).toFixed(0)} tỷ`
    }
    return value.toLocaleString('vi-VN')
}

function formatVolume(value: number): string {
    if (value >= 1000000) {
        return `${(value / 1000000).toFixed(1)}M`
    }
    if (value >= 1000) {
        return `${(value / 1000).toFixed(0)}K`
    }
    return value.toLocaleString('vi-VN')
}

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

function search() {
    console.log('Search:', searchQuery.value, exchange.value, assetType.value)
}

function viewDetail(row: any) {
    router.push({ name: 'SEC002', params: { id: row.ticker } })
}

function addToWatchlist(row: any) {
    console.log('Add to watchlist:', row.ticker)
}
</script>

<style lang="scss" scoped>
.search-card {
    margin-bottom: 16px;
}

.search-form {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr auto;
    gap: 12px;
    align-items: flex-end;
}

.field {
    label {
        display: block;
        font-size: 12px;
        font-weight: 600;
        margin-bottom: 6px;
        color: var(--text-secondary);
    }
}

.input, .select {
    width: 100%;
    height: 36px;
    padding: 0 11px;
    border: 1px solid var(--border);
    border-radius: 8px;
    font-size: 13px;

    &:focus {
        outline: none;
        border-color: var(--primary);
    }
}

.ticker-badge {
    min-width: 50px;
    height: 26px;
    border-radius: 6px;
    display: grid;
    place-items: center;
    font-size: 11px;
    font-weight: 750;
}

.num {
    font-variant-numeric: tabular-nums;
}

.positive { color: var(--success); font-weight: 600; }
.negative { color: var(--danger); font-weight: 600; }

.btn {
    &.btn-primary {
        background: var(--primary);
        color: white;
        border-color: var(--primary);
        height: 36px;
        padding: 0 16px;
    }
    &.btn-sm {
        height: 28px;
        padding: 0 10px;
        font-size: 11px;
    }
}
</style>
