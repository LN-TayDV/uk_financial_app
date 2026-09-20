/**
 * Tầng Shell — mount #app một lần / session; soft-nav chỉ đổi screen outlet.
 *
 * Phase C (SPA perf): ScreenLayout + HeaderNavigationMenu + DialogHost sống qua navigation.
 */
import type {App, Component, Plugin} from 'vue';
import {Fragment, createApp, defineComponent, h, markRaw, reactive} from 'vue';
import {registerComponents, VuePlugin} from 'nts.uk.vue.web';
import ScreenDialog from '../../dialog/ScreenDialog.vue';
import ScreenDialogFooter from '../../dialog/ScreenDialogFooter.vue';
import ScreenDialogHost from '../../dialog/ScreenDialogHost.vue';
import ScreenDialogServiceHost from '../../dialog/ScreenDialogServiceHost.vue';
import {registerScreenLayoutComponents} from '../../layout/register-screen-layouts';
import ScreenLayout from '../../layout/ScreenLayout.vue';
import type {ScreenLayoutOptions} from '../../layout/screen-layout.types';
import type {WebAppId} from '../../../../vue-ui/src/request/locator';
import {initCommon, ensureCommonSyncBootstrap} from './init-common';
import {loadPrimitiveConstraints, resetModalErrorsScope} from 'nts.uk.vue.web';
import {screenRoutingCatalog} from '../../url/screen-routing-catalog';
import {normalizeScreenPath} from '../../url/screen-paths';
import {registerScreenMainLifecycle} from '../lifecycle/screen-lifecycle-registry';
import {runScreenLifecycleHook} from '../lifecycle/screen-lifecycle-runner';
import type {ScreenMainLifecycle} from '../lifecycle/screen-lifecycle.types';
import {useScreenLifecycle} from '../lifecycle/use-screen-lifecycle';
import {screenPerfMark, screenPerfMeasure} from '../assets/screen-perf';

let mountedApp: App | null = null;
let currentScreenPath: string | null = null;

type ShellState = {
    /** Bump → remount ScreenOutlet only (destroy old VM lifecycle) */
    generation: number;
    screen: Component | null;
    lifecycle: ScreenMainLifecycle | null;
    layout: ScreenLayoutOptions | false;
};

const shellState = reactive<ShellState>({
    generation: 0,
    screen: null,
    lifecycle: null,
    layout: {},
});

/** Soft navigation — path màn đang hiển thị (vd. ffr/001/a) */
export function getCurrentScreenPath(): string | null {
    return currentScreenPath;
}

export function setCurrentScreenPath(viewPath: string | null): void {
    currentScreenPath = viewPath ? normalizeScreenPath(viewPath) : null;
}

/** Đã mount Vue vào #app — HMR / soft-nav */
export function isScreenMounted(): boolean {
    return mountedApp !== null;
}

export type {ScreenLayoutOptions} from '../../layout/screen-layout.types';

export type MountScreenOptions = {
    /** Selector mount — mặc định #app */
    selector?: string;
    /** false = VM thuần không shell layout (demo, catalog hub) */
    layout?: ScreenLayoutOptions | false;
    /**
     * Path màn — vd. ffr/003/a
     * Đăng ký lifecycle vào registry (modal màn phụ đọc lại qua ScreenLifecycleHost)
     */
    screenPath?: string;
    /** Mã PrimitiveValue — gọi BE trước lifecycle.init */
    constraintCodes?: string[];
    /** WebApp BE — mặc định suy từ screenPath hoặc URL */
    webAppId?: WebAppId;
    /** init / mount / destroy — bắt buộc từ *.vm.ts hoặc prod-entry */
    lifecycle: ScreenMainLifecycle;
};

/**
 * Outlet — remount theo `shellState.generation`.
 * init đã chạy trong mountScreen; ở đây chỉ mount/unmounted/destroy (giống createScreenRoot cũ).
 */
const ScreenOutlet = defineComponent({
    name: 'ScreenOutlet',
    setup() {
        const Comp = shellState.screen;
        const lifecycle = shellState.lifecycle;
        if (!Comp || !lifecycle) {
            return () => null;
        }
        useScreenLifecycle({
            mount: lifecycle.mount,
            unmounted: lifecycle.unmounted,
            destroy: lifecycle.destroy,
        });
        return () => h(Comp);
    },
});

/** Root persistent — ScreenLayout + DialogHost không destroy khi soft-nav */
function createPersistentShellRoot(): Component {
    return defineComponent({
        name: 'PersistentShellRoot',
        setup() {
            return () => {
                const outlet = shellState.screen
                    ? h(ScreenOutlet, {key: shellState.generation})
                    : null;

                if (shellState.layout === false) {
                    return h(Fragment, null, [outlet, h(ScreenDialogHost), h(ScreenDialogServiceHost)]);
                }

                const layoutProps: ScreenLayoutOptions =
                    shellState.layout && typeof shellState.layout === 'object'
                        ? shellState.layout
                        : {};

                return h(Fragment, null, [
                    h(ScreenLayout, layoutProps, {
                        default: () => outlet,
                    }),
                    h(ScreenDialogHost),
                    h(ScreenDialogServiceHost),
                ]);
            };
        },
    });
}

function registerScreenDialogComponents(app: App): void {
    app.component('ScreenDialog', ScreenDialog);
    app.component('ScreenDialogFooter', ScreenDialogFooter);
    app.component('screen-dialog-footer', ScreenDialogFooter);
    app.component('NtsDialog', ScreenDialog);
    app.component('nts-dialog', ScreenDialog);
}

function ensurePersistentApp(selector: string): App {
    if (mountedApp) {
        return mountedApp;
    }
    const app = createApp(createPersistentShellRoot());
    registerScreenLayoutComponents(app);
    registerScreenDialogComponents(app);
    registerComponents(app);
    app.use(VuePlugin as Plugin, {skipGlobalRegister: true});
    app.mount(selector);
    mountedApp = app;
    return app;
}

function applyScreenToShell(
    rootComponent: Component,
    options: MountScreenOptions,
): void {
    // Component không được bọc reactive — tránh Vue warn "Component made reactive"
    shellState.screen = markRaw(rootComponent);
    shellState.lifecycle = options.lifecycle;
    shellState.layout = options.layout === false ? false : (options.layout ?? {});
    shellState.generation += 1;
}

/** Hủy toàn bộ app — test / HMR / hard reset. Soft-nav không gọi. */
export function unmountScreen(): void {
    if (!mountedApp) {
        return;
    }
    mountedApp.unmount();
    mountedApp = null;
    currentScreenPath = null;
    shellState.screen = null;
    shellState.lifecycle = null;
    shellState.layout = {};
    shellState.generation = 0;
}

/**
 * Entry màn chính — *.vm.ts HTML hoặc prod-entry / soft-nav.
 *
 * [1] initCommon + constraints song song
 * [2] lifecycle.init
 * [3] ensure persistent createApp (once) + swap ScreenOutlet
 */
export async function mountScreen(
    rootComponent: Component,
    options: MountScreenOptions,
): Promise<App> {
    screenPerfMark('screen:mount:start');
    ensureCommonSyncBootstrap();

    const resolvedWebAppId =
        options.webAppId ??
        (options.screenPath
            ? screenRoutingCatalog.getByPath(options.screenPath)?.webAppId
            : undefined);

    const constraintsPromise = options.constraintCodes?.length
        ? loadPrimitiveConstraints(options.constraintCodes, resolvedWebAppId)
        : Promise.resolve();

    screenPerfMark('screen:init:parallel:start');
    await Promise.all([initCommon(), constraintsPromise]);
    screenPerfMark('screen:init:parallel:end');
    screenPerfMeasure(
        'screen:init:parallel',
        'screen:init:parallel:start',
        'screen:init:parallel:end',
    );

    if (options.screenPath) {
        registerScreenMainLifecycle(options.screenPath, options.lifecycle);
    }

    screenPerfMark('screen:lifecycle:init:start');
    await runScreenLifecycleHook('init', options.lifecycle.init);
    screenPerfMark('screen:lifecycle:init:end');
    screenPerfMeasure(
        'screen:lifecycle:init',
        'screen:lifecycle:init:start',
        'screen:lifecycle:init:end',
    );

    // Soft-nav: clear validation errors without destroying shell
    resetModalErrorsScope();

    // Apply outlet BEFORE first createApp so first paint includes the screen
    applyScreenToShell(rootComponent, options);

    const selector = options.selector ?? '#app';
    const app = ensurePersistentApp(selector);

    if (options.screenPath) {
        setCurrentScreenPath(options.screenPath);
    }

    screenPerfMark('screen:mount:end');
    screenPerfMeasure('screen:mount:total', 'screen:mount:start', 'screen:mount:end');
    return app;
}
