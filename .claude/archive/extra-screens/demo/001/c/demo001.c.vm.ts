/**
 * demo/001/c — App Page Layout
 */
import {Bean, ScreenModel} from '@common/screen';
import {initDemoCatalogRuntime} from '@view/demo/001/a/catalog/bootstrap/demo-catalog-runtime';
import {provideSplitCatalogContext} from '@view/demo/001/a/catalog/shared/split-catalog-context';

@Bean({
    screenId: 'DEMO001_C',
    path: 'demo/001/c',
    layout: {screenTitle: 'Bố cục trang ứng dụng', fixedHeight: true},
})
export class Demo001C extends ScreenModel {
    setupView(): void {
        provideSplitCatalogContext('fin-app-page-layout');
    }

    init(): void {
        initDemoCatalogRuntime();
    }

    mount(): void {
    }

    destroy(): void {
    }
}
