import {describe, it, expect} from 'vitest'
import * as vm from './gov001.vm'

describe('GOV001a VM — Chốt kỳ báo cáo', () => {
    it('t returns correct VN label', () => {
        expect(vm.t('GOV001_1')).toBe('Chốt kỳ báo cáo')
        expect(vm.t('GOV001_4')).toBe('Chốt kỳ')
        expect(vm.t('GOV001_5')).toBe('Mở lại kỳ')
    })

    it('i18n en keys are present', () => {
        expect(vm.i18n.en.GOV001_1).toBe('Certify Reporting Period')
        expect(vm.i18n.en.GOV001_2).toBe('Certify Single Period')
        expect(vm.i18n.en.GOV001_3).toBe('Period Range Wizard')
    })

    it('periodChips has 6 entries', () => {
        expect(vm.periodChips.value).toHaveLength(6)
    })

    it('one period chip is selected by default (Q2-25)', () => {
        const selected = vm.periodChips.value.find(p => p.selected)
        expect(selected?.id).toBe('Q2-25')
    })

    it('readinessItems has 6 entries', () => {
        expect(vm.readinessItems.value).toHaveLength(6)
    })

    it('readiness statuses are valid', () => {
        const valid = ['OK', 'WARNING', 'BLOCKER']
        for (const item of vm.readinessItems.value) {
            expect(valid).toContain(item.status)
        }
    })

    it('screenState starts as INITIAL', () => {
        expect(vm.screenState.value).toBe('INITIAL')
    })

    it('mode defaults to single', () => {
        expect(vm.mode.value).toBe('single')
    })

    it('selectedPeriodId defaults to Q2-25', () => {
        expect(vm.selectedPeriodId.value).toBe('Q2-25')
    })

    it('allOK is false when there are WARNING items', () => {
        expect(vm.allOK.value).toBe(false)
    })

    it('hasBlocker is false when no BLOCKER items', () => {
        expect(vm.hasBlocker.value).toBe(false)
    })

    it('canCertify is false when not all OK', () => {
        expect(vm.canCertify.value).toBe(false)
    })

    it('loadData sets LOADING then LOADED', async () => {
        await vm.loadData()
        expect(vm.screenState.value).toBe('LOADED')
    })

    it('setMode switches to wizard', () => {
        vm.setMode('wizard')
        expect(vm.mode.value).toBe('wizard')
        expect(vm.screenState.value).toBe('WIZARD_STEP1')
    })

    it('setMode switches back to single', () => {
        vm.setMode('single')
        expect(vm.mode.value).toBe('single')
        expect(vm.screenState.value).toBe('LOADED')
    })

    it('setWizardStep updates step and state', () => {
        vm.setWizardStep(2)
        expect(vm.wizardStep.value).toBe(2)
        expect(vm.screenState.value).toBe('WIZARD_STEP2')
    })

    it('setWizardRange sets valid range', () => {
        vm.setWizardRange('Q1-25', 'Q2-25')
        expect(vm.wizardRange.value.valid).toBe(true)
        expect(vm.wizardRange.value.fromPeriod).toBe('Q1-25')
        expect(vm.wizardRange.value.toPeriod).toBe('Q2-25')
    })

    it('setWizardRange invalid when from > to', () => {
        vm.setWizardRange('Q3-25', 'Q1-25')
        expect(vm.wizardRange.value.valid).toBe(false)
    })

    it('selectPeriod changes selected chip', () => {
        const chip = vm.periodChips.value.find(p => p.id === 'Q1-25')
        if (chip) vm.selectPeriod(chip)
        expect(vm.selectedPeriodId.value).toBe('Q1-25')
        expect(vm.periodChips.value.find(p => p.id === 'Q1-25')?.selected).toBe(true)
        expect(vm.periodChips.value.find(p => p.id === 'Q2-25')?.selected).toBe(false)
    })

    it('getReadinessIcon returns correct emoji', () => {
        expect(vm.getReadinessIcon('OK')).toBe('✅')
        expect(vm.getReadinessIcon('WARNING')).toBe('⏳')
        expect(vm.getReadinessIcon('BLOCKER')).toBe('🔴')
    })

    it('getReadinessLabel returns correct text', () => {
        expect(vm.getReadinessLabel('OK')).toBe('OK')
        expect(vm.getReadinessLabel('WARNING')).toBe('Warning')
        expect(vm.getReadinessLabel('BLOCKER')).toBe('Blocker')
    })

    it('getStatusClass returns CSS class', () => {
        expect(vm.getStatusClass('OK')).toBe('readiness--ok')
        expect(vm.getStatusClass('BLOCKER')).toBe('readiness--blocker')
    })

    it('setError sets ERROR state', () => {
        vm.setError('Lỗi kết nối')
        expect(vm.screenState.value).toBe('ERROR')
        expect(vm.errorMessage.value).toBe('Lỗi kết nối')
    })

    it('certifySingle sets CERTIFYING then CERTIFIED when all OK', async () => {
        // Temporarily make all items OK
        const originalItems = [...vm.readinessItems.value]
        vm.readinessItems.value = vm.readinessItems.value.map(i => ({...i, status: 'OK' as const}))
        await vm.certifySingle()
        expect(vm.screenState.value).toBe('CERTIFIED')
        expect(vm.certificationPanel.value.status).toBe('CERTIFIED')
        expect(vm.certificationPanel.value.certificationId).toContain('CERT-')
        // Restore
        vm.readinessItems.value = originalItems
    })

    it('certifySingle sets BLOCKED when not all OK', async () => {
        await vm.certifySingle()
        expect(vm.screenState.value).toBe('BLOCKED')
    })

    it('reopenSingle sets REOPENING then LOADED', async () => {
        // First certify
        const originalItems = [...vm.readinessItems.value]
        vm.readinessItems.value = vm.readinessItems.value.map(i => ({...i, status: 'OK' as const}))
        await vm.certifySingle()
        expect(vm.screenState.value).toBe('CERTIFIED')
        
        await vm.reopenSingle()
        expect(vm.screenState.value).toBe('LOADED')
        expect(vm.certificationPanel.value.status).toBe('DRAFT')
        // Restore
        vm.readinessItems.value = originalItems
    })

    it('certifyWizard sets CERTIFYING then CERTIFIED', async () => {
        vm.setMode('wizard')
        vm.setWizardRange('Q1-25', 'Q2-25')
        await vm.certifyWizard()
        expect(vm.screenState.value).toBe('CERTIFIED')
    })
})
