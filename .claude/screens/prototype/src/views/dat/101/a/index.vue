<template>
    <screen-template :title="t('DAT101_1')" screen-id="DAT101A">
        <div class="dat101 dat-root">
            <!-- Z-CMD: Command bar -->
            <div class="z-cmd cmd-bar">
                <div class="cmd-bar__left">
                    <div class="field">
                        <label>Loại kết nối</label>
                        <select v-model="connType" @change="loadData" class="filter-input">
                            <option value="api">{{ t('DAT101_2') }}</option>
                            <option value="sftp">{{ t('DAT101_3') }}</option>
                            <option value="database">{{ t('DAT101_4') }}</option>
                            <option value="file">{{ t('DAT101_5') }}</option>
                        </select>
                    </div>
                    <div class="field">
                        <label>Trạng thái</label>
                        <select v-model="connStatus" @change="loadData" class="filter-input">
                            <option value="all">{{ t('DAT101_6') }}</option>
                            <option value="active">{{ t('DAT101_7') }}</option>
                            <option value="inactive">{{ t('DAT101_8') }}</option>
                            <option value="error">{{ t('DAT101_9') }}</option>
                        </select>
                    </div>
                    <span class="cert-badge" :class="certClass">{{ connSummary }}</span>
                </div>
                <div class="cmd-bar__right">
                    <button class="btn btn--primary" @click="addConnection">{{ t('DAT101_15') }}</button>
<button class="btn" @click="testAll">{{ t('DAT101_16') }}</button>
<button class="btn" @click="refreshConnections">{{ t('DAT101_17') }}</button>
                </div>
            </div>

            <!-- Z-SUB: KPI strip -->
            <div class="z-sub kpi-strip" v-if="state === 'LOADED'">
                <div class="kpi">
                    <div class="kpi__label">{{ t('DAT101_10') }}</div>
                    <div class="kpi__value">{{ connections.length }}</div>
                    <div class="kpi__sub">kết nối dữ liệu</div>
                </div>
                <div class="kpi">
                    <div class="kpi__label">{{ t('DAT101_11') }}</div>
                    <div class="kpi__value">{{ activeCount }}</div>
                    <div class="kpi__sub">kết nối đang hoạt động</div>
                </div>
                <div class="kpi kpi--alert" v-if="errorCount > 0">
                    <div class="kpi__label">{{ t('DAT101_12') }}</div>
                    <div class="kpi__value kpi__value--danger">{{ errorCount }}</div>
                    <div class="kpi__sub">kết nối lỗi</div>
                </div>
            </div>

            <!-- Z-WORK: Main grid -->
            <div class="z-work" v-if="state === 'LOADED'">
                <div class="work-card card">
                    <div class="card__header">
                        <h3 class="card__title">{{ t('DAT101_13') }}</h3>
                    </div>
                    <div class="card__body pane-body">
                        <div class="table-wrap">
                            <table class="data-table status-matrix">
                                <thead>
                                    <tr>
                                        <th scope="col">Tên kết nối</th>
                                        <th scope="col">Loại</th>
                                        <th scope="col">Host</th>
                                        <th scope="col" class="cell-right">Cổng</th>
                                        <th scope="col">Trạng thái</th>
                                        <th scope="col">Lần kiểm tra</th>
                                        <th scope="col">Hành động</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="c in filteredConnections" :key="c.id" class="item-row" :class="{'row--error': c.status === 'ERROR'}">
                                        <td><strong>{{ c.ten }}</strong></td>
                                        <td class="cell-mono">{{ c.loai }}</td>
                                        <td>{{ c.host }}</td>
                                        <td class="cell-right num">{{ c.port }}</td>
                                        <td><span class="badge" :class="c.status === 'ACTIVE' ? 'badge--ok' : c.status === 'ERROR' ? 'badge--error' : 'badge--outline'">{{ c.status === 'ACTIVE' ? 'Hoạt động' : c.status === 'ERROR' ? 'Lỗi' : 'Không hoạt động' }}</span></td>
                                        <td class="cell-mono">{{ c.lanKiemTra }}</td>
                                        <td>
                                            <button class="btn btn--sm" @click="testConnection(c.id)">Kiểm tra</button>
                                        </td>
                                    </tr>
                                    <tr v-if="filteredConnections.length === 0"><td colspan="7" class="empty-state">{{ t('DAT101_18') }}</td></tr>
                                </tbody>
                            </table>
                        </div>
                        <div v-if="errorCount > 0" class="publish-disabled-notice">
                            {{ errorCount }} kết nối lỗi → cần cấu hình lại trước khi nạp dữ liệu
                        </div>
                    </div>
                </div>
            </div>

            <!-- States -->
            <div v-if="state === 'LOADING' || state === 'TESTING_ALL' || state === 'ADDING'" class="state-loading">
                <div class="skeleton-line skeleton-title"></div>
                <div class="skeleton-line skeleton-short"></div>
                <div class="skeleton-line"></div>
            </div>
            <div v-if="state === 'ERROR'" class="state-error">
                <p>{{ t('DAT101_19') }}</p>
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
 * DAT-101 — Source Connection
 * Main entry. Kết nối dữ liệu nguồn.
 */
const i18n = {
    vi: {
        'DAT101_1': 'Kết nối nguồn dữ liệu',
        'DAT101_2': 'API',
        'DAT101_3': 'SFTP',
        'DAT101_4': 'Cơ sở dữ liệu',
        'DAT101_5': 'File',
        'DAT101_6': 'Tất cả',
        'DAT101_7': 'Hoạt động',
        'DAT101_8': 'Không hoạt động',
        'DAT101_9': 'Lỗi',
        'DAT101_10': 'Tổng kết nối',
        'DAT101_11': 'Đang hoạt động',
        'DAT101_12': 'Kết nối lỗi',
        'DAT101_13': 'Danh sách kết nối',
        'DAT101_14': 'Tên kết nối',
        'DAT101_15': 'Thêm kết nối',
        'DAT101_16': 'Kiểm tra tất cả',
        'DAT101_17': 'Làm mới kết nối',
        'DAT101_18': 'Không có kết nối nào.',
        'DAT101_19': 'Đã xảy ra lỗi',
    },
    en: {
        'DAT101_1': 'Source Connections',
        'DAT101_2': 'API',
        'DAT101_3': 'SFTP',
        'DAT101_4': 'Database',
        'DAT101_5': 'File',
        'DAT101_6': 'All',
        'DAT101_7': 'Active',
        'DAT101_8': 'Inactive',
        'DAT101_9': 'Error',
        'DAT101_10': 'Total Connections',
        'DAT101_11': 'Active Connections',
        'DAT101_12': 'Error Connections',
        'DAT101_13': 'Connection List',
        'DAT101_14': 'Connection Name',
        'DAT101_15': 'Add Connection',
        'DAT101_16': 'Test All',
        'DAT101_17': 'Refresh Connections',
        'DAT101_18': 'No connections.',
        'DAT101_19': 'Error occurred',
    }
}

function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

interface ConnectionDTO {
    id: string
    ten: string
    loai: 'api' | 'sftp' | 'database' | 'file'
    host: string
    port: number
    status: 'ACTIVE' | 'INACTIVE' | 'ERROR'
    lanKiemTra: string
}

import {currentLang} from '@/composables/useLanguage'

type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'TESTING_ALL' | 'ADDING' | 'ERROR'

const state = ref<ScreenState>('INITIAL')
const connType = ref<'api' | 'sftp' | 'database' | 'file' | 'all'>('all')
const connStatus = ref<'all' | 'active' | 'inactive' | 'error'>('all')

const connections = ref<ConnectionDTO[]>([
    {id: 'c1', ten: 'ERP Việt Nam', loai: 'api', host: 'erp.vn.com', port: 443, status: 'ACTIVE', lanKiemTra: '30/05/2026'},
    {id: 'c2', ten: 'Ngân hàng VCB', loai: 'sftp', host: 'sftp.vcb.vn', port: 22, status: 'ACTIVE', lanKiemTra: '29/05/2026'},
    {id: 'c3', ten: 'AR/AP Hub', loai: 'database', host: 'db.arap.local', port: 5432, status: 'ERROR', lanKiemTra: '28/05/2026'},
    {id: 'c4', ten: 'Driver File', loai: 'file', host: 'fileshare/drivers', port: 0, status: 'INACTIVE', lanKiemTra: '27/05/2026'},
])
const connSummary = ref('Có kết nối dữ liệu')
const toastList = ref<Array<{id: number; message: string; isError: boolean}>>([])

let toastCounter = 0
function showToast(message: string, isError = false) {
    const id = ++toastCounter
    toastList.value.push({id, message, isError})
    setTimeout(() => { toastList.value = toastList.value.filter(t => t.id !== id) }, 4000)
}

const activeCount = computed(() => connections.value.filter(c => c.status === 'ACTIVE').length)
const errorCount = computed(() => connections.value.filter(c => c.status === 'ERROR').length)
const filteredConnections = computed(() => {
    let result = connections.value
    if (connType.value !== 'all') result = result.filter(c => c.loai === connType.value)
    if (connStatus.value === 'active') result = result.filter(c => c.status === 'ACTIVE')
    if (connStatus.value === 'inactive') result = result.filter(c => c.status === 'INACTIVE')
    if (connStatus.value === 'error') result = result.filter(c => c.status === 'ERROR')
    return result
})
const certClass = computed(() => errorCount.value === 0 ? 'cert--certified' : 'cert--draft')

async function loadData() {
    state.value = 'LOADING'
    try {
        await new Promise(r => setTimeout(r, 400))
        state.value = 'LOADED'
    } catch {
        state.value = 'ERROR'
        showToast('Không tải được kết nối', true)
    }
}

function addConnection() {
    state.value = 'ADDING'
    showToast('Mở form thêm kết nối')
}

function testAll() {
    state.value = 'TESTING_ALL'
    setTimeout(() => {
        connections.value = connections.value.map(c => ({...c, status: 'ACTIVE', lanKiemTra: '30/05/2026'}))
        state.value = 'LOADED'
        showToast('Đã kiểm tra tất cả kết nối')
    }, 600)
}

function refreshConnections() {
    showToast('Đã làm mới kết nối')
}

function testConnection(id: string) {
    showToast(`Đang kiểm tra kết nối ${id}...`)
}

void onMounted
void ScreenTemplate
void currentLang
</script>

<style scoped src="./dat101.style.css"></style>