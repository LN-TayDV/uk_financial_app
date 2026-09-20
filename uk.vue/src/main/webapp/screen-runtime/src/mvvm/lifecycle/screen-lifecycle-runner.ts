import type { ScreenLifecycleHook, ScreenLifecyclePhase } from './screen-lifecycle.types';

/** Cháº¡y hook lifecycle â€” log lá»—i, khÃ´ng nuá»‘t exception (phase khÃ¡c váº«n cháº¡y) */
export async function runScreenLifecycleHook(
    phase: ScreenLifecyclePhase,
    hook: ScreenLifecycleHook,
): Promise<void> {
    try {
        await hook();
    } catch (error) {
        console.error(`[screen-lifecycle] ${phase} failed`, error);
    }
}
