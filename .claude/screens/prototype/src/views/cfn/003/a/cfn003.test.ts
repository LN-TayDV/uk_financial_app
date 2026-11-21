import { describe, it, expect, beforeEach, vi } from 'vitest'
import {
    i18n,
    t,
    screenState,
    showToast,
    toastMessage,
    toastType,
    activeTab,
    projectName,
    initialInvestment,
    discountRate,
    cashFlowRows,
    addYear,
    removeYear,
    hasResult,
    npvResult,
    irrResult,
    paybackResult,
    recommendation,
    recommendationLabel,
    schedule,
    lineage,
    showToastMsg,
    fmtMoney,
    fmtPct,
    setActiveTab,
    calculate,
    saveProject,
    refresh
} from './cfn003.vm'

describe('cfn003 vm — CFN-003 Thẩm định Dự án đầu tư (NPV / IRR)', () => {
    beforeEach(() => {
        screenState.value = 'INITIAL'
        showToast.value = false
        toastMessage.value = ''
        toastType.value = 'success'
        activeTab.value = 'appraise'
        projectName.value = ''
        initialInvestment.value = null
        discountRate.value = null
        cashFlowRows.value = [{ year: 1, cashFlow: null }]
        vi.useRealTimers()
    })

    it('i18n vi/en parity', () => {
        expect(Object.keys(i18n.vi).sort()).toEqual(Object.keys(i18n.en).sort())
    })

    it('screen identity is the SPEC SoT (NPV / IRR appraisal), not cash-flow', () => {
        expect(i18n.vi.screenName).toContain('NPV')
        expect(i18n.vi.screenName).toContain('IRR')
        expect(i18n.vi.screenName).not.toContain('Dòng tiền')
    })

    it('t returns Vietnamese by default', () => {
        expect(t('npv')).toBe('NPV')
        expect(t('recommendation')).toBe('Khuyến nghị')
    })

    describe('no output without input + formula (guardrail)', () => {
        it('has no result while inputs are empty', () => {
            expect(hasResult.value).toBe(false)
            expect(npvResult.value).toBeNull()
            expect(irrResult.value).toBeNull()
            expect(paybackResult.value).toBeNull()
            expect(recommendation.value).toBeNull()
            expect(schedule.value).toEqual([])
        })

        it('still unresolved when the discount rate is missing', () => {
            initialInvestment.value = 1000
            cashFlowRows.value = [{ year: 1, cashFlow: 500 }]
            expect(hasResult.value).toBe(false)
            expect(npvResult.value).toBeNull()
        })

        it('still unresolved when a cash-flow year is missing', () => {
            initialInvestment.value = 1000
            discountRate.value = 10
            cashFlowRows.value = [{ year: 1, cashFlow: 500 }, { year: 2, cashFlow: null }]
            expect(hasResult.value).toBe(false)
            expect(npvResult.value).toBeNull()
        })

        it('calculate refuses to produce a result when inputs are incomplete', async () => {
            await calculate()
            expect(screenState.value).not.toBe('CALCULATED')
            expect(toastType.value).toBe('error')
            expect(toastMessage.value).toBe('Điền đủ đầu vào và công thức để xem kết quả')
        })

        it('saveProject refuses when there is no resolved result', async () => {
            await saveProject()
            expect(screenState.value).not.toBe('SAVED')
            expect(toastType.value).toBe('error')
        })
    })

    describe('resolved model → NPV / IRR / Payback', () => {
        const fill = (cf0: number, rate: number, flows: number[]) => {
            initialInvestment.value = cf0
            discountRate.value = rate
            cashFlowRows.value = flows.map((cf, i) => ({ year: i + 1, cashFlow: cf }))
        }

        it('computes NPV from the standard DCF formula', () => {
            fill(100, 10, [100, 100])
            expect(hasResult.value).toBe(true)
            expect(npvResult.value?.status).toBe('OK')
            // -100 + 100/1.1 + 100/1.21
            expect(npvResult.value?.value).toBeCloseTo(-100 + 100 / 1.1 + 100 / 1.21, 6)
        })

        it('computes IRR where NPV(r*) = 0', () => {
            fill(100, 10, [130])
            expect(irrResult.value?.status).toBe('OK')
            expect(irrResult.value?.value).toBeCloseTo(0.3, 4)
        })

        it('IRR is null (NO_RESULT) when it cannot be solved — no invented value', () => {
            fill(10000, 10, [100])
            expect(irrResult.value?.status).toBe('NO_RESULT')
            expect(irrResult.value?.value).toBeNull()
        })

        it('computes the payback period (undiscounted, fractional)', () => {
            fill(100, 10, [40, 40, 40])
            expect(paybackResult.value?.status).toBe('OK')
            expect(paybackResult.value?.value).toBeCloseTo(2.5, 6)
        })

        it('recommendation follows the SPEC rule (NPV>0 AND IRR>WACC → invest)', () => {
            fill(100, 10, [130])
            expect(recommendation.value).toBe('NEN_DAU_TU')
        })

        it('recommendation is "do not invest" when NPV < 0', () => {
            fill(1000, 10, [10, 10, 10])
            expect(recommendation.value).toBe('KHONG_NEN')
        })

        it('schedule exposes discount factor, PV and cumulative per year', () => {
            fill(100, 10, [100, 100])
            expect(schedule.value.length).toBe(2)
            expect(schedule.value[0].discountFactor).toBeCloseTo(1 / 1.1, 6)
            expect(schedule.value[0].presentValue).toBeCloseTo(100 / 1.1, 6)
            expect(schedule.value[1].cumulative).toBeCloseTo(100 / 1.1 + 100 / 1.21, 6)
        })

        it('lineage exposes formula + provenance for the explain panel', () => {
            fill(100, 10, [130])
            const irrNode = lineage.value.find(n => n.calculationId === 'CFN-003-IRR')!
            expect(irrNode.formula).toContain('NPV(r*) = 0')
            expect(irrNode.provenance.evidenceId).toBe('BR-02-benninga5-IRR-001')
            // NPV has no dedicated book record → explicitly DERIVED, not a fake citation.
            const npvNode = lineage.value.find(n => n.calculationId === 'CFN-003-NPV')!
            expect(npvNode.provenance.kind).toBe('DERIVED')
        })
    })

    describe('cash-flow grid editing', () => {
        it('addYear appends a row', () => {
            addYear()
            expect(cashFlowRows.value.length).toBe(2)
            expect(cashFlowRows.value[1].year).toBe(2)
        })

        it('removeYear removes a row', () => {
            cashFlowRows.value = [{ year: 1, cashFlow: 1 }, { year: 2, cashFlow: 2 }]
            removeYear(0)
            expect(cashFlowRows.value.length).toBe(1)
            expect(cashFlowRows.value[0].year).toBe(2)
        })
    })

    describe('actions', () => {
        it('calculate marks CALCULATED when the model resolves', async () => {
            initialInvestment.value = 100
            discountRate.value = 10
            cashFlowRows.value = [{ year: 1, cashFlow: 130 }]
            await calculate()
            expect(screenState.value).toBe('CALCULATED')
        })

        it('saveProject saves and toasts when a result exists', async () => {
            initialInvestment.value = 100
            discountRate.value = 10
            cashFlowRows.value = [{ year: 1, cashFlow: 130 }]
            await calculate()
            await saveProject()
            expect(screenState.value).toBe('SAVED')
            expect(toastMessage.value).toBe('Đã lưu dự án')
        })

        it('refresh transitions to LOADED', async () => {
            await refresh()
            expect(screenState.value).toBe('LOADED')
        })
    })

    describe('helpers', () => {
        it('setActiveTab changes tab', () => {
            setActiveTab('explain')
            expect(activeTab.value).toBe('explain')
        })

        it('fmtMoney formats VND and renders — for null', () => {
            expect(fmtMoney(1000000)).toContain('1.000.000')
            expect(fmtMoney(null)).toBe('—')
        })

        it('fmtPct renders a percentage', () => {
            expect(fmtPct(0.225)).toBe('22.5%')
            expect(fmtPct(null)).toBe('—')
        })

        it('recommendationLabel maps every verdict to a label', () => {
            expect(recommendationLabel('NEN_DAU_TU')).toBe('Nên đầu tư')
            expect(recommendationLabel('CAN_NHAC')).toBe('Cân nhắc')
            expect(recommendationLabel('KHONG_NEN')).toBe('Không nên đầu tư')
            expect(recommendationLabel(null)).toBe('Điền đủ đầu vào và công thức để xem kết quả')
        })

        it('showToastMsg sets toast', () => {
            showToastMsg('hi', 'error')
            expect(toastMessage.value).toBe('hi')
            expect(toastType.value).toBe('error')
            expect(showToast.value).toBe(true)
        })
    })
})
