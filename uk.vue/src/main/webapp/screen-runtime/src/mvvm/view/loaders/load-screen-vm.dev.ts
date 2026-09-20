/**
 * Loader dev — import *.vm.ts + index.vue qua codegen (screen-dev-loaders.generated).
 *
 * Khác prod: không dùng manifest chunk; sync catalog là SSOT đường dẫn import.
 */
import type { Component } from 'vue';

import {
    isScreenBeanLoaded,
    markScreenBeanLoaded,
} from '../../assets/screen-cache';
import { screenBeanRegistry } from '../../registration/screen-bean.registry';
import { normalizeScreenPath } from '../../../url/screen-paths';
import { prepareModalScreenVm } from '../../view-model/prepare-modal-screen-vm';
import {
    SCREEN_DEV_LOADERS,
    type ScreenDevLoaderEntry,
} from '../../../../types/screen-dev-loaders.generated';

function resolveDevLoader(viewPath: string): ScreenDevLoaderEntry {
    const normalized = normalizeScreenPath(viewPath);
    const entry = SCREEN_DEV_LOADERS[normalized];
    if (!entry) {
        throw new Error(
            `[ntsModal] No dev loader for "${normalized}" — run: npm run uk -- sync`,
        );
    }
    return entry;
}

/** [Bean] Import *.vm.ts một lần — @Bean đăng ký screenId + lifecycle */
async function ensureScreenBeanLoaded(viewPath: string, loader: ScreenDevLoaderEntry): Promise<void> {
    const normalized = normalizeScreenPath(viewPath);
    if (screenBeanRegistry.has(normalized) || isScreenBeanLoaded(normalized)) {
        markScreenBeanLoaded(normalized);
        return;
    }

    try {
        await loader.loadBean();
        markScreenBeanLoaded(normalized);
    } catch (error) {
        console.warn(`[ntsModal] Bean load failed for ${normalized} (${loader.screenId})`, error);
        throw error;
    }
}

/** Dev — load index.vue; prepareModalScreenVm trước khi VM bind template */
export async function loadDevScreenView(viewPath: string): Promise<Component> {
    const loader = resolveDevLoader(viewPath);
    await ensureScreenBeanLoaded(viewPath, loader);
    prepareModalScreenVm(viewPath);

    const mod = await loader.loadView();
    return mod.default;
}
