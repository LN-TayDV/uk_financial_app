<template>
    <screen-template :title="embedded ? '' : t('PFL002C_1')" screen-id="PFL002C">
        <div :class="['pfl002c', 'pfl-root', { embedded }]">
            <!-- Toast -->
            <div v-if="toast" :class="['toast', 'toast--' + toast.type]">{{ toast.message }}</div>

            <!-- Provenance Notice -->
            <p class="provenance-notice">{{ t('PFL002C_PROV_NOTICE') }}</p>

            <!-- Z-CMD: Action Toolbar -->
            <div class="pfl002c__toolbar">
                <div class="pfl002c__toolbar-left">
                    <button class="pfl002c__back" type="button" @click="goBack()">
                        ← {{ t('PFL002C_103') }}
                    </button>
                    <strong v-if="!embedded">{{ t('PFL002C_1') }} </strong>
                    <span aria-hidden="true" v-if="!embedded">|</span>
                    <span>{{ t('PFL002C_24') }}: {{ summary?.positionCount || 0 }}</span>
                </div>
                <div class="pfl002c__toolbar-right">
                    <button
                        class="pfl002c__btn pfl002c__btn--primary"
                        type="button"
                        @click="addPosition"
                    >
                        + {{ t('PFL002C_2') }}
                    </button>
                    <button
                        class="pfl002c__btn"
                        type="button"
                        :disabled="screenState !== 'LOADED'"
                        @click="exportToCSV"
                    >
                        {{ t('PFL002C_55') }}
                    </button>
                </div>
            </div>

            <!-- Z-SUB: KPI Strip -->
            <section v-if="summary && screenState === 'LOADED'" aria-live="polite" class="kpi-strip" role="region" :aria-label="t('PFL002C_ARIA_KPI')">
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('PFL002C_20') }}</div>
                    <div class="kpi-card__value">{{ fmtVND(summary.totalMarketValue) }}</div>
                    <div class="kpi-card__change kpi-card__change--positive">{{ t('PFL002C_22') }}</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('PFL002C_21') }}</div>
                    <div class="kpi-card__value">{{ fmtVND(summary.totalCostBasis) }}</div>
                    <div class="kpi-card__change kpi-card__change--positive">{{ t('PFL002C_23') }}</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('PFL002C_22') }}</div>
                    <div :class="summary.totalUnrealizedGain >= 0 ? 'amount--positive' : 'amount--negative'" class="kpi-card__value">
                        {{ summary.totalUnrealizedGain >= 0 ? '+' : '' }}{{ fmtVND(summary.totalUnrealizedGain) }}
                    </div>
                    <div class="kpi-card__change kpi-card__change--positive">{{ t('PFL002C_23') }}</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('PFL002C_24') }}</div>
                    <div class="kpi-card__value">{{ summary.positionCount }}</div>
                    <div class="kpi-card__change kpi-card__change--positive">{{ t('PFL002C_25') }}</div>
                </div>
            </section>

            <!-- Z-AUX: Filter Toolbar -->
            <div class="pfl002c__filters" role="search" :aria-label="t('PFL002C_ARIA_FILTER')">
                <div class="pfl002c__filter pfl002c__search">
                    <input
                        v-model="filterSymbol"
                        :placeholder="t('PFL002C_3')"
                        :aria-label="t('PFL002C_ARIA_SYMBOL')"
                        type="search"
                        @input="applyFilter"
                    />
                </div>
                <div class="pfl002c__filter">
                    <label for="pfl002c-gain">{{ t('PFL002C_4') }}</label>
                    <select
                        id="pfl002c-gain"
                        v-model="filterGain"
                        :aria-label="t('PFL002C_ARIA_GAIN_FILTER')"
                        @change="applyFilter"
                    >
                        <option value="ALL">{{ t('PFL002C_5') }}</option>
                        <option value="GAIN">{{ t('PFL002C_6') }}</option>
                        <option value="LOSS">{{ t('PFL002C_7') }}</option>
                    </select>
                </div>
                <div class="pfl002c__filter pfl002c__sort-group" role="group" :aria-label="t('PFL002C_ARIA_SORT')">
                    <span class="filter-label">{{ t('PFL002C_8') }}:</span>
                    <button
                        class="filter-sort-btn"
                        :class="{ active: sortBy === 'SYMBOL' }"
                        @click="setSort('SYMBOL')"
                    >
                        {{ t('PFL002C_8') }} {{ sortBy === 'SYMBOL' ? (sortAsc ? '▲' : '▼') : '' }}
                    </button>
                    <button
                        class="filter-sort-btn"
                        :class="{ active: sortBy === 'GAIN' }"
                        @click="setSort('GAIN')"
                    >
                        {{ t('PFL002C_15') }} {{ sortBy === 'GAIN' ? (sortAsc ? '▲' : '▼') : '' }}
                    </button>
                    <button
                        class="filter-sort-btn"
                        :class="{ active: sortBy === 'VALUE' }"
                        @click="setSort('VALUE')"
                    >
                        {{ t('PFL002C_14') }} {{ sortBy === 'VALUE' ? (sortAsc ? '▲' : '▼') : '' }}
                    </button>
                </div>
            </div>

            <!-- Z-WORK: Main Data Table -->
            <div class="pfl002c__main">
                <!-- Loading Skeleton -->
                <div v-if="screenState === 'LOADING'" class="pfl002c__loading">
                    <div class="skeleton-kpi-row">
                        <div v-for="i in 4" :key="i" class="skeleton-kpi"></div>
                    </div>
                    <div class="skeleton-table">
                        <div v-for="i in 5" :key="i" class="skeleton-row"></div>
                    </div>
                </div>

                <!-- Error State -->
                <div v-else-if="screenState === 'ERROR'" class="pfl002c__error">
                    <p>{{ t('PFL002C_27') }}</p>
                    <button class="btn btn--outline" @click="retry">{{ t('PFL002C_32') }}</button>
                </div>

                <!-- Empty State -->
                <div v-else-if="sortedPositions.length === 0" class="pfl002c__empty">
                    <p>{{ t('PFL002C_25') }}</p>
                    <button class="btn btn--outline" @click="addPosition">{{ t('PFL002C_26') }}</button>
                </div>

                <!-- Data Table -->
                <div v-else class="pfl002c__table-wrap" role="region" :aria-label="t('PFL002C_ARIA_TABLE')">
                    <FinoraTable
                        :columns="tableColumns"
                        :data="sortedPositions"
                        :loading="false"
                        :striped="true"
                        :rowClickable="true"
                        :showSearch="false"
                        :showFilters="false"
                        :showPagination="false"
                        :emptyMessage="t('PFL002C_25')"
                        :itemLabel="t('PFL002C_24').toLowerCase()"
                        :pageSize="50"
                        @row-click="onRowClick"
                    >
                        <!-- Select checkbox: cột đầu tiên -->
                        <template #cell-select="{ row }">
                            <input
                                type="checkbox"
                                class="row-checkbox"
                                :checked="selectedPositionId === row.id"
                                :aria-label="`Chọn ${row.securitySymbol}`"
                                @change="selectPosition(row.id)"
                            />
                        </template>

                        <!-- Symbol cell: ticker badge only -->
                        <template #cell-securitySymbol="{ row, value }">
                            <div class="ticker-badge" :style="{ background: tickerColor(row.sector) }">
                                {{ value }}
                            </div>
                        </template>

                        <!-- Name cell: name + sector -->
                        <template #cell-securityName="{ row }">
                            <div>
                                <b>{{ row.securityName }}</b>
                                <small>{{ row.sector || t('PFL002C_ARIA_SECTOR_NONE') }}</small>
                            </div>
                        </template>

                        <!-- Qty: number format -->
                        <template #cell-quantity="{ value }">
                            <span class="num">{{ value.toLocaleString('vi-VN') }} </span>
                        </template>

                        <!-- Avg Cost: currency -->
                        <template #cell-averageCost="{ value }">
                            <span class="num">{{ fmtVND(value) }} </span>
                        </template>

                        <!-- Cost Basis: currency -->
                        <template #cell-costBasis="{ value }">
                            <span class="num">{{ fmtVND(value) }} </span>
                        </template>

                        <!-- Current Price: currency -->
                        <template #cell-currentPrice="{ value }">
                            <span class="num">{{ fmtVND(value) }} </span>
                        </template>

                        <!-- Market Value: currency -->
                        <template #cell-marketValue="{ row, value }">
                            <span class="num">{{ fmtVND(value) }} </span>
                            <span class="weight-pct">{{ (row.marketValue / totalMarketValue * 100).toFixed(1) }}%</span>
                        </template>

                        <!-- Unrealized Gain: delta format -->
                        <template #cell-unrealizedGain="{ row }">
                            <span
                                :class="[
                                    'delta-cell',
                                    row.unrealizedGain > 0 ? 'delta--positive' : row.unrealizedGain < 0 ? 'delta--negative' : 'delta--flat'
                                ]"
                            >
                                {{ row.unrealizedGain > 0 ? '+' : '' }}{{ fmtVND(row.unrealizedGain) }}
                            </span>
                        </template>

                        <!-- Row actions: Edit / Delete -->
                        <template #cell-actions="{ row }">
                            <div class="cell-actions">
                                <button
                                    class="btn btn--outline btn--sm"
                                    type="button"
                                    @click="editPosition(row.id)"
                                    :title="t('PFL002C_17')"
                                >
                                    {{ t('PFL002C_17') }}
                                </button>
                                <button
                                    class="btn btn--danger btn--sm"
                                    type="button"
                                    @click="openDeletePosition(row)"
                                    :title="t('PFL002C_DELETE_SYMBOL')"
                                >
                                    {{ t('PFL002C_DELETE_SYMBOL') }}
                                </button>
                            </div>
                        </template>
                    </FinoraTable>
                </div>
            </div>

            <!-- Add Position Modal -->
            <div v-if="addPositionModalOpen" class="modal-overlay active" @click.self="closeAddPositionModal">
                <div class="modal">
                    <div class="modal__header">
                        <h2 class="modal__title">{{ t('PFL002C_2') }} </h2>
                        <button class="modal__close" @click="closeAddPositionModal">&times;</button>
                    </div>
                    <div class="modal__body">
                        <div class="form-group">
                            <label class="form-label required">Mã chứng khoán</label>
                            <input v-model="newPosSymbol" class="form-input" placeholder="VCB" type="text"/>
                        </div>
                        <div class="form-group">
                            <label class="form-label required">Tên</label>
                            <input v-model="newPosName" class="form-input" type="text"/>
                        </div>
                        <div class="form-group">
                            <label class="form-label required">Số lượng</label>
                            <input v-model.number="newPosQty" class="form-input" min="1" type="number"/>
                        </div>
                        <div class="form-group">
                            <label class="form-label required">Giá mua TB</label>
                            <input v-model.number="newPosAvgCost" class="form-input" min="0" type="number"/>
                        </div>
                        <div class="form-group">
                            <label class="form-label required">Giá hiện tại</label>
                            <input v-model.number="newPosPrice" class="form-input" min="0" type="number"/>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Ngành</label>
                            <input v-model="newPosSector" class="form-input" type="text"/>
                        </div>
                    </div>
                    <div class="modal__footer">
                        <button class="btn btn--outline" @click="closeAddPositionModal">{{ t('PFL002C_81') }}</button>
                        <button class="btn btn--primary" @click="handleAddPosition">{{ t('PFL002C_82') }} </button>
                    </div>
                </div>
            </div>

            <!-- Edit Position Modal -->
            <div v-if="editPositionModalOpen" class="modal-overlay active" @click.self="closeEditPosition">
                <div class="modal">
                    <div class="modal__header">
                        <h2 class="modal__title">{{ t('PFL002C_33') }} </h2>
                        <button class="modal__close" @click="closeEditPosition">&times;</button>
                    </div>
                    <div class="modal__body">
                        <div class="form-group">
                            <label class="form-label required">Mã</label>
                            <input v-model="editForm.securitySymbol" class="form-input" type="text"/>
                        </div>
                        <div class="form-group">
                            <label class="form-label required">Tên</label>
                            <input v-model="editForm.securityName" class="form-input" type="text"/>
                        </div>
                        <div class="form-group">
                            <label class="form-label required">Số lượng</label>
                            <input v-model.number="editForm.quantity" class="form-input" min="1" type="number"/>
                        </div>
                        <div class="form-group">
                            <label class="form-label required">Giá mua TB</label>
                            <input v-model.number="editForm.averageCost" class="form-input" min="0" type="number"/>
                        </div>
                        <div class="form-group">
                            <label class="form-label required">Giá hiện tại</label>
                            <input v-model.number="editForm.currentPrice" class="form-input" min="0" type="number"/>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Ngành</label>
                            <input v-model="editForm.sector" class="form-input" type="text"/>
                        </div>
                    </div>
                    <div class="modal__footer">
                        <button class="btn btn--outline" @click="closeEditPosition">{{ t('PFL002C_81') }}</button>
                        <button class="btn btn--primary" @click="saveEditPosition">{{ t('PFL002C_82') }} </button>
                    </div>
                </div>
            </div>

            <!-- Delete Position Confirm Modal -->
            <div v-if="deleteConfirmOpen && positionToDelete" class="modal-overlay modal--danger active" @click.self="closeDeleteConfirm">
                <div class="modal">
                    <div class="modal__header">
                        <h2 class="modal__title">{{ t('PFL002C_92') }} </h2>
                        <button class="modal__close" @click="closeDeleteConfirm">&times;</button>
                    </div>
                    <div class="modal__body">
                        <p>{{ t('PFL002C_93') }} <strong>{{ positionToDelete.securitySymbol }}</strong> {{ t('PFL002C_94') }}</p>
                        <p class="modal-warning">{{ t('PFL002C_95') }}</p>
                    </div>
                    <div class="modal__footer">
                        <button class="btn btn--outline" @click="closeDeleteConfirm">{{ t('PFL002C_81') }}</button>
                        <button class="btn btn--danger" @click="confirmDeletePosition">{{ t('PFL002C_18') }} </button>
                    </div>
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
const _props = withDefaults(defineProps<{
    embedded?: boolean
}>(), { embedded: false })
void _props

import {computed, onMounted, ref, watch} from 'vue'
import {useRoute} from 'vue-router'
import {useNavigationContext} from '@/composables/useNavigationContext'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import FinoraTable from '@/components/ui/FinoraTable.vue'
import {
    addPosition,
    addPositionModalOpen,
    applyFilter,
    closeAddPositionModal,
    closeDeleteConfirm,
    closeEditPosition,
    confirmDeletePosition,
    deleteConfirmOpen,
    editForm,
    editPosition,
    editPositionModalOpen,
    filterGain,
    filterSymbol,
    formatPct,
    formatVND as fmtVND,
    gainColorClass,
    loadData,
    positionToDelete,
    retry,
    saveAddPosition,
    saveEditPosition,
    screenState,
    selectPosition,
    setSort,
    sortedPositions,
    sortAsc,
    sortBy,
    summary,
    t,
    toast,
    selectedPositionId,
    exportToCSV
} from './pfl002c.vm'

const route = useRoute()
const {goBack} = useNavigationContext()

// Read portfolioId from route query (fixes hardcoded 'pf-001')
const portfolioId = computed(() => {
    const raw = route.query.portfolioId
    const id = Array.isArray(raw) ? raw[0] : raw
    return id ? String(id) : 'pf-001'
})

onMounted(() => {
    loadData(portfolioId.value)
})

watch(portfolioId, (newId) => {
    if (newId) {
        loadData(newId)
        selectedPositionId.value = null
    }
})

// Table columns for FinoraTable
const tableColumns = [
    { key: 'select', label: '', align: 'center' as const, width: '44px' },
    { key: 'securitySymbol', label: t('PFL002C_8'), align: 'left' as const, width: '100px' },
    { key: 'securityName', label: t('PFL002C_9'), align: 'left' as const, width: '150px' },
    { key: 'quantity', label: t('PFL002C_10'), align: 'right' as const, width: '120px' },
    { key: 'averageCost', label: t('PFL002C_10'), align: 'right' as const, width: '130px' },
    { key: 'costBasis', label: t('PFL002C_11'), align: 'right' as const, width: '130px' },
    { key: 'currentPrice', label: t('PFL002C_12'), align: 'right' as const, width: '130px' },
    { key: 'marketValue', label: t('PFL002C_13'), align: 'right' as const, width: '130px' },
    { key: 'unrealizedGain', label: t('PFL002C_14'), align: 'right' as const, width: '130px' },
    { key: 'unrealizedGainPct', label: t('PFL002C_15'), align: 'right' as const, width: '80px' },
    { key: 'actions', label: 'Thao tác', align: 'center' as const, width: '110px' },
]

// Form state for Add Position Modal
const newPosSymbol = ref('')
const newPosName = ref('')
const newPosQty = ref(0)
const newPosAvgCost = ref(0)
const newPosPrice = ref(0)
const newPosSector = ref('')

function handleAddPosition() {
    saveAddPosition(
        newPosSymbol.value,
        newPosName.value,
        newPosQty.value,
        newPosAvgCost.value,
        newPosPrice.value,
        newPosSector.value
    )
    newPosSymbol.value = ''
    newPosName.value = ''
    newPosQty.value = 0
    newPosAvgCost.value = 0
    newPosPrice.value = 0
    newPosSector.value = ''
    closeAddPositionModal()
}

const totalMarketValue = computed(() => summary.value?.totalMarketValue ?? 0)

function onRowClick(row: any) {
    selectedPositionId.value = row.id
}

function openDeletePosition(row: any) {
    positionToDelete.value = row
    deleteConfirmOpen.value = true
}

function tickerColor(sector?: string): string {
    const colors: Record<string, string> = {
        'Tài chính': '#2563eb',
        'Bất động sản': '#10b981',
        'Tiêu dùng': '#8b5cf6',
        'Công nghệ': '#ec4899',
        'Tiền mặt': '#94a3b8',
    }
    return sector ? (colors[sector] ?? '#64748b') : '#64748b'
}

// Template-bound refs (read to satisfy noUnusedLocals; invoked in template)
void formatPct
void gainColorClass
void totalMarketValue
</script>

<style scoped src="./pfl002c.style.css"></style>