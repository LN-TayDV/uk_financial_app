/// <reference types="node" />
/**
 * Cáº¥u hÃ¬nh build/dev module mÃ n hÃ¬nh â€” build/screen-discovery lÃ  single-source
 */
import path from 'node:path';
import {
    assertModuleExists,
    defaultDevPortFor,
    discoverModules,
    normalizeModulePath,
} from './discover-modules';
import { moduleSourceRoot } from './screen-naming';

export type ScreenModuleDef = {
    /** ???ng d?n logic (vd: `ffr/001`) ? source t?i `webapp/view/ffr/001` */
    modulePath: string;
    /** Port Vite dev server cho module nay */
    devPort: number;
};

export {
    DEFAULT_WEB_APP_ID,
    resolveWebAppId,
    viewBaseFor,
    webApiBaseFor,
    webAppName,
    WEB_APP_NAME,
} from '../../screen-runtime/src/url/view-routing';

/**
 * Ghi ?e tu? ch?n theo module (ch? port, khong hardcode danh sach module).
 * Key = `modulePath` (vd: `ffr/001`).
 */
export const MODULE_OVERRIDES: Partial<Record<string, { devPort?: number }>> = {};

export {
    getWebappRoot,
    getWebappRootForModule,
    resolveWebAppIdForModule,
} from './discover-modules';

/**
 * Li?t ke module d??i `webapp/view/` (quet ?? quy).
 *
 * @param webappRoot absolute path t?i `src/main/webapp`
 */
export function listScreenModules(webappRoot: string): string[] {
    return discoverModules(webappRoot);
}

/**
 * Resolve c?u hinh module: chu?n hoa path, ki?m tra t?n t?i, gan port.
 *
 * @param modulePath path ng??i dung truy?n (vd: `ffr/001`)
 * @param webappRoot absolute path t?i `webapp/`
 * @throws n?u khong ph?i module h?p l? (thi?u `{moduleKey}.{screenId}.vm.vue`)
 */
export function resolveModuleDef(modulePath: string, webappRoot: string): ScreenModuleDef {
    const normalized = assertModuleExists(webappRoot, modulePath);
    const override = MODULE_OVERRIDES[normalized];
    return {
        modulePath: normalized,
        devPort: override?.devPort ?? defaultDevPortFor(normalized),
    };
}

/**
 * Tr? v? absolute path t?i root c?a module man hinh.
 *
 * @param modulePath vd: `ffr/001`
 * @param webappRoot absolute path t?i `webapp/`
 */
export function resolveModuleRoot(modulePath: string, webappRoot: string): string {
    const normalized = assertModuleExists(webappRoot, modulePath);
    return moduleSourceRoot(webappRoot, normalized);
}

export { normalizeModulePath };
