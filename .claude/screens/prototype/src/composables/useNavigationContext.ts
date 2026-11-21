/**
 * useNavigationContext — quản lý ngữ cảnh runtime khi di chuyển giữa các màn hình phân cấp.
 *
 * Triển khai yêu cầu ARCHITECTURE.md «Quản lý ngữ cảnh khi di chuyển giữa các màn»:
 *  - Khi di chuyển A → B → C: xác định context kế thừa, tham số bắt buộc, thông tin chỉ thuộc màn hiện tại.
 *  - Khi quay lại B từ C: giữ lại trạng thái của B (searchQuery, statusFilter, …) thay vì quay về A hoặc mất lựa chọn.
 *  - Khi mở màn con từ nhiều nguồn: hợp đồng context theo từng quan hệ điều hướng, không truyền toàn bộ state cha.
 *  - Khi context thiếu/không hợp lệ/đã thay đổi: chặn vào trực tiếp màn con qua URL, quay về màn cha.
 *
 * Tất cả ViewModel nên import navigateToChild() / goBack() từ composable này
 * thay vì gọi router.push trực tiếp, để đảm bảo context stack nhất quán.
 */

import {computed, reactive} from 'vue'
import {useRoute, useRouter} from 'vue-router'
import {
    buildScreenTree,
    getBreadcrumb,
    getContextContract,
    getParentChain,
    hasParent,
    isMainEntry,
    resetScreenTreeCache,
} from '@/navigation/screen-tree'
import type {ContextContract} from '@/navigation/types'

export interface NavigationEntry {
    screenId: string
    path: string
    name: string
    params: Record<string, string>
    context: Record<string, unknown>
    titleKey: string
    timestamp: number
}

interface NavigationContextState {
    stack: NavigationEntry[]
    /** Thông báo lỗi context hiển thị trên màn hình đích (nếu có). */
    contextError: string | null
    /** Cờ đánh dấu navigation đang do composable chủ động kích hoạt (tránh guard redirect vô tận). */
    programmatic: boolean
}

const state = reactive<NavigationContextState>({
    stack: [],
    contextError: null,
    /** Cờ đánh dấu navigation đang do composable chủ động kích hoạt (tránh guard redirect vô tận). */
    programmatic: false,
})

/** Export state để route guard có thể kiểm tra cờ programmatic. */
export const navigationState = state

let routesCache: any[] = []

/** Gán routes từ router (gọi một lần trong main.ts hoặc router/index.ts). */
export function setNavigationRoutes(routes: any[]): void {
    routesCache = routes
    resetScreenTreeCache()
}

/** Lấy router instance (tránh import cycle; dùng cached instance từ setup). */
function getRouter() {
    if (cachedRouter) return cachedRouter
    try {
        return useRouter()
    } catch {
        return null
    }
}

function getRoute() {
    if (cachedRoute) return cachedRoute
    try {
        return useRoute()
    } catch {
        return null
    }
}

/** Entry hiện tại (màn đang xem). */
const currentEntry = computed<NavigationEntry | null>(() => {
    if (state.stack.length === 0) return null
    return state.stack[state.stack.length - 1]
})

// Cached router/route instances (lưu trữ khi useNavigationContext được gọi trong setup).
// navigateToChild/goBack có thể được gọi từ event handler (ngoài setup),
// tại nơi useRouter()/useRoute() không còn khả dụng.
let cachedRouter: any = null
let cachedRoute: any = null

/** Breadcrumb: gốc → màn hiện tại, lấy từ cây phân cấp. */
const breadcrumb = computed(() => {
    const entry = currentEntry.value
    if (!entry) return []
    return getBreadcrumb(entry.screenId, routesCache)
})

/** Màn hiện tại là điểm vào cấp chính (được phép trên menu chính). */
const isCurrentMainEntry = computed(() => {
    const entry = currentEntry.value
    if (!entry) return false
    return isMainEntry(entry.screenId, routesCache)
})

/** Màn hiện tại có cha (là màn con). */
const currentHasParent = computed(() => {
    const entry = currentEntry.value
    if (!entry) return false
    return hasParent(entry.screenId, routesCache)
})

/** Chuỗi cha của màn hiện tại (dùng debug / hiển thị đường dẫn phân cấp). */
const parentChain = computed(() => {
    const entry = currentEntry.value
    if (!entry) return []
    return getParentChain(entry.screenId, routesCache)
})

/**
 * Kiểm tra xem có thể vào màn đích với params đã cho hay không (theo context contract).
 * Trả về {ok, missingParams, errorMessage}.
 */
export function canEnter(screenId: string, params: Record<string, string>): {
    ok: boolean
    missingParams: string[]
    contract?: ContextContract
} {
    const contract = getContextContract(screenId, routesCache)
    const missing: string[] = []
    if (contract?.requiredParams) {
        for (const p of contract.requiredParams) {
            if (params[p] === undefined || params[p] === '') {
                missing.push(p)
            }
        }
    }
    return {ok: missing.length === 0, missingParams: missing, contract}
}

/**
 * Điều hướng vào màn con (hoặc màn liên kết chéo) với context hợp lệ.
 * - Validate requiredParams theo context contract.
 * - Push entry vào context stack.
 * - Ghi params vào route query để giữ trạng thái khi quay lại.
 */
export function navigateToChild(
    screenId: string,
    params: Record<string, string> = {},
    options: { replace?: boolean; titleKey?: string } = {},
): void {
    const router = getRouter()
    const route = getRoute()

    // useRouter()/useRoute() chỉ hoạt động trong ngữ cảnh setup của một component.
    // Gọi từ ngoài setup (ví dụ handler gắn trực tiếp ở module-level) sẽ không có router.
    if (!router) {
        console.warn('[nav] router không khả dụng (ngoài ngữ cảnh setup component); hủy điều hướng', screenId)
        return
    }

    const tree = buildScreenTree(routesCache)
    const target = tree.find((n) => n.screenId === screenId)
    if (!target) {
        console.error('[nav] unknown screenId:', screenId)
        return
    }

    // Validate context contract
    const check = canEnter(screenId, params)
    if (!check.ok) {
        state.contextError = `Thiếu tham số bắt buộc: ${check.missingParams.join(', ')}`
        // Nếu màn đích là màn con, quay về màn cha thay vì vào thiếu context
        const parentChain = getParentChain(screenId, routesCache)
        const parent = parentChain.length > 0 ? parentChain[parentChain.length - 1] : undefined
        if (parent) {
            state.programmatic = true
            router.push({name: parent, query: route ? {...route.query} : {}}).catch(() => {
            })
        }
        return
    }
    state.contextError = null

    const entry: NavigationEntry = {
        screenId: target.screenId,
        path: target.path,
        name: String(target.name),
        params,
        context: {
            inherited: check.contract?.inherits ?? [],
            required: check.contract?.requiredParams ?? [],
            restoreOnBack: check.contract?.restoreOnBack ?? [],
        },
        titleKey: options.titleKey ?? target.screenId,
        timestamp: Date.now(),
    }

    state.stack.push(entry)
    state.programmatic = true

    // Navigate: ghi params vào query để trạng thái có thể restore khi quay lại
    const query: Record<string, string> = {
        ...(route ? (route.query as unknown as Record<string, string>) : {}),
        ...params,
    }
    router
        .push({name: target.name as string, query})
        .catch((err: any) => {
            if (err?.name !== 'NavigationDuplicated') {
                console.warn('[nav]', err)
            }
        })
}

/**
 * Quay lại màn trước trong context stack.
 * - Pop entry hiện tại.
 * - Restore params của màn trước vào route query (giữ searchQuery, statusFilter, …).
 * - Nếu stack rỗng, về màn chính (home).
 */
export function goBack(fallbackName = 'HOM001A'): void {
    const router = getRouter()

    // useRouter() chỉ hoạt động trong ngữ cảnh setup của một component.
    if (!router) {
        console.warn('[nav] router không khả dụng (ngoài ngữ cảnh setup component); hủy goBack')
        return
    }

    // Pop entry hiện tại (màn đang xem)
    if (state.stack.length > 0) {
        state.stack.pop()
    }

    const previous = currentEntry.value
    state.programmatic = true
    state.contextError = null

    if (previous) {
        router.push({name: previous.name as string, query: previous.params}).catch(() => {
        })
    } else {
        router.push({name: fallbackName}).catch(() => {
        })
    }
}

/**
 * Cập nhật params của entry hiện tại (ví dụ: thay đổi filter trên màn hiện tại mà không rời màn).
 * Dùng để giữ trạng thái khi người dùng thay đổi bộ lọc trước khi đi sang màn con.
 */
export function updateCurrentParams(params: Record<string, string>): void {
    const entry = currentEntry.value
    const route = getRoute()
    if (!entry) return
    entry.params = {...entry.params, ...params}
    state.programmatic = true
    const router = getRouter()
    router.push({name: entry.name as string, query: {...route.query, ...params}}).catch(() => {
    })
}

/** Lấy context contract của màn hiện tại. */
export function getCurrentContext(): ContextContract | undefined {
    const entry = currentEntry.value
    if (!entry) return undefined
    return getContextContract(entry.screenId, routesCache)
}

/** Kiểm tra xem màn hiện tại có phải là màn con không (không được vào trực tiếp qua URL nếu thiếu context). */
export function requiresContext(screenId: string): boolean {
    const contract = getContextContract(screenId, routesCache)
    return !!contract?.requiredParams?.length
}

export function useNavigationContext() {
    // Cache router/route từ ngữ cảnh setup để navigateToChild/goBack
    // có thể gọi từ event handler (ngoài setup) mà vẫn có router instance.
    cachedRouter = useRouter()
    cachedRoute = useRoute()

    return {
        // State
        stack: computed(() => state.stack),
        currentEntry,
        breadcrumb,
        isCurrentMainEntry,
        currentHasParent,
        parentChain,
        contextError: computed(() => state.contextError),
        // Actions
        setNavigationRoutes,
        navigateToChild,
        goBack,
        updateCurrentParams,
        canEnter,
        getCurrentContext,
        requiresContext,
        getBreadcrumb: (screenId: string) => getBreadcrumb(screenId, routesCache),
        getParentChain: (screenId: string) => getParentChain(screenId, routesCache),
        getChildren: (parentScreen: string) => {
            const tree = buildScreenTree(routesCache)
            return tree.filter((n) => n.parentScreen === parentScreen)
        },
        isMainEntry: (screenId: string) => isMainEntry(screenId, routesCache),
        hasParent: (screenId: string) => hasParent(screenId, routesCache),
    }
}
