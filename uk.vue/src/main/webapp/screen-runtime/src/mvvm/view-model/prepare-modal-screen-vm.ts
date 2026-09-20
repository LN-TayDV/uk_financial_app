// @ts-check
/// <reference types="node" />
/**
 * Modal registerOnly â€” chuáº©n bá»‹ / giáº£i phÃ³ng VM trÆ°á»›c vÃ  sau má»—i láº§n má»Ÿ dialog.
 * Ã nghÄ©a: mÃ n chÃ­nh giá»¯ singleton; modal pháº£i sá»‘ng Ä‘Ãºng má»™t phiÃªn má»Ÿ (state + params sáº¡ch).
 */
import { screenBeanRegistry } from '../registration/screen-bean.registry';
import { normalizeScreenPath } from '../../url/screen-paths';
import { recreateScreenVm, releaseScreenVmByPath } from './screen-vm-registry';

/** [Má»Ÿ] Instance VM má»›i â€” gá»i trÆ°á»›c render index.vue (ká»ƒ cáº£ khi SFC Ä‘Ã£ cache). */
export function prepareModalScreenVm(viewPath: string): void {
    const reg = screenBeanRegistry.getByPath(normalizeScreenPath(viewPath));
    if (reg?.options.registerOnly) {
        recreateScreenVm(reg.BeanClass, reg.options);
    }
}

/** [ÄÃ³ng] Gá»¡ khá»i registry â€” láº§n má»Ÿ sau báº¯t buá»™c prepare láº¡i. */
export function releaseModalScreenVm(viewPath: string): void {
    releaseScreenVmByPath(viewPath);
}
