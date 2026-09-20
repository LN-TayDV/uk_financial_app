import type { Component } from 'vue';

/** Prod common.bundle stub â€” dev modal load chá»‰ cÃ³ trong Vite dev server. */
export async function loadDevScreenView(_viewPath: string): Promise<Component> {
    throw new Error('[ntsModal] Dev screen loader is not available in production bundle');
}
