import {describe, it, expect, vi, beforeEach} from 'vitest'
import {mount, flushPromises} from '@vue/test-utils'
import {createRouter, createWebHistory} from 'vue-router'
import Pfl001a from './index.vue'
import * as vm from './pfl001.vm'

const navigateToChild = vi.fn()
const goBack = vi.fn()
const updateCurrentParams = vi.fn()
const openModal = vi.fn()

vi.mock('@/composables/useNavigationContext', () => ({
    useNavigationContext: () => ({navigateToChild, goBack, updateCurrentParams}),
}))

vi.mock('@/composables/useModalHost', () => ({
    useModalHost: () => ({openModal}),
}))

function buildRouter(query: Record<string, string> = {}) {
    const router = createRouter({
        history: createWebHistory(),
        routes: [{path: '/view/pfl/001/a', name: 'PFL001A', component: Pfl001a}],
    })
    router.push({name: 'PFL001A', query})
    return router
}

async function mountScreen(query: Record<string, string> = {}) {
    const router = buildRouter(query)
    await router.isReady()
    const wrapper = mount(Pfl001a, {global: {plugins: [router]}})
    await flushPromises()
    return wrapper
}

describe('PFL001a — Portfolio List component', () => {
    beforeEach(() => {
        // VM state là module-level → reset trước mỗi case để test độc lập.
        vm.resetMockData()
        vm.clearSelection()
        vm.searchQuery.value = ''
        vm.statusFilter.value = ''
        vm.currencyFilter.value = ''
        vm.currentPage.value = 1
        vm.closeDeleteModal()

        navigateToChild.mockClear()
        goBack.mockClear()
        updateCurrentParams.mockClear()
        openModal.mockClear()
    })

    it('renders the portfolio rows with resolved Vietnamese labels (no raw i18n key)', async () => {
        const wrapper = await mountScreen()
        const html = wrapper.html()

        expect(html).not.toContain('PFL001_')
        expect(html).toContain('Danh mục chính')
        expect(html).toContain('Danh mục dài hạn')
        expect(html).toContain('Danh mục ngắn hạn')
        expect(wrapper.findAll('tbody tr').length).toBe(3)
        wrapper.unmount()
    })

    it('uses the correct column headers (no actions column)', async () => {
        const wrapper = await mountScreen()
        const headers = wrapper.findAll('thead th').map(th => th.text())

        expect(headers).toContain('Tên danh mục')
        expect(headers).toContain('Giá trị (đ)')
        expect(headers).not.toContain('Hành động')
        expect(headers.length).toBe(8)
        wrapper.unmount()
    })

    it('filters the table when typing in the search box', async () => {
        const wrapper = await mountScreen()
        const search = wrapper.find('input[type="search"]')

        await search.setValue('dài hạn')
        await flushPromises()

        const rows = wrapper.findAll('tbody tr')
        expect(rows.length).toBe(1)
        expect(rows[0].text()).toContain('Danh mục dài hạn')
        wrapper.unmount()
    })

    it('filters the table by status select', async () => {
        const wrapper = await mountScreen()
        const status = wrapper.find('#pfl001-status')

        await status.setValue('INACTIVE')
        await flushPromises()

        const rows = wrapper.findAll('tbody tr')
        expect(rows.length).toBe(1)
        expect(rows[0].text()).toContain('Danh mục ngắn hạn')
        wrapper.unmount()
    })

    it('shows the empty state with the right column span when no row matches', async () => {
        const wrapper = await mountScreen()
        await wrapper.find('input[type="search"]').setValue('khong-ton-tai')
        await flushPromises()

        const empty = wrapper.find('td.pfl001__empty')
        expect(empty.exists()).toBe(true)
        expect(empty.attributes('colspan')).toBe('8')
        wrapper.unmount()
    })

    it('restores filters from the route query', async () => {
        const wrapper = await mountScreen({search: 'ngắn hạn'})
        await flushPromises()

        const rows = wrapper.findAll('tbody tr')
        expect(rows.length).toBe(1)
        expect(rows[0].text()).toContain('Danh mục ngắn hạn')
        wrapper.unmount()
    })

    it('enables the bulk delete button only when a row is selected, and deletes the selection', async () => {
        const wrapper = await mountScreen()
        const bulkBtn = wrapper.find('.pfl001__btn--danger')
        expect(bulkBtn.attributes('disabled')).toBeDefined()

        const rowCheckbox = wrapper.findAll('tbody input[type="checkbox"]')[0]
        await rowCheckbox.setValue(true)
        await flushPromises()

        expect(wrapper.find('.pfl001__btn--danger').attributes('disabled')).toBeUndefined()
        expect(wrapper.find('.pfl001__btn--danger').text()).toContain('1')

        await wrapper.find('.pfl001__btn--danger').trigger('click')
        await flushPromises()

        const modal = wrapper.find('.modal--danger')
        expect(modal.exists()).toBe(true)
        expect(wrapper.find('.modal__title').text()).toBe('Xác nhận xóa danh mục đã chọn')

        await wrapper.find('.modal__footer .btn--danger').trigger('click')
        await flushPromises()

        const rows = wrapper.findAll('tbody tr')
        expect(rows.length).toBe(2)
        expect(wrapper.find('.pfl001__btn--danger').attributes('disabled')).toBeDefined()
        wrapper.unmount()
    })

    it('selects every row on the page from the header checkbox', async () => {
        const wrapper = await mountScreen()
        const headerCheckbox = wrapper.find('thead input[type="checkbox"]')

        await headerCheckbox.setValue(true)
        await flushPromises()

        expect(wrapper.find('.pfl001__btn--danger').text()).toContain('3')
        wrapper.unmount()
    })

    it('opens the create modal and adds the created portfolio to the table', async () => {
        openModal.mockImplementation(async (_component, _props, events) => {
            events.saved({id: 'pfl-new-1', name: 'Danh mục mới', currency: 'VND', status: 'ACTIVE'})
            return undefined
        })

        const wrapper = await mountScreen()
        await wrapper.find('.pfl001__btn--primary').trigger('click')
        await flushPromises()

        expect(openModal).toHaveBeenCalledTimes(1)
        expect(openModal.mock.calls[0][2]).toHaveProperty('saved')
        expect(wrapper.findAll('tbody tr').length).toBe(4)
        expect(wrapper.html()).toContain('Danh mục mới')
        wrapper.unmount()
    })

    it('opens the detail modal for selected rows', async () => {
        const wrapper = await mountScreen()
        
        // Select first row
        const rowCheckbox = wrapper.findAll('tbody input[type="checkbox"]')[0]
        await rowCheckbox.setValue(true)
        await flushPromises()
        
        // Click "Xem chi tiết" button in toolbar (3rd button in toolbar-right)
        const detailBtn = wrapper.findAll('.pfl001__toolbar-right .pfl001__btn')[1]
        await detailBtn.trigger('click')
        await flushPromises()

        // Detail modal is inline in template, not via openModal
        expect(wrapper.html()).toContain('Chi tiết danh mục đã chọn')
        expect(wrapper.html()).toContain('Danh mục chính')
        wrapper.unmount()
    })

    it('navigates to the PFL-002a child screen when a row is clicked', async () => {
        const wrapper = await mountScreen()
        await wrapper.findAll('tbody tr')[0].trigger('click')

        expect(navigateToChild).toHaveBeenCalledWith('PFL002A', {portfolioId: 'pfl-001'})
        wrapper.unmount()
    })

    it('goes back to the parent screen from the back button', async () => {
        const wrapper = await mountScreen()
        await wrapper.find('.pfl001__back').trigger('click')

        expect(goBack).toHaveBeenCalledTimes(1)
        wrapper.unmount()
    })

    it('keeps the filter state in the navigation params', async () => {
        const wrapper = await mountScreen()
        await wrapper.find('input[type="search"]').setValue('chính')
        await flushPromises()

        expect(updateCurrentParams).toHaveBeenCalled()
        const lastCall = updateCurrentParams.mock.calls[updateCurrentParams.mock.calls.length - 1]
        expect(lastCall[0]).toMatchObject({search: 'chính'})
        wrapper.unmount()
    })
})
