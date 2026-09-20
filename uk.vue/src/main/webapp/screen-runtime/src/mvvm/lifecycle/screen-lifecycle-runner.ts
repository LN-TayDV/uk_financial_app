import type { ScreenLifecycleHook, ScreenLifecyclePhase } from './screen-lifecycle.types';

/** Chạy hook lifecycle — log lỗi, không nuốt exception (phase khác vẫn chạy) */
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
