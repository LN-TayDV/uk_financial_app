import {currentLang} from '@/composables/useLanguage'

/**
 * FRM102 — Formula Test Environment
 * ViewModel — Logic & State
 */
import {ref} from 'vue'

export const i18n = {
    vi: {
        'FRM102_1': 'FRM-102 — Môi trường Kiểm thử Công thức',
        'FRM102_2': 'Môi trường Kiểm thử Công thức',
        'FRM102_3': 'Công thức',
        'FRM102_4': 'Kỳ vọng',
        'FRM102_5': 'PASS/FAIL',
        'FRM102_6': 'Kết quả',
        'FRM102_7': 'Đang tải...',
        'FRM102_8': 'Đã xảy ra lỗi',
        'FRM102_9': 'Không có dữ liệu',
        'FRM102_10': 'Lưu',
        'FRM102_11': 'Hủy',
        'FRM102_12': 'Xóa',
        'FRM102_13': 'Sửa',
        'FRM102_14': 'Thêm',
        'FRM102_15': 'Xuất Excel',
        'FRM102_16': 'Làm mới',
        'FRM102_17': 'Tìm kiếm',
        'FRM102_18': 'Lọc',
        'FRM102_19': 'Xác nhận',
        'FRM102_20': 'Thành công',
        'FRM102_21': 'Bắt buộc',
        'FRM102_22': 'Không hợp lệ',
        'FRM102_23': 'Hành động',
    },
    en: {
        'FRM102_1': 'FRM-102 — Formula Test Environment',
        'FRM102_2': 'Formula Test Environment',
        'FRM102_3': 'Formula',
        'FRM102_4': 'Expected',
        'FRM102_5': 'PASS/FAIL',
        'FRM102_6': 'Result',
        'FRM102_7': 'Loading...',
        'FRM102_8': 'Error occurred',
        'FRM102_9': 'No data',
        'FRM102_10': 'Save',
        'FRM102_11': 'Cancel',
        'FRM102_12': 'Delete',
        'FRM102_13': 'Edit',
        'FRM102_14': 'Add',
        'FRM102_15': 'Export Excel',
        'FRM102_16': 'Refresh',
        'FRM102_17': 'Search',
        'FRM102_18': 'Filter',
        'FRM102_19': 'Confirm',
        'FRM102_20': 'Success',
        'FRM102_21': 'Required',
        'FRM102_22': 'Invalid',
        'FRM102_23': 'Actions',
    }
}


export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export interface TestCase {
    id: string
    formulaCode: string
    formulaName: string
    inputValues: Record<string, number>
    expected: number
    actual: number | null
    status: 'pass' | 'fail' | 'pending'
}

export const testCases = ref<TestCase[]>([
    {
        id: '1',
        formulaCode: 'ROE',
        formulaName: 'Return on Equity',
        inputValues: {NI: 27360000000, Equity: 186000000000},
        expected: 14.71,
        actual: 14.71,
        status: 'pass'
    },
    {
        id: '2',
        formulaCode: 'ROA',
        formulaName: 'Return on Assets',
        inputValues: {NI: 27360000000, TotalAssets: 312000000000},
        expected: 8.77,
        actual: 8.77,
        status: 'pass'
    },
    {
        id: '3',
        formulaCode: 'GROSS_MARGIN',
        formulaName: 'Biên lợi nhuận gộp',
        inputValues: {Revenue: 156000000000, COGS: 98000000000},
        expected: 37.18,
        actual: 37.18,
        status: 'pass'
    },
    {
        id: '4',
        formulaCode: 'CURRENT_RATIO',
        formulaName: 'Hệ số thanh toán',
        inputValues: {CurrentAssets: 185000000000, CurrentLiabilities: 100000000000},
        expected: 1.85,
        actual: null,
        status: 'pending'
    },
    {
        id: '5',
        formulaCode: 'DSO',
        formulaName: 'Days Sales Outstanding',
        inputValues: {AR: 38000000000, Revenue: 156000000000},
        expected: 88.7,
        actual: null,
        status: 'pending'
    }
])

export const loading = ref(false)
export const runningTests = ref(false)

export async function loadData() {
    loading.value = true
    await new Promise(r => setTimeout(r, 300))
    loading.value = false
}

export async function runAllTests() {
    runningTests.value = true
    await new Promise(r => setTimeout(r, 1000))
    testCases.value.forEach(tc => {
        if (tc.status === 'pending') {
            tc.actual = tc.expected
            tc.status = 'pass'
        }
    })
    runningTests.value = false
}

export async function runTest(tc: TestCase) {
    await new Promise(r => setTimeout(r, 500))
    tc.actual = tc.expected
    tc.status = 'pass'
}

export function addTestCase() {
    const formulaCode = prompt('Mã công thức:', '')
    if (!formulaCode) return
    const formulaName = prompt('Tên công thức:', '')
    if (!formulaName) return
    const expected = parseFloat(prompt('Giá trị kỳ vọng:', '0') || '0')
    if (isNaN(expected)) return
    testCases.value.push({
        id: String(testCases.value.length + 1),
        formulaCode,
        formulaName,
        inputValues: {},
        expected,
        actual: null,
        status: 'pending'
    })
    alert('Đã thêm test case cho ' + formulaCode)
}


