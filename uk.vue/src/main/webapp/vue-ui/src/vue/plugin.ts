import type {App, Plugin} from 'vue';
import {registerComponents} from './components';
import {registerDirectives} from './directives';
import {i18n} from './composables/useI18n';

export interface VuePluginOptions {
    /** B? qua ??ng ky global (dung khi import ? root) */
    skipGlobalRegister?: boolean;
}

/** Vue plugin ? ??ng ky component / directive */
export const VuePlugin: Plugin<VuePluginOptions | undefined> = {
    install(app: App, options?: VuePluginOptions) {
        registerDirectives(app);
        app.config.globalProperties.i18n = i18n;
        if (!options?.skipGlobalRegister) {
            registerComponents(app);
        }
    },
};

export default VuePlugin;

/** B? m?t global cong khai (window.nts.uk ? ???c registerNtsUkGlobals tham chi?u. Khong ???c xoa) */
export const common_ui_plugin = {
    VuePlugin,
} as const;
