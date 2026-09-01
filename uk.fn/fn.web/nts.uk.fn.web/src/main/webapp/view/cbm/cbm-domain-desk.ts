/**
 * Shared domain desk VM helpers for CBM catalog screens 002–006.
 *
 * Chart interaction (CBM_CHART_INTERACTION_SPEC.md P2-1): a screen's chart(s) are opened via a
 * `[Xem biểu đồ]` trigger group, into ONE shared `table-chart-modal` per screen — not rendered
 * inline/always-visible. (Per-table-block placement was tried first but reverted: cross-checking
 * `catalog.wave3.json` against `charts.wave10.json` for all 4 screens showed most registered charts'
 * `sheet` field does NOT match any block actually rendered on that same screen — e.g. cbm/004/a's and
 * cbm/006/a's charts are 0-for-2 and 0-for-3 matches — because several charts source their series from
 * a cross-screen aggregation sheet like FIN_CHARTDAT/COSM_CHARTDAT rather than the screen's own block
 * sheet. A screen-level group avoids silently dropping those charts.) `openChartId` names which chart
 * (by id) the shared modal currently shows; `chartModalOpen` is a plain boolean view of that state for
 * `table-chart-modal`'s own `v-model` contract (the same contract already used by cbm/001/a's 3
 * existing modal instances).
 */
import {navigateToScreenId, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';
import {catalog, type CatalogBlock, fmtCatalogCell, fmtCatalogValue, resolveBlocks} from './cbm-catalog';
import {type CbmChart, chartsForScreen, chartToOption} from './cbm-charts';

export {fmtCatalogValue, fmtCatalogCell};

export abstract class CbmDomainDesk extends ScreenModel {
    abstract readonly screenPath: string;

    readonly fleet = catalog.fleet.filter((f) => f.role === 'desk' || f.path === 'cbm/000/a');

    readonly meta = computed(() => catalog.screens.find((s) => s.path === this.screenPath));

    readonly blocks = computed((): CatalogBlock[] => resolveBlocks(this.screenPath));

    readonly deskCharts = computed((): CbmChart[] => chartsForScreen(this.screenPath));

    readonly chartOptions = computed(() =>
        this.deskCharts.value.map((c) => ({
            id: c.id,
            title: c.title,
            sheet: c.sheet,
            excelName: c.excelName,
            option: chartToOption(c),
        })),
    );

    private readonly openChartId = ref<string | null>(null);

    readonly activeChart = computed(
        () => this.chartOptions.value.find((c) => c.id === this.openChartId.value) ?? null,
    );

    readonly chartModalOpen = computed<boolean>({
        get: () => this.openChartId.value !== null,
        set: (v) => {
            if (!v) this.openChartId.value = null;
        },
    });

    openChart(id: string): void {
        this.openChartId.value = id;
    }

    openHub(): void {
        navigateToScreenId('CBM000_A');
    }

    openLive(): void {
        navigateToScreenId('CBM001_A');
    }

    open(path: string): void {
        const map: Record<string, string> = {
            'cbm/000/a': 'CBM000_A',
            'cbm/001/a': 'CBM001_A',
            'cbm/002/a': 'CBM002_A',
            'cbm/003/a': 'CBM003_A',
            'cbm/004/a': 'CBM004_A',
            'cbm/005/a': 'CBM005_A',
            'cbm/006/a': 'CBM006_A',
            'cbm/101/a': 'CBM101_A',
        };
        const bean = map[path];
        if (bean) navigateToScreenId(bean);
    }

    init(): void {
    }

    mount(): void {
    }

    destroy(): void | Promise<void> {
    }
}
