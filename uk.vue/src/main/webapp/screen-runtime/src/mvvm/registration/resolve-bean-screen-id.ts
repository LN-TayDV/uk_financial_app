import type { ScreenRegistration } from './screen-bean.types';
import { screenRoutingCatalog } from '../../url/screen-routing-catalog';

/**
 * @Bean â€” screenId tá»« registration hoáº·c screenRoutingCatalog (sync @Bean).
 * KhÃ´ng suy path string táº¡i runtime â€” logic Ä‘Ã³ chá»‰ á»Ÿ build/codegen.
 */
export function resolveBeanScreenId(options: ScreenRegistration): string {
    const explicit = options.screenId?.trim();
    if (explicit) {
        return explicit;
    }
    const fromCatalog = screenRoutingCatalog.getByPath(options.path)?.screenId;
    if (fromCatalog) {
        return fromCatalog;
    }
    throw new Error(
        `[Bean] path "${options.path}" chÆ°a cÃ³ trong routing catalog â€” cháº¡y: npm run uk -- sync`,
    );
}
