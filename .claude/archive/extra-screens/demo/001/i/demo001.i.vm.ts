/**
 * demo/001/i — Summary Board
 */
import {Bean, ScreenModel} from '@common/screen';
import {initDemoCatalogRuntime} from '@view/demo/001/a/catalog/bootstrap/demo-catalog-runtime';
import {provideSplitCatalogContext} from '@view/demo/001/a/catalog/shared/split-catalog-context';

@Bean({
    screenId: 'DEMO001_I',
    path: 'demo/001/i',
    layout: {screenTitle: 'Bảng tổng hợp', fixedHeight: true},
})
export class Demo001I extends ScreenModel {
    setupView(): void {
        provideSplitCatalogContext('fin-summary-board');
    }

    init(): void {
        initDemoCatalogRuntime();
    }

    mount(): void {
    }

    destroy(): void {
    }
}
