/**
 * demo/001/g — List + Detail
 */
import {Bean, ScreenModel} from '@common/screen';
import {initDemoCatalogRuntime} from '@view/demo/001/a/catalog/bootstrap/demo-catalog-runtime';
import {provideSplitCatalogContext} from '@view/demo/001/a/catalog/shared/split-catalog-context';

@Bean({
    screenId: 'DEMO001_G',
    path: 'demo/001/g',
    layout: {screenTitle: 'Danh sách + chi tiết', fixedHeight: true},
})
export class Demo001G extends ScreenModel {
    setupView(): void {
        provideSplitCatalogContext('fin-list-detail');
    }

    init(): void {
        initDemoCatalogRuntime();
    }

    mount(): void {
    }

    destroy(): void {
    }
}
