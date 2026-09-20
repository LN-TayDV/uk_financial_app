/**
 * Path SSOT — parse / normalize view path strings.
 * Không phụ thuộc dialog, bean registry, hay routing-graph (tránh import cycle).
 */

export type ParsedScreenViewPath = {
    modulePath: string;
    screenId: string;
    moduleKey: string;
    vmFile: string;
    vmUrl: string;
};

/** Chuẩn hóa view path — bỏ prefix view/, slash thừa */
export function normalizeViewPath(raw: string): string {
    return raw
        .replace(/\\/g, '/')
        .replace(/^\/+/, '')
        .replace(/^view\//, '')
        .replace(/\/+$/, '');
}

/** Trích view path từ pathname — `/nts.uk.fn.web/view/ffr/001/a/` → `ffr/001/a` */
export function viewPathFromPathname(pathname: string): string | undefined {
    const match = pathname.match(/\/view\/(.+?)\/?$/);
    if (!match?.[1]) {
        return undefined;
    }
    return normalizeViewPath(match[1]);
}

/** `ffr/001/b` hoặc `view/ffr/001/b` */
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

/** Chuẩn hóa view path về dạng `ffr/001/a` — lifecycle / cache key */
export function normalizeScreenPath(viewPath: string): string {
    const { modulePath, screenId } = parseScreenViewPath(viewPath);
    return `${modulePath}/${screenId}`;
}

/** *.vm.ts — @Bean + lifecycle trước khi mount index.vue */
export function parseScreenBeanTsUrl(viewPath: string): string {
    const { modulePath, screenId, moduleKey } = parseScreenViewPath(viewPath);
    return `/view/${modulePath}/${screenId}/${moduleKey}.${screenId}.vm.ts`;
}

/** Title dialog mặc định — `ffr/001/b` → `FFR 001 — B` */
export function defaultScreenDialogTitle(viewPath: string): string {
    const { modulePath, screenId } = parseScreenViewPath(viewPath);
    const moduleLabel = modulePath
        .split('/')
        .map((part) => part.toUpperCase())
        .join(' ');
    return `${moduleLabel} — ${screenId.toUpperCase()}`;
}
