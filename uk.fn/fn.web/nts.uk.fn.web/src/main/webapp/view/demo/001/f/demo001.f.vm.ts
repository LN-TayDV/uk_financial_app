/**
 * demo/001/f — Inquiry Layout
 */
import {Bean, ScreenModel} from '@common/screen';
import {initDemoCatalogRuntime} from '@view/demo/001/a/catalog/bootstrap/demo-catalog-runtime';
import {provideSplitCatalogContext} from '@view/demo/001/a/catalog/shared/split-catalog-context';

@Bean({
    screenId: 'DEMO001_F',
    path: 'demo/001/f',
    layout: {screenTitle: 'Màn tra cứu', fixedHeight: true},
})
export class Demo001F extends ScreenModel {
    setupView(): void {
        provideSplitCatalogContext('fin-inquiry-layout');
    }

    init(): void {
        initDemoCatalogRuntime();
    }

    mount(): void {
    }

    destroy(): void {
    }
}
