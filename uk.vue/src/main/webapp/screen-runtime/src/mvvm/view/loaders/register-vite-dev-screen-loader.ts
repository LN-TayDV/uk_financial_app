/**
 * Dev HTML entry â€” Ä‘Äƒng kÃ½ loader trÆ°á»›c *.vm.ts.
 * Bean/registry/prepareModal náº±m trong common.bundle; Vite chá»‰ load codegen + SFC.
 */
import type { Component } from 'vue';
import { normalizeScreenPath, screenBeanRegistry } from '@common/screen';
import {
    SCREEN_DEV_LOADERS,
    type ScreenDevLoaderEntry,
} from '../../../../types/screen-dev-loaders.generated';
import { registerViteDevScreenLoader } from './vite-screen-hub';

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

async function loadDevScreenView(viewPath: string): Promise<Component> {
    const normalized = normalizeScreenPath(viewPath);
    const loader = resolveDevLoader(normalized);
    if (!screenBeanRegistry.has(normalized)) {
        await loader.loadBean();
    }
    const mod = await loader.loadView();
    return mod.default;
}

registerViteDevScreenLoader(loadDevScreenView);
