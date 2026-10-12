<template>
    <screen-template screen-id="PFL001" :title="t('PFL001_1')">
        <!-- KPI Strip -->
        <section class="kpi-strip" role="region" aria-live="polite">
            <div class="kpi-card">
                <div class="kpi-card__label">{{ t('PFL001_10') }}</div>
                <div class="kpi-card__value">{{ formatAUM(summary.totalAUM) }}</div>
                <div class="kpi-card__change kpi-card__change--positive">{{ t('PFL001_12') }}</div>
                <div class="kpi-card__subtitle">{{ t('PFL001_13') }}</div>
            </div>
            <div class="kpi-card">
                <div class="kpi-card__label">{{ t('PFL001_14') }}</div>
                <div class="kpi-card__value" :class="summary.totalPL >= 0 ? 'amount--positive' : 'amount--negative'">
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

        <!-- Search & Filter -->
        <div class="search-bar" role="search">
            <input
                v-model="searchQuery"
                class="search-input"
                type="search"
                :placeholder="t('PFL001_27')"
                @input="filterPortfolios"
            />
            <select v-model="statusFilter" class="filter-select" @change="filterPortfolios">
                <option value="">{{ t('PFL001_29') }}</option>
                <option value="ACTIVE">{{ t('PFL001_30') }}</option>
                <option value="INACTIVE">{{ t('PFL001_31') }}</option>
            </select>
        </div>

        <!-- Portfolio Table -->
        <section class="table-container" role="region">
            <div class="table-header">
                <h2 class="table-title">{{ t('PFL001_32') }}</h2>
                <span class="table-subtitle">{{ filteredPortfolios.length }} {{ t('PFL001_33').split(' ')[1] }}</span>
            </div>
            <div class="data-table-wrap">
                <table class="data-table" role="grid">
                    <thead>
                        <tr>
                            <th scope="col">{{ t('PFL001_40') }}</th>
                            <th scope="col" class="cell-right">{{ t('PFL001_41') }}</th>
                            <th scope="col" class="cell-right">{{ t('PFL001_42') }}</th>
                            <th scope="col" class="cell-right">{{ t('PFL001_43') }}</th>
                            <th scope="col" class="cell-right">{{ t('PFL001_44') }}</th>
                            <th scope="col" class="cell-center">{{ t('PFL001_45') }}</th>
                            <th scope="col" class="cell-center">{{ t('PFL001_46') }}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr
                            v-for="p in filteredPortfolios"
                            :key="p.id"
                            @click="viewPortfolio(p)"
                        >
                            <td><strong class="symbol">{{ p.name }}</strong></td>
                            <td class="cell-right">{{ formatCurrency(p.value) }}</td>
                            <td class="cell-right" :class="p.pl >= 0 ? 'gain--positive' : 'gain--negative'">
                                {{ p.pl >= 0 ? '+' : '' }}{{ formatCurrency(p.pl) }}
                            </td>
                            <td class="cell-right" :class="p.plPercent >= 0 ? 'gain--positive' : 'gain--negative'">
                                {{ formatPercent(p.plPercent) }}
                            </td>
                            <td class="cell-right">{{ p.positions }}</td>
                            <td class="cell-center">
                                <span class="badge" :class="p.status === 'ACTIVE' ? 'badge--active' : 'badge--inactive'">
                                    {{ p.status === 'ACTIVE' ? t('PFL001_30') : t('PFL001_60') }}
                                </span>
                            </td>
                            <td class="cell-center">
                                <button class="action-btn" @click.stop="viewPortfolio(p)">{{ t('PFL001_50') }}</button>
                                <button class="action-btn" @click.stop="editPortfolio(p)">{{ t('PFL001_51') }}</button>
                                <button class="action-btn action-btn--danger" @click.stop="confirmDelete(p)">{{ t('PFL001_52') }}</button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>

        <!-- Create Modal -->
        <div class="modal-overlay" :class="{ active: showCreateModal }" @click.self="closeCreateModal">
            <div class="modal">
                <div class="modal__header">
                    <h2 class="modal__title">{{ t('PFL001_70') }}</h2>
                    <button class="modal__close" @click="closeCreateModal">&times;</button>
                </div>
                <div class="modal__body">
                    <div class="form-group">
                        <label class="form-label required">{{ t('PFL001_71') }}</label>
                        <input v-model="newPortfolio.name" class="form-input" type="text" :placeholder="t('PFL001_72')" />
                    </div>
                    <div class="form-group">
                        <label class="form-label">{{ t('PFL001_73') }}</label>
                        <textarea v-model="newPortfolio.description" class="form-textarea" :placeholder="t('PFL001_74')"></textarea>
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

        <!-- Delete Confirm Modal -->
        <div class="modal-overlay modal--danger" :class="{ active: showDeleteModal }" @click.self="closeDeleteModal">
            <div class="modal">
                <div class="modal__header">
                    <h2 class="modal__title">{{ t('PFL001_92') }}</h2>
                    <button class="modal__close" @click="closeDeleteModal">&times;</button>
                </div>
                <div class="modal__body">
                    <p>{{ t('PFL001_93') }} <strong>{{ deleteTarget?.name }}</strong> {{ t('PFL001_94') }}</p>
                    <p class="modal-warning">{{ t('PFL001_95') }}</p>
                </div>
                <div class="modal__footer">
                    <button class="btn btn--outline" @click="closeDeleteModal">{{ t('PFL001_90') }}</button>
                    <button class="btn btn--danger" @click="deletePortfolioAction">{{ t('PFL001_52') }}</button>
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import { ref, computed, reactive } from 'vue'
import { useRouter } from 'vue-router'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import './pfl001.style.css'
import {
    t,
    getPortfolioList, getPortfolioSummary,
    showCreateModal, showDeleteModal, deleteTarget,
    openCreateModal, closeCreateModal, confirmDelete, closeDeleteModal, deletePortfolio,
    editPortfolio,
    formatCurrency, formatPercent, formatAUM,
    type Portfolio, type PortfolioSummary
} from './pfl001.vm'

const router = useRouter()

// State
const searchQuery = ref('')
const statusFilter = ref('')

const newPortfolio = reactive({
    name: '',
    description: '',
    currency: 'VND',
    status: 'ACTIVE' as 'ACTIVE' | 'INACTIVE'
})

// Computed
const summary = computed<PortfolioSummary>(() => getPortfolioSummary())

const filteredPortfolios = computed<Portfolio[]>(() => {
    return getPortfolioList({
        search: searchQuery.value,
        status: statusFilter.value
    })
})

// Actions
function filterPortfolios() {
    // Filter is reactive, no action needed
}

function viewPortfolio(p: Portfolio) {
    router.push({ name: 'PFL002', query: { id: p.id } })
}

function exportExcel() {
    console.log('Export Excel')
    alert('Xuất Excel - MOCK')
}

function createPortfolio() {
    console.log('Create portfolio:', newPortfolio)
    closeCreateModal()
    // Reset form
    newPortfolio.name = ''
    newPortfolio.description = ''
    newPortfolio.currency = 'VND'
    newPortfolio.status = 'ACTIVE'
}

function deletePortfolioAction() {
    deletePortfolio()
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
    viewPortfolio,
    editPortfolio,
    formatCurrency,
    formatPercent,
    formatAUM,
    t
})
</script>
