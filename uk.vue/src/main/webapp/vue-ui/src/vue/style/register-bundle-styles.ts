/**
 * Side-effect SCSS (index.scss ↁEcommon.bundle.css khi vite:common build).
 *
 * | Chế đềE             | Platform CSS (L1–L3)              | injectBaseStyles |
 * |---------------------|-----------------------------------|------------------|
 * | platform-bundle     | HTML link common.bundle.css       | L0 vendor + L4   |
 * | vite-inline (dev)   | dynamic import index.scss (HMR)   | L0 vendor + L4   |
 * | legacy-base         | base.css (+ POST bundle nếu cần)  | L0 + base + L4   |
 *
 * platform-bundle: không import trùng qua Vite HMR  Esau sửa shim chạy npm run vite:common.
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
