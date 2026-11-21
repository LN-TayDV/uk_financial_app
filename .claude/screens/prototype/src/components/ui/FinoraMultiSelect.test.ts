import {describe, expect, it} from 'vitest'
import {mount} from '@vue/test-utils'
import FinoraMultiSelect from './FinoraMultiSelect.vue'

const options = [
    {value: 'a', label: 'Alpha'},
    {value: 'b', label: 'Beta'},
    {value: 'c', label: 'Gamma'},
]

function mountMulti(props: Record<string, unknown> = {}) {
    return mount(FinoraMultiSelect, {
        props: {options, modelValue: [], ...props},
    })
}

describe('FinoraMultiSelect — chọn nhiều có quản lý', () => {
    it('render mỗi option thành một checkbox', () => {
        const w = mountMulti()
        expect(w.findAll('input[type="checkbox"]')).toHaveLength(options.length)
    })

    it('checkbox đã chọn được đánh dấu checked', () => {
        const w = mountMulti({modelValue: ['b']})
        const checks = w.findAll('input[type="checkbox"]')
        expect((checks[1].element as HTMLInputElement).checked).toBe(true)
        expect((checks[0].element as HTMLInputElement).checked).toBe(false)
    })

    it('bỏ chọn một option → phát update:modelValue', async () => {
        const w = mountMulti({modelValue: ['a']})
        await w.findAll('input[type="checkbox"]')[0].trigger('change')
        expect(w.emitted('update:modelValue')?.[0]).toEqual([[]])
    })

    it('chọn một option → thêm vào mảng', async () => {
        const w = mountMulti({modelValue: ['a']})
        await w.findAll('input[type="checkbox"]')[1].trigger('change')
        expect(w.emitted('update:modelValue')?.[0]).toEqual([['a', 'b']])
    })

    it('nút chọn tất cả có role="checkbox" với aria-checked', () => {
        const w = mountMulti()
        const all = w.find('[role="checkbox"]')
        expect(all.attributes('aria-checked')).toBe('false')
    })

    it('aria-checked="mixed" khi chọn một phần', () => {
        const w = mountMulti({modelValue: ['a']})
        expect(w.find('[role="checkbox"]').attributes('aria-checked')).toBe('mixed')
    })

    it('aria-checked="true" khi chọn hết', () => {
        const w = mountMulti({modelValue: ['a', 'b', 'c']})
        expect(w.find('[role="checkbox"]').attributes('aria-checked')).toBe('true')
    })

    it('bấm chọn tất cả → phát mảng đầy đủ', async () => {
        const w = mountMulti()
        await w.find('[role="checkbox"]').trigger('click')
        expect(w.emitted('update:modelValue')?.[0]).toEqual([['a', 'b', 'c']])
    })

    it('bấm bỏ chọn tất cả → phát mảng rỗng', async () => {
        const w = mountMulti({modelValue: ['a', 'b', 'c']})
        await w.find('[role="checkbox"]').trigger('click')
        expect(w.emitted('update:modelValue')?.[0]).toEqual([[]])
    })

    it('hiển thị số lượng đã chọn', () => {
        const w = mountMulti({modelValue: ['a', 'b']})
        expect(w.find('.finora-multi__count').text()).toBe('2')
    })

    it('mỗi checkbox có aria-label bằng label của option', () => {
        const w = mountMulti()
        expect(w.findAll('input[type="checkbox"]')[0].attributes('aria-label')).toBe('Alpha')
    })
})
