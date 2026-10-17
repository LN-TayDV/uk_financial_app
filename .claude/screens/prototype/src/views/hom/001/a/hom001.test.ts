import {describe, it, expect} from 'vitest'
import * as vm from './hom001.vm'

describe('HOM001a VM — Home Dashboard', () => {
    it('kpiMetrics has 4 entries', () => {
        expect(vm.kpiMetrics.value).toHaveLength(4)
    })

    it('alerts has 2 entries', () => {
        expect(vm.alerts.value).toHaveLength(2)
    })

    it('quickActions has 3 entries', () => {
        expect(vm.quickActions.value).toHaveLength(3)
    })

    it('recentActivities has 3 entries', () => {
        expect(vm.recentActivities.value).toHaveLength(3)
    })

    it('dismissAlert removes alert by id', () => {
        const before = vm.alerts.value.length
        vm.dismissAlert('1')
        expect(vm.alerts.value.length).toBe(before - 1)
        expect(vm.alerts.value.find(a => a.id === '1')).toBeUndefined()
    })

    it('dismissAlert on non-existent id does nothing', () => {
        const before = vm.alerts.value.length
        vm.dismissAlert('nonexistent')
        expect(vm.alerts.value.length).toBe(before)
    })
})