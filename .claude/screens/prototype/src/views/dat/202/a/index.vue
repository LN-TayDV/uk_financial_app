<template>
    <screen-template :title="t('DAT202_1')" screen-id="DAT202A">
        <div class="dat202 dat-root">
            <!-- Z-CMD: Command bar -->
            <div class="z-cmd cmd-bar">
                <div class="cmd-bar__left">
                    <div class="field">
                        <label>Loại công thức</label>
                        <select v-model="formulaType" @change="loadFormulas" class="filter-input">
                            <option value="ratio">{{ t('DAT202_2') }}</option>
                            <option value="growth">{{ t('DAT202_3') }}</option>
                            <option value="aggregate">{{ t('DAT202_4') }}</option>
                            <option value="custom">{{ t('DAT202_5') }}</option>
                        </select>
                    </div>
                    <div class="field">
                        <label>Công thức</label>
                        <input v-model="formulaSearch" type="text" class="filter-input" placeholder="Tìm công thức..." />
                    </div>
                    <span class="cert-badge" :class="certClass">{{ formulaStatus }}</span>
                </div>
                <div class="cmd-bar__right">
                    <button class="btn btn--primary" @click="addFormula">{{ t('DAT202_10') }}</button>
                    <button class="btn" @click="validateFormula">{{ t('DAT202_11') }}</button>
                    <button class="btn" @click="exportFormula">{{ t('DAT202_12') }}</button>
                </div>
            </div>

            <!-- Z-SUB: KPI strip -->
            <div class="z-sub kpi-strip" v-if="state === 'LOADED'">
                <div class="kpi">
                    <div class="kpi__label">{{ t('DAT202_6') }}</div>
                    <div class="kpi__value">{{ formulas.length }}</div>
                    <div class="kpi__sub">công thức FKB</div>
                </div>
                <div class="kpi">
                    <div class="kpi__label">{{ t('DAT202_7') }}</div>
                    <div class="kpi__value">{{ validCount }}</div>
                    <div class="kpi__sub">công thức hợp lệ</div>
                </div>
                <div class="kpi kpi--alert" v-if="invalidCount > 0">
                    <div class="kpi__label">{{ t('DAT202_8') }}</div>
                    <div class="kpi__value kpi__value--danger">{{ invalidCount }}</div>
                    <div class="kpi__sub">công thức lỗi</div>
                </div>
            </div>

            <!-- Z-WORK: Main grid -->
            <div class="z-work" v-if="state === 'LOADED'">
                <div class="work-card card">
                    <div class="card__header">
                        <h3 class="card__title">{{ t('DAT202_9') }}</h3>
                    </div>
                    <div class="card__body pane-body">
                        <div class="table-wrap">
                            <table class="data-table status-matrix">
                                <thead>
                                    <tr>
                                        <th scope="col">Mã công thức</th>
                                        <th scope="col">Tên công thức</th>
                                        <th scope="col">Loại</th>
                                        <th scope="col">Biểu thức</th>
                                        <th scope="col">Trạng thái</th>
                                        <th scope="col">Cập nhật lần cuối</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="f in filteredFormulas" :key="f.maCongThuc" class="item-row" :class="{'row--error': f.trangThai === 'INVALID'}">
                                        <td class="cell-mono">{{ f.maCongThuc }}</td>
                                        <td><strong>{{ f.tenCongThuc }}</strong></td>
                                        <td>{{ f.loai }}</td>
                                        <td class="cell-mono formula-cell">{{ f.bieuThuc }}</td>
                                        <td><span class="badge" :class="f.trangThai === 'VALID' ? 'badge--ok' : 'badge--error'">{{ f.trangThai === 'VALID' ? 'Hợp lệ' : 'Lỗi' }}</span></td>
                                        <td class="cell-mono">{{ f.capNhatLanCuoi }}</td>
                                    </tr>
                                    <tr v-if="filteredFormulas.length === 0"><td colspan="6" class="empty-state">{{ t('DAT202_13') }}</td></tr>
                                </tbody>
                            </table>
                        </div>
                        <div v-if="invalidCount > 0" class="publish-disabled-notice">
                            {{ invalidCount }} công thức lỗi → cần sửa trước khi tính toán chỉ số
                        </div>
                    </div>
                </div>
            </div>

            <!-- States -->
            <div v-if="state === 'LOADING' || state === 'ADDING' || state === 'VALIDATING'" class="state-loading">
                <div class="skeleton-line skeleton-title"></div>
                <div class="skeleton-line skeleton-short"></div>
                <div class="skeleton-line"></div>
            </div>
            <div v-if="state === 'ERROR'" class="state-error">
                <p>{{ t('DAT202_14') }}</p>
                <button class="btn btn--primary" @click="loadFormulas">Thử lại</button>
            </div>

            <!-- Toast -->
            <div class="toasts" aria-live="polite">
                <div v-for="toast in toastList" :key="toast.id" class="toast" :class="'toast--' + (toast.isError ? 'error' : 'success')">
                    {{ toast.message }}
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted, ref, computed} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'

/**
 * DAT-202 — FKB Formulas
 * Child of DAT-001. FKB formula definitions.
 */
const i18n = {
    vi: {
        'DAT202_1': 'Công thức FKB',
        'DAT202_2': 'Tỷ số',
        'DAT202_3': 'Tăng trưởng',
        'DAT202_4': 'Tổng hợp',
        'DAT202_5': 'Tùy chỉnh',
        'DAT202_6': 'Tổng công thức',
        'DAT202_7': 'Hợp lệ',
        'DAT202_8': 'Công thức lỗi',
        'DAT202_9': 'Danh sách công thức FKB',
        'DAT202_10': 'Thêm công thức',
        'DAT202_11': 'Validate công thức',
        'DAT202_12': 'Xuất công thức',
        'DAT202_13': 'Không có công thức nào.',
        'DAT202_14': 'Đã xảy ra lỗi',
    },
    en: {
        'DAT202_1': 'FKB Formulas',
        'DAT202_2': 'Ratio',
        'DAT202_3': 'Growth',
        'DAT202_4': 'Aggregate',
        'DAT202_5': 'Custom',
        'DAT202_6': 'Total Formulas',
        'DAT202_7': 'Valid Formulas',
        'DAT202_8': 'Invalid Formulas',
        'DAT202_9': 'FKB Formula List',
        'DAT202_10': 'Add Formula',
        'DAT202_11': 'Validate Formula',
        'DAT202_12': 'Export Formula',
        'DAT202_13': 'No formulas.',
        'DAT202_14': 'Error occurred',
    }
}

function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

interface FormulaDTO {
    maCongThuc: string
    tenCongThuc: string
    loai: 'ratio' | 'growth' | 'aggregate' | 'custom'
    bieuThuc: string
    trangThai: 'VALID' | 'INVALID'
    capNhatLanCuoi: string
}

import {currentLang} from '@/composables/useLanguage'

type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'ADDING' | 'VALIDATING' | 'ERROR'

const state = ref<ScreenState>('INITIAL')
const formulaType = ref<'ratio' | 'growth' | 'aggregate' | 'custom'>('ratio')
const formulaSearch = ref('')

const formulas = ref<FormulaDTO[]>([])
const formulaStatus = ref('Đã cấu hình công thức')
const toastList = ref<Array<{id: number; message: string; isError: boolean}>>([])

let toastCounter = 0
function showToast(message: string, isError = false) {
    const id = ++toastCounter
    toastList.value.push({id, message, isError})
    setTimeout(() => { toastList.value = toastList.value.filter(t => t.id !== id) }, 4000)
}

const validCount = computed(() => formulas.value.filter(f => f.trangThai === 'VALID').length)
const invalidCount = computed(() => formulas.value.filter(f => f.trangThai === 'INVALID').length)
const filteredFormulas = computed(() => {
    let result = formulas.value
    if (formulaSearch.value) result = result.filter(f => f.maCongThuc.includes(formulaSearch.value) || f.tenCongThuc.includes(formulaSearch.value) || f.bieuThuc.includes(formulaSearch.value))
    return result
})
const certClass = computed(() => invalidCount.value === 0 ? 'cert--certified' : 'cert--draft')

async function loadFormulas() {
    state.value = 'LOADING'
    try {
        await new Promise(r => setTimeout(r, 400))
        formulas.value = [
            {maCongThuc: 'F001', tenCongThuc: 'ROE', loai: 'ratio', bieuThuc: 'LNST / Vốn chủ sở hữu', trangThai: 'VALID', capNhatLanCuoi: '30/05/2026'},
            {maCongThuc: 'F002', tenCongThuc: 'ROA', loai: 'ratio', bieuThuc: 'LNST / Tổng tài sản', trangThai: 'VALID', capNhatLanCuoi: '30/05/2026'},
            {maCongThuc: 'F003', tenCongThuc: 'CR', loai: 'ratio', bieuThuc: 'TSTT / NSTT', trangThai: 'INVALID', capNhatLanCuoi: '29/05/2026'},
        ]
        formulaStatus.value = 'Đã cấu hình công thức'
        state.value = 'LOADED'
    } catch {
        state.value = 'ERROR'
        showToast('Không tải được công thức', true)
    }
}

function addFormula() {
    state.value = 'ADDING'
    showToast('Mở form thêm công thức')
}

function validateFormula() {
    state.value = 'VALIDATING'
    setTimeout(() => {
        state.value = 'LOADED'
        showToast('Đã validate công thức')
    }, 400)
}

function exportFormula() {
    showToast('Đã xuất công thức FKB')
}

void onMounted
void ScreenTemplate
void currentLang
</script>

<style scoped src="./dat202.style.css"></style>