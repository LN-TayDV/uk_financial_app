/// <reference types="node" />
/**
 * Gom toàn bộ common vào 1 file — UI + screen runtime (prebuilt dùng chung dev/prod)
 * Output: screen-runtime/dist-runtime/common.bundle.js + common.bundle.css
 */
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { COMMON_PATHS, VITE_RESOLVE_EXTENSIONS } from '../paths/common-paths';
import { createVueMissingStyleGuardPlugin } from '../plugins/vue-missing-style-guard-plugin';

const commonRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const { viteCacheDir } = COMMON_PATHS;
/** Tránh xung đột cache với Vite dev — screen dùng .vite/screens/* */
const commonBundleCacheDir = resolve(viteCacheDir, 'common-bundle');
const uiPublicDir = resolve(commonRoot, 'vue-ui/public');
const uiPublicLib = resolve(uiPublicDir, 'lib');
const uiEntry = resolve(commonRoot, 'vue-ui/src/index.ts');
const uiStyleEntry = resolve(commonRoot, 'vue-ui/src/vue/style/index.scss');
const themeIndex = resolve(commonRoot, 'vue-ui/src/vue/style/theme/index.scss');
const themeIndexLite = resolve(commonRoot, 'vue-ui/src/vue/style/theme/index-lite.scss');
const hrBaseOverrides = resolve(commonRoot, 'vue-ui/src/vue/style/theme/hr-base-overrides.scss');
const hrBaseOverridesLite = resolve(commonRoot, 'vue-ui/src/vue/style/theme/hr-base-overrides-lite.scss');
const useLiteL3 = process.env.HR_L3_LITE === '1';
const loadScreenVmDevStub = resolve(commonRoot, 'screen-runtime/src/mvvm/view/loaders/load-screen-vm.dev.stub.ts');
const beanCatalogDevStub = resolve(commonRoot, 'screen-runtime/src/mvvm/registration/screen-bean-catalog-dev.stub.ts');

export default defineConfig({
    logLevel: process.env.UK_BUILD_VERBOSE === '1' ? 'info' : 'warn',
    plugins: [createVueMissingStyleGuardPlugin(), vue()],
    cacheDir: commonBundleCacheDir,
    publicDir: uiPublicDir,
    // Browser nạp common.bundle trực tiếp (importmap) — không có Node `process`
    define: {
        'process.env.NODE_ENV': JSON.stringify('production'),
        'process.env': JSON.stringify({NODE_ENV: 'production'}),
    },
    css: {
        preprocessorOptions: {
            scss: {
                silenceDeprecations: ['legacy-js-api'],
            },
        },
    },
    resolve: {
        extensions: [...VITE_RESOLVE_EXTENSIONS],
        alias: {
            '@': resolve(commonRoot, 'vue-ui/src'),
            '/lib': uiPublicLib,
            'nts.uk.vue.web/style.css': uiStyleEntry,
            'nts.uk.vue.web': uiEntry,
            './load-screen-vm.dev': loadScreenVmDevStub,
            './load-screen-vm.dev.ts': loadScreenVmDevStub,
            '../registration/screen-bean-catalog-dev': beanCatalogDevStub,
            '../registration/screen-bean-catalog-dev.ts': beanCatalogDevStub,
            /* S6 lite — L2 theme index + L3 overrides lite */
            ...(useLiteL3
                ? {
                      [themeIndex]: themeIndexLite,
                      [hrBaseOverrides]: hrBaseOverridesLite,
                  }
                : {}),
        },
    },
    build: {
        lib: {
            entry: resolve(commonRoot, 'screen-runtime/index.ts'),
            name: 'UkCommon',
            fileName: 'common.bundle',
            formats: ['es'],
        },
        outDir: resolve(commonRoot, 'screen-runtime/dist-runtime'),
        /* dist-runtime cũng chứa public/lib — emptyOutDir sẽ xóa hết một lúc → lỗi Vite khi dev */
        emptyOutDir: false,
        copyPublicDir: true,
        rollupOptions: {
            // Vue là peer — dev/prod dùng chung instance với screen
            external: ['vue'],
            output: {
                exports: 'named',
                globals: { vue: 'Vue' },
                // 1 file duy nhất — tránh `./index-*.js` thiếu → Vite 500 / hang cold load
                inlineDynamicImports: true,
                entryFileNames: 'common.bundle.js',
                assetFileNames: 'common.bundle.[ext]',
            },
        },
        cssCodeSplit: false,
        // Artefact tiên quyết cho build màn hình — bỏ sourcemap để nhanh hơn (khi cần: FORCE_BUILD_LIB=1 + SOURCEMAP=1)
        sourcemap: process.env.SOURCEMAP === '1',
        reportCompressedSize: false,
    },
});
