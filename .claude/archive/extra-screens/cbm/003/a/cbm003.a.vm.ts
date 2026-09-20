/**
 * CBM 003 — A: Cost structure (catalog desk)
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed} from 'vue';
import {catalog, type CatalogBlock, resolveBlocks} from '../../cbm-catalog';
import {chartsForScreen, chartToOption} from '../../cbm-charts';

// The routing codegen extracts `path:` via regex on this exact literal — keep it a plain string
// here (not the SCREEN_PATH const below), or `parse-screen-bean.cjs` silently produces an empty path.
const REG = defineScreenRegistration({
    path: 'cbm/003/a',
    layout: {screenTitle: 'CBM — Chi phí hoạt động'},
});

const SCREEN_PATH = 'cbm/003/a';

@Bean(REG)
export class Cbm003A extends ScreenModel {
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
