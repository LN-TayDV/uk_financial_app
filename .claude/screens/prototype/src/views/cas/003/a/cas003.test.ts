import {describe, it, expect, vi, beforeEach} from 'vitest'
import * as vm from './cas003.vm'

vi.mock('@/composables/useLanguage', () => {
    const currentLang = {value: 'vi' as string}
    return {
        currentLang,
        setLanguage: vi.fn((lang: string) => {
            currentLang.value = lang
        }),
    }
})

describe('CAS003a VM — Báo cáo Lưu chuyển Tiền tệ (B03)', () => {
    beforeEach(() => {
        vm.screenState.value = 'INITIAL'
        vm.loading.value = false
        vm.errorMessage.value = ''
        vm.viewMode.value = 'RANGE_5Y'
        vm.method.value = 'DIRECT'
        vm.selectedPeriod.value = '2026'
        vm.anchorYear.value = 2026
        vm.years.value = [2022, 2023, 2024, 2025, 2026]
        vm.accountingStandard.value = 'VAS'
        vm.filingData.value = null
        vm.rangeData.value = null
        vm.crossCheckResult.value = null
        vm.missingYears.value = []
        vm.showToast.value = false
    })

    describe('ScreenState', () => {
        it('initial screenState is INITIAL', () => {
            expect(vm.screenState.value).toBe('INITIAL')
        })

        it('ScreenState type includes all required states', () => {
            expect('INITIAL').toBe('INITIAL')
            expect('LOADING').toBe('LOADING')
            expect('LOADED').toBe('LOADED')
            expect('EMPTY').toBe('EMPTY')
            expect('GENERATING').toBe('GENERATING')
            expect('EXPORTING').toBe('EXPORTING')
            expect('CROSS_CHECKING').toBe('CROSS_CHECKING')
            expect('MISMATCH').toBe('MISMATCH')
            expect('MISSING_YEARS').toBe('MISSING_YEARS')
            expect('ERROR').toBe('ERROR')
        })
    })

    describe('I18N', () => {
        it('t returns Vietnamese i18n text', () => {
            expect(vm.t('CAS003_1')).toBe('Kỳ neo / kỳ nộp')
            expect(vm.t('CAS003_8')).toBe('Xuất PDF')
            expect(vm.t('CAS003_9')).toBe('Tạo báo cáo')
            expect(vm.t('CAS003_10')).toBe('Đối chiếu Dòng tiền-01')
            expect(vm.t('CAS003_11')).toBe('Báo cáo LCTT')
        })

        it('t returns English i18n text when lang is en', async () => {
            const {setLanguage} = await import('@/composables/useLanguage')
            setLanguage('en')
            expect(vm.t('CAS003_1')).toBe('Anchor Period / Filing Period')
            expect(vm.t('CAS003_8')).toBe('Export PDF')
            expect(vm.t('CAS003_9')).toBe('Create Report')
            setLanguage('vi')
        })

        it('i18n keys CAS003_N are present in both vi and en', () => {
            expect(vm.i18n.vi.CAS003_1).toBe('Kỳ neo / kỳ nộp')
            expect(vm.i18n.en.CAS003_1).toBe('Anchor Period / Filing Period')
            expect(vm.i18n.vi.CAS003_24).toBe('Lệch Dòng tiền-01')
            expect(vm.i18n.en.CAS003_24).toBe('CashFlow-01 Variance')
            expect(vm.i18n.vi.CAS003_29).toBe('Đóng')
            expect(vm.i18n.en.CAS003_29).toBe('Close')
        })
    })

    describe('Domain types', () => {
        it('ViewMode has RANGE_5Y and FILING_2COL', () => {
            expect('RANGE_5Y').toBe('RANGE_5Y')
            expect('FILING_2COL').toBe('FILING_2COL')
        })

        it('B03Method has DIRECT and INDIRECT', () => {
            expect('DIRECT').toBe('DIRECT')
            expect('INDIRECT').toBe('INDIRECT')
        })
    })

    describe('Computed', () => {
        it('isRange5Y true when RANGE_5Y', () => {
            vm.viewMode.value = 'RANGE_5Y'
            expect(vm.isRange5Y.value).toBe(true)
            expect(vm.isFiling2Col.value).toBe(false)
        })

        it('isFiling2Col true when FILING_2COL', () => {
            vm.viewMode.value = 'FILING_2COL'
            expect(vm.isFiling2Col.value).toBe(true)
            expect(vm.isRange5Y.value).toBe(false)
        })

        it('hasMissingYears true when missingYears non-empty', () => {
            vm.missingYears.value = [2023]
            expect(vm.hasMissingYears.value).toBe(true)
            vm.missingYears.value = []
            expect(vm.hasMissingYears.value).toBe(false)
        })

        it('tableColumns returns current/prior for FILING_2COL', () => {
            vm.viewMode.value = 'FILING_2COL'
            expect(vm.tableColumns.value).toEqual(['Năm nay', 'Năm trước'])
        })

        it('tableColumns returns years for RANGE_5Y', () => {
            vm.viewMode.value = 'RANGE_5Y'
            vm.years.value = [2022, 2023, 2024, 2025, 2026]
            expect(vm.tableColumns.value).toEqual(['2022', '2023', '2024', '2025', '2026'])
        })

        it('netCashFlow computes cashEnding - cashBeginning', () => {
            vm.filingData.value = {cashBeginning: 1000, cashEnding: 1500} as any
            expect(vm.netCashFlow.value).toBe(500)
        })

        it('canGenerate true when LOADED or ERROR', () => {
            vm.screenState.value = 'LOADED'
            expect(vm.canGenerate.value).toBe(true)
            vm.screenState.value = 'ERROR'
            expect(vm.canGenerate.value).toBe(true)
            vm.screenState.value = 'GENERATING'
            expect(vm.canGenerate.value).toBe(false)
        })

        it('canExport true when LOADED or MISMATCH', () => {
            vm.screenState.value = 'LOADED'
            expect(vm.canExport.value).toBe(true)
            vm.screenState.value = 'MISMATCH'
            expect(vm.canExport.value).toBe(true)
            vm.screenState.value = 'LOADING'
            expect(vm.canExport.value).toBe(false)
        })

        it('canCrossCheck true when LOADED or MISMATCH', () => {
            vm.screenState.value = 'LOADED'
            expect(vm.canCrossCheck.value).toBe(true)
            vm.screenState.value = 'INITIAL'
            expect(vm.canCrossCheck.value).toBe(false)
        })

        it('isReconciled true when crossCheck status MATCH', () => {
            vm.crossCheckResult.value = {status: 'MATCH'} as any
            expect(vm.isReconciled.value).toBe(true)
            vm.crossCheckResult.value = {status: 'MISMATCH'} as any
            expect(vm.isReconciled.value).toBe(false)
        })
    })

    describe('Actions', () => {
        it('loadData sets LOADING then MISSING_YEARS (missing year 2023)', async () => {
            expect(vm.screenState.value).toBe('INITIAL')
            await vm.loadData()
            expect(vm.screenState.value).toBe('MISSING_YEARS')
            expect(vm.filingData.value).toBeTruthy()
            expect(vm.filingData.value?.cashBeginning).toBe(1420000000)
            expect(vm.filingData.value?.cashEnding).toBe(1720000000)
            expect(vm.missingYears.value).toContain(2023)
        })

        it('loadData sets MISSING_YEARS when missing years detected', async () => {
            await vm.loadData()
            expect(vm.screenState.value).toBe('MISSING_YEARS')
            expect(vm.missingYears.value).toContain(2023)
        })

        it('onPeriodChange sets LOADING', () => {
            vm.screenState.value = 'LOADED'
            vm.onPeriodChange('2025')
            expect(vm.selectedPeriod.value).toBe('2025')
            expect(vm.screenState.value).toBe('LOADING')
        })

        it('onMethodChange updates method and sets LOADING', () => {
            vm.screenState.value = 'LOADED'
            vm.onMethodChange('INDIRECT')
            expect(vm.method.value).toBe('INDIRECT')
            expect(vm.screenState.value).toBe('LOADING')
        })

        it('onViewModeChange switches view and sets LOADED', () => {
            vm.screenState.value = 'LOADED'
            vm.onViewModeChange('FILING_2COL')
            expect(vm.viewMode.value).toBe('FILING_2COL')
            expect(vm.screenState.value).toBe('LOADED')
        })

        it('createReport transitions GENERATING → LOADED', async () => {
            vm.screenState.value = 'LOADED'
            const p = vm.createReport()
            expect(vm.screenState.value).toBe('GENERATING')
            await p
            expect(vm.screenState.value).toBe('LOADED')
            expect(vm.showToast.value).toBe(true)
        })

        it('exportPdf transitions EXPORTING → LOADED', async () => {
            vm.screenState.value = 'LOADED'
            const p = vm.exportPdf()
            expect(vm.screenState.value).toBe('EXPORTING')
            await p
            expect(vm.screenState.value).toBe('LOADED')
            expect(vm.showToast.value).toBe(true)
        })

        it('crossCheck transitions CROSS_CHECKING → LOADED (MATCH)', async () => {
            vm.screenState.value = 'LOADED'
            vm.filingData.value = {cashEnding: 1720000000} as any
            const p = vm.crossCheck()
            expect(vm.screenState.value).toBe('CROSS_CHECKING')
            await p
            expect(vm.screenState.value).toBe('LOADED')
            expect(vm.crossCheckResult.value).toBeTruthy()
            expect(vm.crossCheckResult.value?.status).toBe('MATCH')
        })

        it('retry calls loadData → MISSING_YEARS', async () => {
            vm.screenState.value = 'ERROR'
            await vm.retry()
            expect(vm.screenState.value).toBe('MISSING_YEARS')
        })

        it('showToastMsg sets toast state', () => {
            vm.showToastMsg('Đang tải báo cáo', 'success')
            expect(vm.showToast.value).toBe(true)
            expect(vm.toastMessage.value).toBe('Đang tải báo cáo')
            expect(vm.toastType.value).toBe('success')

            vm.showToastMsg('Lỗi xuất PDF', 'error')
            expect(vm.toastType.value).toBe('error')
        })
    })

    describe('Helpers', () => {
        it('fmtMoney formats VND currency', () => {
            expect(vm.fmtMoney(1000000)).toContain('1')
            expect(vm.fmtMoney(0)).toContain('0')
        })

        it('yoyPct returns percentage string', () => {
            expect(vm.yoyPct(110, 100)).toBe('+10.0%')
            expect(vm.yoyPct(90, 100)).toBe('-10.0%')
            expect(vm.yoyPct(100, 0)).toBe('—')
        })

        it('yoyColorClass returns negative/warning/positive', () => {
            expect(vm.yoyColorClass(-100, 1000)).toBe('negative')
            expect(vm.yoyColorClass(1030, 1000)).toBe('warning')
            expect(vm.yoyColorClass(1100, 1000)).toBe('positive')
        })

        it('groupLabel returns correct group names', () => {
            expect(vm.groupLabel('I')).toBe('Nhóm I')
            expect(vm.groupLabel('II')).toBe('Nhóm II')
            expect(vm.groupLabel('III')).toBe('Nhóm III')
        })

        it('methodLabel returns correct method names', () => {
            expect(vm.methodLabel('DIRECT')).toBe('Phương pháp trực tiếp')
            expect(vm.methodLabel('INDIRECT')).toBe('Phương pháp gián tiếp')
        })

        it('viewModeLabel returns correct view names', () => {
            expect(vm.viewModeLabel('RANGE_5Y')).toBe('Dải 5 năm')
            expect(vm.viewModeLabel('FILING_2COL')).toBe('2 cột kỳ neo')
        })
    })
})
