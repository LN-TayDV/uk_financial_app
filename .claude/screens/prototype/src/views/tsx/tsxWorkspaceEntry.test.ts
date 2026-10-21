/**
 * tsxWorkspaceEntry.test.ts — kiểm chứng **8 màn TSX** dùng chung **một** workspace.
 *
 * Mục tiêu của test:
 * 1. Mỗi màn mở workspace bằng **đúng** metric identity + kỳ của entry point.
 * 2. Trạng thái là **singleton** — mở ở màn nào cũng thấy cùng con số.
 * 3. Chế độ mở đúng: màn có giá trị chỉ tiêu ⇒ `metric`; màn không có ⇒ `picker`.
 */
import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest'
import {nextTick} from 'vue'

import {
    detailData,
    detailDefinitions,
    detailMode,
    detailOpen,
    detailPeriodId,
} from '@/views/tsx/tsxMetricDetailState'
import {resetTsxApiOverlay} from '@/services/tsxApi'

import {openMetricDetailFor as open001a} from './001/a/tsx001.vm'
import {openMetricPicker as open001b} from './001/b/tsx001b.vm'
import {openMetricPicker as open001c} from './001/c/tsx001c.vm'
import {openMetricDetailFor as open002a} from './002/a/tsx002.vm'
import {openMetricDetailFor as open002b} from './002/b/tsx002b.vm'
import {openMetricDetailFor as open003a} from './003/a/tsx003.vm'
import {openMetricDetailFor as open101a} from './101/a/tsx101.vm'
import {openMetricPicker as open102a} from './102/a/tsx102.vm'

vi.mock('@/composables/useLanguage', () => ({
    currentLang: {value: 'vi'},
}))

/** Chạy 1 lời gọi mở workspace (API mock có độ trễ 300ms → cần đẩy timer). */
async function run<T>(fn: () => Promise<T>): Promise<T> {
    const promise = fn()
    await vi.advanceTimersByTimeAsync(300)
    return promise
}

describe('Metric Detail Workspace — entry point của 8 màn TSX', () => {
    beforeEach(() => {
        vi.useFakeTimers()
        resetTsxApiOverlay()
    })

    afterEach(() => {
        vi.useRealTimers()
    })

    it('mở được từ cả 8 màn — mỗi màn truyền đúng metric + kỳ', async () => {
        const cases: {name: string; open: () => Promise<void>; metric: string | null}[] = [
            {name: 'TSX-001a', open: () => open001a('#30', '2024-Q4'), metric: '#30'},
            {name: 'TSX-001b', open: () => open001b(), metric: null},
            {name: 'TSX-001c', open: () => open001c(), metric: null},
            {name: 'TSX-002a', open: () => open002a('#234', '2025-Q1'), metric: '#234'},
            {name: 'TSX-002b', open: () => open002b('#30.1', '2025-Q1'), metric: '#30.1'},
            {name: 'TSX-003a', open: () => open003a('#257', '2025-Q1'), metric: '#257'},
            {name: 'TSX-101a', open: () => open101a('#234', '2025-Q1'), metric: '#234'},
            {name: 'TSX-102a', open: () => open102a(), metric: null},
        ]

        for (const c of cases) {
            await run(c.open)
            await nextTick()

            expect(detailOpen.value, c.name).toBe(true)
            if (c.metric === null) {
                // màn không hiển thị giá trị chỉ tiêu ⇒ chế độ chọn chỉ tiêu
                expect(detailMode.value, c.name).toBe('picker')
                expect(detailData.value, c.name).toBeNull()
                expect(detailDefinitions.value.length, c.name).toBeGreaterThan(0)
            } else {
                expect(detailMode.value, c.name).toBe('metric')
                expect(detailData.value?.metric.code, c.name).toBe(c.metric)
                expect(detailData.value?.periodId, c.name).toBeTruthy()
                expect(detailPeriodId.value, c.name).toBe(detailData.value?.periodId)
            }
        }
    })

    it('dùng chung 1 state — mở ở màn khác vẫn thấy cùng chỉ tiêu & kỳ', async () => {
        await run(() => open002a('#234', '2025-Q1'))
        await nextTick()
        const first = detailData.value

        await run(() => open003a('#30', '2024-Q4'))
        await nextTick()

        expect(detailData.value?.metric.code).toBe('#30')
        expect(detailData.value?.periodId).toBe('2024-Q4')
        // giá trị đầu tiên là bản sao riêng (không dùng chung tham chiếu) nhưng cùng hợp đồng
        expect(first?.metric.code).toBe('#234')
        expect(Object.keys(detailData.value ?? {}).sort()).toEqual(
            Object.keys(first ?? {}).sort(),
        )
    })

    it('mỗi chỉ tiêu mở ra đều mang trạng thái dữ liệu + provenance (không dựng số 0)', async () => {
        for (const [metric, period] of [
            ['#30', '2024-Q4'],
            ['#30.1', '2024-Q4'],
            ['#234', '2025-Q1'],
            ['#233', '2025-Q1'],
            ['#141', '2025-Q1'],
            ['#257', '2025-Q1'],
        ] as const) {
            await run(() => open002a(metric, period))
            await nextTick()
            const d = detailData.value
            expect(d, metric).toBeTruthy()
            expect(d?.dataStatus, metric).toBeTruthy()
            expect(d?.provenanceStatus, metric).toBeTruthy()
            // kỳ thiếu dữ liệu ⇒ `null` + lý do, KHÔNG phải 0
            if (d?.value.value === null) {
                expect(d.value.reason, metric).toBeTruthy()
            }
        }
    })
})
