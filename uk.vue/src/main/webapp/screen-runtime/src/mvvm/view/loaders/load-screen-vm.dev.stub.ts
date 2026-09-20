import type { Component } from 'vue';

/** Prod common.bundle stub — dev modal load chỉ có trong Vite dev server. */
export async function loadDevScreenView(_viewPath: string): Promise<Component> {
    throw new Error('[ntsModal] Dev screen loader is not available in production bundle');
}
