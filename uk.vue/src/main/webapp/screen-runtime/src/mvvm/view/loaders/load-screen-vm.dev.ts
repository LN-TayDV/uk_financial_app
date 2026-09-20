/**
 * Loader dev â€” import *.vm.ts + index.vue qua codegen (screen-dev-loaders.generated).
 *
 * KhÃ¡c prod: khÃ´ng dÃ¹ng manifest chunk; sync catalog lÃ  SSOT Ä‘Æ°á»ng dáº«n import.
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
            `[ntsModal] No dev loader for "${normalized}" â€” run: npm run uk -- sync`,
        );
    }
    return entry;
}

/** [Bean] Import *.vm.ts má»™t láº§n â€” @Bean Ä‘Äƒng kÃ½ screenId + lifecycle */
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

/** Dev â€” load index.vue; prepareModalScreenVm trÆ°á»›c khi VM bind template */
export async function loadDevScreenView(viewPath: string): Promise<Component> {
    const loader = resolveDevLoader(viewPath);
    await ensureScreenBeanLoaded(viewPath, loader);
    prepareModalScreenVm(viewPath);

    const mod = await loader.loadView();
    return mod.default;
}
