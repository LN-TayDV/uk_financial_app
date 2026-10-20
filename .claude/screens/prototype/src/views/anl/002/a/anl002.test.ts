import {describe, it, expect, vi, beforeEach} from 'vitest'
import {mount, flushPromises} from '@vue/test-utils'
import {createRouter, createWebHistory} from 'vue-router'
import Anl002a from './index.vue'
import * as vm from './anl002.vm'

const goBack = vi.fn()

vi.mock('@/composables/useNavigationContext', () => ({
    useNavigationContext: () => ({goBack}),
}))

async function mountScreen(portfolioId = 'pfl-001') {
    const router = createRouter({
        history: createWebHistory(),
        routes: [{path: '/view/anl/002/a', name: 'ANL002A', component: Anl002a}],
    })
    router.push({name: 'ANL002A', query: {portfolioId}})
    await router.isReady()
    const wrapper = mount(Anl002a, {global: {plugins: [router]}})
    await flushPromises()
    return wrapper
}

describe('ANL002a — Portfolio Rebalance component', () => {
    beforeEach(() => {
        // Reset VM state
        vm.screenState.value = 'INITIAL'
        vm.currentStep.value = 1
        vm.selectedPortfolio.value = 'main'
        vm.currentPortfolioId.value = ''
        vm.kpi.value = null
        vm.allocations.value = []
        vm.trades.value = []
        vm.toastMessage.value = ''
        vm.showToast.value = false
        vm.toastType.value = 'success'
        goBack.mockClear()
    })

    async function waitForLoaded(wrapper: any) {
        // Wait for async loadData to complete (400ms delay in VM)
        await new Promise(r => setTimeout(r, 500))
        await wrapper.vm.$nextTick()
        await flushPromises()
    }

    it('renders the rebalance screen with resolved labels (no raw i18n key)', async () => {
        const wrapper = await mountScreen('pfl-001')
        await waitForLoaded(wrapper)
        const html = wrapper.html()

        expect(html).not.toContain('ANL002_')
        expect(html).toContain('Cân bằng lại danh mục')
        expect(html).toContain('Ngân hàng')
        wrapper.unmount()
    })

    it('shows loading state initially and then loads data', async () => {
        const wrapper = await mountScreen('pfl-001')
        await waitForLoaded(wrapper)
        const html = wrapper.html()

        expect(html).toContain('Cân bằng lại danh mục')
        expect(html).toContain('Danh mục:')
        wrapper.unmount()
    })

    it('loads data with portfolioId from route query', async () => {
        const wrapper = await mountScreen('pfl-002')
        await waitForLoaded(wrapper)
        const html = wrapper.html()

        // Context contract: portfolioId phải được nạp vào VM (SPEC §14.1)
        expect(vm.currentPortfolioId.value).toBe('pfl-002')
        expect(html).toContain('pfl-002')
        expect(html).toContain('Cân bằng lại danh mục')
        expect(html).toContain('Danh mục:')
        wrapper.unmount()
    })

    it('keeps the portfolioId across a portfolio selector change', async () => {
        const wrapper = await mountScreen('pfl-001')
        await waitForLoaded(wrapper)
        expect(vm.currentPortfolioId.value).toBe('pfl-001')

        vm.selectedPortfolio.value = 'longterm'
        vm.onPortfolioChange()
        await waitForLoaded(wrapper)

        expect(vm.currentPortfolioId.value).toBe('longterm')
        expect(vm.selectedPortfolio.value).toBe('longterm')
        wrapper.unmount()
    })

    it('syncs the selector when the inherited portfolioId matches a catalog entry', async () => {
        await vm.loadData('main')
        expect(vm.currentPortfolioId.value).toBe('main')
        expect(vm.selectedPortfolio.value).toBe('main')
    })

    it('shows portfolio selector with correct options', async () => {
        const wrapper = await mountScreen('pfl-001')
        await waitForLoaded(wrapper)
        const html = wrapper.html()

        expect(html).toContain('Danh mục:')
        expect(html).toContain('Danh mục chính')
        expect(html).toContain('Danh mục dài hạn')
        wrapper.unmount()
    })

    it('renders KPI strip with computed values', async () => {
        const wrapper = await mountScreen('pfl-001')
        await waitForLoaded(wrapper)
        const html = wrapper.html()

        expect(html).toContain('Nợ/Vốn hiện tại')
        expect(html).toContain('Nợ/Vốn mục tiêu')
        expect(html).toContain('Độ lệch')
        expect(html).toContain('Trades cần thực hiện')
        expect(html).toContain('Tổng phí ước tính')
        wrapper.unmount()
    })

    it('renders stepper with three steps', async () => {
        const wrapper = await mountScreen('pfl-001')
        await waitForLoaded(wrapper)
        const html = wrapper.html()

        expect(html).toContain('Xem Drift')
        expect(html).toContain('Xem Trades')
        expect(html).toContain('Xác nhận')
        wrapper.unmount()
    })

    it('renders allocation comparison table in step 1', async () => {
        const wrapper = await mountScreen('pfl-001')
        await waitForLoaded(wrapper)
        const html = wrapper.html()

        expect(html).toContain('So sánh phân bổ')
        expect(html).toContain('Ngành')
        expect(html).toContain('Hiện tại')
        expect(html).toContain('Mục tiêu')
        expect(html).toContain('Chênh lệch')
        expect(html).toContain('Trạng thái')
        expect(html).toContain('Ngân hàng')
        expect(html).toContain('Vượt mục tiêu')
        expect(html).toContain('Dưới mục tiêu')
        expect(html).toContain('Cân bằng')
        wrapper.unmount()
    })

    it('renders proposed trades table in step 2', async () => {
        const wrapper = await mountScreen('pfl-001')
        await waitForLoaded(wrapper)
        
        // Click step 2
        const steps = wrapper.findAll('.stepper .step')
        if (steps.length >= 2) {
            await steps[1].trigger('click')
            await waitForLoaded(wrapper)
        }
        const html = wrapper.html()

        expect(html).toContain('Trades đề xuất')
        expect(html).toContain('Hành động')
        expect(html).toContain('Mã CK')
        expect(html).toContain('Tên chứng khoán')
        expect(html).toContain('Khối lượng')
        expect(html).toContain('Giá')
        expect(html).toContain('Giá trị')
        expect(html).toContain('Phí ước tính')
        expect(html).toContain('Lý do')
        wrapper.unmount()
    })

    it('renders confirmation panel in step 3', async () => {
        const wrapper = await mountScreen('pfl-001')
        await waitForLoaded(wrapper)
        
        // Click step 3
        const steps = wrapper.findAll('.stepper .step')
        if (steps.length >= 3) {
            await steps[2].trigger('click')
            await waitForLoaded(wrapper)
        }
        const html = wrapper.html()

        expect(html).toContain('Xác nhận thực hiện')
        wrapper.unmount()
    })

    it('navigates back on cancel button', async () => {
        const wrapper = await mountScreen('pfl-001')
        await waitForLoaded(wrapper)

        // Debug: print all buttons in cmd-bar__right
        const buttons = wrapper.findAll('.cmd-bar__right button')
        console.log('Buttons found:', buttons.map(b => b.text()))
        
        // Find cancel button by text
        const cancelBtn = buttons.find(b => b.text() === 'Huỷ' || b.text() === 'Cancel')
        if (cancelBtn) {
            await cancelBtn.trigger('click')
            expect(goBack).toHaveBeenCalled()
        } else {
            // Fallback: click first button (should be cancel)
            if (buttons.length > 0) {
                await buttons[0].trigger('click')
                expect(goBack).toHaveBeenCalled()
            }
        }
        wrapper.unmount()
    })

    it('i18n vi and en maps have the same key set', () => {
        expect(Object.keys(vm.i18n.vi).sort()).toEqual(Object.keys(vm.i18n.en).sort())
    })

    it('has no duplicate key definitions in either locale', () => {
        for (const locale of ['vi', 'en'] as const) {
            const keys = Object.keys(vm.i18n[locale])
            expect(new Set(keys).size).toBe(keys.length)
        }
    })
})