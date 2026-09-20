import { createRequire } from 'node:module';
import type { Plugin } from 'vite';

const require = createRequire(import.meta.url);

/** index.vue â€” tá»± Ä‘á»™ng inject getModel / vmModel / vmReadonly / i18n + component registry (dev / Vite build) */
export function createScreenViewImportPlugin(): Plugin {
    return {
        name: 'screen-view-import',
        enforce: 'pre',
        transform(code, id) {
            const cleanId = id.split('?')[0];
            if (!/\/view\/.+\/index\.vue$/.test(cleanId.replace(/\\/g, '/'))) {
                return null;
            }
            // Lazy require â€” khÃ´ng load fs/registry lÃºc Vite Ä‘á»c config (ESM bundle)
            const { injectScreenViewImports } = require('./screen-view-import.cjs') as {
                injectScreenViewImports: (source: string, filePath?: string) => string;
            };
            const next = injectScreenViewImports(code, cleanId);
            if (next === code) {
                return null;
            }
            return { code: next, map: null };
        },
    };
}
