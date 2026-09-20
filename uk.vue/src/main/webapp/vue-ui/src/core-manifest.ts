/**
 * Bảng ánh xạ module TS base.web lib/nittsu
 * kind: 'ported' = đã triển khai ES module | 'legacy' = lưu bản gốc legacy-*.ts | 'ui-vue' = chuyển sang Vue
 */
export type CoreModuleStatus = 'ported' | 'legacy' | 'ui-vue' | 'pending' | 'partial';

export interface CoreModuleEntry {
    source: string;
    vueTarget: string;
    status: CoreModuleStatus;
    note?: string;
}

export const CORE_TS_MANIFEST: CoreModuleEntry[] = [
    {source: 'util.ts', vueTarget: 'util/', status: 'ported', note: 'bản gốc lưu util/base-web-archive.ts'},
    {source: 'text.ts', vueTarget: 'text/', status: 'ported', note: 'bản gốc lưu text/base-web-archive.ts'},
    {source: 'number.ts', vueTarget: 'number/', status: 'ported', note: 'bản gốc lưu number/base-web-archive.ts'},
    {source: 'time.ts', vueTarget: 'time/', status: 'legacy', note: 'phụ thuộc moment — time/base-web-archive.ts'},
    {
        source: 'request.ts',
        vueTarget: 'request/',
        status: 'ported',
        note: 'ajax=fetch; bản jQuery lưu request/jquery-request.ts'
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
    {source: 'ui/mgrid.ts', vueTarget: '—', status: 'pending', note: 'gộp vào tgrid'},
    {
        source: 'ui/ntsgrid',
        vueTarget: 'vue/tgrid/adapter/',
        status: 'ported',
        note: 'TS shim đã xóa — chỉ giữ ntsgrid/style SCSS'
    },
    {source: 'devices/felica.ts', vueTarget: 'devices/felica.ts', status: 'legacy'},
    {source: 'ui/ko-ext/*.ts', vueTarget: 'vue/controls/', status: 'ui-vue'},
    {source: 'ui/jquery-ext/*.ts', vueTarget: 'vue/controls/', status: 'ui-vue'},
    {source: 'reference.ts', vueTarget: 'view/lib/nittsu/reference.ts', status: 'pending', note: 'chỉ định nghĩa kiểu'},
];

export function coreByStatus(status: CoreModuleStatus): CoreModuleEntry[] {
    return CORE_TS_MANIFEST.filter((e) => e.status === status);
}

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_core_manifest = {
    CORE_TS_MANIFEST,
    coreByStatus,
} as const;
