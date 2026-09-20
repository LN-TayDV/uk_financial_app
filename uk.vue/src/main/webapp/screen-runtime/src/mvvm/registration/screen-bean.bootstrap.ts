/**
 * Auto-bootstrap mÃ n chÃ­nh â€” phÃ¡t hiá»‡n entry HTML *.vm.ts vÃ  mount index.vue.
 *
 * Modal registerOnly khÃ´ng auto-mount; chá»‰ Ä‘Äƒng kÃ½ lifecycle qua registerScreenView.
 */
import type { App } from 'vue';
import { loadScreenVm } from '../view/loaders/load-screen-vm';
import { resolveBeanLayout } from './screen-bean.resolve';
import { resolveBeanConstraints } from '../constraints/define-constraints';
import { screenBeanRegistry } from './screen-bean.registry';
import type { ScreenRegistration, ScreenViewConstructor } from './screen-bean.types';
import { isScreenMounted } from '../shell/mount-screen';
import { mountScreenView, type ScreenModel } from '../view-model/screen-model';
import { resolveRegisteredScreenVm } from '../view-model/screen-vm-registry';

/** URL module *.vm.ts entry â€” Vite plugin gá»i markScreenVmHtmlEntry(import.meta.url) Ä‘áº§u file */
let screenVmEntryModuleUrl: string | null = null;

/** ÄÃ¡nh dáº¥u module Ä‘ang load (chá»‰ *.vm.ts cÃ³ @Bean) â€” pháº£i gá»i trÆ°á»›c khi decorator cháº¡y */
export function markScreenVmHtmlEntry(moduleUrl: string): void {
    screenVmEntryModuleUrl = moduleUrl;
}

function normalizeModuleUrl(url: string): string {
    try {
        const parsed = new URL(url, typeof document !== 'undefined' ? document.baseURI : 'http://localhost/');
        return parsed.pathname.replace(/\/+$/, '');
    } catch {
        return url.split('?')[0].split('#')[0].replace(/\\/g, '/').replace(/\/+$/, '');
    }
}

/** Náº¿u Ä‘Ã£ createScreenVm() thÃ¬ template vÃ  bootstrap dÃ¹ng chung vm */
export function resolveScreenViewInstance(BeanClass: ScreenViewConstructor): ScreenModel {
    return resolveRegisteredScreenVm(BeanClass) ?? new BeanClass();
}

/**
 * CÃ³ pháº£i entry &lt;script src="*.vm.ts"&gt; trong index.html khÃ´ng.
 * KhÃ´ng dÃ¹ng import.meta.url cá»§a file bootstrap â€” so khá»›p URL do vm.ts Ä‘Ã¡nh dáº¥u.
 */
function isScreenVmHtmlEntry(): boolean {
    if (typeof document === 'undefined' || !screenVmEntryModuleUrl) {
        return false;
    }
    // Prod esbuild â€” mountBean(Index) trong prod-entry, khÃ´ng auto-bootstrap
    if (screenVmEntryModuleUrl.startsWith('prod:')) {
        return false;
    }
    const entryPath = normalizeModuleUrl(screenVmEntryModuleUrl);
    const scripts = document.querySelectorAll('script[type="module"][src]');
    for (const script of scripts) {
        const src = script.getAttribute('src');
        if (!src?.includes('.vm.ts')) {
            continue;
        }
        try {
            const resolvedPath = normalizeModuleUrl(new URL(src, document.baseURI).href);
            if (entryPath === resolvedPath) {
                return true;
            }
        } catch {
            // ignore
        }
    }
    return false;
}

/** Chá»‰ auto mount vá»›i entry HTML *.vm.ts (modal dynamic load chá»‰ Ä‘Äƒng kÃ½ lifecycle) */
export function shouldAutoMountBean(options: ScreenRegistration): boolean {
    if (options.registerOnly) {
        return false;
    }
    if (options.autoMount === false) {
        return false;
    }
    if (options.autoMount === true) {
        return true;
    }
    return isScreenVmHtmlEntry();
}

/**
 * Load index.vue tá»« path rá»“i khá»Ÿi Ä‘á»™ng mÃ n hÃ¬nh.
 * Chá»‰ cáº§n viáº¿t @Bean trong *.vm.ts â€” khÃ´ng cáº§n import View / mountBean.
 */
export async function autoBootstrapBean(BeanClass: ScreenViewConstructor): Promise<App> {
    const registration = screenBeanRegistry.getByClass(BeanClass);
    if (!registration) {
        throw new Error(`[Bean] ${BeanClass.name} has no @Bean metadata`);
    }
    const meta = registration.options;
    if (meta.registerOnly) {
        throw new Error(`[Bean] ${BeanClass.name} is registerOnly â€” cannot auto-bootstrap`);
    }

    const view = await loadScreenVm(meta.path);
    return mountScreenView(resolveScreenViewInstance(BeanClass), view, {
        screenPath: meta.path,
        layout: resolveBeanLayout(meta),
        selector: meta.selector,
        constraints: resolveBeanConstraints(meta),
    });
}

/** Äáº·t lá»‹ch bootstrap báº¥t Ä‘á»“ng bá»™ sau khi Ã¡p dá»¥ng decorator */
export function scheduleAutoBootstrapBean(
    BeanClass: ScreenViewConstructor,
    options: ScreenRegistration,
): void {
    if (!shouldAutoMountBean(options)) {
        return;
    }
    // HMR / @Bean evaluate láº¡i â€” khÃ´ng unmount app Ä‘ang cháº¡y (trÃ¡nh layout nháº£y)
    if (isScreenMounted()) {
        return;
    }
    void autoBootstrapBean(BeanClass);
}
