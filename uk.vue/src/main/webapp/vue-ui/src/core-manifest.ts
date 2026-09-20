/**
 * Báº£ng Ã¡nh xáº¡ module TS base.web lib/nittsu
 * kind: 'ported' = Ä‘Ã£ triá»ƒn khai ES module | 'legacy' = lÆ°u báº£n gá»‘c legacy-*.ts | 'ui-vue' = chuyá»ƒn sang Vue
 */
export type CoreModuleStatus = 'ported' | 'legacy' | 'ui-vue' | 'pending' | 'partial';

export interface CoreModuleEntry {
    source: string;
    vueTarget: string;
    status: CoreModuleStatus;
    note?: string;
}

export const CORE_TS_MANIFEST: CoreModuleEntry[] = [
    {source: 'util.ts', vueTarget: 'util/', status: 'ported', note: 'báº£n gá»‘c lÆ°u util/base-web-archive.ts'},
    {source: 'text.ts', vueTarget: 'text/', status: 'ported', note: 'báº£n gá»‘c lÆ°u text/base-web-archive.ts'},
    {source: 'number.ts', vueTarget: 'number/', status: 'ported', note: 'báº£n gá»‘c lÆ°u number/base-web-archive.ts'},
    {source: 'time.ts', vueTarget: 'time/', status: 'legacy', note: 'phá»¥ thuá»™c moment â€” time/base-web-archive.ts'},
    {
        source: 'request.ts',
        vueTarget: 'request/',
        status: 'ported',
        note: 'ajax=fetch; báº£n jQuery lÆ°u request/jquery-request.ts'
    },
    {
        source: 'ui/validation.ts',
        vueTarget: 'vue/validation/',
        status: 'legacy',
        note: 'validators + vue/validation/base-web-archive.ts'
    },
    {source: 'ui/errors.ts', vueTarget: 'vue/errors/', status: 'pending'},
    {source: 'ui/ui.ts', vueTarget: 'vue/plugin.ts', status: 'partial'},
    {source: 'ui/ui_sub/dialog.ts', vueTarget: 'vue/dialog/', status: 'ported'},
    {source: 'ui/ui_sub/windows.ts', vueTarget: 'vue/dialog/popup-service.ts', status: 'ported'},
    {
        source: 'ui/tgrid.ts',
        vueTarget: 'vue/tgrid/',
        status: 'ui-vue',
        note: 'adapter ntsgrid (vue/tgrid/adapter/)'
    },
    {source: 'ui/mgrid.ts', vueTarget: 'â€”', status: 'pending', note: 'gá»™p vÃ o tgrid'},
    {
        source: 'ui/ntsgrid',
        vueTarget: 'vue/tgrid/adapter/',
        status: 'ported',
        note: 'TS shim Ä‘Ã£ xÃ³a â€” chá»‰ giá»¯ ntsgrid/style SCSS'
    },
    {source: 'devices/felica.ts', vueTarget: 'devices/felica.ts', status: 'legacy'},
    {source: 'ui/ko-ext/*.ts', vueTarget: 'vue/controls/', status: 'ui-vue'},
    {source: 'ui/jquery-ext/*.ts', vueTarget: 'vue/controls/', status: 'ui-vue'},
    {source: 'reference.ts', vueTarget: 'view/lib/nittsu/reference.ts', status: 'pending', note: 'chá»‰ Ä‘á»‹nh nghÄ©a kiá»ƒu'},
];

export function coreByStatus(status: CoreModuleStatus): CoreModuleEntry[] {
    return CORE_TS_MANIFEST.filter((e) => e.status === status);
}

/** Bá» máº·t global cÃ´ng khai (window.nts.uk â€” Ä‘Æ°á»£c registerNtsUkGlobals tham chiáº¿u. KhÃ´ng Ä‘Æ°á»£c xÃ³a) */
export const common_core_manifest = {
    CORE_TS_MANIFEST,
    coreByStatus,
} as const;
