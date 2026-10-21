import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest'
import {nextTick} from 'vue'

import {
    availablePeriods,
    cellTitle,
    certLabel,
    certStatusByPeriod,
    dataStatusByPeriod,
    dataStatusLabel,
    dataStatusNotice,
    fmtValue,
    fromPeriod,
    getStateLabel,
    i18n,
    isEmpty,
    isError,
    isLoading,
    loadData,
    matrixRows,
    onRetry,
    openMetricDetailFor,
    orderedPeriodIds,
    overallDataStatus,
    packProvenance,
    periodSources,
    reasonLabel,
    screenState,
    sourceCatalogView,
    t,
    toPeriod,
    zoneLabel,
} from './tsx002.vm'
import {
    detailData,
    detailMetricCode,
    detailOpen,
    detailPeriodId,
} from '@/views/tsx/tsxMetricDetailState'
import {resetTsxApiOverlay} from '@/services/tsxApi'

vi.mock('@/composables/useLanguage', () => ({
    currentLang: {value: 'vi'},
}))

describe('TSX002A ViewModel — Ma trận chỉ tiêu × kỳ (T1/T2/T8)', () => {
    beforeEach(() => {
        vi.useFakeTimers()
        resetTsxApiOverlay()
        screenState.value = 'INITIAL'
        fromPeriod.value = ''
        toPeriod.value = ''
    })

    afterEach(() => {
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
                expect(key).toMatch(/^TSX002A_[A-Z0-9_]+$/)
                expect(key).not.toMatch(/^TSX002A_\d+$/)
            }
        })

        it('should keep vi/en parity 1-1', () => {
            expect(Object.keys(i18n.en).sort()).toEqual(Object.keys(i18n.vi).sort())
        })
    })

    describe('loadData', () => {
        it('should build the matrix rows and columns', async () => {
            await setupLoadedState()

            expect(screenState.value).toBe('LOADED')
            expect(isLoading.value).toBe(false)
            expect(matrixRows.value).toHaveLength(8)
            expect(matrixRows.value[0].cells).toHaveLength(orderedPeriodIds.value.length)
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

    describe('ma trận', () => {
        it('should mark missing packs instead of showing zero', async () => {
            await setupLoadedState()

            const roe = matrixRows.value.find(r => r.code === '#30')
            const idx = orderedPeriodIds.value.indexOf('2026-Q1')
            expect(roe?.cells[idx].value).toBeNull()
            expect(roe?.cells[idx].missing).toBe(true)
        })

        it('should normalise the heat level inside each row', async () => {
            await setupLoadedState()

            const roe = matrixRows.value.find(r => r.code === '#30')
            const valid = roe?.cells.filter(c => c.value !== null) ?? []
            const levels = valid.map(c => c.level)
            expect(levels).toContain(0)
            expect(levels).toContain(3)
        })

        it('should expose the certification status of every period', async () => {
            await setupLoadedState()

            expect(certStatusByPeriod.value.get('2024-Q4')).toBe('Đã chốt')
            expect(certStatusByPeriod.value.get('2025-Q4')).toBe('Nháp')
            expect(certLabel('Đã chốt')).toBe(i18n.vi.TSX002A_CERT_FINAL)
        })

        it('should report empty state when the range has no period', async () => {
            await setupLoadedState()
            fromPeriod.value = '2024-Q3'
            toPeriod.value = '2024-Q3'
            await nextTick()

            expect(isEmpty.value).toBe(true)
        })

        it('should list every available period', async () => {
            await setupLoadedState()

            expect(availablePeriods.value).toContain('2026-Q2')
            expect(availablePeriods.value).toContain('2024-Q4')
        })
    })

    describe('formatting', () => {
        it('should render the em dash for missing values', () => {
            expect(fmtValue(null, '%', 100)).toBe('—')
        })

        it('should apply the scale of fraction-based metrics', () => {
            expect(fmtValue(0.185, '%', 100)).toBe('18.50%')
        })

        it('should resolve a translated string', () => {
            expect(t('TSX002A_TITLE')).toBe(i18n.vi.TSX002A_TITLE)
            expect(getStateLabel.value).toBe('')
        })
    })

    describe('trạng thái chỉ tiêu (thiếu dữ liệu ≠ 0)', () => {
        it('should carry a status and a stable reason for every missing cell', async () => {
            await setupLoadedState()

            const roe = matrixRows.value.find(r => r.code === '#30')
            const idx = orderedPeriodIds.value.indexOf('2026-Q1')
            const cell = roe?.cells[idx]

            expect(cell?.value).toBeNull()
            expect(cell?.status).toBe('MISSING_INPUT')
            expect(cell?.reason).toBe('PACK_INCOMPLETE')
        })

        it('should translate the reason code instead of showing the raw code', async () => {
            await setupLoadedState()

            expect(reasonLabel('PACK_INCOMPLETE')).toBe(i18n.vi.TSX002A_REASON_PACK_INCOMPLETE)
            expect(reasonLabel('ZERO_DENOMINATOR')).toBe(i18n.vi.TSX002A_REASON_ZERO_DENOMINATOR)
            // Mã lạ → trả nguyên mã, không đoán.
            expect(reasonLabel('SOME_FUTURE_REASON')).toBe('SOME_FUTURE_REASON')
            expect(reasonLabel(null)).toBe('')
        })

        it('should explain the missing cell through its tooltip', async () => {
            await setupLoadedState()

            const roe = matrixRows.value.find(r => r.code === '#30')
            const idx = orderedPeriodIds.value.indexOf('2026-Q1')
            const cell = roe?.cells[idx]

            expect(cell).toBeDefined()
            expect(cellTitle('#30', cell!, '2026-Q1')).toBe(i18n.vi.TSX002A_REASON_PACK_INCOMPLETE)
        })

        it('should show the Altman zone as the tooltip of the Z-score row', async () => {
            await setupLoadedState()

            const z = matrixRows.value.find(r => r.code === '#257')
            const idx = orderedPeriodIds.value.indexOf('2026-Q2')
            const cell = z?.cells[idx]

            expect(cellTitle('#257', cell!, '2026-Q2')).toBe(i18n.vi.TSX002A_ZONE_SAFE)
            expect(zoneLabel('GREY')).toBe(i18n.vi.TSX002A_ZONE_GREY)
        })
    })

    describe('trạng thái dữ liệu', () => {
        it('should expose the data status of every visible period', async () => {
            await setupLoadedState()

            expect(dataStatusByPeriod.value.get('2026-Q2')).toBe('fixture')
            expect(dataStatusByPeriod.value.get('2026-Q1')).toBe('partial')
            expect(overallDataStatus.value).toBe('partial')
            expect(dataStatusLabel('real')).toBe(i18n.vi.TSX002A_DATA_REAL)
            expect(dataStatusNotice.value).toBe(i18n.vi.TSX002A_DATA_NOTICE_PARTIAL)
        })

        it('should list the source of every visible period', async () => {
            await setupLoadedState()

            const src = periodSources.value.find(s => s.periodId === '2026-Q2')
            expect(src?.sourceLabel).toBeTruthy()
            expect(src?.accountingStandard).toBe('TT99 (giả lập)')
            expect(src?.currency).toBe('VND')
        })
    })

    describe('provenance mô hình', () => {
        it('should publish the model, formula, source and limits of every pack', async () => {
            await setupLoadedState()

            const packs = packProvenance.value
            expect(packs.map(p => p.pack)).toEqual(['dupont', 'roic', 'zscore'])

            const zscore = packs.find(p => p.pack === 'zscore')
            expect(zscore?.modelId).toBe('ALTMAN_Z_DOUBLE_PRIME_1995')
            expect(zscore?.formula).toContain('3.25')
            expect(zscore?.source).toBeTruthy()
            expect(zscore?.scope).toBeTruthy()
            expect(zscore?.limitations).toBeTruthy()
        })

        it('should show the model label next to the row label', async () => {
            await setupLoadedState()

            const roicRow = matrixRows.value.find(r => r.code === '#234')
            expect(roicRow?.modelLabel).toContain('Damodaran')
        })
    })

    describe('danh mục nguồn ngoài', () => {
        it('should load the source catalog from the backend contract', async () => {
            await setupLoadedState()

            expect(sourceCatalogView.value).toHaveLength(1)
            const sec = sourceCatalogView.value[0]
            expect(sec.sourceId).toBe('SEC_EDGAR_XBRL')
            expect(sec.accountingStandard).toBe('US GAAP')
            expect(sec.currency).toBe('USD')
            expect(sec.limitations).toBeTruthy()
            expect(sec.requiredParams.length).toBeGreaterThan(0)
        })
    })

    describe('Metric Detail Workspace dùng chung', () => {
        it('should open the workspace with the metric and the period of the clicked cell', async () => {
            await setupLoadedState()

            const promise = openMetricDetailFor('#234', '2025-Q1')
            await vi.advanceTimersByTimeAsync(300)
            await promise
            await nextTick()

            expect(detailOpen.value).toBe(true)
            expect(detailData.value?.metric.code).toBe('#234')
            expect(detailData.value?.periodId).toBe('2025-Q1')
            expect(detailData.value?.dataStatus).toBeTruthy()
        })

        it('should reuse the shared state so every TSX screen shows the same figure', async () => {
            await setupLoadedState()

            const promise = openMetricDetailFor('#30', '2024-Q4')
            await vi.advanceTimersByTimeAsync(300)
            await promise
            await nextTick()

            expect(detailMetricCode.value).toBe('#30')
            expect(detailPeriodId.value).toBe('2024-Q4')
            // cùng một hợp đồng cho mọi màn — không tự tính lại ở màn
            expect(detailData.value?.value.value).not.toBeNull()
            expect(detailData.value?.comparisons.length).toBeGreaterThan(0)
        })
    })
})
