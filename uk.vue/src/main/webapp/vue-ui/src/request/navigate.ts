import {location, WEB_APP_NAME, type WebAppId} from './locator';

export const STORAGE_KEY_TRANSFER_DATA = 'nts.uk.request.STORAGE_KEY_TRANSFER_DATA';

/** Chuyá»ƒn path tÆ°Æ¡ng Ä‘á»‘i thÃ nh URL tuyá»‡t Ä‘á»‘i â€” tÆ°Æ¡ng Ä‘Æ°Æ¡ng legacy resolvePath */
export function resolvePath(path: string): string {
    if (path.startsWith('http://') || path.startsWith('https://')) {
        return path;
    }
    if (path.charAt(0) === '/') {
        return location.appRoot.mergeRelativePath(path).serialize();
    }
    return location.current.mergeRelativePath(path).serialize();
}

/** Chuyá»ƒn mÃ n trong cÃ¹ng WebApp â€” transfer data dÃ¹ng sessionStorage */
export function navigateTo(path: string, data?: unknown): void {
    if (data === undefined) {
        sessionStorage.removeItem(STORAGE_KEY_TRANSFER_DATA);
    } else {
        sessionStorage.setItem(STORAGE_KEY_TRANSFER_DATA, JSON.stringify(data));
    }
    window.location.href = resolvePath(path);
}

/** Local / dev spring port â€” khá»›p build/config/ports.json */
const WEBAPP_SPRING_PORTS: Partial<Record<WebAppId, { local: number; dev: number }>> = {
    fn: {local: 8085, dev: 8082},
    com: {local: 8087, dev: 8089},
    at: {local: 8086, dev: 8083},
};

const DEV_GATEWAY_PORT = 8085;

/** Chuyá»ƒn sang WebApp khÃ¡c â€” gateway :8085 dÃ¹ng path; local multi-port dÃ¹ng origin riÃªng */
export function navigateToApp(webAppId: WebAppId, path: string, data?: unknown): void {
    if (data === undefined) {
        sessionStorage.removeItem(STORAGE_KEY_TRANSFER_DATA);
    } else {
        sessionStorage.setItem(STORAGE_KEY_TRANSFER_DATA, JSON.stringify(data));
    }
    const normalized = path.startsWith('/') ? path.slice(1) : path;
    const targetPath = `${WEB_APP_NAME[webAppId]}/${normalized}`;

    if (typeof window !== 'undefined') {
        const onGateway = window.location.port === String(DEV_GATEWAY_PORT);
        if (onGateway) {
            window.location.href = `/${targetPath}`;
            return;
        }
        const origin = resolveWebAppOrigin(webAppId);
        if (origin && origin !== window.location.origin) {
            window.location.href = `${origin}/${targetPath}`;
            return;
        }
    }

    const href = location.siteRoot
        .mergeRelativePath(`${WEB_APP_NAME[webAppId]}/`)
        .mergeRelativePath(normalized)
        .serialize();
    window.location.href = href;
}

function resolveWebAppOrigin(webAppId: WebAppId): string | null {
    if (typeof window === 'undefined') {
        return null;
    }
    const ports = WEBAPP_SPRING_PORTS[webAppId];
    if (!ports) {
        return null;
    }
    const profile = window.location.port === String(DEV_GATEWAY_PORT) ? 'dev' : 'local';
    const port = profile === 'dev' ? ports.dev : ports.local;
    return `${window.location.protocol}//${window.location.hostname}:${port}`;
}

/** Láº¥y data do mÃ n nguá»“n truyá»n (khÃ´ng xÃ³a sau khi Ä‘á»c â€” mÃ n hÃ¬nh tá»± clear) */
export function readTransferData<T = unknown>(): T | null {
    try {
        const raw = sessionStorage.getItem(STORAGE_KEY_TRANSFER_DATA);
        if (!raw) {
            return null;
        }
        return JSON.parse(raw) as T;
    } catch {
        return null;
    }
}

export function clearTransferData(): void {
    sessionStorage.removeItem(STORAGE_KEY_TRANSFER_DATA);
}
