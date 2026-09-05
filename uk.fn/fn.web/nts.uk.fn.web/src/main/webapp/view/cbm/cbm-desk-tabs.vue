<script lang="ts" setup>
/**
 * Shared block-as-tab renderer for CBM catalog desks (cbm/002-006/a).
 *
 * Was: `v-for="block in vm.blocks"` rendering every sheet's table stacked vertically on one page —
 * for a desk with many blocks (e.g. cbm/003/a has 14) this became one very long scroll. Reused UK
 * `nts-tab-panel` (direction="vertical", same convention as cbm/001/a's data-group tabs and
 * apar/001/a's Aging|DSO split — this is a pure-analysis/catalog-viewer screen, not a wizard/MD-type
 * screen, so vertical is the correct choice per the established rule) — one tab per sheet/block.
 *
 * Chart placement: each data area (tab) surfaces only its OWN chart(s) — never a static row of every
 * chart the whole screen owns, shown regardless of which tab is active. One trigger button per area,
 * always opening the shared `table-chart-modal` directly. When that area has more than one registered
 * chart, the modal itself carries an `nts-combo-box` chart picker (via TableChartModal's `#picker`
 * slot) so switching charts happens in place, without closing/reopening the modal — no chart is
 * silently dropped, and the tab header never shows more than one trigger. (Was `nts-tab-panel`
 * direction="horizontal" — wrapped into an ugly 2-row block once a chart title got long; combo-box
 * has no such wrapping failure mode.)
 *
 * Table: `nts-grid` (read-only display, no cell editing) — was a raw `<table>` (ADR-FE-07 dynamic
 * period columns). Column count varies per block (sheet), so `gridOptions` rebuilds per active tab
 * and `:key="activeSheet"` forces a clean remount on tab switch instead of hot-swapping columns.
 */
import {computed, ref, watch} from 'vue';
import {type CatalogBlock, fmtCatalogCell} from './cbm-catalog';
import {translateCbmLabel} from './cbm-i18n';

type ChartOption = { id: string; title: string; sheet: string; option: Record<string, unknown> };

const props = defineProps<{ blocks: CatalogBlock[]; chartOptions?: ChartOption[] }>();

const activeSheet = ref<string>(props.blocks[0]?.sheet ?? '');
watch(
    () => props.blocks,
    (blocks) => {
        if (!blocks.some((b) => b.sheet === activeSheet.value)) {
            activeSheet.value = blocks[0]?.sheet ?? '';
        }
    },
);

const tabs = computed(() =>
    props.blocks.map((b) => ({
        id: b.sheet,
        title: `${b.sheet.trim()} · ${b.rowCount ?? b.rows?.length ?? 0} dòng`,
    })),
);

const activeBlock = computed<CatalogBlock | null>(
    () => props.blocks.find((b) => b.sheet === activeSheet.value) ?? null,
);

/**
 * Row height (measured, not the nominal 30px `GRID_ROW_HEIGHT` token): `.nts-column` cells render at
 * 32px (line-height 30 + 1px/1px padding), so sizing off the nominal 30 under-counts and clips the
 * last visible row. Cap at 15 rows — beyond that, scroll inside the grid instead of growing the page.
 */
const GRID_ROW_H = 32;
const GRID_HEADER_H = 30;
const GRID_MAX_ROWS = 15;
const GRID_NUM_COL_W = 100;

const gridOptions = computed(() => {
    const block = activeBlock.value;
    if (!block) return null;
    const periods = block.periodLabels ?? [];
    const rows = (block.rows ?? []).map((row) => {
        const rec: Record<string, unknown> = {row: row.row, label: translateCbmLabel(row.label)};
        periods.forEach((_, i) => {
            rec[`p${i}`] = row.values[i] ?? null;
        });
        return rec;
    });
    const visibleRows = Math.min(rows.length, GRID_MAX_ROWS);
    return {
        primaryKey: 'row',
        gridId: `cbm-desk-${block.sheet}`,
        height: visibleRows * GRID_ROW_H + GRID_HEADER_H,
        columns: [
            {key: 'label', headerText: 'Chỉ tiêu', width: 220},
            ...periods.map((p, i) => ({
                key: `p${i}`,
                headerText: p,
                width: GRID_NUM_COL_W,
                columnCssClass: 'cbm-grid-num',
                dataType: 'number' as const,
                formatter: (v: unknown) => fmtCatalogCell(v as number | null).text,
            })),
        ],
        dataSource: rows,
    };
});

const chartsForActiveTab = computed<ChartOption[]>(() => {
    const sheet = activeSheet.value.trim();
    return (props.chartOptions ?? []).filter((c) => c.sheet.trim() === sheet);
});
const pickerTabs = computed(() => chartsForActiveTab.value.map((c) => ({id: c.id, title: c.title})));

const selectedChartId = ref<string | null>(null);
watch(activeSheet, () => {
    selectedChartId.value = null;
});

const chartModalOpen = ref(false);
const activeChart = computed<ChartOption | null>(() => {
    const charts = chartsForActiveTab.value;
    if (!charts.length) return null;
    return charts.find((c) => c.id === selectedChartId.value) ?? charts[0];
});

function openChartModal(): void {
    if (!selectedChartId.value) selectedChartId.value = chartsForActiveTab.value[0]?.id ?? null;
    chartModalOpen.value = true;
}
</script>

<template>
    <nts-tab-panel v-model="activeSheet" :data-source="tabs" direction="vertical">
        <div v-if="activeBlock" :aria-label="activeBlock.sheet" class="cbm-desk-block">
            <p v-if="chartsForActiveTab.length" class="cbm-desk-chart-triggers">
                <nts-button
                    :text="
                        chartsForActiveTab.length > 1
                            ? `Xem biểu đồ (${chartsForActiveTab.length})`
                            : `Xem biểu đồ: ${chartsForActiveTab[0].title}`
                    "
                    @click="openChartModal"
                />
            </p>
            <nts-grid v-if="gridOptions" :key="activeSheet" :options="gridOptions"/>
        </div>
    </nts-tab-panel>

    <table-chart-modal
        v-model="chartModalOpen"
        :option="activeChart?.option ?? {}"
        :title="activeChart?.title ?? ''"
        :width="880"
        chart-height="360px"
    >
        <template v-if="chartsForActiveTab.length > 1" #picker>
            <nts-combo-box v-model="selectedChartId" :options="pickerTabs" options-text="title" options-value="id"/>
        </template>
    </table-chart-modal>
</template>
