/**
 * demo/001/o — Metric Strip
 */
import {Bean, ScreenModel} from '@common/screen';
import {initDemoCatalogRuntime} from '@view/demo/001/a/catalog/bootstrap/demo-catalog-runtime';
import {provideSplitCatalogContext} from '@view/demo/001/a/catalog/shared/split-catalog-context';

@Bean({
    screenId: 'DEMO001_O',
    path: 'demo/001/o',
    layout: {screenTitle: 'Dải chỉ số', fixedHeight: true},
})
export class Demo001O extends ScreenModel {
    setupView(): void {
        provideSplitCatalogContext('fin-metric-strip');
    }

    init(): void {
        initDemoCatalogRuntime();
    }

    mount(): void {
    }

    destroy(): void {
    }
}
