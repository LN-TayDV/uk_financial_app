/**
 * demo/001/n — Compare Layout
 */
import {Bean, ScreenModel} from '@common/screen';
import {initDemoCatalogRuntime} from '@view/demo/001/a/catalog/bootstrap/demo-catalog-runtime';
import {provideSplitCatalogContext} from '@view/demo/001/a/catalog/shared/split-catalog-context';

@Bean({
    screenId: 'DEMO001_N',
    path: 'demo/001/n',
    layout: {screenTitle: 'Màn đối chiếu', fixedHeight: true},
})
export class Demo001N extends ScreenModel {
    setupView(): void {
        provideSplitCatalogContext('fin-compare');
    }

    init(): void {
        initDemoCatalogRuntime();
    }

    mount(): void {
    }

    destroy(): void {
    }
}
