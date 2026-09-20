/// <reference types="node" />
/**
 * å±¤ â‘  â€” vue-ui ãƒ©ã‚¤ãƒ–ãƒ©ãƒªå˜ä½“ãƒ“ãƒ«ãƒ‰
 * Output: vue-ui/dist/nts.uk.vue.web.js + style.css
 */
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { COMMON_PATHS, VITE_RESOLVE_EXTENSIONS } from '../paths/common-paths';
import { createVueMissingStyleGuardPlugin } from '../plugins/vue-missing-style-guard-plugin';

const commonRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const { viteCacheDir } = COMMON_PATHS;
const uiCacheDir = resolve(viteCacheDir, 'vue-ui-lib');
const uiPublicDir = resolve(commonRoot, 'vue-ui/public');
const uiPublicLib = resolve(uiPublicDir, 'lib');
const uiEntry = resolve(commonRoot, 'vue-ui/src/index.ts');
const uiStyleEntry = resolve(commonRoot, 'vue-ui/src/vue/style/index.scss');
const themeIndex = resolve(commonRoot, 'vue-ui/src/vue/style/theme/index.scss');
const themeIndexLite = resolve(commonRoot, 'vue-ui/src/vue/style/theme/index-lite.scss');
const hrBaseOverrides = resolve(commonRoot, 'vue-ui/src/vue/style/theme/hr-base-overrides.scss');
const hrBaseOverridesLite = resolve(commonRoot, 'vue-ui/src/vue/style/theme/hr-base-overrides-lite.scss');
const useLiteL3 = process.env.HR_L3_LITE === '1';

export default defineConfig({
    logLevel: process.env.UK_BUILD_VERBOSE === '1' ? 'info' : 'warn',
    plugins: [createVueMissingStyleGuardPlugin(), vue()],
    cacheDir: uiCacheDir,
    publicDir: uiPublicDir,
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
            entry: uiEntry,
            name: 'NtsUkVueWeb',
            fileName: 'nts.uk.vue.web',
            formats: ['es'],
        },
        outDir: resolve(commonRoot, 'vue-ui/dist'),
        emptyOutDir: true,
        copyPublicDir: false,
        rollupOptions: {
            external: ['vue'],
            output: {
                exports: 'named',
                globals: { vue: 'Vue' },
                entryFileNames: 'nts.uk.vue.web.js',
                assetFileNames: (assetInfo) => {
                    if (assetInfo.name && assetInfo.name.endsWith('.css')) {
                        return 'style.css';
                    }
                    return 'assets/[name][extname]';
                },
            },
        },
        cssCodeSplit: false,
        sourcemap: process.env.SOURCEMAP === '1',
        reportCompressedSize: false,
    },
});
