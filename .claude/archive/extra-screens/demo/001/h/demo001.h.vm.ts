/**
 * demo/001/h — Tabbed Detail
 */
import {Bean, ScreenModel} from '@common/screen';
import {initDemoCatalogRuntime} from '@view/demo/001/a/catalog/bootstrap/demo-catalog-runtime';
import {provideSplitCatalogContext} from '@view/demo/001/a/catalog/shared/split-catalog-context';

@Bean({
    screenId: 'DEMO001_H',
    path: 'demo/001/h',
    layout: {screenTitle: 'Chi tiết dạng tab', fixedHeight: true},
})
export class Demo001H extends ScreenModel {
    setupView(): void {
        provideSplitCatalogContext('fin-tabbed-detail');
    }

    init(): void {
        initDemoCatalogRuntime();
    }

    mount(): void {
    }

    destroy(): void {
    }
}
