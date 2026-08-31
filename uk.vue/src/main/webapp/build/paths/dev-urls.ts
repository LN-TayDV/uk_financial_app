/**
 * Dev URL — quy ước path dùng chung cho browser / proxy / Vite (khi base=/).
 *
 * Cross-routing: build/routing/module-view-routing.cjs
 *
 * | URL | Mục đích |
 * |-----|------|
 * | /{webApp}/view/{module}/{screenId}/ | Màn hình (giống production) |
 * | /{webApp}/view/{module}/{screenId}/*.vm.ts | Source màn hình (dev entry script) |
 * | /common/screen-runtime/dist-runtime/common.bundle.js | Platform prebuilt (RAW — không Vite transform) |
 * | /common/screen-runtime/dist-runtime/common.bundle.css | CSS common |
 * | /view/{module}/{screenId}/ | (legacy) proxy suy Vite từ modulePath / Referer |
 * | /common/screen-runtime/.generated/ | dev HTML entry (hub uk.vue, không clone vào webapp) |
 *
 * Cold load: mặc định dùng common.bundle (serve-prebuilt-common-plugin).
 * HMR platform: UK_VITE_SOURCE_PLATFORM=1 (chậm — crawl vue-ui source).
 */

/** Vite dev: gateway → truyền path prefix cho Vite (ngoài viewBase) */
export const DEV_VITE_ASSET_PREFIXES = [
    '/@',
    '/common/',
    '/view/',
    '/lib/',
    '/favicon.ico',
    '/node_modules/',
] as const;

/** URL dev `/common/...` — file thật nằm trên hub (plugin hub-common-dev) */
export function generatedHtmlDir(modulePath: string, screenId: string): string {
    const key = modulePath.replace(/\\/g, '/').replace(/\//g, '-');
    return `common/screen-runtime/.generated/${key}/${screenId}/index.html`;
}
