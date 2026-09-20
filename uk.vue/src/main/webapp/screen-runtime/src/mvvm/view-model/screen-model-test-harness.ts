import type { ScreenMainLifecycle } from '../lifecycle/screen-lifecycle.types';

/** ViewModel tá»‘i thiá»ƒu â€” test lifecycle khÃ´ng DOM / khÃ´ng Vue mount */
export type ScreenModelLike = {
    init(): void | Promise<void>;
    mount(): void | Promise<void>;
    destroy(): void | Promise<void>;
    unmounted?(): void | Promise<void>;
};

export type ScreenModelLifecyclePhase = 'init' | 'mount' | 'unmounted' | 'destroy';

export type RunScreenModelLifecycleOptions = {
    /** Máº·c Ä‘á»‹nh: init â†’ mount â†’ unmounted â†’ destroy */
    phases?: ScreenModelLifecyclePhase[];
};

const DEFAULT_PHASES: ScreenModelLifecyclePhase[] = ['init', 'mount', 'unmounted', 'destroy'];

/**
 * Cháº¡y lifecycle ViewModel thuáº§n â€” khÃ´ng createApp, khÃ´ng DOM.
 * DÃ¹ng trong `*.vm.ts` unit test hoáº·c test logic nghiá»‡p vá»¥.
 */
export async function runScreenModelLifecycle(
    model: ScreenModelLike,
    options?: RunScreenModelLifecycleOptions,
): Promise<ScreenModelLifecyclePhase[]> {
    const phases = options?.phases ?? DEFAULT_PHASES;
    const log: ScreenModelLifecyclePhase[] = [];

    for (const phase of phases) {
        const hook = model[phase];
        if (hook) {
            await hook.call(model);
            log.push(phase);
        }
    }

    return log;
}

/** Spy thá»© tá»± phase â€” assert trong test */
export function createScreenModelLifecycleSpy(): ScreenModelLike & { phases: ScreenModelLifecyclePhase[] } {
    const phases: ScreenModelLifecyclePhase[] = [];
    return {
        phases,
        init() {
            phases.push('init');
        },
        mount() {
            phases.push('mount');
        },
        unmounted() {
            phases.push('unmounted');
        },
        destroy() {
            phases.push('destroy');
        },
    };
}

/** Map sang hook mountScreen â€” test buildScreenLifecycle integration */
export function toScreenMainLifecycle(model: ScreenModelLike): ScreenMainLifecycle {
    return {
        init: () => model.init(),
        mount: () => model.mount(),
        unmounted: () => model.unmounted?.(),
        destroy: () => model.destroy(),
    };
}
