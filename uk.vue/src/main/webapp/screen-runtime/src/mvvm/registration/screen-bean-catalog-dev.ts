import { screenRoutingCatalog } from '../../url/screen-routing-catalog';
import { screenBeanRegistry } from './screen-bean.registry';

/** Bean demo trong catalog Vue — path không có trong ROUTING_GRAPH (có screenId tường minh). */
function isCatalogOnlyBeanPath(path: string): boolean {
    return path.startsWith('demo/catalog/');
}

let warned = false;

/**
 * Dev — cảnh báo bean runtime không có trong sync catalog (hoặc ngược lại sau khi đã load).
 * Gọi sau initCommon khi platform đã sẵn sàng.
 */
export function warnBeanCatalogDrift(): void {
    if (warned || typeof import.meta === 'undefined' || !import.meta.env?.DEV) {
        return;
    }
    warned = true;

    const codegenPaths = new Set(screenRoutingCatalog.list().map((entry) => entry.path));
    const loaded = screenBeanRegistry.list();

    for (const reg of loaded) {
        if (isCatalogOnlyBeanPath(reg.path)) {
            continue;
        }
        if (!codegenPaths.has(reg.path)) {
            console.warn(
                `[Bean] "${reg.path}" registered at runtime but missing from sync catalog — run: npm run uk -- sync`,
            );
        }
    }
}

/** test — reset one-shot guard */
export function resetBeanCatalogDriftWarningForTests(): void {
    warned = false;
}
