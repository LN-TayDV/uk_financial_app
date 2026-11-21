import type { ScreenMainLifecycle } from './screen-lifecycle.types';
import { normalizeScreenPath } from '../../url/screen-paths';

/** path → lifecycle hooks — @Bean đăng ký lúc evaluate *.vm.ts */
const lifecycleByPath = new Map<string, ScreenMainLifecycle>();

/**
 * [Registration] Gắn init/mount/destroy cho path — modal dùng ScreenLifecycleHost đọc lại.
 */
export function registerScreenMainLifecycle(
    viewPath: string,
    lifecycle: ScreenMainLifecycle,
): void {
    lifecycleByPath.set(normalizeScreenPath(viewPath), lifecycle);
}

export function getScreenMainLifecycle(viewPath: string): ScreenMainLifecycle | undefined {
    return lifecycleByPath.get(normalizeScreenPath(viewPath));
}

export function clearScreenMainLifecycleRegistry(): void {
    lifecycleByPath.clear();
}
