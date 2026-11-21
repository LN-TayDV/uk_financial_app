import { describe, it, expect, beforeEach, vi } from 'vitest'
import {
    i18n,
    t,
    screenState,
    showToast,
    toastMessage,
    toastType,
    activeTab,
    baselineDSO,
    baselineDPO,
    giaDinhDSO,
    giaDinhDPO,
    giaDinhTyLeVay,
    waccParams,
    dNwcDays,
    waccMoPhong,
    fcfeMoPhong,
    maxApv,
    heatmap,
    suggestion,
    hasResult,
    setTab,
    showToastMsg,
    fmtMoney,
    fmtPct,
    fmtDays,
    run,
    refresh
} from './cfn004.vm'

describe('cfn004 vm — CFN-004 WC what-if / APV (SPEC SoT)', () => {
    beforeEach(() => {
        screenState.value = 'INITIAL'
        showToast.value = false
        toastMessage.value = ''
        toastType.value = 'success'
        activeTab.value = 'wc'
        baselineDSO.value = null
        baselineDPO.value = null
        giaDinhDSO.value = null
        giaDinhDPO.value = null
        giaDinhTyLeVay.value = null
        waccParams.value = null
        vi.useRealTimers()
    })

    const fill = (baseDSO: number, baseDPO: number, nDSO: number, nDPO: number, tlv: number) => {
        baselineDSO.value = baseDSO
        baselineDPO.value = baseDPO
        giaDinhDSO.value = nDSO
        giaDinhDPO.value = nDPO
        giaDinhTyLeVay.value = tlv
    }

    it('i18n vi/en parity', () => {
        expect(Object.keys(i18n.vi).sort()).toEqual(Object.keys(i18n.en).sort())
    })

    it('screen identity is the SPEC SoT (WC what-if / APV), not cash-flow budget', () => {
        expect(i18n.vi.screenName).toContain('APV')
        expect(i18n.vi.screenName).not.toContain('Budget')
        expect(i18n.vi.screenName).not.toContain('Ngân sách')
    })

    it('no result while assumptions are empty', () => {
        expect(hasResult.value).toBe(false)
        expect(dNwcDays.value).toBeNull()
        expect(heatmap.value.values).toEqual([
            [null, null, null],
            [null, null, null],
            [null, null, null]
        ])
    })

    describe('resolved what-if', () => {
        it('ΔNWC (days) is the sign difference of DSO/DPO changes (derived, no constant)', () => {
            // DSO +15, DPO -10 => ΔNWC days = 15 - (-10) = 25
            fill(60, 30, 75, 20, 40)
            expect(hasResult.value).toBe(true)
            expect(dNwcDays.value).toBe(25)
        })

        it('WACC simulation uses CAPM + WACC from the CFN/101 params', () => {
            fill(60, 30, 75, 20, 40)
            waccParams.value = {rf: 4.5, beta: 1.2, mrp: 7.5, rd: 10, tax: 20}
            // Re = 4.5 + 1.2*7.5 = 13.5; D/V = 0.4, E/V = 0.6
            // WACC = 0.6*13.5 + 0.4*10*0.8 = 8.1 + 3.2 = 11.3
            expect(waccMoPhong.value).toBeCloseTo(11.3, 6)
        })

        it('WACC is null when CFN/101 params are absent (no fabricated value)', () => {
            fill(60, 30, 75, 20, 40)
            waccParams.value = null
            expect(waccMoPhong.value).toBeNull()
        })

        it('FCFE and APV stay UNRESOLVED (no invented numbers)', () => {
            fill(60, 30, 75, 20, 40)
            expect(fcfeMoPhong.value).toBeNull()
            expect(maxApv.value).toBeNull()
        })

        it('heatmap is a 3×3 grid of ΔNWC-days over the ±10% DSO×DPO band', () => {
            fill(60, 30, 75, 20, 40)
            const grid = heatmap.value
            expect(grid.xValues.length).toBe(3)
            expect(grid.yValues.length).toBe(3)
            expect(grid.values.length).toBe(3)
            // Center cell is the baseline (bDSO, bDPO) → ΔNWC = 0.
            expect(grid.values[1][1]).toBe(0)
            // Top-left: DSO 0.9·60=54, DPO 0.9·30=27 → (54-60)-(27-30) = -6-(-3) = -3.
            expect(grid.values[0][0]).toBe(-3)
            // Bottom-right: DSO 1.1·60=66, DPO 1.1·30=33 → (66-60)-(33-30) = 6-3 = 3.
            expect(grid.values[2][2]).toBe(3)
        })

        it('suggestion reflects the resolved state', () => {
            fill(60, 30, 75, 20, 40)
            waccParams.value = {rf: 4.5, beta: 1.2, mrp: 7.5, rd: 10, tax: 20}
            expect(suggestion.value).toBe(t('lowerCostOfCapital'))
            waccParams.value = null
            expect(suggestion.value).toBe(t('keepStructure'))
        })

        it('run resolves and marks CALCULATED when inputs are present', async () => {
            fill(60, 30, 75, 20, 40)
            await run()
            expect(screenState.value).toBe('CALCULATED')
        })

        it('run marks UNRESOLVED when inputs are absent', async () => {
            await run()
            expect(screenState.value).toBe('UNRESOLVED')
            expect(toastType.value).toBe('error')
        })
    })

    describe('helpers', () => {
        it('setTab changes the active tab', () => {
            setTab('cap')
            expect(activeTab.value).toBe('cap')
        })

        it('fmtMoney formats VND and — for null', () => {
            expect(fmtMoney(1000000)).toContain('1.000.000')
            expect(fmtMoney(null)).toBe('—')
        })

        it('fmtPct formats a percentage', () => {
            expect(fmtPct(11.3)).toBe('11.3%')
            expect(fmtPct(null)).toBe('—')
        })

        it('fmtDays formats days', () => {
            expect(fmtDays(25)).toBe('25')
            expect(fmtDays(null)).toBe('—')
        })

        it('showToastMsg sets the toast', () => {
            showToastMsg('hi', 'error')
            expect(toastMessage.value).toBe('hi')
            expect(toastType.value).toBe('error')
            expect(showToast.value).toBe(true)
        })

        it('refresh transitions to LOADED', async () => {
            await refresh()
            expect(screenState.value).toBe('LOADED')
        })
    })
})
