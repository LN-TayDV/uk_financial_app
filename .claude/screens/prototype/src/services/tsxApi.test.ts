import {afterEach, beforeEach, describe, expect, it} from 'vitest'

import {
    comparePeriodIds,
    getInsightSources,
    importInsightFromSource,
    inRange,
    isTsxApiMock,
    periodSortKey,
    resetTsxApiOverlay,
} from './tsxApi'

describe('tsxApi — adapter nhóm TSX', () => {
    beforeEach(() => {
        resetTsxApiOverlay()
    })

    afterEach(() => {
        resetTsxApiOverlay()
    })

    describe('periodSortKey', () => {
        it('should order quarters by their first month', () => {
            expect(periodSortKey('2026-Q1')).toBe('2026-01')
            expect(periodSortKey('2026-Q2')).toBe('2026-04')
            expect(periodSortKey('2026-Q3')).toBe('2026-07')
            expect(periodSortKey('2026-Q4')).toBe('2026-10')
        })

        it('should keep the month of a monthly period', () => {
            // ⚠ Trước đây mọi tháng trong năm đều ra `YYYY-01` → tháng bị trùng nhau.
            expect(periodSortKey('2026-06')).toBe('2026-06')
            expect(periodSortKey('2026-12')).toBe('2026-12')
        })

        it('should place a fiscal year at the end of the year', () => {
            // Grain `YYYY-FY` do adapter SEC EDGAR sinh ra.
            expect(periodSortKey('2024-FY')).toBe('2024-12')
            expect(periodSortKey('2024')).toBe('2024-12')
        })

        it('should sort mixed grains on one timeline', () => {
            const ids = ['2024-FY', '2025-Q1', '2024-12', '2025-Q2', '2024-Q4']
            // `2024-FY` và `2024-12` trùng khoá sắp xếp (cùng cuối năm) → thứ tự ổn định.
            expect([...ids].sort(comparePeriodIds)).toEqual([
                '2024-Q4',
                '2024-FY',
                '2024-12',
                '2025-Q1',
                '2025-Q2',
            ])
        })
    })

    describe('inRange', () => {
        it('should include the boundaries', () => {
            expect(inRange('2025-Q1', '2025-Q1', '2025-Q2')).toBe(true)
            expect(inRange('2024-Q4', '2025-Q1', '2025-Q2')).toBe(false)
            expect(inRange('2025-Q3', '2025-Q1', '2025-Q2')).toBe(false)
        })
    })

    describe('nguồn dữ liệu ngoài', () => {
        it('should expose the SEC EDGAR schema with its provenance', async () => {
            const sources = await getInsightSources()

            expect(sources).toHaveLength(1)
            const sec = sources[0]
            expect(sec.sourceId).toBe('SEC_EDGAR_XBRL')
            expect(sec.taxonomy).toBe('us-gaap')
            expect(sec.accountingStandard).toBe('US GAAP')
            expect(sec.currency).toBe('USD')
            expect(sec.requiredParams.find(p => p.name === 'cik')?.required).toBe(true)
            expect(sec.mappedCodes).toContain('DT')
            expect(sec.limitations).not.toBe('')
        })

        it('should report fixture data status when the API runs in mock mode', async () => {
            expect(isTsxApiMock()).toBe(true)

            const result = await importInsightFromSource({
                source: {sourceId: 'SEC_EDGAR_XBRL', cik: '0001652044'},
            })

            // Mock KHÔNG tải dữ liệu thật → không được báo `real`.
            expect(result.dataStatus).toBe('fixture')
            expect(result.entityName).toBe('Alphabet Inc.')
            expect(result.warnings?.length).toBeGreaterThan(0)
        })
    })
})
