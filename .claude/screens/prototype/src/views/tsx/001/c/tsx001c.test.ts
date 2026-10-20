import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest'
import {nextTick} from 'vue'

import {
    HISTORY_STORAGE_KEY,
    availablePeriods,
    buildExportContent,
    canCreate,
    canDownload,
    errorFor,
    exportColumns,
    exportFormat,
    exportRows,
    fmtProgress,
    fromPeriod,
    history,
    i18n,
    isError,
    isJobDone,
    isJobFailed,
    isLoading,
    job,
    loadData,
    onCreateJob,
    onFieldChange,
    onRetry,
    refreshJob,
    screenState,
    selectedColumns,
    stopPolling,
    t,
    toPeriod,
    toggleColumn,
    validateForm,
} from './tsx001c.vm'
import {resetTsxApiOverlay} from '@/services/tsxApi'

vi.mock('@/composables/useLanguage', () => ({
    currentLang: {value: 'vi'},
}))

describe('TSX001C ViewModel — Xuất dữ liệu (T7)', () => {
    beforeEach(() => {
        vi.useFakeTimers()
        resetTsxApiOverlay()
        localStorage.clear()
        screenState.value = 'INITIAL'
        selectedColumns.value = ['roe', 'roic', 'spread']
        exportFormat.value = 'csv'
        fromPeriod.value = ''
        toPeriod.value = ''
        job.value = null
        history.value = []
        stopPolling()
    })

    afterEach(() => {
        stopPolling()
        vi.useRealTimers()
    })

    async function setupLoadedState() {
        const promise = loadData()
        await vi.advanceTimersByTimeAsync(300)
        await promise
        await nextTick()
    }

    describe('i18n', () => {
        it('should expose descriptive keys only', () => {
            for (const key of Object.keys(i18n.vi)) {
                expect(key).toMatch(/^TSX001C_[A-Z0-9_]+$/)
                expect(key).not.toMatch(/^TSX001C_\d+$/)
            }
        })

        it('should keep vi/en parity 1-1', () => {
            expect(Object.keys(i18n.en).sort()).toEqual(Object.keys(i18n.vi).sort())
        })
    })

    describe('loadData', () => {
        it('should load the export source rows', async () => {
            await setupLoadedState()

            expect(screenState.value).toBe('LOADED')
            expect(isLoading.value).toBe(false)
            expect(exportColumns.value.length).toBeGreaterThan(0)
            expect(exportRows.value.length).toBeGreaterThan(0)
            expect(availablePeriods.value).toContain('2026-Q1')
        })

        it('should set ERROR state when the API fails', async () => {
            vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('network down')))
            ;(globalThis as {__FINORA_TSX_API_MODE__?: string}).__FINORA_TSX_API_MODE__ = 'live'

            await loadData()
            await nextTick()

            expect(screenState.value).toBe('ERROR')
            expect(isError.value).toBe(true)

            ;(globalThis as {__FINORA_TSX_API_MODE__?: string}).__FINORA_TSX_API_MODE__ = 'mock'
            vi.unstubAllGlobals()
        })

        it('should recover on retry', async () => {
            await setupLoadedState()
            const promise = onRetry()
            await vi.advanceTimersByTimeAsync(300)
            await promise
            expect(screenState.value).toBe('LOADED')
        })
    })

    describe('validation', () => {
        it('should require at least one column', async () => {
            await setupLoadedState()
            selectedColumns.value = []

            const errors = validateForm()

            expect(errors.some(e => e.field === 'columns')).toBe(true)
        })

        it('should reject an inverted range', async () => {
            await setupLoadedState()
            fromPeriod.value = '2026-Q2'
            toPeriod.value = '2025-Q4'

            const errors = validateForm()

            expect(errors.some(e => e.field === 'range')).toBe(true)
        })

        it('should disable the create action when invalid', async () => {
            await setupLoadedState()
            selectedColumns.value = []

            expect(canCreate.value).toBe(false)
        })

        it('should surface the error for a field', async () => {
            await setupLoadedState()
            selectedColumns.value = []
            onFieldChange()

            expect(errorFor('columns')).toBeTruthy()
        })
    })

    describe('toggleColumn', () => {
        it('should add and remove a column', async () => {
            await setupLoadedState()

            toggleColumn('eva')
            expect(selectedColumns.value).toContain('eva')

            toggleColumn('eva')
            expect(selectedColumns.value).not.toContain('eva')
        })
    })

    describe('tạo job xuất', () => {
        it('should enqueue a job and expose its status', async () => {
            await setupLoadedState()

            const promise = onCreateJob()
            await vi.advanceTimersByTimeAsync(300)
            const created = await promise
            await nextTick()

            expect(created).toBe(true)
            expect(job.value?.jobType).toBe('tsx.export')
            expect(job.value?.status).toBe('DONE')
            expect(isJobDone.value).toBe(true)
        })

        it('should record the job in the local history', async () => {
            await setupLoadedState()

            const promise = onCreateJob()
            await vi.advanceTimersByTimeAsync(300)
            await promise
            await nextTick()

            expect(history.value).toHaveLength(1)
            expect(localStorage.getItem(HISTORY_STORAGE_KEY)).toContain('job-tsx-export-0001')
        })

        it('should not enqueue when the form is invalid', async () => {
            await setupLoadedState()
            selectedColumns.value = []

            const created = await onCreateJob()

            expect(created).toBe(false)
            expect(job.value).toBeNull()
        })
    })

    describe('theo dõi job', () => {
        it('should refresh the job state from the backend contract', async () => {
            await setupLoadedState()
            const promise = onCreateJob()
            await vi.advanceTimersByTimeAsync(300)
            await promise

            const refresh = refreshJob()
            await vi.advanceTimersByTimeAsync(300)
            await refresh

            expect(job.value?.progress).toBe(100)
        })
    })

    describe('tải xuống bản cục bộ', () => {
        it('should build a CSV content from the selected columns', async () => {
            await setupLoadedState()

            const content = buildExportContent()

            expect(content.split('\n')[0]).toContain('ROE')
            expect(content.split('\n').length).toBeGreaterThan(1)
        })

        it('should keep the download disabled until the job is DONE', async () => {
            await setupLoadedState()

            expect(canDownload.value).toBe(false)
            expect(isJobFailed.value).toBe(false)
        })
    })

    describe('formatting', () => {
        it('should render progress and the em dash', () => {
            expect(fmtProgress(42)).toBe('42%')
            expect(fmtProgress(null)).toBe('—')
        })

        it('should resolve a translated string', () => {
            expect(t('TSX001C_TITLE')).toBe(i18n.vi.TSX001C_TITLE)
        })
    })
})
