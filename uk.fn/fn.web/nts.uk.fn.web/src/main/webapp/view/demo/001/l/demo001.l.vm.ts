/**
 * demo/001/l — Work Page
 */
import {Bean, ScreenModel} from '@common/screen';
import {initDemoCatalogRuntime} from '@view/demo/001/a/catalog/bootstrap/demo-catalog-runtime';
import {provideSplitCatalogContext} from '@view/demo/001/a/catalog/shared/split-catalog-context';

@Bean({
    screenId: 'DEMO001_L',
    path: 'demo/001/l',
    layout: {screenTitle: 'Màn xử lý', fixedHeight: true},
})
export class Demo001L extends ScreenModel {
    setupView(): void {
        provideSplitCatalogContext('fin-work-page');
    }

    init(): void {
        initDemoCatalogRuntime();
    }

    mount(): void {
    }

    destroy(): void {
    }
}
