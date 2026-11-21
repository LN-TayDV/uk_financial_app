<template>
    <screen-template :title="t('DAT004_1')" screen-id="DAT004A">
        <div class="dat004 dat-root">
            <!-- Z-CMD: Command bar -->
            <div class="z-cmd cmd-bar">
                <div class="cmd-bar__left">
                    <div class="field">
                        <label>Loại</label>
                        <select v-model="arApType" @change="loadData" class="filter-input">
                            <option value="AR">{{ t('DAT004_2') }}</option>
                            <option value="AP">{{ t('DAT004_3') }}</option>
                        </select>
                    </div>
                    <div class="field">
                        <label>Đối tác</label>
                        <select v-model="partnerId" @change="loadData" class="filter-input">
                            <option value="">{{ t('DAT004_4') }}</option>
                            <option v-for="p in partners" :key="p.id" :value="p.id">{{ p.ten }}</option>
                        </select>
                    </div>
                    <div class="field">
                        <label>Kỳ</label>
                        <select v-model="periodId" @change="loadData" class="filter-input">
                            <option v-for="p in periods" :key="p" :value="p">{{ p }}</option>
                        </select>
                    </div>
                    <span class="cert-badge" :class="certClass">{{ openStatus }}</span>
                </div>
                <div class="cmd-bar__right">
                    <button class="btn btn--primary" @click="aging">{{ t('DAT004_13') }}</button>
                    <button class="btn" @click="exportAging">{{ t('DAT004_14') }}</button>
                    <button class="btn" @click="markPaid">{{ t('DAT004_15') }}</button>
                </div>
            </div>

            <!-- Z-SUB: KPI strip -->
            <div class="z-sub kpi-strip" v-if="state === 'LOADED'">
                <div class="kpi">
                    <div class="kpi__label">{{ arApType === 'AR' ? t('DAT004_5') : t('DAT004_6') }}</div>
                    <div class="kpi__value">{{ openAmount.toLocaleString('vi-VN') }} VND</div>
                    <div class="kpi__sub">{{ openCount }} phiếu mở</div>
                </div>
                <div class="kpi">
                    <div class="kpi__label">{{ t('DAT004_7') }}</div>
                    <div class="kpi__value">{{ overdueAmount.toLocaleString('vi-VN') }} VND</div>
                    <div class="kpi__sub">quá hạn</div>
                </div>
                <div class="kpi kpi--alert" v-if="overdueCount > 0">
                    <div class="kpi__label">{{ t('DAT004_8') }}</div>
                    <div class="kpi__value kpi__value--danger">{{ overdueCount }}</div>
                    <div class="kpi__sub">phiếu quá hạn</div>
                </div>
            </div>

            <!-- Z-WORK: Main grid -->
            <div class="z-work" v-if="state === 'LOADED'">
                <div class="work-card card">
                    <div class="card__header">
                        <h3 class="card__title">{{ arApType === 'AR' ? t('DAT004_9') : t('DAT004_10') }}</h3>
                        <div class="card-actions">
                            <button class="btn btn--sm" @click="showOverdueOnly = !showOverdueOnly">{{ showOverdueOnly ? 'Hiện tất cả' : 'Chỉ quá hạn' }}</button>
                        </div>
                    </div>
                    <div class="card__body pane-body">
                        <div class="table-wrap">
                            <table class="data-table status-matrix">
                                <thead>
                                    <tr>
                                        <th scope="col">Số phiếu</th>
                                        <th scope="col">Đối tác</th>
                                        <th scope="col">Ngày phát sinh</th>
                                        <th scope="col" class="cell-right">Số tiền</th>
                                        <th scope="col" class="cell-right">Còn nợ</th>
                                        <th scope="col" class="cell-right">Quá hạn</th>
                                        <th scope="col">Trạng thái</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="item in filteredItems" :key="item.soPhieu" class="item-row" :class="{'row--overdue': item.trangThai === 'OVERDUE'}">
                                        <td class="cell-mono">{{ item.soPhieu }}</td>
                                        <td><strong>{{ item.doiTac }}</strong></td>
                                        <td>{{ item.ngayPhatSinh }}</td>
                                        <td class="cell-right num">{{ item.soTien.toLocaleString('vi-VN') }}</td>
                                        <td class="cell-right num">{{ item.conNo.toLocaleString('vi-VN') }}</td>
                                        <td class="cell-right num">{{ item.quaHan.toLocaleString('vi-VN') }}</td>
                                        <td><span class="badge" :class="item.trangThai === 'OVERDUE' ? 'badge--error' : 'badge--ok'">{{ item.trangThai === 'OVERDUE' ? 'Quá hạn' : 'Đang nợ' }}</span></td>
                                    </tr>
                                    <tr v-if="filteredItems.length === 0"><td colspan="7" class="empty-state">{{ t('DAT004_16') }}</td></tr>
                                </tbody>
                            </table>
                        </div>
                        <div v-if="overdueCount > 0" class="publish-disabled-notice">
                            {{ overdueCount }} phiếu quá hạn → cần xử lý trước khi kết chuyển sổ
                        </div>
                    </div>
                </div>
            </div>

            <!-- States -->
            <div v-if="state === 'LOADING' || state === 'AGING' || state === 'MARKING'" class="state-loading">
                <div class="skeleton-line skeleton-title"></div>
                <div class="skeleton-line skeleton-short"></div>
                <div class="skeleton-line"></div>
            </div>
            <div v-if="state === 'ERROR'" class="state-error">
                <p>{{ t('DAT004_17') }}</p>
                <button class="btn btn--primary" @click="loadData">Thử lại</button>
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
 * DAT-004 — AR/AP
 * Child of DAT-001. Công nợ phải thu / phải trả, aging buckets.
 */
const i18n = {
    vi: {
        'DAT004_1': 'Công nợ phải thu / phải trả',
        'DAT004_2': 'Phải thu (AR)',
        'DAT004_3': 'Phải trả (AP)',
        'DAT004_4': 'Tất cả đối tác',
        'DAT004_5': 'Tổng phải thu mở',
        'DAT004_6': 'Tổng phải trả mở',
        'DAT004_7': 'Số quá hạn',
        'DAT004_8': 'Phiếu quá hạn',
        'DAT004_9': 'Danh sách phải thu',
        'DAT004_10': 'Danh sách phải trả',
        'DAT004_11': 'Số phiếu',
        'DAT004_12': 'Đối tác',
        'DAT004_13': 'Tính aging',
        'DAT004_14': 'Xuất aging',
        'DAT004_15': 'Đánh dấu đã thanh',
        'DAT004_16': 'Không có phiếu nào.',
        'DAT004_17': 'Đã xảy ra lỗi',
    },
    en: {
        'DAT004_1': 'AR/AP',
        'DAT004_2': 'Accounts Receivable',
        'DAT004_3': 'Accounts Payable',
        'DAT004_4': 'All Partners',
        'DAT004_5': 'Total AR Open',
        'DAT004_6': 'Total AP Open',
        'DAT004_7': 'Overdue Amount',
        'DAT004_8': 'Overdue Items',
        'DAT004_9': 'AR Item List',
        'DAT004_10': 'AP Item List',
        'DAT004_11': 'Document No',
        'DAT004_12': 'Partner',
        'DAT004_13': 'Aging',
        'DAT004_14': 'Export Aging',
        'DAT004_15': 'Mark Paid',
        'DAT004_16': 'No items.',
        'DAT004_17': 'Error occurred',
    }
}

function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

interface PartnerDTO {
    id: string
    ten: string
    loai: 'KH' | 'NCC'
}
interface ARAPItemDTO {
    soPhieu: string
    doiTac: string
    ngayPhatSinh: string
    soTien: number
    conNo: number
    quaHan: number
    trangThai: 'OPEN' | 'OVERDUE' | 'PAID'
}

import {currentLang} from '@/composables/useLanguage'

type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'AGING' | 'MARKING' | 'ERROR'

const state = ref<ScreenState>('INITIAL')
const arApType = ref<'AR' | 'AP'>('AR')
const partnerId = ref('')
const periodId = ref('2026-Q2')
const showOverdueOnly = ref(false)

const partners = ref<PartnerDTO[]>([
    {id: 'p1', ten: 'CÔNG TY TNHH A', loai: 'KH'},
    {id: 'p2', ten: 'CÔNG TY CỔ PHẦN B', loai: 'KH'},
    {id: 'p3', ten: 'CÔNG TY TNHH C', loai: 'NCC'},
    {id: 'p4', ten: 'CÔNG TY CỔ PHẦN D', loai: 'NCC'},
])
const periods = ref(['2024-Q1', '2024-Q2', '2024-Q3', '2024-Q4', '2025-Q1', '2025-Q2', '2025-Q3', '2025-Q4', '2026-Q1', '2026-Q2'])
const items = ref<ARAPItemDTO[]>([])
const openStatus = ref('Có công nợ mở')
const toastList = ref<Array<{id: number; message: string; isError: boolean}>>([])

let toastCounter = 0
function showToast(message: string, isError = false) {
    const id = ++toastCounter
    toastList.value.push({id, message, isError})
    setTimeout(() => { toastList.value = toastList.value.filter(t => t.id !== id) }, 4000)
}

const openAmount = computed(() => items.value.filter(i => i.trangThai !== 'PAID').reduce((s, i) => s + i.conNo, 0))
const openCount = computed(() => items.value.filter(i => i.trangThai !== 'PAID').length)
const overdueAmount = computed(() => items.value.filter(i => i.trangThai === 'OVERDUE').reduce((s, i) => s + i.quaHan, 0))
const overdueCount = computed(() => items.value.filter(i => i.trangThai === 'OVERDUE').length)
const filteredItems = computed(() => {
    if (showOverdueOnly.value) return items.value.filter(i => i.trangThai === 'OVERDUE')
    return items.value
})
const certClass = computed(() => openStatus.value === 'Đã kết chuyển' ? 'cert--certified' : 'cert--draft')

async function loadData() {
    state.value = 'LOADING'
    try {
        await new Promise(r => setTimeout(r, 400))
        items.value = [
            {soPhieu: 'HD001', doiTac: 'CÔNG TY TNHH A', ngayPhatSinh: '15/05/2026', soTien: 100000000, conNo: 100000000, quaHan: 0, trangThai: 'OPEN'},
            {soPhieu: 'HD002', doiTac: 'CÔNG TY CỔ PHẦN B', ngayPhatSinh: '10/04/2026', soTien: 150000000, conNo: 150000000, quaHan: 150000000, trangThai: 'OVERDUE'},
            {soPhieu: 'HD003', doiTac: 'CÔNG TY TNHH C', ngayPhatSinh: '20/05/2026', soTien: 80000000, conNo: 80000000, quaHan: 0, trangThai: 'OPEN'},
            {soPhieu: 'HD004', doiTac: 'CÔNG TY CỔ PHẦN D', ngayPhatSinh: '05/04/2026', soTien: 200000000, conNo: 100000000, quaHan: 100000000, trangThai: 'OVERDUE'},
        ]
        openStatus.value = 'Có công nợ mở'
        state.value = 'LOADED'
    } catch {
        state.value = 'ERROR'
        showToast('Không tải được công nợ', true)
    }
}

function aging() {
    state.value = 'AGING'
    setTimeout(() => {
        state.value = 'LOADED'
        showToast('Đã tính aging')
    }, 400)
}

function exportAging() {
    showToast('Đã xuất báo cáo aging')
}

function markPaid() {
    state.value = 'MARKING'
    setTimeout(() => {
        items.value = items.value.map(i => ({...i, trangThai: 'PAID'}))
        state.value = 'LOADED'
        showToast('Đã đánh dấu đã thanh toán')
    }, 500)
}

void onMounted
void ScreenTemplate
void currentLang
</script>

<style scoped src="./dat004.style.css"></style>