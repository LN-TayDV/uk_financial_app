import type { App } from 'vue';

/** mount-screen.test — loadPrimitiveConstraints 呼び出し記録 */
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
