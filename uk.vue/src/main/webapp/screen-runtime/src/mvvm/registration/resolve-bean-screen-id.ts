import type { ScreenRegistration } from './screen-bean.types';
import { screenRoutingCatalog } from '../../url/screen-routing-catalog';

/**
 * @Bean — screenId từ registration hoặc screenRoutingCatalog (sync @Bean).
 * Không suy path string tại runtime — logic đó chỉ ở build/codegen.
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
        `[Bean] path "${options.path}" chưa có trong routing catalog — chạy: npm run uk -- sync`,
    );
}
