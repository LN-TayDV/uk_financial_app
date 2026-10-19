import {describe, it, expect} from 'vitest'
import * as vm from './pfl002f.vm'

describe('PFL002f VM — Transaction Detail', () => {
    describe('fmtMoney', () => {
        it('formats with đ suffix and locale grouping', () => {
            expect(vm.fmtMoney(8500000)).toContain('8.500.000')
            expect(vm.fmtMoney(0)).toBe('0 đ')
        })
    })

    describe('formatQuantity', () => {
        it('formats with locale grouping', () => {
            expect(vm.formatQuantity(1000)).toBe('1.000')
            expect(vm.formatQuantity(0)).toBe('0')
        })
    })

    describe('formatDate', () => {
        it('converts ISO to DD/MM/YYYY', () => {
            expect(vm.formatDate('2026-09-19T09:30:00Z')).toBe('19/09/2026')
        })
    })

    describe('typeLabel', () => {
        it('maps transaction types to Vietnamese labels', () => {
            expect(vm.typeLabel('BUY')).toBe('Mua')
            expect(vm.typeLabel('SELL')).toBe('Bán')
            expect(vm.typeLabel('DIVIDEND')).toBe('Cổ tức')
            expect(vm.typeLabel('FEE')).toBe('Phí')
            expect(vm.typeLabel('DEPOSIT')).toBe('Nạp tiền')
            expect(vm.typeLabel('WITHDRAW')).toBe('Rút tiền')
        })
    })

    describe('statusBadgeClass / statusLabel', () => {
        it('maps statuses correctly', () => {
            expect(vm.statusBadgeClass('COMPLETED')).toBe('badge--completed')
            expect(vm.statusLabel('COMPLETED')).toBe('Đã khớp')
            expect(vm.statusLabel('PENDING')).toBe('Chờ khớp')
            expect(vm.statusLabel('FAILED')).toBe('Thất bại')
            expect(vm.statusLabel('CANCELLED')).toBe('Đã hủy')
        })
    })

    describe('loadTransaction', () => {
        it('loads transaction when found', () => {
            vm.loadTransaction('TXN-002', 'pf-001')

            expect(vm.screenState.value).toBe('LOADED')
            expect(vm.transaction.value?.id).toBe('TXN-002')
            expect(vm.transaction.value?.symbol).toBe('VNM')
            expect(vm.transaction.value?.type).toBe('SELL')
            expect(vm.transaction.value?.realizedGain).toBe(250000)
            expect(vm.errorMessage.value).toBe('')
        })

        it('loads cash transaction (DEPOSIT) without symbol', () => {
            vm.loadTransaction('TXN-007', 'pf-001')

            expect(vm.screenState.value).toBe('LOADED')
            expect(vm.transaction.value?.id).toBe('TXN-007')
            expect(vm.transaction.value?.type).toBe('DEPOSIT')
            expect(vm.transaction.value?.cashAmount).toBe(10000000)
            expect(vm.transaction.value?.symbol).toBeUndefined()
        })

        it('loads cash transaction (WITHDRAW) without symbol', () => {
            vm.loadTransaction('TXN-008', 'pf-001')

            expect(vm.screenState.value).toBe('LOADED')
            expect(vm.transaction.value?.id).toBe('TXN-008')
            expect(vm.transaction.value?.type).toBe('WITHDRAW')
            expect(vm.transaction.value?.cashAmount).toBe(5000000)
        })

        it('sets ERROR state when transaction not found', () => {
            vm.loadTransaction('TXN-999', 'pf-001')

            expect(vm.screenState.value).toBe('ERROR')
            expect(vm.transaction.value).toBeNull()
            expect(vm.errorMessage.value).toBe('Không tìm thấy giao dịch')
        })

        it('sets ERROR state when portfolio does not match', () => {
            vm.loadTransaction('TXN-001', 'pf-999')

            expect(vm.screenState.value).toBe('ERROR')
            expect(vm.transaction.value).toBeNull()
            expect(vm.errorMessage.value).toBe('Không tìm thấy giao dịch')
        })
    })
})
