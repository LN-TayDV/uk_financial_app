/**
 * Shared domain desk VM helpers for CBM catalog screens 002–006.
 */
import {navigateToScreenId, ScreenModel} from '@common/screen';
import {computed} from 'vue';
import {catalog, fmtCatalogCell, fmtCatalogValue, resolveBlocks, type CatalogBlock} from './cbm-catalog';
import {chartToOption, chartsForScreen, type CbmChart} from './cbm-charts';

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

    init(): void {}
    mount(): void {}
}
