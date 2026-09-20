/**
 * demo/001/k — Master Entry
 */
import {Bean, ScreenModel} from '@common/screen';
import {initDemoCatalogRuntime} from '@view/demo/001/a/catalog/bootstrap/demo-catalog-runtime';
import {provideSplitCatalogContext} from '@view/demo/001/a/catalog/shared/split-catalog-context';

@Bean({
    screenId: 'DEMO001_K',
    path: 'demo/001/k',
    layout: {screenTitle: 'Nhập danh mục', fixedHeight: true},
})
export class Demo001K extends ScreenModel {
    setupView(): void {
        provideSplitCatalogContext('fin-master-entry');
    }

    init(): void {
        initDemoCatalogRuntime();
    }

    mount(): void {
    }

    destroy(): void {
    }
}
