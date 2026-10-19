<template>
    <screen-template :title="t('PFL001_1')" screen-id="PFL001A">
        <div class="pfl001">
            <!-- Toast -->
            <div v-if="toast" :class="'toast--' + toast.type" class="toast">{{ toast.message }}</div>

            <!-- Z-CMD: Action Toolbar -->
            <div class="pfl001__toolbar">
                <div class="pfl001__toolbar-left">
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
                        @click="exportExcel"
                    >
                        {{ t('PFL001_2') }}
                    </button>
                    <button
                        class="pfl001__btn"
                        type="button"
                        @click="refreshData"
                    >
                        {{ t('PFL001_4') }}
                    </button>
                    <button
                        class="pfl001__btn"
                        type="button"
                        @click="onBulkAction"
                    >
                        {{ t('PFL001_53') }}
                    </button>
                </div>
            </div>

            <!-- Z-SUB: KPI Strip -->
            <section aria-live="polite" class="kpi-strip" role="region">
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('PFL001_10') }}</div>
                    <div class="kpi-card__value">{{ formatAUM(summary.totalAUM) }}</div>
                    <div class="kpi-card__change kpi-card__change--positive">{{ t('PFL001_12') }}</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('PFL001_14') }}</div>
                    <div :class="summary.totalPL >= 0 ? 'amount--positive' : 'amount--negative'"
                         class="kpi-card__value">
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
            <div class="pfl001__filters" role="search">
                <div class="pfl001__filter pfl001__search">
                    <input
                        v-model="searchQuery"
                        :placeholder="t('PFL001_27')"
                        type="search"
                        aria-label="Tìm kiếm danh mục"
                    />
                </div>
                <div class="pfl001__filter">
                    <label for="pfl001-status">{{ t('PFL001_28') }}</label>
                    <select id="pfl001-status" v-model="statusFilter">
                        <option value="">{{ t('PFL001_29') }}</option>
                        <option value="ACTIVE">{{ t('PFL001_30') }}</option>
                        <option value="INACTIVE">{{ t('PFL001_31') }}</option>
                    </select>
                </div>
                <div class="pfl001__filter">
                    <label for="pfl001-currency">{{ t('PFL001_61') }}</label>
                    <select id="pfl001-currency" v-model="currencyFilter">
                        <option value="">{{ t('PFL001_62') }}</option>
                        <option value="VND">{{ t('PFL001_63') }}</option>
                        <option value="USD">{{ t('PFL001_64') }}</option>
                    </select>
                </div>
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
                <div v-else class="pfl001__table-wrap" role="region" aria-label="Danh sách danh mục">
                    <table class="pfl001__table" role="grid">
                        <thead>
                            <tr>
                                <th scope="col">{{ t('PFL001_40') }}</th>
                                <th class="cell-right" scope="col">{{ t('PFL001_41') }}</th>
                                <th class="cell-right" scope="col">{{ t('PFL001_42') }}</th>
                                <th class="cell-right" scope="col">{{ t('PFL001_43') }}</th>
                                <th class="cell-right" scope="col">{{ t('PFL001_44') }}</th>
                                <th class="cell-right" scope="col">{{ t('PFL001_45') }}</th>
                                <th class="cell-center" scope="col">{{ t('PFL001_46') }}</th>
                                <th class="cell-center" scope="col">{{ t('PFL001_41') }}</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr
                                v-for="p in paginatedPortfolios"
                                :key="p.id"
                                @click="openPortfolioDetail(p.id)"
                            >
                                <td><strong class="symbol">{{ p.name }}</strong></td>
                                <td class="cell-right">{{ formatCurrency(p.value) }}</td>
                                <td :class="p.pl >= 0 ? 'gain--positive' : 'gain--negative'" class="cell-right">
                                    {{ p.pl >= 0 ? '+' : '' }}{{ formatCurrency(p.pl) }}
                                </td>
                                <td :class="p.plPercent >= 0 ? 'gain--positive' : 'gain--negative'" class="cell-right">
                                    {{ formatPercent(p.plPercent) }}
                                </td>
                                <td class="cell-right">{{ p.pendingOrders }}</td>
                                <td class="cell-right">
                                    <span :class="p.allocationPercent < 40 ? 'allocation--low' : ''">
                                        {{ formatAllocation(p.allocationPercent) }}
                                    </span>
                                </td>
                                <td class="cell-center">
                                    <span :class="p.status === 'ACTIVE' ? 'badge--active' : 'badge--inactive'" class="badge">
                                        {{ p.status === 'ACTIVE' ? t('PFL001_30') : t('PFL001_60') }}
                                    </span>
                                </td>
                                <td class="cell-center">
                                    <div class="pfl001__row-actions">
                                        <button
                                            class="btn btn--outline btn--sm"
                                            type="button"
                                            @click.stop="openEditPortfolioModal(p)"
                                            :title="t('PFL001_51')"
                                        >
                                            {{ t('PFL001_51') }}
                                        </button>
                                        <button
                                            class="btn btn--danger btn--sm"
                                            type="button"
                                            @click.stop="confirmDelete(p)"
                                            :title="t('PFL001_52')"
                                        >
                                            {{ t('PFL001_52') }}
                                        </button>
                                    </div>
                                </td>
                            </tr>
                            <tr v-if="paginatedPortfolios.length === 0">
                                <td colspan="7" class="pfl001__empty">
                                    {{ t('PFL001_67') }}
                                    <button class="btn btn--primary btn--sm" @click="openCreatePortfolioModal">
                                        {{ t('PFL001_68') }}
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>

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

            <!-- Delete Confirm Modal -->
            <div :class="{ active: showDeleteModal }" class="modal-overlay modal--danger"
                 @click.self="closeDeleteModal">
                <div class="modal">
                    <div class="modal__header">
                        <h2 class="modal__title">{{ t('PFL001_92') }}</h2>
                        <button class="modal__close" @click="closeDeleteModal">&times;</button>
                    </div>
                    <div class="modal__body">
                        <p>{{ t('PFL001_93') }} <strong>{{ deleteTarget && deleteTarget.name }}</strong>
                            {{ t('PFL001_94') }}</p>
                        <p class="modal-warning">{{ t('PFL001_95') }}</p>
                    </div>
                    <div class="modal__footer">
                        <button class="btn btn--outline" @click="closeDeleteModal">{{ t('PFL001_81') }}</button>
                        <button class="btn btn--danger" @click="deletePortfolioAction">{{ t('PFL001_52') }}</button>
                    </div>
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {computed, ref, watch} from 'vue'
import {useRoute} from 'vue-router'
import {useNavigationContext} from '@/composables/useNavigationContext'
import {useModalHost} from '@/composables/useModalHost'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import Pfl002bModal from '@/views/pfl/002/b/index.vue'
import './pfl001.style.css'
import {
    closeDeleteModal,
    confirmDelete,
    deletePortfolio,
    deleteTarget,
    exportExcel,
    formatAUM,
    formatAllocation,
    formatCurrency,
    formatPercent,
    getPortfolioSummary,
    loading,
    error,
    showDeleteModal,
    showToast,
    t,
    toast,
    currentPage,
    totalPages,
    paginatedPortfolios,
    nextPage,
    prevPage,
    goToPage,
    refreshData,
    retryLoad,
    totalFilteredCount
} from './pfl001.vm'

const route = useRoute()
const {navigateToChild, updateCurrentParams} = useNavigationContext()
const modalHost = useModalHost()

// Khôi phục filter từ query khi quay lại từ màn con (giữ trạng thái của màn cha).
watch(
    () => route.query,
    (q) => {
        if (q.search !== undefined) searchQuery.value = String(q.search)
        if (q.status !== undefined) statusFilter.value = String(q.status)
        if (q.currency !== undefined) currencyFilter.value = String(q.currency)
    },
    {immediate: true},
)

// State
const searchQuery = ref('')
const statusFilter = ref('')
const currencyFilter = ref('')

// Computed
const summary = computed(() => getPortfolioSummary())

// Giữ trạng thái filter vào navigation stack để khôi phục khi quay lại từ màn con.
watch([searchQuery, statusFilter, currencyFilter], () => {
    updateCurrentParams({search: searchQuery.value, status: statusFilter.value, currency: currencyFilter.value})
})

function openPortfolioDetail(id: string): void {
    navigateToChild('PFL002A', {portfolioId: id})
}

function deletePortfolioAction() {
    deletePortfolio()
}

function onBulkAction(): void {
    showToast('Chức năng thao tác hàng loạt sẽ được triển khai.', 'success')
}

async function openCreatePortfolioModal() {
    try {
        await modalHost.openModal(
            Pfl002bModal,
            {mode: 'CREATE'},
            {
                saved: () => {
                    showToast(t('PFL001_98'), 'success')
                },
                close: () => {
                    // Modal closed without saving
                }
            },
            'createPortfolio'
        )
    } catch (error) {
        console.error('Failed to open create portfolio modal:', error)
    }
}

async function openEditPortfolioModal(portfolio: { id: string; name: string }) {
    try {
        await modalHost.openModal(
            Pfl002bModal,
            {mode: 'EDIT', portfolioId: portfolio.id},
            {
                saved: () => {
                    showToast(t('PFL001_97'), 'success')
                },
                close: () => {
                    // Modal closed without saving
                }
            },
            'editPortfolio'
        )
    } catch (error) {
        console.error('Failed to open edit portfolio modal:', error)
    }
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
    showDeleteModal,
    deleteTarget,
    closeDeleteModal,
    deletePortfolio: deletePortfolioAction,
    exportExcel,
    openPortfolioDetail,
    showToast,
    toast,
    openCreatePortfolioModal,
    openEditPortfolioModal,
    formatCurrency,
    formatPercent,
    formatAllocation,
    formatAUM,
    t,
    nextPage,
    prevPage,
    goToPage,
    refreshData,
    retryLoad
})
</script>
