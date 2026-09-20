/**
 * demo/001/d — App Workspace
 */
import {Bean, ScreenModel} from '@common/screen';
import {initDemoCatalogRuntime} from '@view/demo/001/a/catalog/bootstrap/demo-catalog-runtime';
import {provideSplitCatalogContext} from '@view/demo/001/a/catalog/shared/split-catalog-context';

@Bean({
    screenId: 'DEMO001_D',
    path: 'demo/001/d',
    layout: {screenTitle: 'Bố cục workspace', fixedHeight: true},
})
export class Demo001D extends ScreenModel {
    setupView(): void {
        provideSplitCatalogContext('fin-app-workspace-layout');
    }

    init(): void {
        initDemoCatalogRuntime();
    }

    mount(): void {
    }

    destroy(): void {
    }
}
