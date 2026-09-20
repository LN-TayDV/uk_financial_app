/**
 * Side-effect SCSS (index.scss â†Ecommon.bundle.css khi vite:common build).
 *
 * | Cháº¿ Ä‘á»E             | Platform CSS (L1â€“L3)              | injectBaseStyles |
 * |---------------------|-----------------------------------|------------------|
 * | platform-bundle     | HTML link common.bundle.css       | L0 vendor + L4   |
 * | vite-inline (dev)   | dynamic import index.scss (HMR)   | L0 vendor + L4   |
 * | legacy-base         | base.css (+ POST bundle náº¿u cáº§n)  | L0 + base + L4   |
 *
 * platform-bundle: khÃ´ng import trÃ¹ng qua Vite HMR â€Esau sá»­a shim cháº¡y npm run vite:common.
 */
import {hasPrebuiltCommonBundleCss} from './load-base-styles';

export function registerBundleStylesSideEffect(): void {
    if (typeof document === 'undefined') {
        void import('./index.scss');
        return;
    }
    if (hasPrebuiltCommonBundleCss()) {
        return;
    }
    void import('./index.scss');
}
