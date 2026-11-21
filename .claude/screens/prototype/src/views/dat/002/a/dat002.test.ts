import { describe, it, expect, beforeEach, vi } from 'vitest'
import {
    i18n, t, BCTCDTO, BCTCItemDTO, BCTCVersionDTO, BCTCImportResult, CompareDTO,
    state, statementTab, periodId, accountingStandard, certStatus,
    activeTab, showDelta, bctc, versions, importResult, toastList,
    items, errorCount, publishDisabled, certLabel,
    loadData, importFile, preview, compare, publishDraft, loadVersions, showToast
} from './dat002.vm'

function resetState() {
    state.value = 'INITIAL'
    statementTab.value = 'flat'
    periodId.value = '2026-Q2'
    accountingStandard.value = 'TT133'
    certStatus.value = 'DRAFT'
    activeTab.value = 'grid'
    showDelta.value = false
    bctc.value = null
    versions.value = []
    importResult.value = {success: false, rowCount: 0, errors: []}
    toastList.value = []
}

describe('DAT002 vm — BCTC', () => {
    beforeEach(() => {
        resetState()
        vi.useRealTimers()
    })

    describe('i18n', () => {
        it('vi/en key parity', () => {
            expect(Object.keys(i18n.vi).sort()).toEqual(Object.keys(i18n.en).sort())
        })
        it('t returns Vietnamese by default', () => {
            expect(t('DAT002_1')).toBe('Bộ BCTC')
            expect(t('DAT002_16')).toBe('Nhập file')
        })
    })

    describe('DTO types', () => {
        it('BCTCDTO shape', () => {
            const dto: BCTCDTO = {periodId: '2026-Q2', accountingStandard: 'TT133', items: [], version: 'v1', status: 'DRAFT', hash: 'abc'}
            expect(dto.accountingStandard).toBe('TT133')
        })
        it('BCTCItemDTO shape', () => {
            const dto: BCTCItemDTO = {maChiTieu: 'DT', nhanVN: 'Doanh thu', giaTri: 100, donVi: 'VND', packBatBuoc: [], nguonCotFile: 'col'}
            expect(dto.maChiTieu).toBe('DT')
        })
        it('BCTCVersionDTO shape', () => {
            const dto: BCTCVersionDTO = {version: 'v1', hash: 'abc', createdAt: '2026-06-30', createdBy: 'KTT'}
            expect(dto.version).toBe('v1')
        })
        it('BCTCImportResult shape', () => {
            const dto: BCTCImportResult = {success: true, rowCount: 5, errors: []}
            expect(dto.success).toBe(true)
        })
        it('CompareDTO shape', () => {
            const dto: CompareDTO = {periodId: '2026-Q2', prevPeriodId: '2026-Q1', items: []}
            expect(dto.prevPeriodId).toBe('2026-Q1')
        })
    })

    describe('Derived state', () => {
        it('computes items and errorCount', () => {
            bctc.value = {
                periodId: '2026-Q2', accountingStandard: 'TT133',
                items: [
                    {maChiTieu: 'A', nhanVN: 'A', giaTri: 1, donVi: 'VND', packBatBuoc: [], nguonCotFile: 'c'},
                    {maChiTieu: 'B', nhanVN: 'B', giaTri: null, donVi: 'VND', packBatBuoc: [], nguonCotFile: 'c', loiValidate: 'err'},
                ],
                version: 'v1', status: 'DRAFT', hash: 'abc',
            }
            expect(items.value.length).toBe(2)
            expect(errorCount.value).toBe(1)
        })
        it('publishDisabled when errors exist', () => {
            bctc.value = {
                periodId: '2026-Q2', accountingStandard: 'TT133',
                items: [{maChiTieu: 'A', nhanVN: 'A', giaTri: 1, donVi: 'VND', packBatBuoc: [], nguonCotFile: 'c', loiValidate: 'x'}],
                version: 'v1', status: 'DRAFT', hash: 'abc',
            }
            expect(publishDisabled.value).toBe(true)
        })
        it('publishDisabled when CERTIFIED', () => {
            bctc.value = {
                periodId: '2026-Q2', accountingStandard: 'TT133',
                items: [{maChiTieu: 'A', nhanVN: 'A', giaTri: 1, donVi: 'VND', packBatBuoc: [], nguonCotFile: 'c'}],
                version: 'v1', status: 'DRAFT', hash: 'abc',
            }
            certStatus.value = 'CERTIFIED'
            expect(publishDisabled.value).toBe(true)
        })
        it('publishDisabled false when clean DRAFT', () => {
            bctc.value = {
                periodId: '2026-Q2', accountingStandard: 'TT133',
                items: [{maChiTieu: 'A', nhanVN: 'A', giaTri: 1, donVi: 'VND', packBatBuoc: [], nguonCotFile: 'c'}],
                version: 'v1', status: 'DRAFT', hash: 'abc',
            }
            expect(publishDisabled.value).toBe(false)
        })
        it('certLabel returns Đã chốt / Nháp', () => {
            certStatus.value = 'CERTIFIED'
            expect(certLabel.value).toBe('Đã chốt')
            certStatus.value = 'DRAFT'
            expect(certLabel.value).toBe('Nháp')
        })
    })

    describe('loadData', () => {
        it('transitions LOADING → LOADED with items', async () => {
            vi.useFakeTimers()
            const p = loadData()
            expect(state.value).toBe('LOADING')
            vi.advanceTimersByTime(400)
            await p
            expect(state.value).toBe('LOADED')
            expect(bctc.value).not.toBeNull()
            expect(bctc.value!.items.length).toBe(4)
            expect(bctc.value!.items[3].loiValidate).toBeDefined()
        })
    })

    describe('importFile', () => {
        it('transitions IMPORTING → IMPORT_RESULT', async () => {
            vi.useFakeTimers()
            const p = importFile()
            expect(state.value).toBe('IMPORTING')
            vi.advanceTimersByTime(600)
            await p
            expect(state.value).toBe('IMPORT_RESULT')
            expect(importResult.value.success).toBe(true)
            expect(importResult.value.rowCount).toBe(4)
        })
    })

    describe('compare', () => {
        it('sets showDelta and transitions COMPARING → LOADED', async () => {
            vi.useFakeTimers()
            state.value = 'LOADED'
            showDelta.value = false
            const p = compare()
            expect(state.value).toBe('COMPARING')
            vi.advanceTimersByTime(400)
            await p
            expect(state.value).toBe('LOADED')
            expect(showDelta.value).toBe(true)
        })
    })

    describe('publishDraft', () => {
        it('is blocked when publishDisabled', () => {
            bctc.value = {
                periodId: '2026-Q2', accountingStandard: 'TT133',
                items: [{maChiTieu: 'A', nhanVN: 'A', giaTri: 1, donVi: 'VND', packBatBuoc: [], nguonCotFile: 'c', loiValidate: 'x'}],
                version: 'v1', status: 'DRAFT', hash: 'abc',
            }
            expect(publishDisabled.value).toBe(true)
            // publishDraft should early-return, no state change
            publishDraft()
            expect(state.value).toBe('INITIAL')
        })
        it('transitions PUBLISHING → LOADED and sets CERTIFIED', async () => {
            vi.useFakeTimers()
            state.value = 'LOADED'
            certStatus.value = 'DRAFT'
            bctc.value = {
                periodId: '2026-Q2', accountingStandard: 'TT133',
                items: [{maChiTieu: 'A', nhanVN: 'A', giaTri: 1, donVi: 'VND', packBatBuoc: [], nguonCotFile: 'c'}],
                version: 'v1', status: 'DRAFT', hash: 'abc',
            }
            const p = publishDraft()
            expect(state.value).toBe('PUBLISHING')
            vi.advanceTimersByTime(500)
            await p
            expect(state.value).toBe('LOADED')
            expect(certStatus.value).toBe('CERTIFIED')
        })
    })

    describe('loadVersions', () => {
        it('switches to history tab and loads versions', () => {
            vi.useFakeTimers()
            state.value = 'LOADED'
            activeTab.value = 'grid'
            loadVersions()
            expect(activeTab.value).toBe('history')
            expect(state.value).toBe('LOADING')
            vi.advanceTimersByTime(400)
            expect(state.value).toBe('LOADED')
            expect(versions.value.length).toBe(2)
        })
    })

    describe('preview', () => {
        it('shows preview toast', () => {
            toastList.value = []
            preview()
            expect(toastList.value[0].message).toBe('Xem trước dữ liệu import')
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