/**
 * screen-tree — Cây điều hướng phân cấp cho prototype Finora.
 *
 * Xây dựng từ router routes (meta: screenId, parentScreen, isMainEntry).
 * Cung cấp:
 *  - parentChain(screenId): chuỗi cha từ màn lên đến gốc (dùng cho breadcrumb).
 *  - isMainEntry(screenId): màn được phép xuất hiện trên thanh điều hướng chính.
 *  - getChildren(parentScreen): màn con trực tiếp.
 *  - getContextContract(screenId): hợp đồng ngữ cảnh khi vào màn này (theo SPEC/domain).
 *
 * Quan hệ cha–con (parentScreen) chỉ được ghi khi có bằng chứng từ SPEC/domain.
 * Nếu domain/SPEC chưa xác định được quan hệ, contextContract để undefined → đánh dấu cần review.
 * Không tự suy đoán parentScreen hoặc context.
 */

import type {RouteRecordRaw} from 'vue-router'
import {type ContextContract, NavigationRelationship} from '@/navigation/types'

/**
 * Registry hợp đồng ngữ cảnh cho các quan hệ điều hướng có bằng chứng từ SPEC/domain.
 * Key: screenId của màn đích. Value: context contract khi vào màn đích từ màn cha.
 *
 * Bằng chứng hiện có:
 *   - PFL-002A (detail) mở từ PFL-001A (list) qua click row: SPEC PFL-001 §3, §14.
 *     Context: portfolioId là tham số bắt buộc; khi quay lại PFL-001A phải giữ searchQuery/statusFilter.
 * Các màn con khác: contextContract để undefined → cần review domain/SPEC.
 */
export const CONTEXT_CONTRACT_REGISTRY: Record<string, ContextContract> = {
    PFL002A: {
        inherits: ['portfolioId'],
        requiredParams: ['portfolioId'],
        restoreOnBack: ['searchQuery', 'statusFilter'],
    },
    PFL002B: {
        inherits: ['portfolioId'],
        requiredParams: ['portfolioId'],
        restoreOnBack: [],
    },
    PFL002C: {
        inherits: ['portfolioId'],
        requiredParams: ['portfolioId'],
        restoreOnBack: [],
    },
    PFL002D: {
        inherits: ['portfolioId'],
        requiredParams: ['portfolioId'],
        restoreOnBack: [],
    },
    PFL002E: {
        inherits: ['portfolioId', 'positionId'],
        requiredParams: ['portfolioId', 'positionId'],
        restoreOnBack: [],
    },
    PFL002F: {
        inherits: ['portfolioId', 'transactionId'],
        requiredParams: ['portfolioId', 'transactionId'],
        restoreOnBack: [],
    },
    ORD002B: {
        inherits: [],
        requiredParams: [],
        restoreOnBack: [],
    },

    /**
     * Nhóm SYS — child của SYS-101.
     * Bằng chứng: `.claude/screens/SYS/SCREEN_SYSTEM_DESIGN.md` §3.2 (R-NAV-04/05) +
     * `.claude/screens/SYS/SYS_DOMAIN_RESET.md` §7 (CC-SYS-*).
     * Mọi child là **singleton toàn cục** → `requiredParams = []`, `inherits = []`.
     * `restoreOnBack` giữ trạng thái form DN chưa lưu khi quay lại SYS-101.
     */
    SYS102A: {
        inherits: [],
        requiredParams: [],
        restoreOnBack: ['enterpriseFormDirty'],
    },
    SYS103A: {
        inherits: [],
        requiredParams: [],
        restoreOnBack: ['enterpriseFormDirty'],
    },
    SYS105A: {
        inherits: [],
        requiredParams: [],
        restoreOnBack: ['enterpriseFormDirty'],
    },
    SYS106A: {
        inherits: [],
        requiredParams: [],
        restoreOnBack: ['enterpriseFormDirty'],
    },

    /**
     * Nhóm TSX — "Phân tích đa kỳ" (Time Series Analytics).
     * Bằng chứng: `.claude/screens/TSX/TSX_DOMAIN_RESET.md` §6 (context contract) +
     * `.claude/screens/TSX/TSX_SCREEN_SYSTEM_DESIGN.md` §2.2 (chia sẻ bộ lọc).
     *
     * Mọi màn TSX là **deep-link tự đủ** → `requiredParams = []`, `inherits = []`.
     * Bộ lọc `tsxRange` / `tsxMetrics` truyền qua **query param** (`?from=&to=&metrics=`),
     * nên `restoreOnBack` chỉ ghi nhớ bộ lọc khi quay lại màn cha — không tự động ghi.
     */
    TSX001A: {
        inherits: [],
        requiredParams: [],
        restoreOnBack: [],
    },
    TSX001B: {
        inherits: [],
        requiredParams: [],
        restoreOnBack: ['tsxRange'],
    },
    TSX001C: {
        inherits: [],
        requiredParams: [],
        restoreOnBack: ['tsxRange', 'tsxMetrics'],
    },
    TSX002A: {
        inherits: [],
        requiredParams: [],
        restoreOnBack: [],
    },
    TSX002B: {
        inherits: [],
        requiredParams: [],
        restoreOnBack: ['tsxRange'],
    },
    TSX003A: {
        inherits: [],
        requiredParams: [],
        restoreOnBack: ['tsxRange'],
    },
    TSX101A: {
        inherits: [],
        requiredParams: [],
        restoreOnBack: [],
    },
    TSX102A: {
        inherits: [],
        requiredParams: [],
        restoreOnBack: [],
    },
}

/**
 * Loại quan hệ điều hướng suy luận từ parentScreen/isMainEntry.
 * Không tự tạo quan hệ cha–con nếu không có parentScreen.
 */
function inferRelationship(parentScreen?: string): NavigationRelationship {
    if (parentScreen) return 'hierarchy'
    return 'cross-link'
}

export interface ScreenTreeNode {
    screenId: string
    path: string
    name: string
    parentScreen?: string
    isMainEntry: boolean
    navigationRelationship: NavigationRelationship
    contextContract?: ContextContract
    depth: number
}

let treeCache: ScreenTreeNode[] | null = null

export function buildScreenTree(routes: RouteRecordRaw[]): ScreenTreeNode[] {
    if (treeCache) return treeCache

    const byName = new Map<string, RouteRecordRaw>()
    for (const r of routes) {
        if (r.name) byName.set(String(r.name), r)
    }

    const nodes: ScreenTreeNode[] = []
    const visited = new Set<string>()

    function visit(route: RouteRecordRaw, depth: number): void {
        const name = route.name ? String(route.name) : ''
        if (!name || visited.has(name)) return
        visited.add(name)

        const meta = (route.meta || {}) as Record<string, unknown>
        const screenId = (meta.screenId as string) || name
        const parentScreen = (meta.parentScreen as string) || undefined
        const isMainEntry = (meta.isMainEntry as boolean) === true

        nodes.push({
            screenId,
            path: route.path,
            name,
            parentScreen,
            isMainEntry,
            navigationRelationship: inferRelationship(parentScreen),
            contextContract: CONTEXT_CONTRACT_REGISTRY[screenId],
            depth,
        })

        if (route.children) {
            for (const child of route.children) {
                visit(child, depth + 1)
            }
        }
    }

    for (const route of routes) {
        visit(route, 0)
    }

    treeCache = nodes
    return nodes
}

/**
 * Trả về chuỗi cha từ màn lên đến gốc (gần gốc nhất đầu tiên).
 * Ví dụ: parentChain('PFL002C') → ['PFL002A', 'PFL001A'].
 * Trả về [] nếu màn không có cha hoặc là màn gốc.
 */
export function getParentChain(screenId: string, routes: RouteRecordRaw[]): string[] {
    const tree = buildScreenTree(routes)
    const byId = new Map(tree.map((n) => [n.screenId, n]))
    const chain: string[] = []
    let cursor: string | undefined = screenId
    const seen = new Set<string>()
    while (cursor && !seen.has(cursor)) {
        seen.add(cursor)
        const node = byId.get(cursor)
        if (!node || !node.parentScreen) break
        chain.push(node.parentScreen)
        cursor = node.parentScreen
    }
    return chain
}

/**
 * Trả về đường dẫn breadcrumb (gốc → màn hiện tại), kèm theo path của từng nút.
 */
export function getBreadcrumb(screenId: string, routes: RouteRecordRaw[]): {
    screenId: string;
    path: string;
    name: string
}[] {
    const tree = buildScreenTree(routes)
    const byId = new Map(tree.map((n) => [n.screenId, n]))
    const chain = getParentChain(screenId, routes)
    // chain là từ cha xa nhất về gần nhất; breadcrumb hiển thị gốc → hiện tại
    const ancestors = [...chain].reverse()
    const result: { screenId: string; path: string; name: string }[] = []
    for (const sid of ancestors) {
        const n = byId.get(sid)
        if (n) result.push({screenId: n.screenId, path: n.path, name: n.name})
    }
    const current = byId.get(screenId)
    if (current) result.push({screenId: current.screenId, path: current.path, name: current.name})
    return result
}

export function isMainEntry(screenId: string, routes: RouteRecordRaw[]): boolean {
    return buildScreenTree(routes).some((n) => n.screenId === screenId && n.isMainEntry === true)
}

export function getChildren(parentScreen: string, routes: RouteRecordRaw[]): ScreenTreeNode[] {
    return buildScreenTree(routes).filter((n) => n.parentScreen === parentScreen)
}

export function getContextContract(screenId: string, routes: RouteRecordRaw[]): ContextContract | undefined {
    return buildScreenTree(routes).find((n) => n.screenId === screenId)?.contextContract
}

export function hasParent(screenId: string, routes: RouteRecordRaw[]): boolean {
    return buildScreenTree(routes).some((n) => n.screenId === screenId && !!n.parentScreen)
}

/** Clear cache (dùng khi routes thay đổi, chủ yếu trong test). */
export function resetScreenTreeCache(): void {
    treeCache = null
}
