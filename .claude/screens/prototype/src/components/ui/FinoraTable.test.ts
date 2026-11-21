import {describe, expect, it} from 'vitest'
import {mount} from '@vue/test-utils'
import FinoraTable from './FinoraTable.vue'

const columns = [
    {key: 'name', label: 'Tên', sortable: true},
    {key: 'revenue', label: 'Doanh thu', format: 'currency' as const, align: 'right' as const},
    {key: 'margin', label: 'Biên lợi nhuận', format: 'percent' as const},
    {key: 'delta', label: 'Δ YoY', format: 'delta' as const, valueKey: 'revenue', baseKey: 'prevRevenue'},
    {key: 'status', label: 'Trạng thái', format: 'status' as const},
]

const data = [
    {id: 1, name: 'Công ty A', revenue: 1_000_000, prevRevenue: 800_000, margin: 12.5, status: 'Hoàn thành'},
    {id: 2, name: 'Công ty B', revenue: null, prevRevenue: 500_000, margin: null, status: 'Đang xử lý'},
    {id: 3, name: 'Công ty C', revenue: 250_000, prevRevenue: 250_000, margin: 0, status: 'Chờ'},
]

function mountTable(props: Record<string, unknown> = {}) {
    return mount(FinoraTable, {
        props: {columns, data, ...props},
    })
}

describe('FinoraTable — ô tài chính & khả năng tiếp cận', () => {
    describe('Tiền tệ & phần trăm', () => {
        it('ô tiền dùng định dạng có currency code, không phải chuỗi ₫ tự dính', () => {
            const w = mountTable()
            const cell = w.findAll('tbody tr')[0].findAll('td')[1]
            expect(cell.text()).toMatch(/1\.000\.000/)
            expect(cell.text()).toMatch(/₫|VND/)
        })

        it('ô tiền thiếu → "—" chứ không phải 0', () => {
            const w = mountTable()
            const cell = w.findAll('tbody tr')[1].findAll('td')[1]
            expect(cell.text()).toBe('—')
            expect(cell.text()).not.toContain('0')
        })

        it('ô phần trăm thiếu → "—"', () => {
            const w = mountTable()
            const cell = w.findAll('tbody tr')[1].findAll('td')[2]
            expect(cell.text()).toBe('—')
        })
    })

    describe('Δ (biến động) — ô mới của P3', () => {
        it('tính Δ% từ giá trị gốc và gắn tone dương (ngôn ngữ vi mặc định)', () => {
            const w = mountTable()
            const cell = w.findAll('tbody tr')[0].findAll('td')[3]
            expect(cell.text()).toContain('+25,00%')
            expect(cell.find('.finora-delta--positive').exists()).toBe(true)
        })

        it('Δ âm → tone âm', () => {
            const w = mountTable({data: [{id: 9, name: 'X', revenue: 100, prevRevenue: 200, margin: 1, status: 'ok'}]})
            const cell = w.findAll('tbody tr')[0].findAll('td')[3]
            expect(cell.text()).toContain('-50,00%')
            expect(cell.find('.finora-delta--negative').exists()).toBe(true)
        })

        it('Δ bằng 0 → tone trung tính, không phải dương', () => {
            const w = mountTable({data: [{id: 9, name: 'X', revenue: 100, prevRevenue: 100, margin: 1, status: 'ok'}]})
            const cell = w.findAll('tbody tr')[0].findAll('td')[3]
            expect(cell.text()).toContain('0,00%')
            expect(cell.find('.finora-delta--flat').exists()).toBe(true)
        })

        it('Δ khi mẫu số bằng 0 → "—" (không phải 0%)', () => {
            const w = mountTable({data: [{id: 9, name: 'X', revenue: 100, prevRevenue: 0, margin: 1, status: 'ok'}]})
            const cell = w.findAll('tbody tr')[0].findAll('td')[3]
            expect(cell.text()).toBe('—')
        })

        it('Δ thiếu dữ liệu → "—"', () => {
            const w = mountTable({data: [{id: 9, name: 'X', revenue: null, prevRevenue: 100, margin: 1, status: 'ok'}]})
            const cell = w.findAll('tbody tr')[0].findAll('td')[3]
            expect(cell.text()).toBe('—')
        })

        it('Δ có aria-label mô tả giá trị', () => {
            const w = mountTable()
            const cell = w.findAll('tbody tr')[0].findAll('td')[3]
            expect(cell.find('.finora-delta').attributes('aria-label')).toContain('Δ YoY')
        })
    })

    describe('ARIA (P1 F-B-02)', () => {
        it('cột sắp xếp được có aria-sort', () => {
            const w = mountTable()
            const th = w.findAll('thead th')[0]
            expect(th.attributes('aria-sort')).toBe('none')
        })

        it('aria-sort cập nhật khi sắp xếp', async () => {
            const w = mountTable()
            await w.findAll('thead th')[0].trigger('click')
            expect(w.findAll('thead th')[0].attributes('aria-sort')).toBe('ascending')
            await w.findAll('thead th')[0].trigger('click')
            expect(w.findAll('thead th')[0].attributes('aria-sort')).toBe('descending')
        })

        it('cột không sắp xếp được không có aria-sort', () => {
            const w = mountTable()
            expect(w.findAll('thead th')[1].attributes('aria-sort')).toBeUndefined()
        })

        it('có live region thông báo thay đổi', async () => {
            const w = mountTable()
            const live = w.find('[role="status"]')
            expect(live.exists()).toBe(true)
            await w.findAll('thead th')[0].trigger('click')
            expect(live.text()).not.toBe('')
        })

        it('nút phân trang có aria-label', () => {
            const w = mountTable()
            const buttons = w.findAll('.pagination-controls button')
            expect(buttons[0].attributes('aria-label')).toBeTruthy()
            expect(buttons[buttons.length - 1].attributes('aria-label')).toBeTruthy()
        })

        it('trang hiện tại có aria-current="page"', async () => {
            const w = mountTable({pageSize: 1, showPagination: true})
            const active = w.findAll('.pagination-controls button').filter(b => b.attributes('aria-current') === 'page')
            expect(active).toHaveLength(1)
        })
    })

    describe('Hành vi cũ không hồi quy', () => {
        it('phát sự kiện sort', async () => {
            const w = mountTable()
            await w.findAll('thead th')[0].trigger('click')
            expect(w.emitted('sort')?.[0]).toEqual(['name', 'asc'])
        })

        it('hiển thị trạng thái rỗng', () => {
            const w = mountTable({data: []})
            expect(w.find('.empty-state').exists()).toBe(true)
        })

        it('hiển thị skeleton khi loading', () => {
            const w = mountTable({loading: true})
            expect(w.findAll('.skeleton-cell').length).toBeGreaterThan(0)
        })

        it('slot cell- ghi đè giá trị mặc định', () => {
            const w = mount(FinoraTable, {
                props: {columns, data},
                slots: {'cell-name': '<template #cell-name="{ row }"><b class="custom">{{ row.name }}</b></template>'},
            })
            expect(w.find('.custom').exists()).toBe(true)
        })
    })
})
