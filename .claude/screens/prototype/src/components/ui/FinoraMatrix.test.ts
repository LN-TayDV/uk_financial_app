import {describe, expect, it} from 'vitest'
import {mount} from '@vue/test-utils'
import FinoraMatrix from './FinoraMatrix.vue'

const columns = [
    {key: 'q1', label: 'Q1', format: 'number' as const},
    {key: 'q2', label: 'Q2', format: 'number' as const},
]

const rows = [
    {id: 'r1', label: 'Doanh thu', values: {q1: 100, q2: 120}},
    {id: 'r2', label: 'Chi phí', values: {q1: 80, q2: null}},
    {id: 'r3', label: 'Lợi nhuận', values: {q1: 20, q2: 120}},
]

describe('FinoraMatrix — lưới số liệu có ngữ nghĩa ARIA', () => {
    it('dùng role="grid" cho bảng ma trận', () => {
        const w = mount(FinoraMatrix, {props: {columns, rows}})
        expect(w.find('table[role="grid"]').exists()).toBe(true)
    })

    it('tiêu đề cột dùng role="columnheader"', () => {
        const w = mount(FinoraMatrix, {props: {columns, rows}})
        expect(w.findAll('[role="columnheader"]').length).toBe(columns.length + 1)
    })

    it('tiêu đề hàng dùng role="rowheader"', () => {
        const w = mount(FinoraMatrix, {props: {columns, rows}})
        expect(w.findAll('[role="rowheader"]').length).toBe(rows.length)
    })

    it('ô dữ liệu dùng role="gridcell"', () => {
        const w = mount(FinoraMatrix, {props: {columns, rows}})
        expect(w.findAll('[role="gridcell"]').length).toBe(rows.length * columns.length)
    })

    it('chỉ một ô có tabindex=0 (roving tabindex)', () => {
        const w = mount(FinoraMatrix, {props: {columns, rows}})
        const focusable = w.findAll('[role="gridcell"]').filter(c => c.attributes('tabindex') === '0')
        expect(focusable).toHaveLength(1)
    })

    it('ô tiêu đề hàng có aria-label nêu tên hàng', () => {
        const w = mount(FinoraMatrix, {props: {columns, rows}})
        expect(w.findAll('[role="rowheader"]')[0].attributes('aria-label')).toContain('Doanh thu')
    })

    it('ô có aria-label nêu tên hàng + cột + giá trị', () => {
        const w = mount(FinoraMatrix, {props: {columns, rows}})
        const aria = w.findAll('[role="gridcell"]')[0].attributes('aria-label')
        expect(aria).toContain('Doanh thu')
        expect(aria).toContain('Q1')
        expect(aria).toContain('100')
    })

    it('giá trị thiếu hiển thị "—"', () => {
        const w = mount(FinoraMatrix, {props: {columns, rows}})
        const cells = w.findAll('[role="gridcell"]')
        expect(cells[3].text()).toBe('—')
    })

    it('mũi tên phím điều hướng focus giữa các ô', async () => {
        const w = mount(FinoraMatrix, {props: {columns, rows}})
        const cells = w.findAll('[role="gridcell"]')
        expect(cells[0].attributes('tabindex')).toBe('0')
        await cells[0].trigger('keydown', {key: 'ArrowRight'})
        expect(w.findAll('[role="gridcell"]')[1].attributes('tabindex')).toBe('0')
        expect(w.findAll('[role="gridcell"]')[0].attributes('tabindex')).toBe('-1')
    })

    it('mũi tên xuống chuyển sang hàng kế tiếp', async () => {
        const w = mount(FinoraMatrix, {props: {columns, rows}})
        await w.findAll('[role="gridcell"]')[0].trigger('keydown', {key: 'ArrowDown'})
        expect(w.findAll('[role="gridcell"]')[2].attributes('tabindex')).toBe('0')
    })

    it('click ô phát update:select với rowId + colKey', async () => {
        const w = mount(FinoraMatrix, {props: {columns, rows}})
        await w.findAll('[role="gridcell"]')[1].trigger('click')
        expect(w.emitted('update:select')?.[0]).toEqual([{rowId: 'r1', colKey: 'q2'}])
    })

    it('click lại cùng ô thì bỏ chọn', async () => {
        const w = mount(FinoraMatrix, {props: {columns, rows}})
        await w.findAll('[role="gridcell"]')[1].trigger('click')
        await w.findAll('[role="gridcell"]')[1].trigger('click')
        expect(w.emitted('update:select')?.[1]).toEqual([null])
    })

    it('ô được chọn có aria-selected="true"', async () => {
        const w = mount(FinoraMatrix, {
            props: {columns, rows, select: {rowId: 'r1', colKey: 'q1'}},
        })
        const cells = w.findAll('[role="gridcell"]')
        expect(cells[0].attributes('aria-selected')).toBe('true')
        expect(cells[1].attributes('aria-selected')).toBe('false')
    })

    it('heat banding gán lớp màu theo dải giá trị', () => {
        const w = mount(FinoraMatrix, {props: {columns, rows, heat: true, heatBands: 4}})
        const heatCells = w.findAll('[role="gridcell"]').filter(c =>
            c.classes().some(cl => cl.startsWith('finora-matrix__cell--heat-'))
        )
        expect(heatCells.length).toBeGreaterThan(0)
    })

    it('hiển thị trạng thái rỗng khi không có hàng', () => {
        const w = mount(FinoraMatrix, {props: {columns, rows: []}})
        expect(w.find('.finora-matrix__empty').exists()).toBe(true)
    })
})
