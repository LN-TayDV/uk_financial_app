import {computed, ref} from 'vue';

import type {TGridCoreApi} from './useTGridCore';

/** gp.imiPages ? client paging */
export function useTGridPaging(
    core: TGridCoreApi,
    sortedData: { value: Record<string, any>[] },
) {
    const currentPage = ref(0);

    const pageSize = computed(
        () => core.pagingFeature.value?.pageSize ?? (core.options.value.dataSource.length || 20),
    );

    const pageCount = computed(() =>
        Math.max(1, Math.ceil(sortedData.value.length / pageSize.value)),
    );

    const totalRowCount = computed(() => sortedData.value.length);

    const pageData = computed(() => {
        if (!core.pagingFeature.value) return sortedData.value;
        const start = currentPage.value * pageSize.value;
        return sortedData.value.slice(start, start + pageSize.value);
    });

    function goPage(index: number) {
        if (index < 0 || index >= pageCount.value) return;
        core.pagingFeature.value?.beforeLoading?.();
        currentPage.value = index;
        core.pagingFeature.value?.loaded?.();
    }

    function goFirstPage() {
        goPage(0);
    }

    function goLastPage() {
        goPage(pageCount.value - 1);
    }

    function resetPage() {
        currentPage.value = core.pagingFeature.value?.currentPageIndex ?? 0;
    }

    return {
        currentPage,
        pageSize,
        pageCount,
        totalRowCount,
        pageData,
        goPage,
        goFirstPage,
        goLastPage,
        resetPage,
    };
}

export type TGridPagingApi = ReturnType<typeof useTGridPaging>;

/** Global export surfacewindow.nts.uk ? registerNtsUkGlobals used bydo not remove */
export const common_ui_tgrid_composables_useTGridPaging = {
    useTGridPaging,
} as const;
