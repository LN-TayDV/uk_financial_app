import type { ScreenMainLifecycle } from '../lifecycle/screen-lifecycle.types';

/** ViewModel tối thiểu — test lifecycle không DOM / không Vue mount */
export type ScreenModelLike = {
    init(): void | Promise<void>;
    mount(): void | Promise<void>;
    destroy(): void | Promise<void>;
    unmounted?(): void | Promise<void>;
};

export type ScreenModelLifecyclePhase = 'init' | 'mount' | 'unmounted' | 'destroy';

export type RunScreenModelLifecycleOptions = {
    /** Mặc định: init → mount → unmounted → destroy */
    phases?: ScreenModelLifecyclePhase[];
};

const DEFAULT_PHASES: ScreenModelLifecyclePhase[] = ['init', 'mount', 'unmounted', 'destroy'];

/**
 * Chạy lifecycle ViewModel thuần — không createApp, không DOM.
 * Dùng trong `*.vm.ts` unit test hoặc test logic nghiệp vụ.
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

/** Spy thứ tự phase — assert trong test */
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

/** Map sang hook mountScreen — test buildScreenLifecycle integration */
export function toScreenMainLifecycle(model: ScreenModelLike): ScreenMainLifecycle {
    return {
        init: () => model.init(),
        mount: () => model.mount(),
        unmounted: () => model.unmounted?.(),
        destroy: () => model.destroy(),
    };
}
