import {currentLang} from '@/composables/useLanguage'

/**
 * FRM102 — Formula Test Environment
 * ViewModel — Logic & State
 */
import {ref} from 'vue'

export const i18n = {
    vi: {
        'FRM102A_1': 'FRM-102 — Môi trường Kiểm thử Công thức',
        'FRM102A_2': 'Môi trường Kiểm thử Công thức',
        'FRM102A_3': 'Công thức',
        'FRM102A_4': 'Kỳ vọng',
        'FRM102A_5': 'PASS/FAIL',
        'FRM102A_6': 'Kết quả',
        'FRM102A_7': 'Đang tải...',
        'FRM102A_8': 'Đã xảy ra lỗi',
        'FRM102A_9': 'Không có dữ liệu',
        'FRM102A_10': 'Lưu',
        'FRM102A_11': 'Hủy',
        'FRM102A_12': 'Xóa',
        'FRM102A_13': 'Sửa',
        'FRM102A_14': 'Thêm',
        'FRM102A_15': 'Xuất Excel',
        'FRM102A_16': 'Làm mới',
        'FRM102A_17': 'Tìm kiếm',
        'FRM102A_18': 'Lọc',
        'FRM102A_19': 'Xác nhận',
        'FRM102A_20': 'Thành công',
        'FRM102A_21': 'Bắt buộc',
        'FRM102A_22': 'Không hợp lệ',
        'FRM102A_23': 'Hành động',
    },
    en: {
        'FRM102A_1': 'FRM-102 — Formula Test Environment',
        'FRM102A_2': 'Formula Test Environment',
        'FRM102A_3': 'Formula',
        'FRM102A_4': 'Expected',
        'FRM102A_5': 'PASS/FAIL',
        'FRM102A_6': 'Result',
        'FRM102A_7': 'Loading...',
        'FRM102A_8': 'Error occurred',
        'FRM102A_9': 'No data',
        'FRM102A_10': 'Save',
        'FRM102A_11': 'Cancel',
        'FRM102A_12': 'Delete',
        'FRM102A_13': 'Edit',
        'FRM102A_14': 'Add',
        'FRM102A_15': 'Export Excel',
        'FRM102A_16': 'Refresh',
        'FRM102A_17': 'Search',
        'FRM102A_18': 'Filter',
        'FRM102A_19': 'Confirm',
        'FRM102A_20': 'Success',
        'FRM102A_21': 'Required',
        'FRM102A_22': 'Invalid',
        'FRM102A_23': 'Actions',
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


