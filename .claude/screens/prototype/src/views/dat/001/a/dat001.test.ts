import { describe, it, expect, beforeEach, vi } from 'vitest'
import {
    i18n, t, ReadinessMatrixDTO, PackReadinessDTO, SourceReadinessDTO,
    ReadinessHistoryDTO, TodoItemDTO, PublishResult,
    state, periodId, accountingStandard, certStatus, activeTab,
    matrix, history, toastList,
    readyCount, totalPacks, overallReadyPct,
    certificationStatus, historyCoverage, missingPeriodCount,
    certifyDisabled, cellStatus, cellClass, badgeClass,
    loadData, refreshMatrix, loadHistory, publishDraft,
    certifyPeriod, deepLink, showToast
} from './dat001.vm'

function resetState() {
    state.value = 'INITIAL'
    periodId.value = '2026-Q2'
    accountingStandard.value = 'TT133'
    certStatus.value = 'DRAFT'
    activeTab.value = 'current'
    matrix.value = null
    history.value = []
    toastList.value = []
}

describe('DAT001 vm — Readiness Matrix', () => {
    beforeEach(() => {
        resetState()
        vi.useRealTimers()
    })

    describe('i18n', () => {
        it('vi/en key parity', () => {
            expect(Object.keys(i18n.vi).sort()).toEqual(Object.keys(i18n.en).sort())
        })
        it('t returns Vietnamese by default', () => {
            expect(t('DAT001_1')).toBe('Kỳ phân tích')
            expect(t('DAT001_9')).toBe('Làm mới ma trận')
        })
    })

    describe('DTO types', () => {
        it('ReadinessMatrixDTO shape', () => {
            const dto: ReadinessMatrixDTO = {
                periodId: '2026-Q2',
                packs: [],
                overallReadyPct: 0,
                certificationStatus: 'DRAFT',
                todoList: [],
            }
            expect(dto.periodId).toBe('2026-Q2')
        })
        it('PackReadinessDTO shape', () => {
            const dto: PackReadinessDTO = {
                packId: 'Dupont', label: 'Dupont', overallStatus: 'READY', sources: [],
            }
            expect(dto.packId).toBe('Dupont')
        })
        it('SourceReadinessDTO shape', () => {
            const dto: SourceReadinessDTO = {sourceId: 'BCTC', status: 'OK'}
            expect(dto.sourceId).toBe('BCTC')
        })
        it('ReadinessHistoryDTO shape', () => {
            const dto: ReadinessHistoryDTO = {periodId: '2026-Q1', bctc: true, arAp: true, nh: true, pctReady: 100}
            expect(dto.pctReady).toBe(100)
        })
        it('TodoItemDTO shape', () => {
            const dto: TodoItemDTO = {action: 'Test', priority: 'HIGH'}
            expect(dto.priority).toBe('HIGH')
        })
        it('PublishResult shape', () => {
            const dto: PublishResult = {success: true}
            expect(dto.success).toBe(true)
        })
    })

    describe('Derived state', () => {
        it('computes readyCount and totalPacks from packs', () => {
            matrix.value = {
                periodId: '2026-Q2',
                packs: [
                    {packId: 'A', label: 'A', overallStatus: 'READY', sources: []},
                    {packId: 'B', label: 'B', overallStatus: 'ERROR', sources: []},
                    {packId: 'C', label: 'C', overallStatus: 'READY', sources: []},
                ],
                overallReadyPct: 67,
                certificationStatus: 'DRAFT',
                todoList: [],
            }
            expect(totalPacks.value).toBe(3)
            expect(readyCount.value).toBe(2)
            expect(overallReadyPct.value).toBe(67)
        })
        it('computes certification status label', () => {
            matrix.value = {
                periodId: '2026-Q2', packs: [], overallReadyPct: 0,
                certificationStatus: 'CERTIFIED', todoList: [],
            }
            expect(certificationStatus.value).toBe('CERTIFIED')
        })
        it('computes history coverage', () => {
            history.value = [
                {periodId: '2026-Q1', bctc: true, arAp: true, nh: true, pctReady: 100},
                {periodId: '2025-Q4', bctc: true, arAp: false, nh: true, pctReady: 67},
            ]
            expect(historyCoverage.value).toBe('2/2')
            expect(missingPeriodCount.value).toBe(1)
        })
        it('computes certifyDisabled when packs have MISSING/ERROR', () => {
            matrix.value = {
                periodId: '2026-Q2',
                packs: [{packId: 'A', label: 'A', overallStatus: 'MISSING', sources: []}],
                overallReadyPct: 0,
                certificationStatus: 'DRAFT',
                todoList: [],
            }
            expect(certifyDisabled.value).toBe(true)
        })
    })

    describe('cell helpers', () => {
        it('cellStatus returns readable status', () => {
            const pack: PackReadinessDTO = {
                packId: 'A', label: 'A', overallStatus: 'READY',
                sources: [{sourceId: 'BCTC', status: 'OK'}, {sourceId: 'NH', status: 'STALE'}],
            }
            expect(cellStatus(pack, 'BCTC')).toBe('Đủ')
            expect(cellStatus(pack, 'NH')).toBe('Stale')
            expect(cellStatus(pack, 'UNKNOWN')).toBe('—')
        })
        it('cellClass returns badge class', () => {
            const pack: PackReadinessDTO = {
                packId: 'A', label: 'A', overallStatus: 'READY',
                sources: [{sourceId: 'BCTC', status: 'OK'}, {sourceId: 'NH', status: 'ERROR'}],
            }
            expect(cellClass(pack, 'BCTC')).toBe('badge--ok')
            expect(cellClass(pack, 'NH')).toBe('badge--error')
        })
        it('badgeClass returns ok or missing', () => {
            expect(badgeClass(true)).toBe('badge--ok')
            expect(badgeClass(false)).toBe('badge--missing')
        })
    })

    describe('loadData', () => {
        it('transitions LOADING → LOADED', async () => {
            vi.useFakeTimers()
            const p = loadData()
            expect(state.value).toBe('LOADING')
            vi.advanceTimersByTime(400)
            await p
            expect(state.value).toBe('LOADED')
            expect(matrix.value).not.toBeNull()
            expect(matrix.value!.periodId).toBe('2026-Q2')
            expect(matrix.value!.packs.length).toBe(3)
        })
    })

    describe('refreshMatrix', () => {
        it('transitions REFRESHING → LOADED', async () => {
            vi.useFakeTimers()
            state.value = 'LOADED'
            const p = refreshMatrix()
            expect(state.value).toBe('REFRESHING')
            vi.advanceTimersByTime(500)
            await p
            expect(state.value).toBe('LOADED')
        })
    })

    describe('loadHistory', () => {
        it('switches to history tab and loads history', async () => {
            vi.useFakeTimers()
            state.value = 'LOADED'
            activeTab.value = 'current'
            loadHistory()
            expect(activeTab.value).toBe('history')
            expect(state.value).toBe('LOADING')
            vi.advanceTimersByTime(400)
            await Promise.resolve()
            expect(state.value).toBe('LOADED')
            expect(history.value.length).toBe(3)
        })
    })

    describe('publishDraft', () => {
        it('transitions PUBLISHING → LOADED and sets CERTIFIED', async () => {
            vi.useFakeTimers()
            state.value = 'LOADED'
            certStatus.value = 'DRAFT'
            const p = publishDraft()
            expect(state.value).toBe('PUBLISHING')
            vi.advanceTimersByTime(600)
            await p
            expect(state.value).toBe('LOADED')
            expect(certStatus.value).toBe('CERTIFIED')
        })
    })

    describe('certifyPeriod', () => {
        it('is disabled when packs have MISSING/ERROR', () => {
            matrix.value = {
                periodId: '2026-Q2',
                packs: [{packId: 'A', label: 'A', overallStatus: 'ERROR', sources: []}],
                overallReadyPct: 0,
                certificationStatus: 'DRAFT',
                todoList: [],
            }
            expect(certifyDisabled.value).toBe(true)
            certifyPeriod() // should not throw
        })
        it('is allowed when all packs READY', () => {
            matrix.value = {
                periodId: '2026-Q2',
                packs: [{packId: 'A', label: 'A', overallStatus: 'READY', sources: []}],
                overallReadyPct: 100,
                certificationStatus: 'DRAFT',
                todoList: [],
            }
            expect(certifyDisabled.value).toBe(false)
        })
    })

    describe('deepLink', () => {
        it('navigates to cell deepLink when present', () => {
            const pack: PackReadinessDTO = {
                packId: 'A', label: 'A', overallStatus: 'READY',
                sources: [{sourceId: 'BCTC', status: 'OK', deepLink: '/view/dat/002/a'}],
            }
            toastList.value = []
            deepLink(pack, 'BCTC')
            expect(toastList.value[0].message).toContain('/view/dat/002/a')
        })
        it('shows toast when no deepLink', () => {
            const pack: PackReadinessDTO = {
                packId: 'A', label: 'A', overallStatus: 'READY',
                sources: [{sourceId: 'BCTC', status: 'OK'}],
            }
            toastList.value = []
            deepLink(pack, 'BCTC')
            expect(toastList.value.length).toBeGreaterThan(0)
        })
    })

    describe('toast', () => {
        it('showToast adds and auto-removes after 4000ms', () => {
            vi.useFakeTimers()
            showToast('hello')
            expect(toastList.value.length).toBe(1)
            vi.advanceTimersByTime(3999)
            expect(toastList.value.length).toBe(1)
            vi.advanceTimersByTime(1)
            expect(toastList.value.length).toBe(0)
        })
        it('showToast error flag', () => {
            showToast('err', true)
            expect(toastList.value[0].isError).toBe(true)
        })
    })
})