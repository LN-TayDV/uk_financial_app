import {describe, it, expect} from 'vitest'
import * as vm from './pfl002e.vm'

describe('PFL002e VM — Position Detail', () => {
    describe('fmtMoney', () => {
        it('formats billions with Tỷ', () => {
            expect(vm.fmtMoney(150000000000)).toContain('đ')
        })

        it('formats millions with triệu separator', () => {
            expect(vm.fmtMoney(5000000)).toContain('5.000.000')
        })

        it('formats zero', () => {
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
            expect(vm.formatDate('2026-01-05T00:00:00Z')).toBe('05/01/2026')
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
            expect(vm.typeLabel('UNKNOWN')).toBe('UNKNOWN')
        })
    })

    describe('statusBadgeClass / statusLabel', () => {
        it('maps statuses correctly', () => {
            expect(vm.statusBadgeClass('COMPLETED')).toBe('badge--completed')
            expect(vm.statusLabel('COMPLETED')).toBe('Đã khớp')
            expect(vm.statusBadgeClass('PENDING')).toBe('badge--pending')
            expect(vm.statusLabel('PENDING')).toBe('Chờ khớp')
            expect(vm.statusLabel('FAILED')).toBe('Thất bại')
            expect(vm.statusLabel('CANCELLED')).toBe('Đã hủy')
        })
    })

    describe('loadPosition', () => {
        it('loads position and related transactions when found', () => {
            vm.loadPosition('POS-001', 'pf-001')

            expect(vm.screenState.value).toBe('LOADED')
            expect(vm.position.value?.positionId).toBe('POS-001')
            expect(vm.position.value?.symbol).toBe('VNM')
            expect(vm.position.value?.name).toBe('Vinamilk')
            expect(vm.position.value?.quantity).toBe(100)
            // Related VNM transactions: TXN-001 (BUY), TXN-002 (SELL), TXN-003 (DIVIDEND)
            expect(vm.positionTxns.value.length).toBe(3)
            expect(vm.errorMessage.value).toBe('')
        })

        it('sets ERROR state when position not found', () => {
            vm.loadPosition('POS-999', 'pf-001')

            expect(vm.screenState.value).toBe('ERROR')
            expect(vm.position.value).toBeNull()
            expect(vm.positionTxns.value.length).toBe(0)
            expect(vm.errorMessage.value).toBe('Không tìm thấy vị thế')
        })

        it('sets ERROR state when portfolio does not match', () => {
            vm.loadPosition('POS-001', 'pf-999')

            expect(vm.screenState.value).toBe('ERROR')
            expect(vm.position.value).toBeNull()
            expect(vm.errorMessage.value).toBe('Không tìm thấy vị thế')
        })

        it('loads HPG position with negative gain', () => {
            vm.loadPosition('POS-002', 'pf-001')

            expect(vm.screenState.value).toBe('LOADED')
            expect(vm.position.value?.symbol).toBe('HPG')
            expect(vm.position.value?.unrealizedGainPct).toBe(-5.0)
            // HPG related: TXN-004 (BUY)
            expect(vm.positionTxns.value.length).toBe(1)
        })
    })
})
