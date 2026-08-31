/**
 * Path string utilities + public navigateToViewPath entry.
 * Lookup/validate → routing-graph.ts | Navigate actions → routing-navigate.ts
 */
import { dispatchNavigateToViewPath, isCurrentViewPath } from '../navigation/view-path-navigate';
import { viewScreenUrl } from './view-url';
import { screenRoutingCatalog } from './screen-routing-catalog';
import {
    normalizeViewPath,
    parseScreenViewPath,
    viewPathFromPathname,
    type ParsedScreenViewPath,
} from './screen-paths';
import { resolveWebAppId, webAppName, type WebAppId } from './view-routing';

export { normalizeViewPath, parseScreenViewPath, type ParsedScreenViewPath };
export { isCurrentViewPath };
export { dispatchNavigateToViewPath as navigateToViewPath };

/** Dev gateway URL — `/nts.uk.fn.web/view/ffr/001/a/index.vue` */
export function viewModuleDevUrl(viewPath: string, filename: string): string {
    const { modulePath, screenId } = parseScreenViewPath(viewPath);
    const entry = screenRoutingCatalog.getByPath(viewPath);
    const appId = resolveWebAppId(entry?.webAppId);
    return `/${webAppName(appId)}/view/${modulePath}/${screenId}/${filename}`;
}

/** modulePath + screenId → view path — ví dụ ('ffr/001', 'a') → 'ffr/001/a' */
export function joinViewPath(modulePath: string, screenId: string): string {
    const mod = normalizeViewPath(modulePath);
    const sid = screenId.replace(/^\/+|\/+$/g, '');
    return mod ? `${mod}/${sid}` : sid;
}

/** BE Program.pPath — '/view/demo/001/a' → 'demo/001/a' */
export function viewPathFromProgramPath(programPath: string): string {
    return normalizeViewPath(programPath);
}

/** URL tuyệt đối hoặc path — trích view path từ viewScreenUrl output */
export function viewPathFromScreenHref(href: string): string {
    if (!href.trim()) {
        return '';
    }
    try {
        const base = typeof window !== 'undefined' ? window.location.origin : 'http://localhost';
        const pathname = new URL(href, base).pathname;
        const fromPath = viewPathFromPathname(pathname);
        if (fromPath) {
            return fromPath;
        }
    } catch {
        /* relative path */
    }
    return normalizeViewPath(href);
}

/** URL + query — dùng webAppId từ routing graph khi có */
export function viewScreenUrlWithQuery(
    viewPath: string,
    query?: Record<string, string | undefined>,
): string {
    const normalized = normalizeViewPath(viewPath);
    const routing = screenRoutingCatalog.getByPath(normalized);
    const base = routing?.webAppId
        ? viewScreenUrl(routing.webAppId as WebAppId, normalized)
        : viewScreenUrl(normalized);
    if (!query || typeof window === 'undefined') {
        return base;
    }
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(query)) {
        if (value !== undefined && value !== '') {
            params.set(key, value);
        }
    }
    const qs = params.toString();
    return qs ? `${base}?${qs}` : base;
}

/** URL màn hình — joinViewPath rồi viewScreenUrl */
export function viewScreenUrlForModule(modulePath: string, screenId: string): string {
    return viewScreenUrl(joinViewPath(modulePath, screenId));
}
