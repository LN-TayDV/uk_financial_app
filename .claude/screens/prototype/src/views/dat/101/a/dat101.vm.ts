import {currentLang} from '@/composables/useLanguage'
import {computed, ref} from 'vue'

/**
 * DAT-101 — Source Connection
 * Main entry. Kết nối dữ liệu nguồn.
 *
 * Traceability:
 * - DTOs: ConnectionDTO
 * - States: INITIAL, LOADING, LOADED, TESTING_ALL, ADDING, ERROR
 * - I18N: DAT101_1..19 (vi/en parity)
 */

export const i18n = {
    vi: {
        'DAT101A_1': 'Kết nối nguồn dữ liệu',
        'DAT101A_10': 'Không có kết nối nào.',
        'DAT101A_11': 'Đã xảy ra lỗi',
        'DAT101A_12': 'API',
        'DAT101A_13': 'SFTP',
        'DAT101A_14': 'Cơ sở dữ liệu',
        'DAT101A_15': 'File',
        'DAT101A_16': 'Tất cả',
        'DAT101A_17': 'Hoạt động',
        'DAT101A_18': 'Không hoạt động',
        'DAT101A_19': 'Lỗi',
        'DAT101A_2': 'Tổng kết nối',
        'DAT101A_3': 'Đang hoạt động',
        'DAT101A_4': 'Kết nối lỗi',
        'DAT101A_5': 'Danh sách kết nối',
        'DAT101A_6': 'Tên kết nối',
        'DAT101A_7': 'Thêm kết nối',
        'DAT101A_8': 'Kiểm tra tất cả',
        'DAT101A_9': 'Làm mới kết nối'
    },
    en: {
        'DAT101A_1': 'Source Connections',
        'DAT101A_10': 'No connections.',
        'DAT101A_11': 'Error occurred',
        'DAT101A_12': 'API',
        'DAT101A_13': 'SFTP',
        'DAT101A_14': 'Database',
        'DAT101A_15': 'File',
        'DAT101A_16': 'All',
        'DAT101A_17': 'Active',
        'DAT101A_18': 'Inactive',
        'DAT101A_19': 'Error',
        'DAT101A_2': 'Total Connections',
        'DAT101A_3': 'Active Connections',
        'DAT101A_4': 'Error Connections',
        'DAT101A_5': 'Connection List',
        'DAT101A_6': 'Connection Name',
        'DAT101A_7': 'Add Connection',
        'DAT101A_8': 'Test All',
        'DAT101A_9': 'Refresh Connections'
    }
}

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export interface ConnectionDTO {
    id: string
    ten: string
    loai: 'api' | 'sftp' | 'database' | 'file'
    host: string
    port: number
    status: 'ACTIVE' | 'INACTIVE' | 'ERROR'
    lanKiemTra: string
}

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'TESTING_ALL' | 'ADDING' | 'ERROR'

export const state = ref<ScreenState>('INITIAL')
export const connType = ref<'api' | 'sftp' | 'database' | 'file' | 'all'>('all')
export const connStatus = ref<'all' | 'active' | 'inactive' | 'error'>('all')

export const connections = ref<ConnectionDTO[]>([
    {id: 'c1', ten: 'ERP Việt Nam', loai: 'api', host: 'erp.vn.com', port: 443, status: 'ACTIVE', lanKiemTra: '30/05/2026'},
    {id: 'c2', ten: 'Ngân hàng VCB', loai: 'sftp', host: 'sftp.vcb.vn', port: 22, status: 'ACTIVE', lanKiemTra: '29/05/2026'},
    {id: 'c3', ten: 'AR/AP Hub', loai: 'database', host: 'db.arap.local', port: 5432, status: 'ERROR', lanKiemTra: '28/05/2026'},
    {id: 'c4', ten: 'Driver File', loai: 'file', host: 'fileshare/drivers', port: 0, status: 'INACTIVE', lanKiemTra: '27/05/2026'},
])
export const connSummary = ref('Có kết nối dữ liệu')
export const toastList = ref<Array<{id: number; message: string; isError: boolean}>>([])

let toastCounter = 0
export function showToast(message: string, isError = false) {
    const id = ++toastCounter
    toastList.value.push({id, message, isError})
    setTimeout(() => { toastList.value = toastList.value.filter(t => t.id !== id) }, 4000)
}

export const activeCount = computed(() => connections.value.filter(c => c.status === 'ACTIVE').length)
export const errorCount = computed(() => connections.value.filter(c => c.status === 'ERROR').length)
export const filteredConnections = computed(() => {
    let result = connections.value
    if (connType.value !== 'all') result = result.filter(c => c.loai === connType.value)
    if (connStatus.value === 'active') result = result.filter(c => c.status === 'ACTIVE')
    if (connStatus.value === 'inactive') result = result.filter(c => c.status === 'INACTIVE')
    if (connStatus.value === 'error') result = result.filter(c => c.status === 'ERROR')
    return result
})
export const certClass = computed(() => errorCount.value === 0 ? 'cert--certified' : 'cert--draft')

export async function loadData() {
    state.value = 'LOADING'
    try {
        await new Promise(r => setTimeout(r, 400))
        state.value = 'LOADED'
    } catch {
        state.value = 'ERROR'
        showToast('Không tải được kết nối', true)
    }
}

export function addConnection() {
    state.value = 'ADDING'
    showToast('Mở form thêm kết nối')
}

export function testAll() {
    state.value = 'TESTING_ALL'
    setTimeout(() => {
        connections.value = connections.value.map(c => ({...c, status: 'ACTIVE', lanKiemTra: '30/05/2026'}))
        state.value = 'LOADED'
        showToast('Đã kiểm tra tất cả kết nối')
    }, 600)
}

export function refreshConnections() {
    showToast('Đã làm mới kết nối')
}

export function testConnection(id: string) {
    showToast(`Đang kiểm tra kết nối ${id}...`)
}