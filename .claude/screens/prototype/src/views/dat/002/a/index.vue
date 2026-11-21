<template>
    <screen-template :title="t('DAT002_1')" screen-id="DAT002A">
        <div class="dat002 dat-root">
            <!-- Z-CMD: Command bar -->
            <div class="z-cmd cmd-bar">
                <div class="cmd-bar__left">
                    <div class="field">
                        <label>Báo cáo</label>
                        <select v-model="statementTab" @change="loadData" class="filter-input">
                            <option value="flat">Bộ chỉ tiêu phẳng</option>
                            <option value="B01">B01 CDKT</option>
                            <option value="B02">B02 KQHD</option>
                            <option value="B03">B03 LCTT</option>
                        </select>
                    </div>
                    <div class="field">
                        <label>Kỳ</label>
                        <select v-model="periodId" @change="loadData" class="filter-input">
                            <option v-for="p in periods" :key="p" :value="p">{{ p }}</option>
                        </select>
                    </div>
                    <div class="field">
                        <label>Chế độ</label>
                        <span class="std-label">{{ accountingStandard }}</span>
                    </div>
                    <span class="cert-badge" :class="certClass">{{ certLabel }}</span>
                </div>
                <div class="cmd-bar__right">
                    <button class="btn btn--primary" @click="importFile">{{ t('DAT002_15') }}</button>
                    <button class="btn" @click="preview">{{ t('DAT002_16') }}</button>
                    <button class="btn" @click="compare">{{ t('DAT002_17') }}</button>
                    <button class="btn btn--primary" :disabled="publishDisabled" @click="publishDraft">{{ t('DAT002_18') }}</button>
                </div>
            </div>

            <!-- Z-SUB: KPI strip (none in SPEC §4.2, but validation summary shown in wireframe) -->
            <div class="z-sub kpi-strip" v-if="state === 'LOADED' && activeTab !== 'history'">
                <div class="kpi">
                    <div class="kpi__label">Số lượng</div>
                    <div class="kpi__value">{{ items.length }} items</div>
                    <div class="kpi__sub">chỉ tiêu</div>
                </div>
                <div class="kpi kpi--alert" v-if="errorCount > 0">
                    <div class="kpi__label">Lỗi</div>
                    <div class="kpi__value kpi__value--danger">{{ errorCount }}</div>
                    <div class="kpi__sub">lỗi validate</div>
                </div>
                <div class="kpi">
                    <div class="kpi__label">Trạng thái</div>
                    <div class="kpi__value">{{ certLabel }}</div>
                    <div class="kpi__sub">BCTC</div>
                </div>
            </div>

            <!-- Z-WORK: Main grid -->
            <div class="z-work" v-if="state === 'LOADED' && activeTab !== 'history'">
                <div class="work-card card">
                    <div class="card__header">
                        <h3 class="card__title">BCTC Item Grid</h3>
                        <div class="card-actions">
                            <button class="btn btn--sm" @click="showDelta = !showDelta">{{ showDelta ? 'Ẩn Δ%' : 'Hiện Δ%' }}</button>
                        </div>
                    </div>
                    <div class="card__body pane-body">
                        <div class="table-wrap">
                            <table class="data-table status-matrix">
                                <thead>
                                    <tr>
                                        <th scope="col">Mã</th>
                                        <th scope="col">Nhãn VN</th>
                                        <th scope="col">Giá trị</th>
                                        <th scope="col">Đơn vị</th>
                                        <th scope="col">Pack bắt buộc</th>
                                        <th scope="col">Nguồn cột</th>
                                        <th v-if="showDelta" scope="col">Δ% kỳ trước</th>
                                        <th scope="col">Lỗi</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="item in items" :key="item.maChiTieu" class="item-row" :class="{'row--error': item.loiValidate}">
                                        <td class="cell-mono">{{ item.maChiTieu }}</td>
                                        <td><strong>{{ item.nhanVN }}</strong></td>
                                        <td class="num">{{ item.giaTri !== null ? item.giaTri.toLocaleString('vi-VN') : '—' }}</td>
                                        <td>{{ item.donVi }}</td>
                                        <td><span class="badge--outline badge--sm">{{ item.packBatBuoc.join(', ') }}</span></td>
                                        <td class="cell-mono">{{ item.nguonCotFile }}</td>
                                        <td v-if="showDelta" class="num">{{ item.deltaKyTruoc != null ? (item.deltaKyTruoc >= 0 ? '+' : '') + item.deltaKyTruoc.toFixed(1) + '%' : '—' }}</td>
                                        <td>
                                            <span v-if="item.loiValidate" class="badge--error">{{ item.loiValidate }}</span>
                                            <span v-else class="badge--ok">OK</span>
                                        </td>
                                    </tr>
                                    <tr v-if="items.length === 0"><td colspan="8" class="empty-state">{{ t('DAT002_19') }}</td></tr>
                                </tbody>
                            </table>
                        </div>
                        <div v-if="errorCount > 0" class="publish-disabled-notice">
                            {{ errorCount }} lỗi → Publish bị khóa (BR-DAT-002-09)
                        </div>
                        <div v-if="publishDisabled && errorCount === 0 && certStatus === 'CERTIFIED'" class="certified-lock-banner">
                            Kỳ đã chốt — cần mở lại GOV để ghi đè
                        </div>
                    </div>
                </div>
            </div>

            <!-- Version history tab -->
            <div class="z-work" v-if="state === 'LOADED' && activeTab === 'history'">
                <div class="work-card card">
                    <div class="card__header">
                        <h3 class="card__title">Lịch sử version</h3>
                    </div>
                    <div class="card__body pane-body">
                        <div class="table-wrap">
                            <table class="data-table status-matrix">
                                <thead>
                                    <tr>
                                        <th scope="col">Version</th>
                                        <th scope="col">Hash</th>
                                        <th scope="col">Ngày tạo</th>
                                        <th scope="col">Người tạo</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="v in versions" :key="v.version">
                                        <td class="cell-mono">{{ v.version }}</td>
                                        <td class="cell-mono">{{ v.hash }}</td>
                                        <td>{{ v.createdAt }}</td>
                                        <td>{{ v.createdBy }}</td>
                                    </tr>
                                    <tr v-if="versions.length === 0"><td colspan="4" class="empty-state">Chưa có version.</td></tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Import result -->
            <div class="z-work" v-if="state === 'IMPORT_RESULT'">
                <div class="work-card card">
                    <div class="card__header">
                        <h3 class="card__title">Kết quả import</h3>
                    </div>
                    <div class="card__body pane-body">
                        <div v-if="importResult.errors.length === 0" class="state-loading">
                            <p>Import thành công: {{ importResult.rowCount }} dòng.</p>
                        </div>
                        <div v-else class="table-wrap">
                            <table class="data-table status-matrix">
                                <thead>
                                    <tr>
                                        <th scope="col">Dòng</th>
                                        <th scope="col">Trường</th>
                                        <th scope="col">Thông báo</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="(e, idx) in importResult.errors" :key="idx">
                                        <td>{{ e.row }}</td>
                                        <td>{{ e.field }}</td>
                                        <td>{{ e.message }}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            <!-- States -->
            <div v-if="state === 'LOADING' || state === 'IMPORTING' || state === 'PUBLISHING' || state === 'COMPARING'" class="state-loading">
                <div class="skeleton-line skeleton-title"></div>
                <div class="skeleton-line skeleton-short"></div>
                <div class="skeleton-line skeleton-short"></div>
                <div class="skeleton-line"></div>
            </div>
            <div v-if="state === 'ERROR'" class="state-error">
                <p>{{ t('DAT002_20') }}</p>
                <button class="btn btn--primary" @click="loadData">Thử lại</button>
            </div>
            <div v-if="state === 'CERTIFIED_LOCK'" class="certified-lock-banner">
                {{ t('DAT002_21') }}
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
 * DAT-002 — BCTC (B01/B02/B03)
 * ViewModel — Logic & State
 * Traceability: DTOs per SPEC §7, ALGO per §4, states per §9, i18n per §13
 */
const i18n = {
    vi: {
        'DAT002_1': 'Bộ BCTC',
        'DAT002_2': 'Kỳ báo cáo',
        'DAT002_3': 'Chế độ kế toán',
        'DAT002_4': 'Mã chỉ tiêu',
        'DAT002_5': 'Tên chỉ tiêu',
        'DAT002_6': 'Giá trị',
        'DAT002_7': 'Đơn vị',
        'DAT002_8': 'Bộ dữ liệu bắt buộc',
        'DAT002_9': 'Cột file import',
        'DAT002_10': 'Lỗi',
        'DAT002_11': 'Thay đổi % kỳ trước',
        'DAT002_12': 'Danh mục chỉ tiêu',
        'DAT002_13': 'B01',
        'DAT002_14': 'B02',
        'DAT002_15': 'B03',
        'DAT002_16': 'Nhập file',
        'DAT002_17': 'Xem trước',
        'DAT002_18': 'So với kỳ trước',
        'DAT002_19': 'Xuất báo cáo nháp',
        'DAT002_20': 'Chưa nhập',
        'DAT002_21': 'Lỗi dữ liệu',
        'DAT002_22': 'Kỳ đã chốt',
    },
    en: {
        'DAT002_1': 'Financial Statements',
        'DAT002_2': 'Reporting Period',
        'DAT002_3': 'Accounting Standard',
        'DAT002_4': 'Item Code',
        'DAT002_5': 'Item Name',
        'DAT002_6': 'Value',
        'DAT002_7': 'Unit',
        'DAT002_8': 'Required Packs',
        'DAT002_9': 'Source Column',
        'DAT002_10': 'Error',
        'DAT002_11': 'Change % vs Prev',
        'DAT002_12': 'Item Catalog',
        'DAT002_13': 'B01',
        'DAT002_14': 'B02',
        'DAT002_15': 'B03',
        'DAT002_16': 'Import File',
        'DAT002_17': 'Preview',
        'DAT002_18': 'Compare vs Prev',
        'DAT002_19': 'Export Draft',
        'DAT002_20': 'Not Imported',
        'DAT002_21': 'Data Error',
        'DAT002_22': 'Period Certified',
    }
}

function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

// DTOs (per SPEC §7)
interface BCTCDTO {
    periodId: string
    accountingStandard: 'TT99' | 'TT200' | 'TT133'
    items: BCTCItemDTO[]
    version: string
    status: 'DRAFT' | 'CERTIFIED'
    hash: string
}
interface BCTCItemDTO {
    maChiTieu: string
    nhanVN: string
    giaTri: number | null
    donVi: string
    packBatBuoc: string[]
    nguonCotFile: string
    loiValidate?: string
    deltaKyTruoc?: number
}
interface BCTCVersionDTO {
    version: string
    hash: string
    createdAt: string
    createdBy: string
}
interface BCTCImportResult {
    success: boolean
    rowCount: number
    errors: {row: number; field: string; message: string}[]
}

// State
import {currentLang} from '@/composables/useLanguage'

type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'VERSION_HISTORY' | 'IMPORTING' | 'IMPORT_RESULT' | 'PUBLISHING' | 'COMPARING' | 'CERTIFIED_LOCK' | 'REMAP_WARNING' | 'ERROR'

const state = ref<ScreenState>('INITIAL')
const statementTab = ref<'flat' | 'B01' | 'B02' | 'B03'>('flat')
const periodId = ref('2026-Q2')
const accountingStandard = ref<'TT99' | 'TT200' | 'TT133'>('TT133')
const certStatus = ref<'DRAFT' | 'CERTIFIED'>('DRAFT')
const activeTab = ref<'grid' | 'history'>('grid')
const showDelta = ref(false)

const periods = ref(['2024-Q1', '2024-Q2', '2024-Q3', '2024-Q4', '2025-Q1', '2025-Q2', '2025-Q3', '2025-Q4', '2026-Q1', '2026-Q2'])
const bctc = ref<BCTCDTO | null>(null)
const versions = ref<BCTCVersionDTO[]>([])
const importResult = ref<BCTCImportResult>({success: false, rowCount: 0, errors: []})
const toastList = ref<Array<{id: number; message: string; isError: boolean}>>([])

let toastCounter = 0
function showToast(message: string, isError = false) {
    const id = ++toastCounter
    toastList.value.push({id, message, isError})
    setTimeout(() => { toastList.value = toastList.value.filter(t => t.id !== id) }, 4000)
}

// Derived
const items = computed(() => bctc.value?.items || [])
const errorCount = computed(() => items.value.filter(i => i.loiValidate).length)
const publishDisabled = computed(() => errorCount.value > 0 || certStatus.value === 'CERTIFIED')
const certLabel = computed(() => certStatus.value === 'CERTIFIED' ? 'Đã chốt' : 'Nháp')
const certClass = computed(() => certStatus.value === 'CERTIFIED' ? 'cert--certified' : 'cert--draft')

async function loadData() {
    state.value = 'LOADING'
    try {
        await new Promise(r => setTimeout(r, 400))
        bctc.value = {
            periodId: periodId.value,
            accountingStandard: accountingStandard.value,
            items: [
                {maChiTieu: 'DT', nhanVN: 'Doanh thu thuần', giaTri: 180000000000, donVi: 'VND', packBatBuoc: ['Dupont', 'DSO'], nguonCotFile: 'col_DT'},
                {maChiTieu: 'LNST', nhanVN: 'Lợi nhuận sau thuế', giaTri: 25000000000, donVi: 'VND', packBatBuoc: ['Dupont'], nguonCotFile: 'col_LNST'},
                {maChiTieu: 'TS', nhanVN: 'Tổng tài sản', giaTri: 500000000000, donVi: 'VND', packBatBuoc: ['B01'], nguonCotFile: 'col_TS'},
                {maChiTieu: 'NQ', nhanVN: 'Nợ phải trả', giaTri: 150000000000, donVi: 'VND', packBatBuoc: ['B01'], nguonCotFile: 'col_NQ', loiValidate: 'V-BCTC-02: values out of range'},
            ],
            version: 'v1.0',
            status: 'DRAFT',
            hash: 'abc123',
        }
        state.value = 'LOADED'
    } catch {
        state.value = 'ERROR'
        showToast('Không tải được BCTC', true)
    }
}

async function importFile() {
    state.value = 'IMPORTING'
    try {
        await new Promise(r => setTimeout(r, 600))
        importResult.value = {success: true, rowCount: 4, errors: []}
        state.value = 'IMPORT_RESULT'
        showToast('Import thành công: 4 dòng')
    } catch {
        state.value = 'ERROR'
        showToast('Import thất bại', true)
    }
}

function preview() {
    showToast('Xem trước dữ liệu import')
}

async function compare() {
    state.value = 'COMPARING'
    try {
        await new Promise(r => setTimeout(r, 400))
        showDelta.value = true
        state.value = 'LOADED'
        showToast('Đã hiển thị Δ% kỳ trước')
    } catch {
        state.value = 'ERROR'
        showToast('So sánh thất bại', true)
    }
}

async function publishDraft() {
    if (publishDisabled.value) return
    state.value = 'PUBLISHING'
    try {
        await new Promise(r => setTimeout(r, 500))
        certStatus.value = 'CERTIFIED'
        state.value = 'LOADED'
        showToast('Đã publish nháp BCTC')
    } catch {
        state.value = 'ERROR'
        showToast('Publish thất bại', true)
    }
}

function loadVersions() {
    activeTab.value = 'history'
    state.value = 'LOADING'
    setTimeout(() => {
        versions.value = [
            {version: 'v1.0', hash: 'abc123', createdAt: '30/06/2026 10:00', createdBy: 'KTT'},
            {version: 'v0.9', hash: 'def456', createdAt: '29/06/2026 08:30', createdBy: 'KTT'},
        ]
        state.value = 'LOADED'
    }, 400)
}

// Template-bound refs
void onMounted
void ScreenTemplate
void currentLang
void loadVersions
</script>

<style scoped src="./dat002.style.css"></style>