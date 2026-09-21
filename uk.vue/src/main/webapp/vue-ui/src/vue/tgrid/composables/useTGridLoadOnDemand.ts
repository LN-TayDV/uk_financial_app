/**
 * LoadOnDemand ? base.web ntsgrid-jquery-ext onDemand equivalent
 */
import {onMounted, ref, type Ref, watch} from 'vue';
import {ajax} from '../../../request/ajax';
import {cloneDeep} from './utils';
import type {TGridCoreApi} from './useTGridCore';
import type {TGridPagingApi} from './useTGridPaging';
import type {TGridOptions, TGridRowId} from '../types';

export interface TGridLoadOnDemandFeature {
    name: 'LoadOnDemand';
    allKeysPath: string;
    pageRecordsPath: string;
}

function promiseFromJq<T = any>(p: unknown): Promise<T> {
    return new Promise((resolve, reject) => {
        const jqP = p as { done?: (fn: (v: T) => void) => { fail?: (fn: (e: unknown) => void) => void } };
        if (jqP?.done) {
            jqP.done((v) => resolve(v)).fail?.((e) => reject(e));
            return;
        }
        Promise.resolve(p as T).then(resolve, reject);
    });
}

export type TGridLoadOnDemandDeps = {
    /** transport for tests / replacement */
    ajaxFn?: (path: string, data?: unknown) => any;
};

export function useTGridLoadOnDemand(
    optionsRef: Ref<TGridOptions>,
    core: TGridCoreApi,
    paging: TGridPagingApi,
    deps?: TGridLoadOnDemandDeps,
) {
    const ajaxFn = deps?.ajaxFn ?? ajax;
    const loaderKeys = ref<any[]>([]);
    const loading = ref(false);
    const origDs = ref<Record<string, any>[]>([]);

    const demandFeature = () =>
        optionsRef.value.features?.find(
            (f) => f.name === 'LoadOnDemand',
        ) as TGridLoadOnDemandFeature | undefined;

    async function loadKeys(path: string): Promise<any[]> {
        return promiseFromJq<any[]>(ajaxFn(path));
    }

    async function loadLazy(
        path: string,
        keys: TGridRowId[],
        startIndex: number,
        endIndex: number,
        dataSource: Record<string, any>[],
        primaryKey: string,
    ): Promise<Record<string, any>[]> {
        const data = await promiseFromJq<Record<string, any>[]>(ajaxFn(path, keys));
        const next = [...dataSource];
        let add = true;
        if (origDs.value.length >= endIndex) add = false;

        data.forEach((rData) => {
            for (let i = startIndex; i < endIndex; i++) {
                if (next[i] && next[i][primaryKey] === rData[primaryKey]) {
                    const merged = {...next[i], ...rData, loaded: true};
                    next[i] = merged;
                    if (add) origDs.value[i] = cloneDeep(merged);
                }
            }
        });
        return next;
    }

    async function loadPageRange(start: number, end: number) {
        const ft = demandFeature();
        if (!ft || !loaderKeys.value.length || loading.value) return;
        const pk = optionsRef.value.primaryKey;
        const slice = loaderKeys.value.slice(start, end);
        if (!slice.length) return;
        loading.value = true;
        try {
            core.pagingFeature.value?.beforeLoading?.();
            const ds = await loadLazy(
                ft.pageRecordsPath,
                slice,
                start,
                end,
                optionsRef.value.dataSource,
                pk,
            );
            optionsRef.value.dataSource = ds;
            core.pagingFeature.value?.loaded?.();
        } finally {
            loading.value = false;
        }
    }

    async function initialize() {
        const ft = demandFeature();
        if (!ft || !core.pagingFeature.value) return;
        const keys = await loadKeys(ft.allKeysPath);
        loaderKeys.value = keys;
        origDs.value = [];
        const pk = optionsRef.value.primaryKey;
        const pageSize = core.pagingFeature.value.pageSize;
        const pageIndex = core.pagingFeature.value.currentPageIndex ?? 0;
        const ds = keys.map((key) => ({[pk]: key, loaded: false}));
        optionsRef.value.dataSource = ds;
        const start = pageIndex * pageSize;
        await loadPageRange(start, start + pageSize);
    }

    onMounted(() => {
        if (demandFeature()) void initialize();
    });

    watch(
        () => paging.currentPage.value,
        () => {
            const ft = demandFeature();
            if (!ft) return;
            const pageSize = paging.pageSize.value;
            const start = paging.currentPage.value * pageSize;
            void loadPageRange(start, start + pageSize);
        },
    );

    return {
        loaderKeys,
        loading,
        origDs,
        isLoadOnDemand: () => !!demandFeature(),
        initialize,
        loadPageRange,
    };
}

/** Global export surface */
export const common_ui_tgrid_composables_useTGridLoadOnDemand = {
    useTGridLoadOnDemand,
} as const;
