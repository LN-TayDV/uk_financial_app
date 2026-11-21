import {describe, it, expect, vi, beforeEach} from 'vitest'
import {mount, flushPromises} from '@vue/test-utils'
import {createRouter, createWebHistory} from 'vue-router'
import Pfl002a from './index.vue'
import * as vm from './pfl002.vm'

const navigateToChild = vi.fn()
const goBack = vi.fn()
const openModal = vi.fn()

vi.mock('@/composables/useNavigationContext', () => ({
    useNavigationContext: () => ({navigateToChild, goBack, updateCurrentParams: vi.fn()}),
}))

vi.mock('@/composables/useModalHost', () => ({
    useModalHost: () => ({openModal}),
}))

async function mountScreen(portfolioId = 'pfl-001') {
    const router = createRouter({
        history: createWebHistory(),
        routes: [{path: '/view/pfl/002/a', name: 'PFL002A', component: Pfl002a}],
    })
    router.push({name: 'PFL002A', query: {portfolioId}})
    await router.isReady()
    const wrapper = mount(Pfl002a, {global: {plugins: [router]}})
    await flushPromises()
    return wrapper
}

describe('PFL002a — Portfolio Detail component', () => {
    beforeEach(() => {
        vm.initPortfolioData('pfl-001')
        vm.activeTab.value = 'overview'
        vm.closeDeleteConfirm()
        navigateToChild.mockClear()
        goBack.mockClear()
        openModal.mockClear()
    })

    it('renders the portfolio with resolved labels (no raw i18n key)', async () => {
        const wrapper = await mountScreen('pfl-001')
        const html = wrapper.html()

        expect(html).not.toContain('PFL002A_')
        expect(html).toContain('Danh mục chính')
        expect(html).toContain('Tổng giá trị tài sản ròng')
        wrapper.unmount()
    })

    it('shows the not-found state for an unknown portfolioId with a back action', async () => {
        const wrapper = await mountScreen('pfl-unknown')
        const html = wrapper.html()

        expect(html).toContain('Không tìm thấy danh mục')
        expect(html).not.toContain('Tổng giá trị tài sản ròng')

        await wrapper.find('.error-state .btn').trigger('click')
        expect(goBack).toHaveBeenCalled()
        wrapper.unmount()
    })

    it('switches to the Positions inline tab panel when the Positions tab is clicked', async () => {
        const wrapper = await mountScreen('pfl-001')
        const tabs = wrapper.findAll('.tabs .tab')
        const positionsTab = tabs.find(tab => tab.text() === 'Vị thế đầu tư')!

        await positionsTab.trigger('click')
        expect(vm.activeTab.value).toBe('positions')
        expect(navigateToChild).not.toHaveBeenCalled()
        wrapper.unmount()
    })

    it('switches to the Transactions inline tab panel when the Transactions tab is clicked', async () => {
        const wrapper = await mountScreen('pfl-001')
        const tabs = wrapper.findAll('.tabs .tab')
        const transactionsTab = tabs.find(tab => tab.text() === 'Giao dịch')!

        await transactionsTab.trigger('click')
        expect(vm.activeTab.value).toBe('transactions')
        expect(navigateToChild).not.toHaveBeenCalled()
        wrapper.unmount()
    })

    it('switches the Allocation tab inline without navigating', async () => {
        const wrapper = await mountScreen('pfl-001')
        const tabs = wrapper.findAll('.tabs .tab')
        const allocationTab = tabs.find(tab => tab.text() === 'Phân bổ tài sản')!

        await allocationTab.trigger('click')
        await flushPromises()

        expect(navigateToChild).not.toHaveBeenCalled()
        expect(wrapper.html()).toContain('Mục tiêu vs Thực tế (Sector)')
        wrapper.unmount()
    })

    it('navigates to ANL-002a from the rebalance button', async () => {
        const wrapper = await mountScreen('pfl-001')
        const allocationTab = wrapper.findAll('.tabs .tab').find(tab => tab.text() === 'Phân bổ tài sản')!
        await allocationTab.trigger('click')
        await flushPromises()

        const rebalanceBtn = wrapper.find('.rebalance-panel .btn--primary')
        expect(rebalanceBtn.exists()).toBe(true)
        await rebalanceBtn.trigger('click')

        expect(navigateToChild).toHaveBeenCalledWith('ANL002A', {portfolioId: 'pfl-001'})
        wrapper.unmount()
    })

    it('applies the edit payload returned by the PFL-002b modal to the portfolio', async () => {
        openModal.mockImplementation(async (_component, _props, events) => {
            events.saved({
                id: 'pfl-001',
                name: 'Danh mục chính (đã sửa)',
                description: 'mô tả mới',
                currency: 'VND',
                status: 'ACTIVE',
                cashBalance: 0,
                positionCount: 0
            })
            return undefined
        })

        const wrapper = await mountScreen('pfl-001')
        const editBtn = wrapper.findAll('.screen-actions .btn').find(b => b.text() === 'Sửa')!
        await editBtn.trigger('click')
        await flushPromises()

        expect(openModal).toHaveBeenCalledTimes(1)
        expect(openModal.mock.calls[0][1]).toMatchObject({mode: 'EDIT', portfolioId: 'pfl-001'})
        expect(vm.livePortfolio.value.name).toBe('Danh mục chính (đã sửa)')
        expect(wrapper.html()).toContain('Danh mục chính (đã sửa)')
        wrapper.unmount()
    })

    it('deactivates the portfolio and returns to the parent screen on delete confirm', async () => {
        const wrapper = await mountScreen('pfl-001')
        const deleteBtn = wrapper.findAll('.screen-actions .btn').find(b => b.text() === 'Xóa')!
        await deleteBtn.trigger('click')
        await flushPromises()

        expect(wrapper.find('.modal--danger').exists()).toBe(true)
        expect(wrapper.find('.modal__title').text()).toBe('Xác nhận xóa danh mục')

        await wrapper.find('.modal__footer .btn--danger').trigger('click')
        await flushPromises()

        expect(vm.livePortfolio.value.status).toBe('INACTIVE')
        expect(goBack).toHaveBeenCalled()
        wrapper.unmount()
    })

    it('goes back to the parent screen from the back button', async () => {
        const wrapper = await mountScreen('pfl-001')
        await wrapper.find('.btn--back').trigger('click')
        expect(goBack).toHaveBeenCalledTimes(1)
        wrapper.unmount()
    })
})
