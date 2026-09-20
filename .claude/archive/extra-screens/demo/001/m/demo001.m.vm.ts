/**
 * demo/001/m — Approval Layout
 */
import {Bean, ScreenModel} from '@common/screen';
import {initDemoCatalogRuntime} from '@view/demo/001/a/catalog/bootstrap/demo-catalog-runtime';
import {provideSplitCatalogContext} from '@view/demo/001/a/catalog/shared/split-catalog-context';

@Bean({
    screenId: 'DEMO001_M',
    path: 'demo/001/m',
    layout: {screenTitle: 'Màn phê duyệt', fixedHeight: true},
})
export class Demo001M extends ScreenModel {
    setupView(): void {
        provideSplitCatalogContext('fin-approval');
    }

    init(): void {
        initDemoCatalogRuntime();
    }

    mount(): void {
    }

    destroy(): void {
    }
}
