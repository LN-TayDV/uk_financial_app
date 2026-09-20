/**
 * demo/001/e — Layout Guide
 */
import {Bean, ScreenModel} from '@common/screen';
import {initDemoCatalogRuntime} from '@view/demo/001/a/catalog/bootstrap/demo-catalog-runtime';
import {provideSplitCatalogContext} from '@view/demo/001/a/catalog/shared/split-catalog-context';

@Bean({
    screenId: 'DEMO001_E',
    path: 'demo/001/e',
    layout: {screenTitle: 'Hướng dẫn bố cục', fixedHeight: true},
})
export class Demo001E extends ScreenModel {
    setupView(): void {
        provideSplitCatalogContext('fin-layout-guide');
    }

    init(): void {
        initDemoCatalogRuntime();
    }

    mount(): void {
    }

    destroy(): void {
    }
}
