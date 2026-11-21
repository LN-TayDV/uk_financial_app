import {describe, expect, it} from 'vitest'
import {
    computeDelta,
    EM_DASH,
    formatDelta,
    formatMoney,
    formatNumber,
    formatPercent,
    isBlank,
    toNumber,
} from './finoraFormat'

describe('finoraFormat — ngữ nghĩa ô số tài chính', () => {
    describe('Quy tắc "thiếu dữ liệu ≠ 0"', () => {
        it('isBlank nhận diện null / undefined / "" / NaN', () => {
            expect(isBlank(null)).toBe(true)
            expect(isBlank(undefined)).toBe(true)
            expect(isBlank('')).toBe(true)
            expect(isBlank(Number.NaN)).toBe(true)
            expect(isBlank(0)).toBe(false)
            expect(isBlank('0')).toBe(false)
        })

        it('toNumber trả null cho giá trị thiếu, không trả 0', () => {
            expect(toNumber(null)).toBeNull()
            expect(toNumber(undefined)).toBeNull()
            expect(toNumber('')).toBeNull()
            expect(toNumber(Number.NaN)).toBeNull()
            expect(toNumber('abc')).toBeNull()
            expect(toNumber(0)).toBe(0)
        })

        it('tiền thiếu → "—" chứ không phải "0 ₫"', () => {
            expect(formatMoney(null)).toBe(EM_DASH)
            expect(formatMoney(undefined)).toBe(EM_DASH)
            expect(formatMoney('')).toBe(EM_DASH)
            expect(formatMoney(0)).not.toBe(EM_DASH)
        })

        it('phần trăm thiếu → "—" chứ không phải "0.00%"', () => {
            expect(formatPercent(null)).toBe(EM_DASH)
            expect(formatNumber(null)).toBe(EM_DASH)
        })
    })

    describe('Tiền tệ có scale rõ ràng', () => {
        it('VND không có phần thập phân, USD có', () => {
            expect(formatMoney(1000, {currency: 'VND', locale: 'vi-VN'})).toMatch(/1\.000/)
            expect(formatMoney(1000, {currency: 'USD', locale: 'en-US'})).toMatch(/1,000\.00/)
        })

        it('compact rút gọn magnitude lớn', () => {
            expect(formatMoney(2_500_000_000, {currency: 'VND', compact: true, locale: 'en-US'})).toBe('2.5B')
        })
    })

    describe('Phần trăm', () => {
        it('scale "percent" coi input là đã phần trăm', () => {
            expect(formatPercent(12.5, {scale: 'percent', locale: 'en-US'})).toBe('12.50%')
        })

        it('scale "fraction" nhân 100', () => {
            expect(formatPercent(0.125, {scale: 'fraction', locale: 'en-US'})).toBe('12.50%')
        })

        it('giữ dấu âm', () => {
            expect(formatPercent(-3.5, {scale: 'percent', locale: 'en-US'})).toBe('-3.50%')
        })
    })

    describe('computeDelta — biến động', () => {
        it('tính phần trăm từ giá trị gốc', () => {
            const r = computeDelta({current: 110, base: 100})
            expect(r.absolute).toBe(10)
            expect(r.percent).toBeCloseTo(10)
            expect(r.tone).toBe('positive')
        })

        it('mẫu số bằng 0 → phần trăm không xác định, KHÔNG phải 0%', () => {
            const r = computeDelta({current: 50, base: 0})
            expect(r.percent).toBeNull()
            expect(r.indeterminate).toBe(true)
            expect(r.absolute).toBe(50)
        })

        it('thiếu dữ liệu → indeterminate', () => {
            const r = computeDelta({current: null, base: 100})
            expect(r.indeterminate).toBe(true)
            expect(r.percent).toBeNull()
            expect(r.tone).toBe('none')
        })

        it('giảm → tone negative', () => {
            const r = computeDelta({current: 90, base: 100})
            expect(r.percent).toBeCloseTo(-10)
            expect(r.tone).toBe('negative')
        })

        it('bằng nhau → tone flat', () => {
            const r = computeDelta({current: 100, base: 100})
            expect(r.percent).toBe(0)
            expect(r.tone).toBe('flat')
        })
    })

    describe('formatDelta — hiển thị biến động', () => {
        it('mode percent → có dấu +', () => {
            expect(formatDelta(110, {base: 100, locale: 'en-US'})).toBe('+10.00%')
        })

        it('mode percent với mẫu số 0 → "—" (không phải +0.00%)', () => {
            expect(formatDelta(50, {base: 0, locale: 'en-US'})).toBe(EM_DASH)
        })

        it('mode absolute → tiền có dấu', () => {
            expect(formatDelta(110, {base: 100, mode: 'absolute', currency: 'VND', locale: 'en-US'}))
                .toMatch(/^\+/)
        })

        it('mode both → tiền + phần trăm', () => {
            const out = formatDelta(110, {base: 100, mode: 'both', currency: 'VND', locale: 'en-US'})
            expect(out).toContain('(')
            expect(out).toContain('%')
        })

        it('giá trị thiếu → "—"', () => {
            expect(formatDelta(null, {base: 100})).toBe(EM_DASH)
        })
    })
})
