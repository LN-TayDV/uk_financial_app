<template>
    <screen-template :title="t('DAT003_1')" screen-id="DAT003A">
        <div class="dat003 dat-root">
            <!-- Z-CMD: Command bar -->
            <div class="z-cmd cmd-bar">
                <div class="cmd-bar__left">
                    <div class="field">
                        <label>Ngân hàng</label>
                        <select v-model="bankId" @change="loadData" class="filter-input">
                            <option v-for="b in banks" :key="b.id" :value="b.id">{{ b.name }}</option>
                        </select>
                    </div>
                    <div class="field">
                        <label>Tài khoản</label>
                        <select v-model="accountId" @change="loadData" class="filter-input">
                            <option v-for="a in accounts" :key="a.id" :value="a.id">{{ a.soTK }} — {{ a.tenTK }}</option>
                        </select>
                    </div>
                    <div class="field">
                        <label>Kỳ</label>
                        <select v-model="periodId" @change="loadData" class="filter-input">
                            <option v-for="p in periods" :key="p" :value="p">{{ p }}</option>
                        </select>
                    </div>
                    <span class="cert-badge" :class="certClass">{{ syncStatus }}</span>
                </div>
                <div class="cmd-bar__right">
                    <button class="btn btn--primary" @click="syncBank">{{ t('DAT003_14') }}</button>
                    <button class="btn" @click="reconcile">{{ t('DAT003_15') }}</button>
                    <button class="btn" @click="downloadStatement">{{ t('DAT003_16') }}</button>
                </div>
            </div>

            <!-- Z-SUB: KPI strip -->
            <div class="z-sub kpi-strip" v-if="state === 'LOADED'">
                <div class="kpi">
                    <div class="kpi__label">{{ t('DAT003_2') }}</div>
                    <div class="kpi__value">{{ balance.toLocaleString('vi-VN') }} VND</div>
                    <div class="kpi__sub">Số dư hiện tại</div>
                </div>
                <div class="kpi">
                    <div class="kpi__label">{{ t('DAT003_3') }}</div>
                    <div class="kpi__value">{{ txnCount }}</div>
                    <div class="kpi__sub">Giao dịch kỳ</div>
                </div>
                <div class="kpi kpi--alert" v-if="unmatchedCount > 0">
                    <div class="kpi__label">{{ t('DAT003_4') }}</div>
                    <div class="kpi__value kpi__value--danger">{{ unmatchedCount }}</div>
                    <div class="kpi__sub">Giao dịch chưa đối soát</div>
                </div>
            </div>

            <!-- Z-WORK: Main grid -->
            <div class="z-work" v-if="state === 'LOADED'">
                <div class="work-card card">
                    <div class="card__header">
                        <h3 class="card__title">{{ t('DAT003_5') }}</h3>
                        <div class="card-actions">
                            <button class="btn btn--sm" @click="showOnlyUnmatched = !showOnlyUnmatched">{{ showOnlyUnmatched ? 'Hiện tất cả' : 'Chỉ chưa đối soát' }}</button>
                        </div>
                    </div>
                    <div class="card__body pane-body">
                        <div class="table-wrap">
                            <table class="data-table status-matrix">
                                <thead>
                                    <tr>
                                        <th scope="col">Ngày</th>
                                        <th scope="col">Mã GD</th>
                                        <th scope="col">Diễn giải</th>
                                        <th scope="col" class="cell-right">Số dư TK</th>
                                        <th scope="col" class="cell-right">Số phát sinh</th>
                                        <th scope="col">Trạng thái</th>
                                        <th scope="col">Nguồn</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="txn in filteredTxns" :key="txn.maGD" class="item-row" :class="{'row--unmatched': txn.trangThai === 'UNMATCHED'}">
                                        <td>{{ txn.ngay }}</td>
                                        <td class="cell-mono">{{ txn.maGD }}</td>
                                        <td>{{ txn.dienGiai }}</td>
                                        <td class="cell-right num">{{ txn.soDuTK !== null ? txn.soDuTK.toLocaleString('vi-VN') : '—' }}</td>
                                        <td class="cell-right num">{{ txn.phatSinh !== null ? (txn.phatSinh >= 0 ? '+' : '') + txn.phatSinh.toLocaleString('vi-VN') : '—' }}</td>
                                        <td><span class="badge" :class="txn.trangThai === 'MATCHED' ? 'badge--ok' : 'badge--error'">{{ txn.trangThai === 'MATCHED' ? 'Đã đối' : 'Chưa đối' }}</span></td>
                                        <td class="cell-mono">{{ txn.nguon }}</td>
                                    </tr>
                                    <tr v-if="filteredTxns.length === 0"><td colspan="7" class="empty-state">{{ t('DAT003_17') }}</td></tr>
                                </tbody>
                            </table>
                        </div>
                        <div v-if="unmatchedCount > 0" class="publish-disabled-notice">
                            {{ unmatchedCount }} giao dịch chưa đối Soares → cần đối Soares trước khi đóng kỳ
                        </div>
                    </div>
                </div>
            </div>

            <!-- States -->
            <div v-if="state === 'LOADING' || state === 'SYNCING' || state === 'RECONCILING'" class="state-loading">
                <div class="skeleton-line skeleton-title"></div>
                <div class="skeleton-line skeleton-short"></div>
                <div class="skeleton-line"></div>
            </div>
            <div v-if="state === 'ERROR'" class="state-error">
                <p>{{ t('DAT003_18') }}</p>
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
 * DAT-003 — Bank (NH)
 * Child of DAT-001. Ngân hàng data sources & giao dịch đối Soares.
 */
const i18n = {
    vi: {
        'DAT003_1': 'Dữ liệu ngân hàng',
        'DAT003_2': 'Số dư',
        'DAT003_3': 'Số giao dịch',
        'DAT003_4': 'Chưa đối Soares',
        'DAT003_5': 'Danh sách giao dịch',
        'DAT003_6': 'Ngày',
        'DAT003_7': 'Mã giao dịch',
        'DAT003_8': 'Diễn giải',
        'DAT003_9': 'Số dư tài khoản',
        'DAT003_10': 'Phát sinh',
        'DAT003_11': 'Trạng thái',
        'DAT003_12': 'Nguồn',
        'DAT003_13': 'Đã đối Soares',
        'DAT003_14': 'Đồng bộ ngân hàng',
        'DAT003_15': 'Đối Soares',
        'DAT003_16': 'Tải bản sao kê',
        'DAT003_17': 'Không có giao dịch.',
        'DAT003_18': 'Đã xảy ra lỗi',
    },
    en: {
        'DAT003_1': 'Bank Data',
        'DAT003_2': 'Balance',
        'DAT003_3': 'Transaction Count',
        'DAT003_4': 'Unmatched',
        'DAT003_5': 'Transaction List',
        'DAT003_6': 'Date',
        'DAT003_7': 'Transaction ID',
        'DAT003_8': 'Description',
        'DAT003_9': 'Account Balance',
        'DAT003_10': 'Movement',
        'DAT003_11': 'Status',
        'DAT003_12': 'Source',
        'DAT003_13': 'Matched',
        'DAT003_14': 'Sync Bank',
        'DAT003_15': 'Reconcile',
        'DAT003_16': 'Download Statement',
        'DAT003_17': 'No transactions.',
        'DAT003_18': 'Error occurred',
    }
}

function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

interface BankDTO {
    id: string
    name: string
    code: string
}
interface AccountDTO {
    id: string
    soTK: string
    tenTK: string
    bankId: string
}
interface TxnDTO {
    maGD: string
    ngay: string
    dienGiai: string
    soDuTK: number | null
    phatSinh: number | null
    trangThai: 'MATCHED' | 'UNMATCHED'
    nguon: string
}
import {currentLang} from '@/composables/useLanguage'

type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'SYNCING' | 'RECONCILING' | 'ERROR'

const state = ref<ScreenState>('INITIAL')
const bankId = ref('VCB')
const accountId = ref('')
const periodId = ref('2026-Q2')
const showOnlyUnmatched = ref(false)

const banks = ref<BankDTO[]>([
    {id: 'VCB', name: 'Vietcombank', code: 'VCB'},
    {id: 'BIDV', name: 'BIDV', code: 'BIDV'},
    {id: 'TCB', name: 'Techcombank', code: 'TCB'},
    {id: 'MB', name: 'MB Bank', code: 'MB'},
])
const accounts = ref<AccountDTO[]>([
    {id: 'acc1', soTK: '1234567890', tenTK: 'Tài khoản doanh nghiệp', bankId: 'VCB'},
    {id: 'acc2', soTK: '0987654321', tenTK: 'Tài khoản tiền gửi', bankId: 'VCB'},
])
const periods = ref(['2024-Q1', '2024-Q2', '2024-Q3', '2024-Q4', '2025-Q1', '2025-Q2', '2025-Q3', '2025-Q4', '2026-Q1', '2026-Q2'])
const txns = ref<TxnDTO[]>([])
const syncStatus = ref('Đang đồng bộ')
const toastList = ref<Array<{id: number; message: string; isError: boolean}>>([])

let toastCounter = 0
function showToast(message: string, isError = false) {
    const id = ++toastCounter
    toastList.value.push({id, message, isError})
    setTimeout(() => { toastList.value = toastList.value.filter(t => t.id !== id) }, 4000)
}

const balance = computed(() => {
    const acc = accounts.value.find(a => a.id === accountId.value)
    return acc ? 4500000000 : 0
})
const txnCount = computed(() => txns.value.length)
const unmatchedCount = computed(() => txns.value.filter(t => t.trangThai === 'UNMATCHED').length)
const filteredTxns = computed(() => {
    if (showOnlyUnmatched.value) return txns.value.filter(t => t.trangThai === 'UNMATCHED')
    return txns.value
})
const certClass = computed(() => syncStatus.value === 'Đã đồng bộ' ? 'cert--certified' : 'cert--draft')

async function loadData() {
    state.value = 'LOADING'
    try {
        await new Promise(r => setTimeout(r, 400))
        txns.value = [
            {maGD: 'GD001', ngay: '01/06/2026', dienGiai: 'Chuyển khoản từ KH A', soDuTK: 4500000000, phatSinh: 500000000, trangThai: 'MATCHED', nguon: 'NH'},
            {maGD: 'GD002', ngay: '02/06/2026', dienGiai: 'Thanh toán nhà cung cấp B', soDuTK: 4000000000, phatSinh: -500000000, trangThai: 'UNMATCHED', nguon: 'NH'},
            {maGD: 'GD003', ngay: '03/06/2026', dienGiai: 'Nộp tiền mặt', soDuTK: 4200000000, phatSinh: 200000000, trangThai: 'MATCHED', nguon: 'NH'},
            {maGD: 'GD004', ngay: '04/06/2026', dienGiai: 'Chuyển nội bộ', soDuTK: 4200000000, phatSinh: 0, trangThai: 'UNMATCHED', nguon: 'NH'},
        ]
        syncStatus.value = 'Đã đồng bộ'
        state.value = 'LOADED'
    } catch {
        state.value = 'ERROR'
        showToast('Không tải được dữ liệu ngân hàng', true)
    }
}

async function syncBank() {
    state.value = 'SYNCING'
    try {
        await new Promise(r => setTimeout(r, 600))
        syncStatus.value = 'Đã đồng bộ'
        state.value = 'LOADED'
        showToast('Đã đồng bộ ngân hàng')
    } catch {
        state.value = 'ERROR'
        showToast('Đồng bộ thất bại', true)
    }
}

function reconcile() {
    showToast('Đang đối Soares giao dịch...')
}

function downloadStatement() {
    showToast('Đã tải bản sao kê')
}

void onMounted
void ScreenTemplate
void currentLang
</script>

<style scoped src="./dat003.style.css"></style>