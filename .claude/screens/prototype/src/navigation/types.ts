/**
 * Navigation types — prototype Finora.
 * Đồng bộ với ARCHITECTURE.md «Mô hình điều hướng màn hình» và ScreenRegistration.
 */

export type NavigationRelationship = 'hierarchy' | 'cross-link'

export type ContextContract = {
    /** Context key được kế thừa từ màn nguồn (ví dụ: 'portfolioId', 'securityFilter'). */
    readonly inherits?: readonly string[]
    /** Tham số bắt buộc phải có trước khi mở màn đích. */
    readonly requiredParams?: readonly string[]
    /** Trạng thái cần khôi phục khi quay lại màn nguồn. */
    readonly restoreOnBack?: readonly string[]
}

export type NavEntryMeta = {
    screenId: string
    feature?: string
    parentScreen?: string
    isMainEntry?: boolean
    titleKey?: string
    requiresAuth?: boolean
}
