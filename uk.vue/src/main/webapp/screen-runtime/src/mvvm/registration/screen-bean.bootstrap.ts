/**
 * Auto-bootstrap màn chính — phát hiện entry HTML *.vm.ts và mount index.vue.
 *
 * Modal registerOnly không auto-mount; chỉ đăng ký lifecycle qua registerScreenView.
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

/** URL module *.vm.ts entry — Vite plugin gọi markScreenVmHtmlEntry(import.meta.url) đầu file */
let screenVmEntryModuleUrl: string | null = null;

/** Đánh dấu module đang load (chỉ *.vm.ts có @Bean) — phải gọi trước khi decorator chạy */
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

/** Nếu đã createScreenVm() thì template và bootstrap dùng chung vm */
export function resolveScreenViewInstance(BeanClass: ScreenViewConstructor): ScreenModel {
    return resolveRegisteredScreenVm(BeanClass) ?? new BeanClass();
}

/**
 * Có phải entry &lt;script src="*.vm.ts"&gt; trong index.html không.
 * Không dùng import.meta.url của file bootstrap — so khớp URL do vm.ts đánh dấu.
 */
function isScreenVmHtmlEntry(): boolean {
    if (typeof document === 'undefined' || !screenVmEntryModuleUrl) {
        return false;
    }
    // Prod esbuild — mountBean(Index) trong prod-entry, không auto-bootstrap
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

/** Chỉ auto mount với entry HTML *.vm.ts (modal dynamic load chỉ đăng ký lifecycle) */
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
 * Load index.vue từ path rồi khởi động màn hình.
 * Chỉ cần viết @Bean trong *.vm.ts — không cần import View / mountBean.
 */
export async function autoBootstrapBean(BeanClass: ScreenViewConstructor): Promise<App> {
    const registration = screenBeanRegistry.getByClass(BeanClass);
    if (!registration) {
        throw new Error(`[Bean] ${BeanClass.name} has no @Bean metadata`);
    }
    const meta = registration.options;
    if (meta.registerOnly) {
        throw new Error(`[Bean] ${BeanClass.name} is registerOnly — cannot auto-bootstrap`);
    }

    const view = await loadScreenVm(meta.path);
    return mountScreenView(resolveScreenViewInstance(BeanClass), view, {
        screenPath: meta.path,
        layout: resolveBeanLayout(meta),
        selector: meta.selector,
        constraints: resolveBeanConstraints(meta),
    });
}

/** Đặt lịch bootstrap bất đồng bộ sau khi áp dụng decorator */
export function scheduleAutoBootstrapBean(
    BeanClass: ScreenViewConstructor,
    options: ScreenRegistration,
): void {
    if (!shouldAutoMountBean(options)) {
        return;
    }
    // HMR / @Bean evaluate lại — không unmount app đang chạy (tránh layout nhảy)
    if (isScreenMounted()) {
        return;
    }
    void autoBootstrapBean(BeanClass);
}
