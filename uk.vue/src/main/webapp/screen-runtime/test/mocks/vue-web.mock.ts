import type { App } from 'vue';

/** mount-screen.test â€” loadPrimitiveConstraints å‘¼ã³å‡ºã—è¨˜éŒ² */
export const constraintLoadLog: string[][] = [];

export async function loadPrimitiveConstraints(codes: string[]): Promise<unknown[]> {
    constraintLoadLog.push([...codes]);
    return [];
}

export function resetConstraintLoadLog(): void {
    constraintLoadLog.length = 0;
}

export function resetModalErrorsScope(): void {}

export function registerComponents(_app: App): void {}

export const VuePlugin = {
    install(_app: App): void {},
};
