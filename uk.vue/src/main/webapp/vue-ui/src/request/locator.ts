import {QueryString} from './query-string';

export type WebAppId = 'comjs' | 'com' | 'pr' | 'at' | 'hr' | 'cloud' | 'in' | 'hc' | 'lc' | 'fn';

/** Fallback khi URL chÆ°a cÃ³ prefix nts.uk.*.web (dev Vite base=/) */
export const DEFAULT_WEB_APP_ID: WebAppId = 'fn';

export const WEB_APP_NAME: Record<WebAppId, string> = {
    comjs: 'nts.uk.com.js.web',
    com: 'nts.uk.com.web',
    pr: 'nts.uk.pr.web',
    at: 'nts.uk.at.web',
    hr: 'nts.uk.hr.web',
    cloud: 'nts.uk.cloud.web',
    in: 'nts.uk.in.web',
    hc: 'nts.uk.hc.web',
    lc: 'nts.uk.lc.web',
    fn: 'nts.uk.fn.web',
};

export const IS_FROM_MENU = 'nts.uk.ui.FROM_MENU';
export const ajaxRootDir = 'webapi/';

/**
 * WebAPI ã®çµ¶å¯¾ URL â€” origin + /{webApp}/webapi/{path}
 * SPA ã®æ·±ã„ view ã§ã‚‚ siteRoot ã®ç›¸å¯¾è§£æ±ºã«ä¾å­˜ã—ãªã„
 */
export function buildWebApiUrl(path: string, webAppId?: WebAppId): string {
    const id: WebAppId = webAppId ?? location.currentAppId ?? DEFAULT_WEB_APP_ID;
    const app = WEB_APP_NAME[id];
    const cleanPath = path.replace(/^\/+/, '');
    const apiRoot = ajaxRootDir.replace(/\/+$/, '');
    const relative = [app, apiRoot, cleanPath].filter(Boolean).join('/');

    if (typeof window !== 'undefined') {
        const origin = window.location.origin.replace(/\/+$/, '');
        return `${origin}/${relative}`;
    }
    return `/${relative}`;
}

/** base.web Locator */
export class Locator {
    rawUrl: string;
    queryString: QueryString;
    isFromMenu = false;

    constructor(url: string) {
        this.rawUrl = url.split('?')[0];
        this.queryString = QueryString.parseUrl(url);
        try {
            if (localStorage.getItem(IS_FROM_MENU) === 'true') {
                this.isFromMenu = true;
            }
            localStorage.setItem(IS_FROM_MENU, 'false');
        } catch {
            /* private mode */
        }
    }

    serialize(): string {
        return this.queryString.hasItems()
            ? `${this.rawUrl}?${this.queryString.serialize()}`
            : this.rawUrl;
    }

    isTimeoutPage(): boolean {
        return this.rawUrl.indexOf('sessiontimeout') >= 0;
    }

    mergeRelativePath(relativePath: string): Locator {
        const stack = this.rawUrl.split('/');
        const parts = relativePath.split('?')[0].split('/');
        const queryStringToAdd = QueryString.parseUrl(relativePath);
        stack.pop();
        if (parts[0] === '') parts.shift();
        for (const part of parts) {
            if (part === '.') continue;
            if (part === '..') stack.pop();
            else stack.push(part);
        }
        const qs = queryStringToAdd.hasItems() ? `?${queryStringToAdd.serialize()}` : '';
        return new Locator(`${stack.join('/')}${qs}`);
    }
}

function detectAppIdFromPathname(): WebAppId | undefined {
    if (typeof window === 'undefined') {
        return undefined;
    }
    const path = window.location.pathname;
    /** Longest prefix first â€” trÃ¡nh com khá»›p nháº§m trÆ°á»›c comjs / fn */
    const ids = (Object.keys(WEB_APP_NAME) as WebAppId[]).sort(
        (a, b) => WEB_APP_NAME[b].length - WEB_APP_NAME[a].length,
    );
    for (const id of ids) {
        const marker = `/${WEB_APP_NAME[id]}/`;
        if (path.startsWith(marker)) {
            return id;
        }
    }
    return undefined;
}

function detectAppId(appRootUrl: string): WebAppId | undefined {
    const parts = appRootUrl.split('/').filter(Boolean);
    const name = parts[parts.length - 1] ?? parts[parts.length - 2];
    for (const id of Object.keys(WEB_APP_NAME) as WebAppId[]) {
        if (name === WEB_APP_NAME[id]) return id;
    }
    return undefined;
}

export const location: any = {
    get current(): Locator {
        return new Locator(typeof window !== 'undefined' ? window.location.href : '/');
    },
    get appRoot(): Locator {
        const root = (window as Window & { __viewContext?: { rootPath?: string } }).__viewContext
            ?.rootPath ?? '/';
        return location.current.mergeRelativePath(root);
    },
    get siteRoot(): Locator {
        return location.appRoot.mergeRelativePath('../');
    },
    get currentAppId(): WebAppId | undefined {
        return detectAppIdFromPathname() ?? detectAppId(location.appRoot.serialize());
    },
    isHcWeb(): boolean {
        return location.currentAppId === 'hc';
    },
};

/** Bá» máº·t global cÃ´ng khai (window.nts.uk â€” Ä‘Æ°á»£c registerNtsUkGlobals tham chiáº¿u. KhÃ´ng Ä‘Æ°á»£c xÃ³a) */
export const common_request_locator = {
    IS_FROM_MENU,
    Locator,
    WEB_APP_NAME,
    ajaxRootDir,
    buildWebApiUrl,
    location,
} as const;
