import {describe, it, expect, vi} from 'vitest'
import * as vm from './uid001.vm'

describe('UID001a VM — KPI Explain Panel', () => {
    it('t returns correct VN label', () => {
        expect(vm.t('UID001_TITLE')).toBe('Giải thích KPI')
        expect(vm.t('UID001_CLOSE')).toBe('Đóng')
        expect(vm.t('UID001_COPY_FORMULA')).toBe('Sao chép công thức')
    })

    it('i18n en keys are present', () => {
        expect(vm.i18n.en.UID001_TITLE).toBe('KPI Explanation')
        expect(vm.i18n.en.UID001_CLOSE).toBe('Close')
        expect(vm.i18n.en.UID001_COPY_FORMULA).toBe('Copy Formula')
    })

    it('identity has expected fields', () => {
        expect(vm.identity.value.kpiCode).toBe('ROE')
        expect(vm.identity.value.kpiName).toBe('Return on Equity')
        expect(vm.identity.value.category).toBe('Profitability')
        expect(vm.identity.value.value).toBe('18.5%')
        expect(vm.identity.value.unit).toBe('%')
        expect(vm.identity.value.certStatus).toBe('CERTIFIED')
    })

    it('inputs has 2 entries', () => {
        expect(vm.inputs.value).toHaveLength(2)
    })

    it('input has deepLink for drill', () => {
        expect(vm.inputs.value[0].deepLink).toBe('/view/dat/002/a')
        expect(vm.inputs.value[1].deepLink).toBe('/view/dat/002/a')
    })

    it('lineage has 4 steps', () => {
        expect(vm.lineage.value).toHaveLength(4)
    })

    it('lineage steps have valid structure', () => {
        for (const step of vm.lineage.value) {
            expect(step.step).toBeGreaterThan(0)
            expect(step.description).toBeTruthy()
            expect(step.result).toBeTruthy()
        }
    })

    it('screenState starts as INITIAL', () => {
        expect(vm.screenState.value).toBe('INITIAL')
    })

    it('isOpen starts as false', () => {
        expect(vm.isOpen.value).toBe(false)
    })

    it('openPanel sets state and opens panel', () => {
        vm.openPanel('ROE', 'Q2-2026', 'Actual')
        expect(vm.kpiCode.value).toBe('ROE')
        expect(vm.periodId.value).toBe('Q2-2026')
        expect(vm.scenario.value).toBe('Actual')
        expect(vm.isOpen.value).toBe(true)
        expect(vm.screenState.value).toBe('LOADING')
    })

    it('closePanel closes and resets', () => {
        vm.openPanel('ROE', 'Q2-2026', 'Actual')
        vm.closePanel()
        expect(vm.isOpen.value).toBe(false)
        expect(vm.screenState.value).toBe('INITIAL')
        expect(vm.kpiCode.value).toBeNull()
    })

    it('setError sets ERROR state', () => {
        vm.setError('Lỗi tải')
        expect(vm.screenState.value).toBe('ERROR')
        expect(vm.errorMessage.value).toBe('Lỗi tải')
    })

    it('retry sets LOADING state', async () => {
        vm.retry()
        expect(vm.screenState.value).toBe('LOADING')
        await new Promise(r => setTimeout(r, 650))
        expect(vm.screenState.value).toBe('LOADED')
    })

    it('loadExplain resolves NOT_FOUND for an unknown KPI code (deterministic)', async () => {
        vm.openPanel('UNKNOWN_KPI', 'Q2-2026', 'Actual')
        await vm.loadExplain()
        expect(vm.screenState.value).toBe('NOT_FOUND')
        expect(vm.errorMessage.value).toBe(vm.t('UID001_KPI_NOT_FOUND'))
    })

    it('loadExplain resolves LOADED for a known KPI code', async () => {
        vm.openPanel('ROE', 'Q2-2026', 'Actual')
        await vm.loadExplain()
        expect(vm.screenState.value).toBe('LOADED')
    })

    it('getCertBadgeClass returns CSS class', () => {
        expect(vm.getCertBadgeClass('CERTIFIED')).toBe('cert-badge--certified')
        expect(vm.getCertBadgeClass('UNCERTIFIED')).toBe('cert-badge--uncertified')
    })

    it('tCert returns VN label', () => {
        expect(vm.tCert('CERTIFIED')).toBe('Đã chứng thực')
        expect(vm.tCert('UNCERTIFIED')).toBe('Chưa chứng thực')
    })

    it('allLineageSteps returns 4 steps', () => {
        expect(vm.allLineageSteps.value).toHaveLength(4)
    })

    it('copyFormula writes to clipboard', async () => {
        // Mock clipboard
        const writeTextSpy = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue(undefined)
        await vm.copyFormula()
        expect(writeTextSpy).toHaveBeenCalledWith(vm.identity.value.formula)
        writeTextSpy.mockRestore()
    })
})
