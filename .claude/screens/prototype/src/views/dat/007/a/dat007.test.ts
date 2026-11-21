import {describe, it, expect, beforeEach, vi} from 'vitest'
import {
    i18n, t, state, activeView,
    metricFilter, entityFilter, periodFilter,
    sourceRegistry, ingestedDatasets, ingestionLog, qualityRules,
    coveragePoints, metricOptions, entityOptions, periodOptions,
    observations, visibleObservations, observationCount, totalObservations,
    failedQualityCount, registryStatus, certClass,
    seriesByPeriod, selectedDatasetRecords,
    classificationLabel, classificationClass, layerClass,
    loadExplorer, resetFilters, openObservations, showToast, toastList,
} from './dat007.vm'

function resetState() {
    state.value = 'INITIAL'
    activeView.value = 'matrix'
    metricFilter.value = ''
    entityFilter.value = ''
    periodFilter.value = ''
    toastList.value = []
}

describe('DAT007 vm — Historical Data Explorer', () => {
    beforeEach(() => {
        resetState()
        vi.useRealTimers()
    })

    describe('i18n', () => {
        it('vi/en key parity', () => {
            expect(Object.keys(i18n.vi).sort()).toEqual(Object.keys(i18n.en).sort())
        })
        it('t returns Vietnamese by default', () => {
            expect(t('DAT007_1')).toBe('Truy vấn dữ liệu lịch sử (Historical Data Explorer)')
            expect(t('DAT007_30')).toBe('Ma trận')
        })
    })

    describe('registry (real data)', () => {
        it('source registry carries provenance workbook/sheet/cell', () => {
            expect(sourceRegistry.value.length).toBeGreaterThan(0)
            const s = sourceRegistry.value[0]
            expect(s.classification).toBe('QUAN_SAT')
            expect(s.provenance[0].workbook).toBeTruthy()
            expect(s.provenance[0].sheet).toBeTruthy()
            expect(s.provenance[0].cell).toBeTruthy()
        })
        it('ingested datasets are queryable and real', () => {
            const erp = ingestedDatasets.value.find(d => d.datasetId === 'damodaran_country_erp')
            expect(erp).toBeDefined()
            expect(erp!.recordCount).toBe(192)
            expect(erp!.status).toBe('QUERYABLE')
        })
        it('metric filter options come from real metrics (43)', () => {
            expect(metricOptions.value.length).toBe(43)
        })
        it('period options come from real observations', () => {
            expect(periodOptions.value.length).toBeGreaterThan(0)
        })
        it('entity options are distinct real scopes', () => {
            expect(entityOptions.value.length).toBeGreaterThan(0)
        })
    })

    describe('observations (matrix + filter)', () => {
        it('all observations loaded when no filter (250)', () => {
            expect(totalObservations.value).toBe(250)
            expect(observationCount.value).toBe(250)
        })
        it('matrix view caps to 50 rows', () => {
            expect(visibleObservations.value.length).toBeLessThanOrEqual(50)
        })
        it('metric filter narrows observations', () => {
            metricFilter.value = 'MTX-RISK-007'
            expect(observationCount.value).toBe(154)
        })
        it('filter is real (no invented rows)', () => {
            metricFilter.value = 'MTX-RISK-007'
            for (const o of observations.value) {
                expect(o.metricId).toBe('MTX-RISK-007')
                expect(o.provenanceChain.length).toBeGreaterThanOrEqual(3)
            }
        })
    })

    describe('ingestion history', () => {
        it('logs source, timestamp, rows, errors', () => {
            expect(ingestionLog.value.length).toBeGreaterThanOrEqual(2)
            const erp = ingestionLog.value.find(r => r.datasetId === 'damodaran_country_erp')
            expect(erp!.rowOut).toBe(192)
            expect(erp!.status).toBe('SUCCESS')
            expect(Array.isArray(erp!.errors)).toBe(true)
        })
    })

    describe('quality + coverage', () => {
        it('quality rules have severity and pass/fail', () => {
            const qr = qualityRules.value.find(q => q.ruleId === 'QR-003')
            expect(qr!.pass).toBe(false)
            expect(qr!.severity).toBe('WARNING')
        })
        it('coverage flags the industry-averages gap', () => {
            const gap = coveragePoints.value.find(c => c.datasetId === 'damodaran_industry_averages')
            expect(gap!.present).toBe(false)
        })
        it('failedQualityCount reflects failing rules', () => {
            expect(failedQualityCount.value).toBeGreaterThanOrEqual(1)
        })
    })

    describe('time-series view', () => {
        it('seriesByPeriod buckets real values by period', () => {
            metricFilter.value = 'MTX-RISK-007'
            const s = seriesByPeriod.value
            expect(s.length).toBeGreaterThan(0)
            for (const p of s) {
                expect(p.count).toBeGreaterThan(0)
                expect(Number.isFinite(p.value)).toBe(true)
            }
        })
    })

    describe('classification labels (closed set)', () => {
        it('maps each classification to a label + class', () => {
            expect(classificationLabel('QUAN_SAT')).toBe('QUAN_SAT')
            expect(classificationLabel('TINH_TOAN')).toBe('TINH_TOAN')
            expect(classificationLabel('MOCK')).toBe('MOCK')
            expect(classificationLabel('NHAP')).toBe('NHAP')
            expect(classificationClass('QUAN_SAT')).toBe('badge--ok')
            expect(classificationClass('MOCK')).toBe('badge--mock')
        })
        it('maps each layer to a class', () => {
            expect(layerClass('RAW')).toBe('layer--raw')
            expect(layerClass('REFERENCE')).toBe('layer--ref')
            expect(layerClass('CALCULATED')).toBe('layer--calc')
        })
    })

    describe('selected dataset records', () => {
        it('returns the 192 real ERP records', () => {
            expect(selectedDatasetRecords.value.length).toBe(192)
            expect(typeof selectedDatasetRecords.value[0].equity_risk_premium).toBe('number')
        })
    })

    describe('loadExplorer', () => {
        it('transitions LOADING → LOADED', async () => {
            vi.useFakeTimers()
            const p = loadExplorer()
            expect(state.value).toBe('LOADING')
            vi.advanceTimersByTime(350)
            await p
            expect(state.value).toBe('LOADED')
        })
    })

    describe('registryStatus / certClass', () => {
        it('registryStatus reports ingested/total', () => {
            expect(registryStatus.value).toMatch(/\d+\/\d+/)
        })
        it('certClass reflects failed quality rules', () => {
            expect(certClass.value).toBe('cert--draft') // QR-003 fails
        })
    })

    describe('resetFilters / openObservations', () => {
        it('resetFilters clears all filters', () => {
            metricFilter.value = 'MTX-RISK-007'
            entityFilter.value = 'Albania'
            periodFilter.value = '2026'
            resetFilters()
            expect(metricFilter.value).toBe('')
            expect(entityFilter.value).toBe('')
            expect(periodFilter.value).toBe('')
        })
        it('openObservations sets metric filter + time-series view', () => {
            toastList.value = []
            openObservations('MTX-RISK-008')
            expect(metricFilter.value).toBe('MTX-RISK-008')
            expect(activeView.value).toBe('time-series')
            expect(toastList.value.length).toBe(1)
        })
    })

    describe('toast', () => {
        it('auto-removes after 4000ms', () => {
            vi.useFakeTimers()
            showToast('hello')
            expect(toastList.value.length).toBe(1)
            vi.advanceTimersByTime(3999)
            expect(toastList.value.length).toBe(1)
            vi.advanceTimersByTime(1)
            expect(toastList.value.length).toBe(0)
        })
    })
})
