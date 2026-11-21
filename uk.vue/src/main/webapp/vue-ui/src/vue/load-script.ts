/**
 * Tránh nạp trùng/xung đột thư viện script
 */
const pendingBySrc = new Map<string, Promise<void>>();

function markLoaded(el: HTMLScriptElement): void {
    el.dataset.ukLoaded = '1';
}

function isScriptReady(el: HTMLScriptElement): boolean {
    const state = (el as HTMLScriptElement & { readyState?: string }).readyState;
    return el.dataset.ukLoaded === '1' || state === 'complete' || state === 'loaded';
}

export function loadScriptOnce(src: string): Promise<void> {
    const cached = pendingBySrc.get(src);
    if (cached) return cached;

    const promise = new Promise<void>((resolve, reject) => {
        const existing = document.querySelector(`script[src="${src}"]`) as HTMLScriptElement | null;
        if (existing) {
            if (isScriptReady(existing)) {
                markLoaded(existing);
                resolve();
                return;
            }
            existing.addEventListener(
                'load',
                () => {
                    markLoaded(existing);
                    resolve();
                },
                {once: true},
            );
            existing.addEventListener(
                'error',
                () => reject(new Error(`Failed to load script: ${src}`)),
                {once: true},
            );
            return;
        }

        const el = document.createElement('script');
        el.src = src;
        el.async = false;
        el.onload = () => {
            markLoaded(el);
            resolve();
        };
        el.onerror = () => reject(new Error(`Failed to load script: ${src}`));
        document.head.appendChild(el);
    });

    pendingBySrc.set(src, promise);
    return promise;
}

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_ui_load_script = {
    loadScriptOnce,
} as const;
