import {describe, it, expect} from 'vitest'
import * as vm from './uid001.vm'

describe('UID001a VM — KPI Certification', () => {
    it('kpiList has 3 entries', () => {
        expect(vm.kpiList.value).toHaveLength(3)
    })

    it('onSelectKpi sets selectedKpi', () => {
        const kpi = vm.kpiList.value[0]
        vm.onSelectKpi(kpi)
        expect(vm.selectedKpi.value).not.toBeNull()
        expect(vm.selectedKpi.value?.kpiCode).toBe('ROE')
    })

    it('fmtMoney formats billions as Tỷ', () => {
        expect(vm.fmtMoney(1_500_000_000)).toContain('Tỷ')
    })

    it('fmtMoney formats millions as triệu', () => {
        expect(vm.fmtMoney(5_000_000)).toContain('triệu')
    })

    it('fmtMoney formats small with locale', () => {
        expect(vm.fmtMoney(50000)).toContain('đ')
    })
})