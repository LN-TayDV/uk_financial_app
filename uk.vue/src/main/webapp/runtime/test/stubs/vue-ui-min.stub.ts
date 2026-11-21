import type { App, Plugin } from 'vue';

export function registerComponents(_app: App): void {}

export const VuePlugin: Plugin = {
    install() {},
};

export function setViewContext(): void {}
export function registerNtsUkGlobals(): void {}
export async function loadI18nResources(): Promise<void> {}
export function applyThemeVariant(): void {}
export function ensurePostBaseInlineStyles(): void {}
export async function injectBaseStyles(): Promise<void> {}
export async function ensureJQueryUi(): Promise<void> {}
export async function ensureDatepicker(): Promise<void> {}
export async function ensureAccordion(): Promise<void> {}
export async function ensureSpectrum(): Promise<void> {}
export function persistS6LiteFromQuery(): void {}
