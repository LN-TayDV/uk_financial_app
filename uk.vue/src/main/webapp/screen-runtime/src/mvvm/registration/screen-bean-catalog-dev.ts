import { screenRoutingCatalog } from '../../url/screen-routing-catalog';
import { screenBeanRegistry } from './screen-bean.registry';

/** Bean demo trong catalog Vue â€” path khÃ´ng cÃ³ trong ROUTING_GRAPH (cÃ³ screenId tÆ°á»ng minh). */
function isCatalogOnlyBeanPath(path: string): boolean {
    return path.startsWith('demo/catalog/');
}

let warned = false;

/**
 * Dev â€” cáº£nh bÃ¡o bean runtime khÃ´ng cÃ³ trong sync catalog (hoáº·c ngÆ°á»£c láº¡i sau khi Ä‘Ã£ load).
 * Gá»i sau initCommon khi platform Ä‘Ã£ sáºµn sÃ ng.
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
                `[Bean] "${reg.path}" registered at runtime but missing from sync catalog â€” run: npm run uk -- sync`,
            );
        }
    }
}

/** test â€” reset one-shot guard */
export function resetBeanCatalogDriftWarningForTests(): void {
    warned = false;
}
