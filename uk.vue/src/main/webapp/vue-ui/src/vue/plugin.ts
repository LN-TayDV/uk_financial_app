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

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_ui_plugin = {
    VuePlugin,
} as const;
