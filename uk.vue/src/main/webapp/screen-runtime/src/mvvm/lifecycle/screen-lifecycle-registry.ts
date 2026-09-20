import type { ScreenMainLifecycle } from './screen-lifecycle.types';
import { normalizeScreenPath } from '../../url/screen-paths';

/** path â†’ lifecycle hooks â€” @Bean Ä‘Äƒng kÃ½ lÃºc evaluate *.vm.ts */
const lifecycleByPath = new Map<string, ScreenMainLifecycle>();

/**
 * [Registration] Gáº¯n init/mount/destroy cho path â€” modal dÃ¹ng ScreenLifecycleHost Ä‘á»c láº¡i.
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
