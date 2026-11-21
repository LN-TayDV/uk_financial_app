/**
 * useNavigation — shared navigation helpers for prototype screens.
 *
 * All ViewModels should import navigateTo() and useRoute() from here
 * instead of importing vue-router directly. This keeps:
 *  - One source of truth for navigation
 *  - Consistent logging
 *  - Easy stubbing in tests
 */

import {useRoute, useRouter} from 'vue-router'

export function useNavigation() {
    const router = useRouter()
    const route = useRoute()

    /**
     * Navigate to an absolute path. No-op if path is null/empty.
     */
    function navigateTo(path: string | null | undefined): void {
        if (!path) return
        if (path === route.path) return // already there
        router.push(path).catch((err) => {
            // Avoid noisy unhandled promise errors on duplicate navigations
            if (err?.name !== 'NavigationDuplicated') {
                console.warn('[nav]', err)
            }
        })
    }

    /**
     * Navigate by route name with params.
     */
    function navigateByName(name: string, params?: Record<string, string | number>): void {
        router.push({name, params}).catch((err) => {
            if (err?.name !== 'NavigationDuplicated') {
                console.warn('[nav]', err)
            }
        })
    }

    /**
     * Go back in history. Falls back to parent route or home.
     */
    function goBack(fallback: string = '/view/hom/001/a'): void {
        if (window.history.length > 1) {
            router.back()
        } else {
            router.push(fallback)
        }
    }

    return {navigateTo, navigateByName, goBack, route, router}
}
