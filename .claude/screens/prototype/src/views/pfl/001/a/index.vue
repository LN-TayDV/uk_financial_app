<template>
    <screen-template :title="t('PFL001_1')" screen-id="PFL001A">
        <div class="pfl001 pfl-root">
            <!-- Toast -->
            <div v-if="toast" :class="['toast', 'toast--' + toast.type]">{{ toast.message }}</div>

            <!-- Provenance Notice -->
            <p class="provenance-notice">{{ t('PFL001_PROV_NOTICE') }}</p>

            <!-- Z-CMD: Action Toolbar -->
            <div class="pfl001__toolbar">
                <div class="pfl001__toolbar-left">
                    <button class="pfl001__back" type="button" @click="goBack()">
                        ← {{ t('PFL001_102') }}
                    </button>
                    <strong>{{ t('PFL001_1') }}</strong>
                    <span aria-hidden="true">|</span>
                    <span>{{ t('PFL001_18') }}: {{ totalFilteredCount }}</span>
                </div>
                <div class="pfl001__toolbar-right">
                    <button
                        class="pfl001__btn pfl001__btn--primary"
                        type="button"
                        @click="openCreatePortfolioModal"
                    >
                        {{ t('PFL001_3') }}
                    </button>
                    <button
                        class="pfl001__btn"
                        type="button"
                        :disabled="selectedCount === 0"
                        @click="openDetailModal"
                    >
                        {{ t('PFL001_111') }} ({{ selectedCount }})
                    </button>
                    <button
                        class="pfl001__btn pfl001__btn--danger"
                        type="button"
                        :disabled="selectedCount === 0"
                        :title="t('PFL001_103')"
                        @click="confirmBulkDelete"
                    >
                        {{ t('PFL001_103') }} ({{ selectedCount }})
                    </button>
                    <button
                        class="pfl001__btn"
                        type="button"
                        @click="exportExcel"
                    >
                        {{ t('PFL001_2') }}
                    </button>
                </div>
            </div>

            <!-- Z-SUB: KPI Strip -->
            <section aria-live="polite" class="kpi-strip" role="region" :aria-label="t('PFL001_ARIA_KPI')">
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('PFL001_10') }}</div>
                    <div class="kpi-card__value">{{ formatAUM(summary.totalAUM) }}</div>
                    <div class="kpi-card__change kpi-card__change--positive">{{ t('PFL001_12') }}</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('PFL001_14') }}</div>
                    <div :class="summary.totalPL >= 0 ? 'amount--positive' : 'amount--negative'" class="kpi-card__value">
                        {{ summary.totalPL >= 0 ? '+' : '' }}{{ formatCurrency(summary.totalPL) }}
                    </div>
                    <div class="kpi-card__change kpi-card__change--positive">{{ t('PFL001_16') }}</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('PFL001_18') }}</div>
                    <div class="kpi-card__value">{{ summary.portfolioCount }}</div>
                    <div class="kpi-card__change kpi-card__change--positive">{{ t('PFL001_20') }}</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('PFL001_22') }}</div>
                    <div class="kpi-card__value">{{ summary.pendingOrders }}</div>
                    <div class="kpi-card__change kpi-card__change--positive">{{ t('PFL001_24') }}</div>
                </div>
            </section>

            <!-- Z-AUX: Filter Toolbar -->
            <div class="pfl001__filters" role="search" :aria-label="t('PFL001_ARIA_SEARCH')">
                <div class="pfl001__filter pfl001__search">
                    <input
                        v-model="searchQuery"
                        :placeholder="t('PFL001_27')"
                        type="search"
                        :aria-label="t('PFL001_26')"
                    />
                </div>
                <div class="pfl001__filter">
                    <label for="pfl001-status">{{ t('PFL001_28') }}</label>
                    <select id="pfl001-status" v-model="statusFilter" :aria-label="t('PFL001_ARIA_F_STATUS')">
                        <option value="">{{ t('PFL001_29') }}</option>
                        <option value="ACTIVE">{{ t('PFL001_30') }}</option>
                        <option value="INACTIVE">{{ t('PFL001_31') }}</option>
                    </select>
                </div>
                <div class="pfl001__filter">
                    <label for="pfl001-currency">{{ t('PFL001_61') }}</label>
                    <select id="pfl001-currency" v-model="currencyFilter" :aria-label="t('PFL001_ARIA_F_CURRENCY')">
                        <option value="">{{ t('PFL001_62') }}</option>
                        <option value="VND">{{ t('PFL001_63') }}</option>
                        <option value="USD">{{ t('PFL001_64') }}</option>
                    </select>
                </div>
                <button class="pfl001__btn" type="button" @click="refreshData">{{ t('PFL001_4') }}</button>
            </div>

            <!-- Z-WORK: Main Data Table -->
            <div class="pfl001__main">
                <!-- Loading Skeleton -->
                <div v-if="loading" class="pfl001__loading">
                    <div class="skeleton-kpi-row">
                        <div v-for="i in 4" :key="i" class="skeleton-kpi"></div>
                    </div>
                    <div class="skeleton-table">
                        <div v-for="i in 5" :key="i" class="skeleton-row"></div>
                    </div>
                </div>

                <!-- Error State -->
                <div v-else-if="error" class="pfl001__error">
                    <p>{{ t('PFL001_70') }}</p>
                    <button class="btn btn--outline" @click="retryLoad">{{ t('PFL001_71') }}</button>
                </div>

                <!-- Data Table -->
                <div v-else class="pfl001__table-wrap" role="region" :aria-label="t('PFL001_ARIA_TABLE')">
                    <FinoraTable
                        :columns="tableColumns"
                        :data="paginatedPortfolios"
                        :loading="false"
                        :striped="true"
                        :rowClickable="true"
                        :showSearch="false"
                        :showFilters="false"
                        :showPagination="true"
                        :pageSize="20"
                        :emptyMessage="t('PFL001_67')"
                        :itemLabel="t('PFL001_18').toLowerCase()"
                        emptyClass="pfl001__empty"
                        @row-click="openPortfolioDetail"
                    >
                        <!-- Selection column: checkbox -->
                        <template #header-cell-id>
                            <input
                                type="checkbox"
                                :checked="allPageSelected"
                                :aria-label="t('PFL001_ARIA_SELECT_ALL')"
                                @click.stop
                                @change="toggleSelectAll(pageIds)"
                            />
                        </template>
                        <template #cell-id="{ row }">
                            <input
                                type="checkbox"
                                :checked="isSelected(row.id)"
                                :aria-label="t('PFL001_110')"
                                @click.stop
                                @change="toggleSelect(row.id)"
                            />
                        </template>

                        <!-- Portfolio name: asset-like cell -->
                        <template #cell-name="{ row }">
                            <div class="portfolio-cell">
                                <strong class="symbol">{{ row.name }}</strong>
                                <span v-if="row.description" class="portfolio-meta">{{ row.description }}</span>
                            </div>
                        </template>

                        <!-- Value: currency -->
                        <template #cell-value="{ value }">
                            <span class="num">{{ formatCurrency(value) }}</span>
                        </template>

                        <!-- P/L: delta -->
                        <template #cell-pl="{ row }">
                            <span
                                :class="[
                                    'delta-cell',
                                    row.pl >= 0 ? 'delta--positive' : 'delta--negative'
                                ]"
                            >
                                {{ row.pl >= 0 ? '+' : '' }}{{ formatCurrency(row.pl) }}
                            </span>
                        </template>

                        <!-- P/L %: percent -->
                        <template #cell-plPercent="{ row }">
                            <span
                                :class="[
                                    'pct-cell',
                                    row.plPercent >= 0 ? 'delta--positive' : 'delta--negative'
                                ]"
                            >
                                {{ row.plPercent >= 0 ? '+' : '' }}{{ formatPercent(row.plPercent) }}
                            </span>
                        </template>

                        <!-- Pending orders: number -->
                        <template #cell-pendingOrders="{ value }">
                            <span class="num">{{ value }}</span>
                        </template>

                        <!-- Allocation %: percent with visual bar -->
                        <template #cell-allocationPercent="{ row }">
                            <div class="allocation-cell">
                                <span class="num">{{ formatAllocation(row.allocationPercent) }}</span>
                                <div class="allocation-bar">
                                    <div
                                        :style="{ width: Math.min(row.allocationPercent, 100) + '%' }"
                                        :class="[
                                            'allocation-bar__fill',
                                            row.allocationPercent < 40 ? 'allocation-bar--low' : ''
                                        ]"
                                    ></div>
                                </div>
                            </div>
                        </template>

                        <!-- Status: badge -->
                        <template #cell-status="{ row }">
                            <span
                                :class="['status-badge', row.status === 'ACTIVE' ? 'status-badge--active' : 'status-badge--inactive']"
                            >
                                {{ row.status === 'ACTIVE' ? t('PFL001_30') : t('PFL001_60') }}
                            </span>
                        </template>
                    </FinoraTable>

                    <!-- Pagination -->
                    <div v-if="totalPages > 1" class="pfl001__pagination">
                        <button class="btn btn--outline btn--sm" @click="prevPage" :disabled="currentPage <= 1">‹</button>
                        <span class="pagination-info">
                            {{ t('PFL001_65') }} {{ currentPage }} {{ t('PFL001_66') }} {{ totalPages }}
                        </span>
                        <button class="btn btn--outline btn--sm" @click="nextPage" :disabled="currentPage >= totalPages">›</button>
                    </div>
                </div>
            </div>

            <!-- Delete Confirm Modal (1 dòng hoặc hàng loạt) -->
            <div :class="{ active: showDeleteModal }" class="modal-overlay modal--danger"
                 role="dialog" aria-modal="true" :aria-label="t('PFL001_ARIA_MODAL_DELETE')"
                 @click.self="closeDeleteModal">
                <div class="modal">
                    <div class="modal__header">
                        <h2 class="modal__title">
                            {{ deleteMode === 'bulk' ? t('PFL001_107') : t('PFL001_92') }}
                        </h2>
                        <button class="modal__close" @click="closeDeleteModal">&times;</button>
                    </div>
                    <div class="modal__body">
                        <p v-if="deleteMode === 'bulk'">
                            {{ t('PFL001_105') }}: <strong>{{ deleteTargets.length }}</strong>
                            — {{ t('PFL001_93') }} {{ t('PFL001_94') }}
                        </p>
                        <p v-else>
                            {{ t('PFL001_93') }} <strong>{{ deleteTarget && deleteTarget.name }}</strong>
                            {{ t('PFL001_94') }}
                        </p>
                        <p class="modal-warning">
                            {{ deleteMode === 'bulk' ? t('PFL001_108') : t('PFL001_95') }}
                        </p>
                    </div>
                    <div class="modal__footer">
                        <button class="btn btn--outline" @click="closeDeleteModal">{{ t('PFL001_81') }}</button>
                        <button class="btn btn--danger" @click="deletePortfolioAction">{{ t('PFL001_52') }}</button>
                    </div>
                </div>
            </div>

            <!-- Detail Modal for selected portfolios -->
            <div :class="{ active: showDetailModal }" class="modal-overlay"
                 role="dialog" aria-modal="true" :aria-label="t('PFL001_ARIA_MODAL_DETAIL')"
                 @click.self="closeDetailModal">
                <div class="modal modal--detail">
                    <div class="modal__header">
                        <h2 class="modal__title">{{ t('PFL001_112') }} ({{ detailTargets.length }})</h2>
                        <button class="modal__close" @click="closeDetailModal">&times;</button>
                    </div>
                    <div class="modal__body">
                        <div v-if="detailTargets.length === 0" class="modal-empty">
                            {{ t('PFL001_113') }}
                        </div>
                        <div v-else class="detail-table-wrap">
                            <table class="detail-table">
                                <thead>
                                    <tr>
                                        <th>{{ t('PFL001_40') }}</th>
                                        <th>{{ t('PFL001_41') }}</th>
                                        <th>{{ t('PFL001_42') }}</th>
                                        <th>{{ t('PFL001_43') }}</th>
                                        <th>{{ t('PFL001_44') }}</th>
                                        <th>{{ t('PFL001_45') }}</th>
                                        <th>{{ t('PFL001_46') }}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="p in detailTargets" :key="p.id">
                                        <td class="portfolio-cell">
                                            <strong class="symbol">{{ p.name }}</strong>
                                        </td>
                                        <td class="num">{{ formatCurrency(p.value) }}</td>
                                        <td :class="['delta-cell', p.pl >= 0 ? 'delta--positive' : 'delta--negative']">
                                            {{ p.pl >= 0 ? '+' : '' }}{{ formatCurrency(p.pl) }}
                                        </td>
                                        <td :class="['pct-cell', p.plPercent >= 0 ? 'delta--positive' : 'delta--negative']">
                                            {{ p.plPercent >= 0 ? '+' : '' }}{{ formatPercent(p.plPercent) }}
                                        </td>
                                        <td class="num">{{ p.pendingOrders }}</td>
                                        <td class="num">{{ formatAllocation(p.allocationPercent) }}</td>
                                        <td>
                                            <span :class="['status-badge', p.status === 'ACTIVE' ? 'status-badge--active' : 'status-badge--inactive']">
                                                {{ p.status === 'ACTIVE' ? t('PFL001_30') : t('PFL001_60') }}
                                            </span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div class="modal__footer">
                        <button class="btn btn--primary" @click="closeDetailModal">{{ t('PFL001_81') }}</button>
                    </div>
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {computed, watch, ref} from 'vue'
import {useRoute} from 'vue-router'
import {useNavigationContext} from '@/composables/useNavigationContext'
import {useModalHost} from '@/composables/useModalHost'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import Pfl002bModal from '@/views/pfl/002/b/index.vue'
import FinoraTable from '@/components/ui/FinoraTable.vue'
import './pfl001.style.css'
import {
    addPortfolio,
    allPageSelected,
    closeDeleteModal,
    confirmBulkDelete,
    confirmDelete,
    currencyFilter,
    deletePortfolio,
    deleteTarget,
    deleteTargets,
    deleteMode,
    error,
    exportExcel,
    formatAUM,
    formatAllocation,
    formatCurrency,
    formatPercent,
    getPortfolioSummary,
    isSelected,
    loading,
    pageIds,
    paginatedPortfolios,
    refreshData,
    retryLoad,
    searchQuery,
    selectedCount,
    showDeleteModal,
    showToast,
    statusFilter,
    t,
    toast,
    toggleSelect,
    toggleSelectAll,
    totalFilteredCount,
    totalPages,
    currentPage,
    nextPage,
    prevPage,
    goToPage,
    updatePortfolioRow
} from './pfl001.vm'
import type {PortfolioMutation} from './pfl001.vm'

const route = useRoute()
const {navigateToChild, goBack, updateCurrentParams} = useNavigationContext()
const modalHost = useModalHost()

// Khôi復 filter từ query khi quay lại từ màn con (giữ trạng thái của màn cha).
watch(
    () => route.query,
    (q) => {
        if (q.search !== undefined) searchQuery.value = String(q.search)
        if (q.status !== undefined) statusFilter.value = String(q.status)
        if (q.currency !== undefined) currencyFilter.value = String(q.currency)
    },
    {immediate: true},
)

// Computed
const summary = computed(() => getPortfolioSummary())

// Detail modal state
const showDetailModal = ref(false)
const detailTargets = ref<Array<{ id: string; name: string; value: number; pl: number; plPercent: number; pendingOrders: number; allocationPercent: number; status: string }>>([])

// Giữ trạng thái filter vào navigation stack để khôi復 khi quay lại từ màn con.
watch([searchQuery, statusFilter, currencyFilter], () => {
    currentPage.value = 1
    updateCurrentParams({search: searchQuery.value, status: statusFilter.value, currency: currencyFilter.value})
})

function openPortfolioDetail(row: any): void {
    navigateToChild('PFL002A', {portfolioId: row.id})
}

function deletePortfolioAction() {
    deletePortfolio()
}

async function openCreatePortfolioModal() {
    try {
        await modalHost.openModal(
            Pfl002bModal,
            {mode: 'CREATE'},
            {
                saved: (portfolio: PortfolioMutation) => {
                    addPortfolio(portfolio)
                    showToast(t('PFL001_98'), 'success')
                },
                close: () => {
                    // Modal closed without saving
                }
            },
            'createPortfolio'
        )
    } catch (err) {
        console.error('Failed to open create portfolio modal:', err)
    }
}

async function openEditPortfolioModal(portfolio: { id: string; name: string }) {
    try {
        await modalHost.openModal(
            Pfl002bModal,
            {mode: 'EDIT', portfolioId: portfolio.id},
            {
                saved: (updated: PortfolioMutation) => {
                    updatePortfolioRow(portfolio.id, updated)
                    showToast(t('PFL001_97'), 'success')
                },
                close: () => {
                    // Modal closed without saving
                }
            },
            'editPortfolio'
        )
    } catch (err) {
        console.error('Failed to open edit portfolio modal:', err)
    }
}

function openDetailModal() {
    const selected = paginatedPortfolios.value.filter(p => isSelected(p.id))
    detailTargets.value = selected
    showDetailModal.value = true
}

function closeDetailModal() {
    showDetailModal.value = false
    detailTargets.value = []
}

// Export for template access
defineExpose({
    searchQuery,
    statusFilter,
    currencyFilter,
    summary,
    loading,
    error,
    currentPage,
    totalPages,
    paginatedPortfolios,
    totalFilteredCount,
    selectedCount,
    allPageSelected,
    pageIds,
    showDeleteModal,
    deleteTarget,
    deleteTargets,
    closeDeleteModal,
    deletePortfolio: deletePortfolioAction,
    confirmDelete,
    confirmBulkDelete,
    toggleSelect,
    toggleSelectAll,
    isSelected,
    exportExcel,
    openPortfolioDetail,
    showToast,
    toast,
    openCreatePortfolioModal,
    openEditPortfolioModal,
    formatCurrency,
    formatPercent,
    formatAUM,
    formatAllocation,
    t,
    nextPage,
    prevPage,
    goToPage,
    refreshData,
    retryLoad
})

const tableColumns = [
    { key: 'id', label: '', align: 'center' as const, width: '50px' },
    { key: 'name', label: t('PFL001_40'), align: 'left' as const, sortable: true },
    { key: 'value', label: t('PFL001_41'), align: 'right' as const, sortable: true },
    { key: 'pl', label: t('PFL001_42'), align: 'right' as const, sortable: true },
    { key: 'plPercent', label: t('PFL001_43'), align: 'right' as const, sortable: true },
    { key: 'pendingOrders', label: t('PFL001_44'), align: 'right' as const, sortable: true },
    { key: 'allocationPercent', label: t('PFL001_45'), align: 'right' as const, sortable: true },
    { key: 'status', label: t('PFL001_46'), align: 'center' as const, width: '110px' },
]
</script>

<style scoped src="./pfl001.style.css"></style>
