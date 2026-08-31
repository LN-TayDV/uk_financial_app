// @ts-check
/**
 * uk.vue hub — IDE globals (config/). Product WAR không có config/.
 */
const fs = require('fs');
const path = require('path');

const HUB_ROOT = path.resolve(__dirname, '../..');
const CONFIG_DIR = path.join(HUB_ROOT, 'config');

function writeHubIdeConfig() {
    fs.mkdirSync(CONFIG_DIR, { recursive: true });

    fs.writeFileSync(
        path.join(CONFIG_DIR, 'env.d.ts'),
        `/// <reference types="vue/macros-global" />
/// <reference path="../node_modules/vite/client.d.ts" />
/// <reference path="./global-components.d.ts" />
/// <reference path="./screen-globals.d.ts" />
/// <reference path="./i18n-globals.d.ts" />
/// <reference path="../build/typescript/env-screen.d.ts" />
`,
        'utf8',
    );

    fs.writeFileSync(
        path.join(CONFIG_DIR, 'screen-globals.d.ts'),
        `/**
 * @generated uk-build — npm run uk -- sync
 */
/// <reference path="../screen-runtime/types/ambient.d.ts" />
/// <reference path="../screen-runtime/types/screen-bean-ids.d.ts" />

import type {ComputedRef, Ref} from 'vue';
import type {VmView} from '../screen-runtime/src/mvvm/view-model/screen-vm-bindings';

declare global {
    function getModel<K extends keyof UkScreenBeanMap>(screenId: K): VmView<UkScreenBeanMap[K]>;

    function vmModel<T extends object, K extends keyof T>(
        vm: T,
        key: K,
    ): ComputedRef<T[K] extends Ref<infer V> ? V : T[K]> & {readonly value: T[K] extends Ref<infer V> ? V : T[K]};
    function vmModel<T>(source: () => Ref<T>): ComputedRef<T> & {readonly value: T};
    function vmReadonly<T>(source: () => T | Ref<T> | ComputedRef<T>): ComputedRef<T>;

    function i18n(messageId: string, ...params: unknown[]): string;
}

export {};
`,
        'utf8',
    );

    fs.writeFileSync(
        path.join(CONFIG_DIR, 'i18n-globals.d.ts'),
        `export {};

declare module '@vue/runtime-core' {
    interface ComponentCustomProperties {
        i18n: (messageId: string, ...params: unknown[]) => string;
    }
}

declare module 'vue' {
    interface ComponentCustomProperties {
        i18n: (messageId: string, ...params: unknown[]) => string;
    }
}
`,
        'utf8',
    );

    if (!fs.existsSync(path.join(CONFIG_DIR, 'vue-volar-global.d.ts'))) {
        fs.writeFileSync(
            path.join(CONFIG_DIR, 'vue-volar-global.d.ts'),
            '// @ts-nocheck\nexport {};\n',
            'utf8',
        );
    }

    return { written: 4, configDir: CONFIG_DIR };
}

if (require.main === module) {
    const result = writeHubIdeConfig();
    const { line } = require('../cli/lib/build-log.cjs');
    line(`hub-ide-config — ${result.configDir}`);
}

module.exports = { writeHubIdeConfig };
