/**
 * CBM 006 — A: Staff & Trip (Wave 8 heavy catalog sections)
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed} from 'vue';
import {catalog, type CatalogBlock, resolveBlocks} from '../../cbm-catalog';
import {chartsForScreen, chartToOption} from '../../cbm-charts';

// The routing codegen extracts `path:` via regex on this exact literal — keep it a plain string
// here (not the SCREEN_PATH const below), or `parse-screen-bean.cjs` silently produces an empty path.
const REG = defineScreenRegistration({
    path: 'cbm/006/a',
    layout: {screenTitle: 'CBM — Nhân sự & Công tác'},
});

const SCREEN_PATH = 'cbm/006/a';

@Bean(REG)
export class Cbm006A extends ScreenModel {
    readonly meta = computed(() => catalog.screens.find((s) => s.path === SCREEN_PATH));

    readonly blocks = computed((): CatalogBlock[] => resolveBlocks(SCREEN_PATH));

    readonly chartOptions = computed(() =>
        chartsForScreen(SCREEN_PATH).map((c) => ({
            id: c.id,
            title: c.title,
            sheet: c.sheet,
            excelName: c.excelName,
            option: chartToOption(c),
        })),
    );

    init(): void {
    }

    mount(): void {
    }

    destroy(): void {
    }
}
