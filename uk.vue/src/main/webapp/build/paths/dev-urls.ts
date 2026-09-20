/**
 * Dev URL â€” quy Æ°á»›c path dÃ¹ng chung cho browser / proxy / Vite (khi base=/).
 *
 * Cross-routing: build/routing/module-view-routing.cjs
 *
 * | URL | Má»¥c Ä‘Ã­ch |
 * |-----|------|
 * | /{webApp}/view/{module}/{screenId}/ | MÃ n hÃ¬nh (giá»‘ng production) |
 * | /{webApp}/view/{module}/{screenId}/*.vm.ts | Source mÃ n hÃ¬nh (dev entry script) |
 * | /common/screen-runtime/dist-runtime/common.bundle.js | Platform prebuilt (RAW â€” khÃ´ng Vite transform) |
 * | /common/screen-runtime/dist-runtime/common.bundle.css | CSS common |
 * | /view/{module}/{screenId}/ | (legacy) proxy suy Vite tá»« modulePath / Referer |
 * | /common/screen-runtime/.generated/ | dev HTML entry (hub uk.vue, khÃ´ng clone vÃ o webapp) |
 *
 * Cold load: máº·c Ä‘á»‹nh dÃ¹ng common.bundle (serve-prebuilt-common-plugin).
 * HMR platform: UK_VITE_SOURCE_PLATFORM=1 (cháº­m â€” crawl vue-ui source).
 */

/** Vite dev: gateway â†’ truyá»n path prefix cho Vite (ngoÃ i viewBase) */
export const DEV_VITE_ASSET_PREFIXES = [
    '/@',
    '/common/',
    '/view/',
    '/lib/',
    '/favicon.ico',
    '/node_modules/',
] as const;

/** URL dev `/common/...` â€” file tháº­t náº±m trÃªn hub (plugin hub-common-dev) */
export function generatedHtmlDir(modulePath: string, screenId: string): string {
    const key = modulePath.replace(/\\/g, '/').replace(/\//g, '-');
    return `common/screen-runtime/.generated/${key}/${screenId}/index.html`;
}
