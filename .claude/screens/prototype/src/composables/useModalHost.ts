/**
 * useModalHost — Composable for accessing the global ModalHost instance.
 * Provides a simple API to open/close modals from any component.
 */

import { getCurrentInstance, inject, provide, type Component } from 'vue'

const MODAL_HOST_KEY = Symbol('modalHost')

interface ModalHostInstance {
    openModal<T = any>(
        component: Component,
        props?: Record<string, any>,
        events?: Record<string, Function>,
        name?: string
    ): Promise<T>
    closeModal(index: number, result?: any): void
    closeAllModals(): void
}

/**
 * Provide the modal host instance (call once in App.vue setup).
 */
export function provideModalHost(host: ModalHostInstance): void {
    provide(MODAL_HOST_KEY, host)
}

/**
 * Get the modal host instance (for use in components).
 */
export function useModalHost(): ModalHostInstance {
    const instance = getCurrentInstance()
    const host = inject<ModalHostInstance>(MODAL_HOST_KEY)

    if (!host) {
        // Fallback: try to find modal host via parent chain
        let parent = instance?.parent
        while (parent) {
            if (parent.proxy && '$refs' in parent.proxy && parent.proxy.$refs.modalHostRef) {
                return parent.proxy.$refs.modalHostRef as ModalHostInstance
            }
            parent = parent.parent
        }
        throw new Error('[useModalHost] ModalHost not found. Ensure ModalHost is mounted in App.vue and provideModalHost is called.')
    }

    return host
}

export type { ModalHostInstance }