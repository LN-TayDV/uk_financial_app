/**
 * CBM 000 — A: Hub — mục lục mô hình Excel → fleet màn hình
 */
import {Bean, defineScreenRegistration, navigateToScreenId, ScreenModel} from '@common/screen';
import {catalog} from '../../cbm-catalog';

const CBM000_A_REG = defineScreenRegistration({
    path: 'cbm/000/a',
    layout: {screenTitle: 'CBM — Mục lục mô hình'},
});

const PATH_TO_BEAN: Record<string, string> = {
    'cbm/000/a': 'CBM000_A',
    'cbm/001/a': 'CBM001_A',
    'cbm/002/a': 'CBM002_A',
    'cbm/003/a': 'CBM003_A',
    'cbm/004/a': 'CBM004_A',
    'cbm/005/a': 'CBM005_A',
    'cbm/006/a': 'CBM006_A',
    'cbm/101/a': 'CBM101_A',
};

@Bean(CBM000_A_REG)
export class Cbm000A extends ScreenModel {

    readonly fleet = catalog.fleet;
    readonly wavePlan = catalog.wavePlan ?? [];
    readonly sheetCount = catalog.sheetCount;
    readonly schema = catalog.schemaVersion;

    readonly sourceNote =
        'Excel CBM → web: đọc báo cáo live, chỉnh giả định SET, duyệt catalog theo domain.';

    open(path: string): void {
        const bean = PATH_TO_BEAN[path];
        if (bean) navigateToScreenId(bean);
    }

    init(): void {
    }

    mount(): void {
    }

    destroy(): void | Promise<void> {
        throw new Error("Method not implemented.");
    }
}
