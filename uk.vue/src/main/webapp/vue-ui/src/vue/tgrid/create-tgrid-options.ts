import type {TGridFeatureColumnFix, TGridFeaturePaging, TGridOptions} from './types';
import {FEATURE} from './types';
import {getDefaultBodyRowHeight, getDefaultHeaderHeight} from './theme-defaults';

/** COLUMN_FIX cho cá»™t Ä‘á»‹nh danh (code + name) â€” H-scroll pháº§n cÃ²n láº¡i. */
export function tgridIdentityFix(...columnKeys: string[]): TGridFeatureColumnFix {
    return {
        name: FEATURE.COLUMN_FIX,
        columnSettings: columnKeys.filter(Boolean).map((columnKey) => ({columnKey, isFixed: true})),
    };
}

/** Client paging â€” catalogs with maxRows desk height (SPA Phase D). */
export function tgridPaging(pageSize: number, currentPageIndex = 0): TGridFeaturePaging {
    return {
        name: FEATURE.PAGING,
        pageSize: Math.max(1, pageSize),
        currentPageIndex,
    };
}

/**
 * Legacy `new nts.uk.ui.tgrid.MGrid(container, options)` factory
 * In Vue apps <NtsTGrid :options="opts" /> recommended
 *
 * Default `stretch: 'content'` â€” giá»¯ width cá»™t tÆ°á»ng minh, H-scroll khi tá»•ng > pane.
 */
export function createTGridOptions(partial: TGridOptions): TGridOptions {
    const identityKeys = partial.fixIdentityKeys?.filter(Boolean) ?? [];
    const identityFeature = identityKeys.length ? [tgridIdentityFix(...identityKeys)] : [];
    const {fixIdentityKeys: _omit, features, ...rest} = partial;
    return {
        fillParent: true,
        stretch: 'content',
        ...rest,
        features: [...identityFeature, ...(features ?? [])],
        headerHeight: partial.headerHeight ?? getDefaultHeaderHeight(),
        rowHeight: partial.rowHeight ?? getDefaultBodyRowHeight(),
    };
}
