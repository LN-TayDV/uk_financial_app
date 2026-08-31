/**
 * Bootstrap dùng chung cho mọi màn demo catalog (demo/001/*).
 * Mỗi màn là screen UK riêng — không gom SPA một chỗ.
 */
import {applyConstraints} from '@common/screen';
import {registerCatalogDemoConstraints} from './catalog-demo-constraints';
import {DEMO_CATALOG_DOMAIN_CONSTRAINTS} from './constraints';
import {registerDemoDialogService} from './dialog-service';

let initialized = false;

/** init() của *.vm.ts — constraint + dialog demo */
export async function initDemoCatalogRuntime(): Promise<void> {
    if (initialized) {
        return;
    }
    initialized = true;
    registerCatalogDemoConstraints();
    await applyConstraints(DEMO_CATALOG_DOMAIN_CONSTRAINTS, {webAppId: 'com'});
    registerDemoDialogService();
}
