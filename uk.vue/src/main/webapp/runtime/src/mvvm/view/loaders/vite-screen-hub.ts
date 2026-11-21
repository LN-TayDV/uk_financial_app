/**
 * Prebuilt common.bundle có import.meta.env.DEV=false và stub loadDevScreenView.
 * Vite hub inject loader thật qua window trước khi *.vm.ts auto-bootstrap.
 */
import type { Component } from 'vue';

export type DevScreenViewLoader = (viewPath: string) => Promise<Component>;

type HubWindow = Window & {
    __UK_VITE_SCREEN_HUB__?: boolean;
    __UK_LOAD_DEV_SCREEN_VIEW__?: DevScreenViewLoader;
};

function hubWindow(): HubWindow | undefined {
    return typeof window !== 'undefined' ? (window as HubWindow) : undefined;
}

/** Dev HTML + prebuilt platform — dùng codegen loaders, không manifest prod */
export function isViteScreenHub(): boolean {
    return !!hubWindow()?.__UK_VITE_SCREEN_HUB__;
}

export function getInjectedDevScreenLoader(): DevScreenViewLoader | undefined {
    return hubWindow()?.__UK_LOAD_DEV_SCREEN_VIEW__;
}

export function registerViteDevScreenLoader(loader: DevScreenViewLoader): void {
    const w = hubWindow();
    if (!w) {
        return;
    }
    w.__UK_VITE_SCREEN_HUB__ = true;
    w.__UK_LOAD_DEV_SCREEN_VIEW__ = loader;
}
