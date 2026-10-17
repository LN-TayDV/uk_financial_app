<template>
    <screen-template :title="t('PFL001_1')" screen-id="PFL001A">
        <div class="pfl001">
            <!-- Toast -->
            <div v-if="toast" :class="'toast--' + toast.type" class="toast">{{ toast.message }}</div>

            <!-- Action Toolbar -->
            <div class="pfl001__toolbar">
                <div class="pfl001__toolbar-left">
                    <strong>{{ t('PFL001_1') }}</strong>
                    <span aria-hidden="true">|</span>
                    <span>{{ t('PFL001_18') }}: {{ filteredPortfolios.length }}</span>
                </div>
                <div class="pfl001__toolbar-right">
                    <button
                        class="pfl001__btn pfl001__btn--primary"
                        type="button"
                        @click="openCreateModal()"
                    >
                        {{ t('PFL001_3') }}
                    </button>
                    <button
                        class="pfl001__btn"
                        type="button"
                        @click="exportExcel()"
                    >
                        {{ t('PFL001_2') }}
                    </button>
                    <button
                        class="pfl001__btn"
                        type="button"
                        @click="onBulkAction()"
                    >
                        {{ t('PFL001_53') }}
                    </button>
                </div>
            </div>

            <!-- KPI Strip (giữ nguyên) -->
            <section aria-live="polite" class="kpi-strip" role="region">
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('PFL001_10') }}</div>
                    <div class="kpi-card__value">{{ formatAUM(summary.totalAUM) }}</div>
                    <div class="kpi-card__change kpi-card__change--positive">{{ t('PFL001_12') }}</div>
                    <div class="kpi-card__subtitle">{{ t('PFL001_13') }}</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('PFL001_14') }}</div>
                    <div :class="summary.totalPL >= 0 ? 'amount--positive' : 'amount--negative'"
                         class="kpi-card__value">
                        {{ summary.totalPL >= 0 ? '+' : '' }}{{ formatCurrency(summary.totalPL) }}
                    </div>
                    <div class="kpi-card__change kpi-card__change--positive">{{ t('PFL001_16') }}</div>
                    <div class="kpi-card__subtitle">{{ t('PFL001_17') }}</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('PFL001_18') }}</div>
                    <div class="kpi-card__value">{{ summary.portfolioCount }}</div>
                    <div class="kpi-card__change kpi-card__change--positive">{{ t('PFL001_20') }}</div>
                    <div class="kpi-card__subtitle">{{ t('PFL001_21') }}</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('PFL001_22') }}</div>
                    <div class="kpi-card__value">{{ summary.pendingOrders }}</div>
                    <div class="kpi-card__change kpi-card__change--positive">{{ t('PFL001_24') }}</div>
                    <div class="kpi-card__subtitle">{{ t('PFL001_25') }}</div>
                </div>
            </section>

            <!-- Filter Toolbar -->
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
            </div>

            <!-- Main split: table + detail panel -->
            <div class="pfl001__main">
                <!-- Data Table -->
                <div class="pfl001__table-wrap" role="region" aria-label="Danh sách danh mục">
                    <table class="pfl001__table" role="grid">
                        <thead>
                            <tr>
                                <th scope="col">{{ t('PFL001_40') }}</th>
                                <th class="cell-right" scope="col">{{ t('PFL001_41') }}</th>
                                <th class="cell-right" scope="col">{{ t('PFL001_42') }}</th>
                                <th class="cell-right" scope="col">{{ t('PFL001_43') }}</th>
                                <th class="cell-right" scope="col">{{ t('PFL001_44') }}</th>
                                <th class="cell-center" scope="col">{{ t('PFL001_45') }}</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr
                                v-for="p in filteredPortfolios"
                                :key="p.id"
                                :class="{ 'is-selected': selectedPortfolioId === p.id }"
                                @click="openDetail(p.id)"
                            >
                                <td><strong class="symbol">{{ p.name }}</strong></td>
                                <td class="cell-right">{{ formatCurrency(p.value) }}</td>
                                <td :class="p.pl >= 0 ? 'gain--positive' : 'gain--negative'" class="cell-right">
                                    {{ p.pl >= 0 ? '+' : '' }}{{ formatCurrency(p.pl) }}
                                </td>
                                <td :class="p.plPercent >= 0 ? 'gain--positive' : 'gain--negative'" class="cell-right">
                                    {{ formatPercent(p.plPercent) }}
                                </td>
                                <td class="cell-right">{{ p.positions }}</td>
                                <td class="cell-center">
                                    <span :class="p.status === 'ACTIVE' ? 'badge--active' : 'badge--inactive'" class="badge">
                                        {{ p.status === 'ACTIVE' ? t('PFL001_30') : t('PFL001_60') }}
                                    </span>
                                </td>
                            </tr>
                            <tr v-if="filteredPortfolios.length === 0">
                                <td colspan="6" class="pfl001__empty">{{ t('PFL001_30') }} — không có danh mục khớp</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <!-- Detail Panel -->
                <aside v-if="selectedPortfolio" class="pfl001__detail" aria-label="Chi tiết danh mục">
                    <div class="pfl001__detail-header">
                        <h3 class="pfl001__detail-title">{{ selectedPortfolio.name }}</h3>
                        <button
                            class="pfl001__btn"
                            type="button"
                            @click="closeDetail"
                        >
                            {{ t('PFL001_90') }}
                        </button>
                    </div>

                    <div class="pfl001__detail-grid">
                        <div class="pfl001__detail-label">{{ t('PFL001_41') }}</div>
                        <div class="pfl001__detail-value">{{ formatCurrency(selectedPortfolio.value) }}</div>

                        <div class="pfl001__detail-label">{{ t('PFL001_42') }}</div>
                        <div class="pfl001__detail-value">{{ formatCurrency(selectedPortfolio.pl) }}</div>

                        <div class="pfl001__detail-label">{{ t('PFL001_43') }}</div>
                        <div class="pfl001__detail-value">{{ formatPercent(selectedPortfolio.plPercent) }}</div>

                        <div class="pfl001__detail-label">{{ t('PFL001_44') }}</div>
                        <div class="pfl001__detail-value">{{ selectedPortfolio.positions }}</div>

                        <div class="pfl001__detail-label">{{ t('PFL001_45') }}</div>
                        <div class="pfl001__detail-value">
                            {{ selectedPortfolio.status === 'ACTIVE' ? t('PFL001_30') : t('PFL001_60') }}
                        </div>

                        <div class="pfl001__detail-label">{{ t('PFL001_75') }}</div>
                        <div class="pfl001__detail-value">{{ selectedPortfolio.currency }}</div>
                    </div>

                    <div style="margin-top: 12px; display: flex; gap: 8px;">
                        <button
                            class="pfl001__btn pfl001__btn--primary"
                            type="button"
                            @click="editPortfolio(selectedPortfolio)"
                        >
                            {{ t('PFL001_51') }}
                        </button>
                        <button
                            class="pfl001__btn"
                            type="button"
                            @click="confirmDelete(selectedPortfolio)"
                        >
                            {{ t('PFL001_52') }}
                        </button>
                    </div>
                </aside>
            </div>

            <!-- Create Modal (giữ nguyên) -->
            <div :class="{ active: showCreateModal }" class="modal-overlay" @click.self="closeCreateModal">
                <div class="modal">
                    <div class="modal__header">
                        <h2 class="modal__title">{{ t('PFL001_70') }}</h2>
                        <button class="modal__close" @click="closeCreateModal">&times;</button>
                    </div>
                    <div class="modal__body">
                        <div class="form-group">
                            <label class="form-label required">{{ t('PFL001_71') }}</label>
                            <input v-model="newPortfolio.name" :placeholder="t('PFL001_72')" class="form-input"
                                   type="text"/>
                        </div>
                        <div class="form-group">
                            <label class="form-label">{{ t('PFL001_73') }}</label>
                            <textarea v-model="newPortfolio.description" :placeholder="t('PFL001_74')"
                                      class="form-textarea"></textarea>
                        </div>
                        <div class="form-group">
                            <label class="form-label required">{{ t('PFL001_75') }}</label>
                            <select v-model="newPortfolio.currency" class="form-select">
                                <option value="VND">{{ t('PFL001_76') }}</option>
                                <option value="USD">{{ t('PFL001_77') }}</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">{{ t('PFL001_80') }}</label>
                            <select v-model="newPortfolio.status" class="form-select">
                                <option value="ACTIVE">{{ t('PFL001_30') }}</option>
                                <option value="INACTIVE">{{ t('PFL001_31') }}</option>
                            </select>
                        </div>
                    </div>
                    <div class="modal__footer">
                        <button class="btn btn--outline" @click="closeCreateModal">{{ t('PFL001_90') }}</button>
                        <button class="btn btn--primary" @click="createPortfolio">{{ t('PFL001_91') }}</button>
                    </div>
                </div>
            </div>

            <!-- Delete Confirm Modal (giữ nguyên) -->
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
                        <button class="btn btn--outline" @click="closeDeleteModal">{{ t('PFL001_90') }}</button>
                        <button class="btn btn--danger" @click="deletePortfolioAction">{{ t('PFL001_52') }}</button>
                    </div>
                </div>
            </div>

            <!-- Edit Modal (giữ nguyên) -->
            <div :class="{ active: editModalOpen }" class="modal-overlay" @click.self="closeEditModal">
                <div class="modal">
                    <div class="modal__header">
                        <h2 class="modal__title">{{ t('PFL001_96') }}</h2>
                        <button class="modal__close" @click="closeEditModal">&times;</button>
                    </div>
                    <div class="modal__body">
                        <div class="form-group">
                            <label class="form-label required">{{ t('PFL001_71') }}</label>
                            <input v-model="editForm.name" class="form-input" type="text"/>
                        </div>
                        <div class="form-group">
                            <label class="form-label">{{ t('PFL001_73') }}</label>
                            <textarea v-model="editForm.description" class="form-textarea"></textarea>
                        </div>
                        <div class="form-group">
                            <label class="form-label">{{ t('PFL001_75') }}</label>
                            <select v-model="editForm.currency" class="form-select" disabled>
                                <option value="VND">{{ t('PFL001_76') }}</option>
                                <option value="USD">{{ t('PFL001_77') }}</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">{{ t('PFL001_80') }}</label>
                            <select v-model="editForm.status" class="form-select">
                                <option value="ACTIVE">{{ t('PFL001_30') }}</option>
                                <option value="INACTIVE">{{ t('PFL001_31') }}</option>
                            </select>
                        </div>
                    </div>
                    <div class="modal__footer">
                        <button class="btn btn--outline" @click="closeEditModal">{{ t('PFL001_90') }}</button>
                        <button class="btn btn--primary" @click="saveEdit">{{ t('PFL001_91') }}</button>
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
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import './pfl001.style.css'
import {
    closeCreateModal,
    closeDeleteModal,
    closeEditModal,
    confirmDelete,
    createPortfolio,
    deletePortfolio,
    deleteTarget,
    editForm,
    editingPortfolio,
    editModalOpen,
    editPortfolio,
    exportExcel,
    formatAUM,
    formatCurrency,
    formatPercent,
    getPortfolioList,
    getPortfolioSummary,
    newPortfolio,
    openCreateModal,
    type Portfolio,
    type PortfolioSummary,
    saveEdit,
    showCreateModal,
    showDeleteModal,
    showToast,
    t,
    toast
} from './pfl001.vm'

const route = useRoute()
const {updateCurrentParams} = useNavigationContext()

// Khôi phục filter từ query khi quay lại từ màn con (giữ trạng thái của màn cha).
watch(
    () => route.query,
    (q) => {
        if (q.search !== undefined) searchQuery.value = String(q.search)
        if (q.status !== undefined) statusFilter.value = String(q.status)
    },
    {immediate: true},
)

// State
const searchQuery = ref('')
const statusFilter = ref('')

// Computed
const summary = computed<PortfolioSummary>(() => getPortfolioSummary())

const filteredPortfolios = computed<Portfolio[]>(() => {
    return getPortfolioList({
        search: searchQuery.value,
        status: statusFilter.value
    })
})

// Detail panel state (layout standard: click row → detail panel)
const selectedPortfolioId = ref<string | null>(null)

const selectedPortfolio = computed<Portfolio | undefined>(() => {
    if (!selectedPortfolioId.value) return undefined
    return filteredPortfolios.value.find(p => p.id === selectedPortfolioId.value)
})

// Giữ trạng thái filter vào navigation stack để khôi phục khi quay lại từ màn con.
watch([searchQuery, statusFilter], () => {
    updateCurrentParams({search: searchQuery.value, status: statusFilter.value})
})

function filterPortfolios() {
    // Filter is reactive, no action needed
}

function openDetail(id: string): void {
    selectedPortfolioId.value = id
}

function closeDetail(): void {
    selectedPortfolioId.value = null
}

function deletePortfolioAction() {
    deletePortfolio()
}

function onBulkAction(): void {
    showToast('Chức năng thao tác hàng loạt sẽ được triển khai.', 'success')
}

// Export for template access
defineExpose({
    searchQuery,
    statusFilter,
    summary,
    filteredPortfolios,
    newPortfolio,
    showCreateModal,
    showDeleteModal,
    deleteTarget,
    openCreateModal,
    closeCreateModal,
    confirmDelete,
    closeDeleteModal,
    deletePortfolio: deletePortfolioAction,
    createPortfolio,
    filterPortfolios,
    exportExcel,
    openDetail,
    closeDetail,
    editPortfolio,
    showToast,
    toast,
    editModalOpen,
    editingPortfolio,
    editForm,
    saveEdit,
    closeEditModal,
    formatCurrency,
    formatPercent,
    formatAUM,
    t
})
</script>
