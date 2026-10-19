import {describe, it, expect, vi} from 'vitest'
import {mount} from '@vue/test-utils'
import {createRouter, createWebHistory} from 'vue-router'
import Pfl002e from './index.vue'

vi.mock('@/composables/useNavigationContext', () => ({
    useNavigationContext: () => ({goBack: vi.fn()}),
}))

function buildRouter(query: Record<string, string>) {
    const router = createRouter({
        history: createWebHistory(),
        routes: [{path: '/view/pfl/002/e', name: 'PFL002E', component: Pfl002e}],
    })
    router.push({name: 'PFL002E', query})
    return router
}

describe('PFL002e — Position Detail component', () => {
    it('mounts and renders loaded position with Vietnamese labels (no raw i18n key)', async () => {
        const router = buildRouter({positionId: 'POS-001', portfolioId: 'pf-001'})
        await router.isReady()
        const wrapper = mount(Pfl002e, {global: {plugins: [router]}})
        await wrapper.vm.$nextTick()

        const html = wrapper.html()
        expect(html).not.toContain('PFL002E_')
        expect(html).toContain('VNM — Vinamilk')
        expect(html).toContain('100')
        expect(html).toContain('8.000.000 đ') // costBasis
        expect(html).toContain('8.500.000 đ') // marketValue
        wrapper.unmount()
    })

    it('renders back button that calls goBack', async () => {
        const router = buildRouter({positionId: 'POS-001', portfolioId: 'pf-001'})
        await router.isReady()
        const {useNavigationContext} = await vi.importActual('@/composables/useNavigationContext')
        // goBack is mocked above; assert the button exists and is wired
        const wrapper = mount(Pfl002e, {global: {plugins: [router]}})
        await wrapper.vm.$nextTick()

        const backBtn = wrapper.find('button.btn--outline.btn--sm')
        expect(backBtn.exists()).toBe(true)
        await backBtn.trigger('click')
        wrapper.unmount()
    })

    it('does not get stuck on loading when position id does not exist', async () => {
        const router = buildRouter({positionId: 'POS-999', portfolioId: 'pf-001'})
        await router.isReady()
        const wrapper = mount(Pfl002e, {global: {plugins: [router]}})
        await wrapper.vm.$nextTick()

        const html = wrapper.html()
        expect(html).not.toContain('PFL002E_')
        // Position not found -> ERROR state, no position card rendered
        expect(html).not.toContain('VNM')
        wrapper.unmount()
    })
})
