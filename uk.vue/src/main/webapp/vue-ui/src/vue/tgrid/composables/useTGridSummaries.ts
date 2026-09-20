import {computed} from 'vue';

import type {TGridColumn, TGridFeatureSummaries} from '../types';
import {getDefaultSumHeight} from '../theme-defaults';
import type {TGridCoreApi} from './useTGridCore';
import type {TGridDataSourceApi} from './useTGridDataSource';
import type {TGridPagingApi} from './useTGridPaging';

type SummaryColumnSetting = TGridFeatureSummaries['columnSettings'][number];

/** moment.duration equivalent ? HH:mm sum */
export function parseTimeToMinutes(value: unknown): number {
    if (value == null || value === '') return 0;
    const s = String(value).trim();
    const parts = s.split(':');
    if (parts.length < 2) return 0;
    const h = parseInt(parts[0], 10);
    const m = parseInt(parts[1], 10);
    if (Number.isNaN(h) || Number.isNaN(m)) return 0;
    return h * 60 + m;
}

export function formatMinutesAsTime(totalMinutes: number): string {
    const sign = totalMinutes < 0 ? '-' : '';
    const abs = Math.abs(totalMinutes);
    const h = Math.floor(abs / 60);
    const m = abs % 60;
    return `${sign}${h}:${String(m).padStart(2, '0')}`;
}

/** ï¿½ï¿½ï¿½ï¿½ï¿½Öï¿½ ? ï¿½\ï¿½ï¿½ï¿½sï¿½ï¿½ï¿½ï¿½ summary ï¿½lï¿½ï¿½ï¿½Zï¿½oï¿½itgrid.ts Summaries feature ï¿½ï¿½ï¿½ï¿½ï¿½j */
export function computeSummariesFromRows(
    settings: SummaryColumnSetting[],
    rows: Record<string, unknown>[],
    getCellValue: (row: Record<string, unknown>, columnKey: string) => unknown,
): Record<string, string | number> {
    const result: Record<string, string | number> = {};
    for (const s of settings) {
        if (s.summaryCalculator === 'Number') {
            let sum = 0;
            for (const row of rows) {
                const v = Number(getCellValue(row, s.columnKey));
                if (!Number.isNaN(v)) sum += v;
            }
            result[s.columnKey] = sum;
        } else if (s.summaryCalculator === 'Time') {
            let totalMin = 0;
            for (const row of rows) {
                totalMin += parseTimeToMinutes(getCellValue(row, s.columnKey));
            }
            result[s.columnKey] = formatMinutesAsTime(totalMin);
        } else {
            result[s.columnKey] = '';
        }
    }
    return result;
}

/** Summaries ? mgrid-*-summaries row data */
export function useTGridSummaries(
    core: TGridCoreApi,
    dataSource: TGridDataSourceApi,
    paging: TGridPagingApi,
    columns: { activeFlatColumns: { value: TGridColumn[] } },
    /** useTGrid pipelineData ? removeRow / filter ï¿½ï¿½ï¿½ summary ï¿½ï¿½Ç] */
    pipelineData?: { value: Record<string, unknown>[] },
) {
    function computeSummaries(_cols: TGridColumn[]): Record<string, string | number> {
        const settings = core.summariesFeature.value?.columnSettings ?? [];
        const rows = paging.pageData.value;
        return computeSummariesFromRows(settings, rows, (row, columnKey) =>
            dataSource.getCellValue(row, {key: columnKey} as TGridColumn),
        );
    }

    const summaryValues = computed(() => {
        // ï¿½ï¿½ tgrid ï¿½Ì•sï¿½ï‡ï¿½Îï¿½ ? ï¿½ï¿½ï¿½ï¿½ï¿½Iï¿½Ë‘ï¿½ï¿½ÅƒZï¿½ï¿½ï¿½ÒWï¿½Eï¿½sï¿½Ç‰ï¿½ï¿½íœï¿½Efilterï¿½Epage ï¿½Ø‘Ö‚ï¿½Çï¿½
        void dataSource.dirties.value;
        void dataSource.insertions.value;
        void dataSource.hiddenRowIds.value;
        void paging.currentPage.value;
        void paging.pageSize.value;
        void core.summariesFeature.value?.columnSettings;
        void columns.activeFlatColumns.value;
        if (pipelineData) {
            void pipelineData.value;
            void pipelineData.value.length;
        }
        const rows = paging.pageData.value;
        void rows.length;
        return computeSummaries(columns.activeFlatColumns.value);
    });

    const hasSummaries = computed(
        () => !!core.summariesFeature.value?.columnSettings?.length,
    );

    return {
        SUM_HEIGHT: getDefaultSumHeight(),
        summaryValues,
        hasSummaries,
        computeSummaries,
    };
}

export type TGridSummariesApi = ReturnType<typeof useTGridSummaries>;

/** Global export surfacewindow.nts.uk ? registerNtsUkGlobals used bydo not remove */
export const common_ui_tgrid_composables_useTGridSummaries = {
    useTGridSummaries,
    computeSummariesFromRows,
    parseTimeToMinutes,
    formatMinutesAsTime,
} as const;
