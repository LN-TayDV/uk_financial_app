import {describe, it, expect, vi} from 'vitest'
import {mount} from '@vue/test-utils'
import {createRouter, createWebHistory} from 'vue-router'
import Pfl002f from './index.vue'

vi.mock('@/composables/useNavigationContext', () => ({
    useNavigationContext: () => ({goBack: vi.fn()}),
}))

function buildRouter(query: Record<string, string>) {
    const router = createRouter({
        history: createWebHistory(),
        routes: [{path: '/view/pfl/002/f', name: 'PFL002F', component: Pfl002f}],
    })
    router.push({name: 'PFL002F', query})
    return router
}

describe('PFL002f — Transaction Detail component', () => {
    it('mounts and renders loaded transaction with Vietnamese labels (no raw i18n key)', async () => {
        const router = buildRouter({transactionId: 'TXN-002', portfolioId: 'pf-001'})
        await router.isReady()
        const wrapper = mount(Pfl002f, {global: {plugins: [router]}})
        await wrapper.vm.$nextTick()

        const html = wrapper.html()
        expect(html).not.toContain('PFL002F_')
        expect(html).toContain('VNM')
        expect(html).toContain('Bán')
        expect(html).toContain('4.500.000 đ') // executedValue
        expect(html).toContain('250.000 đ') // realizedGain
        wrapper.unmount()
    })

    it('renders cash transaction (DEPOSIT/WITHDRAW) without symbol gracefully', async () => {
        const router = buildRouter({transactionId: 'TXN-007', portfolioId: 'pf-001'})
        await router.isReady()
        const wrapper = mount(Pfl002f, {global: {plugins: [router]}})
        await wrapper.vm.$nextTick()

        const html = wrapper.html()
        expect(html).not.toContain('PFL002F_')
        expect(html).toContain('Nạp tiền')
        // No symbol for cash transaction -> em dash placeholder
        expect(html).toContain('—')
        wrapper.unmount()
    })

    it('does not get stuck on loading when transaction id does not exist', async () => {
        const router = buildRouter({transactionId: 'TXN-999', portfolioId: 'pf-001'})
        await router.isReady()
        const wrapper = mount(Pfl002f, {global: {plugins: [router]}})
        await wrapper.vm.$nextTick()

        const html = wrapper.html()
        expect(html).not.toContain('PFL002F_')
        expect(html).not.toContain('TXN-001')
        wrapper.unmount()
    })

    it('renders back button', async () => {
        const router = buildRouter({transactionId: 'TXN-001', portfolioId: 'pf-001'})
        await router.isReady()
        const wrapper = mount(Pfl002f, {global: {plugins: [router]}})
        await wrapper.vm.$nextTick()

        const backBtn = wrapper.find('button.btn--outline.btn--sm')
        expect(backBtn.exists()).toBe(true)
        wrapper.unmount()
    })
})
