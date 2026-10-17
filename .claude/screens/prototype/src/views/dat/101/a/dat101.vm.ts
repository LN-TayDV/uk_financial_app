import {currentLang} from '@/composables/useLanguage'

/**
 * DAT101 — Source Connection & Schedule Config
 * ViewModel — Logic & State
 */
import {ref} from 'vue'

export const i18n = {
    vi: {
        'DAT101_1': 'DAT-101 — Kết nối nguồn & lịch nạp',
        'DAT101_2': 'Kết nối nguồn & Lịch nạp',
        'DAT101_3': 'Kênh nạp',
        'DAT101_4': 'Hệ thống nguồn',
        'DAT101_5': 'Cấu hình kết nối',
        'DAT101_6': 'Đang tải...',
        'DAT101_7': 'Đã xảy ra lỗi',
        'DAT101_8': 'Không có dữ liệu',
        'DAT101_9': 'Lưu',
        'DAT101_10': 'Hủy',
        'DAT101_11': 'Xóa',
        'DAT101_12': 'Sửa',
        'DAT101_13': 'Thêm',
        'DAT101_14': 'Xuất Excel',
        'DAT101_15': 'Làm mới',
        'DAT101_16': 'Tìm kiếm',
        'DAT101_17': 'Lọc',
        'DAT101_18': 'Xác nhận',
        'DAT101_19': 'Thành công',
        'DAT101_20': 'Bắt buộc',
        'DAT101_21': 'Không hợp lệ',
        'DAT101_22': 'Kết nối',
        'DAT101_23': 'Ngắt kết nối',
        'DAT101_24': 'Test',
        'DAT101_25': 'Trạng thái',
        'DAT101_26': 'Lần đồng bộ cuối',
        'DAT101_27': 'Hành động',
    },
    en: {
        'DAT101_1': 'DAT-101 — Source Connection & Load Schedule',
        'DAT101_2': 'Source Connection & Load Schedule',
        'DAT101_3': 'Load Channel',
        'DAT101_4': 'Source System',
        'DAT101_5': 'Connection Config',
        'DAT101_6': 'Loading...',
        'DAT101_7': 'Error occurred',
        'DAT101_8': 'No data',
        'DAT101_9': 'Save',
        'DAT101_10': 'Cancel',
        'DAT101_11': 'Delete',
        'DAT101_12': 'Edit',
        'DAT101_13': 'Add',
        'DAT101_14': 'Export Excel',
        'DAT101_15': 'Refresh',
        'DAT101_16': 'Search',
        'DAT101_17': 'Filter',
        'DAT101_18': 'Confirm',
        'DAT101_19': 'Success',
        'DAT101_20': 'Required',
        'DAT101_21': 'Invalid',
        'DAT101_22': 'Connect',
        'DAT101_23': 'Disconnect',
        'DAT101_24': 'Test',
        'DAT101_25': 'Status',
        'DAT101_26': 'Last Sync',
        'DAT101_27': 'Actions',
    }
}


export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export interface SourceConnection {
    id: string
    channel: string
    sourceSystem: string
    config: Record<string, string>
    status: 'connected' | 'disconnected' | 'error'
    lastSync: string | null
}

export const connections = ref<SourceConnection[]>([
    {
        id: '1',
        channel: 'Bank Feed',
        sourceSystem: 'Vietcombank API',
        config: {apiKey: '***', endpoint: 'https://api.vcb.com'},
        status: 'connected',
        lastSync: '2026-09-19 10:30'
    },
    {
        id: '2',
        channel: 'Bank Feed',
        sourceSystem: 'VietinBank API',
        config: {apiKey: '***', endpoint: 'https://api.vtb.com'},
        status: 'connected',
        lastSync: '2026-09-19 10:25'
    },
    {
        id: '3',
        channel: 'Broker API',
        sourceSystem: 'SSI Broker',
        config: {brokerId: 'SSI', apiKey: '***'},
        status: 'connected',
        lastSync: '2026-09-19 09:00'
    },
    {
        id: '4',
        channel: 'Excel Import',
        sourceSystem: 'Shared Folder',
        config: {path: '\\\\server\\excel\\bctc'},
        status: 'disconnected',
        lastSync: '2026-09-15 16:00'
    }
])

export const loading = ref(false)
export const selectedConnection = ref<SourceConnection | null>(null)

export async function loadData() {
    loading.value = true
    await new Promise(r => setTimeout(r, 300))
    loading.value = false
}

export function addConnection() {
    console.log('[Mock] Add connection')
}

export function editConnection(conn: SourceConnection) {
    selectedConnection.value = conn
    console.log('[Mock] Edit connection:', conn.id)
}

export function deleteConnection(conn: SourceConnection) {
    console.log('[Mock] Delete connection:', conn.id)
}

export function testConnection(conn: SourceConnection) {
    console.log('[Mock] Test connection:', conn.id)
}

export function toggleConnection(conn: SourceConnection) {
    conn.status = conn.status === 'connected' ? 'disconnected' : 'connected'
}


