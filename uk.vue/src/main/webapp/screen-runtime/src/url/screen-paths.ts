/**
 * Path SSOT â€” parse / normalize view path strings.
 * KhÃ´ng phá»¥ thuá»™c dialog, bean registry, hay routing-graph (trÃ¡nh import cycle).
 */

export type ParsedScreenViewPath = {
    modulePath: string;
    screenId: string;
    moduleKey: string;
    vmFile: string;
    vmUrl: string;
};

/** Chuáº©n hÃ³a view path â€” bá» prefix view/, slash thá»«a */
export function normalizeViewPath(raw: string): string {
    return raw
        .replace(/\\/g, '/')
        .replace(/^\/+/, '')
        .replace(/^view\//, '')
        .replace(/\/+$/, '');
}

/** TrÃ­ch view path tá»« pathname â€” `/nts.uk.fn.web/view/ffr/001/a/` â†’ `ffr/001/a` */
export function viewPathFromPathname(pathname: string): string | undefined {
    const match = pathname.match(/\/view\/(.+?)\/?$/);
    if (!match?.[1]) {
        return undefined;
    }
    return normalizeViewPath(match[1]);
}

/** `ffr/001/b` hoáº·c `view/ffr/001/b` */
export function parseScreenViewPath(viewPath: string): ParsedScreenViewPath {
    const normalized = normalizeViewPath(viewPath);
    const parts = normalized.split('/').filter(Boolean);

    if (parts.length < 2) {
        throw new Error(`Invalid screen path: ${viewPath}`);
    }

    const screenId = parts[parts.length - 1]!;
    const modulePath = parts.slice(0, -1).join('/');
    const moduleKey = modulePath.replace(/\//g, '');
    const vmFile = 'index.vue';
    const vmUrl = `/view/${modulePath}/${screenId}/${vmFile}`;

    return { modulePath, screenId, moduleKey, vmFile, vmUrl };
}

/** Chuáº©n hÃ³a view path vá» dáº¡ng `ffr/001/a` â€” lifecycle / cache key */
export function normalizeScreenPath(viewPath: string): string {
    const { modulePath, screenId } = parseScreenViewPath(viewPath);
    return `${modulePath}/${screenId}`;
}

/** *.vm.ts â€” @Bean + lifecycle trÆ°á»›c khi mount index.vue */
export function parseScreenBeanTsUrl(viewPath: string): string {
    const { modulePath, screenId, moduleKey } = parseScreenViewPath(viewPath);
    return `/view/${modulePath}/${screenId}/${moduleKey}.${screenId}.vm.ts`;
}

/** Title dialog máº·c Ä‘á»‹nh â€” `ffr/001/b` â†’ `FFR 001 â€” B` */
export function defaultScreenDialogTitle(viewPath: string): string {
    const { modulePath, screenId } = parseScreenViewPath(viewPath);
    const moduleLabel = modulePath
        .split('/')
        .map((part) => part.toUpperCase())
        .join(' ');
    return `${moduleLabel} â€” ${screenId.toUpperCase()}`;
}
