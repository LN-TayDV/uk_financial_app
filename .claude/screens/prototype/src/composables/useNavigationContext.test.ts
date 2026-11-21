import {describe, it, expect, beforeEach} from 'vitest'
import {createRouter, createWebHistory, type RouteComponent} from 'vue-router'
import {mount} from '@vue/test-utils'
import {setNavigationRoutes, navigateToChild, navigationState, canEnter} from './useNavigationContext'
import {resetScreenTreeCache} from '@/navigation/screen-tree'

const PFL001A = {template: '<div>PFL001A</div>'}
const PFL002A = {
    template: '<div>PFL002A {{ $route.query.portfolioId }}</div>',
} as unknown as RouteComponent

function buildRouter() {
    return createRouter({
        history: createWebHistory(),
        routes: [
            {
                path: '/view/pfl/001/a',
                name: 'PFL001A',
                component: PFL001A as RouteComponent,
                meta: {screenId: 'PFL001A', isMainEntry: true},
            },
            {
                path: '/view/pfl/002/a',
                name: 'PFL002A',
                component: PFL002A,
                meta: {screenId: 'PFL002A', parentScreen: 'PFL001A'},
            },
        ],
    })
}

// Component that navigates to a child during setup (useRouter/useRoute valid here).
const AutoNavToChild = {
    template: '<div id="out">{{ $route.name }} :: {{ $route.query.portfolioId }}</div>',
    setup() {
        navigateToChild('PFL002A', {portfolioId: 'pfl-001'})
        return {}
    },
} as unknown as RouteComponent

describe('useNavigationContext — PFL001A → PFL002A parent/child contract', () => {
    beforeEach(() => {
        resetScreenTreeCache()
    })

    it('canEnter allows PFL002A only when portfolioId is provided', () => {
        setNavigationRoutes(buildRouter().getRoutes())
        const ok = canEnter('PFL002A', {portfolioId: 'pfl-001'})
        expect(ok.ok).toBe(true)

        const missing = canEnter('PFL002A', {})
        expect(missing.ok).toBe(false)
        expect(missing.missingParams).toEqual(['portfolioId'])
    })

    it('navigateToChild pushes PFL002A with portfolioId in query and records stack entry', async () => {
        const router = buildRouter()
        setNavigationRoutes(router.getRoutes())

        const wrapper = mount(AutoNavToChild, {
            global: {plugins: [router]},
        })
        // navigateToChild calls router.push() asynchronously during setup; flush it.
        await new Promise((resolve) => setTimeout(resolve, 100))
        await wrapper.vm.$nextTick()

        expect(wrapper.find('#out').text()).toContain('PFL002A')
        expect(wrapper.find('#out').text()).toContain('pfl-001')
        const entry = navigationState.stack[navigationState.stack.length - 1]
        expect(entry?.screenId).toBe('PFL002A')
        expect(entry?.params.portfolioId).toBe('pfl-001')
        wrapper.unmount()
    })
})
