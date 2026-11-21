import {describe, expect, it} from 'vitest'
import {mount} from '@vue/test-utils'
import FinoraCombobox from './FinoraCombobox.vue'

const options = [
    {value: '2024', label: 'Năm 2024', meta: 'FY'},
    {value: '2025', label: 'Năm 2025', meta: 'FY'},
    {value: '2026', label: 'Năm 2026', meta: 'FY'},
]

function mountCombo(props: Record<string, unknown> = {}) {
    return mount(FinoraCombobox, {
        props: {options, modelValue: null, ...props},
    })
}

describe('FinoraCombobox — bộ chọn có ràng buộc', () => {
    describe('Cấu trúc ARIA combobox', () => {
        it('input mang role="combobox"', () => {
            const w = mountCombo()
            expect(w.find('input[role="combobox"]').exists()).toBe(true)
        })

        it('aria-expanded phản ánh trạng thái mở/đóng', async () => {
            const w = mountCombo()
            const input = w.find('input[role="combobox"]')
            expect(input.attributes('aria-expanded')).toBe('false')
            await input.trigger('focus')
            expect(w.find('input[role="combobox"]').attributes('aria-expanded')).toBe('true')
        })

        it('aria-controls trỏ tới listbox', async () => {
            const w = mountCombo()
            await w.find('input[role="combobox"]').trigger('focus')
            const listId = w.find('input[role="combobox"]').attributes('aria-controls')
            expect(w.find(`ul[role="listbox"]#${listId}`).exists()).toBe(true)
        })

        it('option dùng role="option" với aria-selected', async () => {
            const w = mountCombo()
            await w.find('input[role="combobox"]').trigger('focus')
            const opts = w.findAll('[role="option"]')
            expect(opts.length).toBe(options.length)
            expect(opts[0].attributes('aria-selected')).toBe('false')
        })

        it('aria-activedescendant theo option đang active', async () => {
            const w = mountCombo()
            await w.find('input[role="combobox"]').trigger('focus')
            const activeId = w.find('input[role="combobox"]').attributes('aria-activedescendant')
            expect(activeId).toBeTruthy()
            expect(w.find(`#${activeId}`).exists()).toBe(true)
        })
    })

    describe('Lọc và chọn', () => {
        it('lọc option theo từ khoá gõ vào', async () => {
            const w = mountCombo()
            await w.find('input[role="combobox"]').trigger('focus')
            await w.find('input[role="combobox"]').setValue('2026')
            expect(w.findAll('[role="option"]')).toHaveLength(1)
        })

        it('hiển thị thông báo khi không có kết quả', async () => {
            const w = mountCombo()
            await w.find('input[role="combobox"]').trigger('focus')
            await w.find('input[role="combobox"]').setValue('zzz')
            expect(w.find('.finora-combobox__empty').exists()).toBe(true)
        })

        it('chọn bằng click → phát update:modelValue', async () => {
            const w = mountCombo()
            await w.find('input[role="combobox"]').trigger('focus')
            await w.findAll('[role="option"]')[1].trigger('click')
            expect(w.emitted('update:modelValue')?.[0]).toEqual(['2025'])
        })

        it('chọn bằng phím Enter → phát update:modelValue', async () => {
            const w = mountCombo()
            await w.find('input[role="combobox"]').trigger('focus')
            await w.find('input[role="combobox"]').trigger('keydown', {key: 'ArrowDown'})
            await w.find('input[role="combobox"]').trigger('keydown', {key: 'Enter'})
            expect(w.emitted('update:modelValue')?.[0]).toBeTruthy()
        })

        it('option đang chọn được đánh dấu aria-selected', async () => {
            const w = mountCombo({modelValue: '2025'})
            await w.find('input[role="combobox"]').trigger('focus')
            const opts = w.findAll('[role="option"]')
            expect(opts[1].attributes('aria-selected')).toBe('true')
        })

        it('input hiển thị label của giá trị đang chọn', () => {
            const w = mountCombo({modelValue: '2025'})
            expect((w.find('input[role="combobox"]').element as HTMLInputElement).value).toBe('Năm 2025')
        })
    })

    describe('Ràng buộc (constrained picker)', () => {
        it('mặc định KHÔNG chấp nhận giá trị tự do ngoài danh sách', async () => {
            const w = mountCombo()
            await w.find('input[role="combobox"]').trigger('focus')
            await w.find('input[role="combobox"]').setValue('không có trong danh sách')
            await w.find('input[role="combobox"]').trigger('blur')
            expect(w.emitted('update:modelValue')).toBeUndefined()
        })

        it('allowCustom = true thì chấp nhận giá trị tự do', async () => {
            const w = mountCombo({allowCustom: true})
            await w.find('input[role="combobox"]').trigger('focus')
            await w.find('input[role="combobox"]').setValue('giá trị mới')
            await w.find('input[role="combobox"]').trigger('blur')
            expect(w.emitted('update:modelValue')?.[0]).toEqual(['giá trị mới'])
        })

        it('Escape đóng listbox và trả input về giá trị đã chọn', async () => {
            const w = mountCombo({modelValue: '2025'})
            await w.find('input[role="combobox"]').trigger('focus')
            await w.find('input[role="combobox"]').setValue('2026')
            await w.find('input[role="combobox"]').trigger('keydown', {key: 'Escape'})
            expect(w.find('ul[role="listbox"]').exists()).toBe(false)
            expect((w.find('input[role="combobox"]').element as HTMLInputElement).value).toBe('Năm 2025')
        })

        it('disabled thì input bị vô hiệu hoá', () => {
            const w = mountCombo({disabled: true})
            expect(w.find('input[role="combobox"]').attributes('disabled')).toBeDefined()
        })
    })
})
