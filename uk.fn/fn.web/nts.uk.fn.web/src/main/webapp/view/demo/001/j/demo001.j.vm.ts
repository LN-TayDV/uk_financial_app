/**
 * demo/001/j — Report Viewer
 */
import {Bean, ScreenModel} from '@common/screen';
import {initDemoCatalogRuntime} from '@view/demo/001/a/catalog/bootstrap/demo-catalog-runtime';
import {provideSplitCatalogContext} from '@view/demo/001/a/catalog/shared/split-catalog-context';

@Bean({
    screenId: 'DEMO001_J',
    path: 'demo/001/j',
    layout: {screenTitle: 'Xem báo cáo', fixedHeight: true},
})
export class Demo001J extends ScreenModel {
    setupView(): void {
        provideSplitCatalogContext('fin-report-viewer');
    }

    init(): void {
        initDemoCatalogRuntime();
    }

    mount(): void {
    }

    destroy(): void {
    }
}
