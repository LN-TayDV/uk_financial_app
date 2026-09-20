/**
 * â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•E * STYLE STACK â€EÄá»c tá»« BÆ°á»›c 1 â†EBÆ°á»›c 10 (A â†EB: yáº¿u â†Emáº¡nh trong cascade)
 * â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•E *
 *   BÆ°á»›c   Layer              Nguá»“n chÃ­nh
 *   â”€â”€â”€â”€   â”€â”€â”€â”€â”€              â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
 *    1  A  l0-vendor          jQuery UI Â· IgniteUI Â· Spectrum
 *    2     l0-base            base.css / base-lite.css
 *    3     l1-shell           shims/shell-shim.scss
 *    4     l1-shims           shims/_index.scss
 *    5     l1-grids           tgrid Â· ntsgridï¿½Eï¿½Enification å¯¾è±¡å¤–ï¼E *    6     l1-layouts         ui-header Â· master-layout Â· function-bar
 *    7     l2-theme           hr-theme Â· uk-app-shell Â· uk-app-components
 *    8     l3-overrides       _hr-base-overrides-*.scss
 *    9     utilities          .hidden !important (cuá»‘i bundle)
 *   10  B  l4-post-base-inline  uk-app-l0-leaks.ts + scrollbar/overflow
 *
 * â”€â”€ CÃ¢y CSSï¿½Eï¿½Eá»Eâ†ElÃ¡ â€EkhÃ´ng cháº¯p vÃ¡ï¿½Eï¿½â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
 *   Rá»E  L0 legacy-ref     â€¦ KO gá»‘c, khÃ´ng sá»­a cho Vue
 *   ThÃ¢n L1 frame-shim     â€¦ geometry html.uk-vue-appï¿½Eï¿½EhÃ´ng !importantï¿½Eï¿½E *   CÃ nh L2 uk-app-*       â€¦ token + mÃ u + component chrome
 *   LÃ¡   Tier 3 view/*     â€¦ mÃ n hÃ¬nh / catalog
 *   L4   chá»EL0 leak       â€¦ base.css #fff sau parseï¿½Eï¿½EhÃ´ng Ä‘á»‹nh nghÄ©a shellï¿½Eï¿½E *
 * Hai kÃªnh load (cÃ¹ng thá»© tá»± logic trÃªn):
 *   â€¢ common.bundle.css  â†EBÆ°á»›c 3â€E  (build: index.scss, HTML <link>)
 *   â€¢ injectBaseStyles() â†EBÆ°á»›c 1 vendor (chÃ¨n TRÆ¯á»šC bundle link) + BÆ°á»›c 2 base (skip náº¿u cÃ³ bundle) + BÆ°á»›c 10 L4
 *
 * Dev: JS nts.uk.vue.web = source; CSS = prebuild common.bundle.css (khÃ´ng HMR trÃ¹ng â€Eregister-bundle-styles.ts)
 *
 * L0 static (/lib/*): vue-ui/public/lib â€Ehub-common-dev-plugin (dev) Â· arc.fe.common.dir (Spring)
 *
 * Äá»•i layer/shim: cáº­p nháº­t section M28 (lÆ°u Ä‘á»E vÃ  cháº¡y npm run verify:style-stack
 * Theme MSN: theme/_uk-app-theme-msn.scss â†EBÆ°á»›c 7 (--uk-app-* / --cat-* / --hr-*)
 */

// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// BÆ°á»›c 1 â†E10 â€Ethá»© tá»± cascade (Ä‘á»c má»™t láº§n lÃ  hiá»ƒu toÃ n bá»Estack)
// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

export const STYLE_CASCADE_ORDER = [
    'l0-vendor',
    'l0-base',
    'l1-shell',
    'l1-shims',
    'l1-grids',
    'l1-layouts',
    'l2-theme',
    'l3-overrides',
    'utilities',
    'l4-post-base-inline',
] as const;

export type StyleCascadePhase = (typeof STYLE_CASCADE_ORDER)[number];

/** Sub-layer trong cÃ¹ng bÆ°á»›c cascade (vd. tgrid theme sau L2 token) */
export type StyleLayerSubId = 'l2-tgrid-theme';

export type StyleLayerId = StyleCascadePhase | StyleLayerSubId;

// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// KÃªnh runtime â€Einject vÃ o <head> (async, sau common.bundle.css)
// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

/** Thá»© tá»± DOM thá»±c táº¿: vendor (inject trÆ°á»›c bundle) â†Ebundle (HTML) â†Ebase (skip) â†EL4 */
export const STYLE_RUNTIME_ORDER = [
    'l0-vendor',
    'bundle',
    'l0-base',
    'l4-post-base-inline',
] as const;

export type StyleRuntimePhase = (typeof STYLE_RUNTIME_ORDER)[number];

// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// KÃªnh bundle â€Egá»™p trong common.bundle.css (build: index.scss)
// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

/** Thá»© tá»± @use trong index.scss â€EBÆ°á»›c 3 â†E9 */
export const STYLE_BUNDLE_ORDER = [
    'l1-shell',
    'l1-shims',
    'l1-grids',
    'l1-layouts',
    'l2-theme',
    'l3-overrides',
    'utilities',
] as const;

export type StyleBundlePhase = (typeof STYLE_BUNDLE_ORDER)[number];

// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// Äá»‹nh nghÄ©a tá»«ng layer â€Ethá»© tá»± máº£ng = STYLE_CASCADE_ORDER (BÆ°á»›c 1 â†E10)
// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

export interface StyleLayerDef {
    /** Khá»›p STYLE_CASCADE_ORDER hoáº·c sub-layer (vd. l2-tgrid-theme) */
    id: StyleLayerId;
    phase: StyleRuntimePhase | StyleBundlePhase;
    /** BÆ°á»›c trong cascade (1 = A, 10 = B) */
    step: number;
    /** ID layer cha (cha trong cascade) */
    parent: string | null;
    owner: string;
    important: boolean;
    /** Thuá»™c tÃ­nh phá»¥ trÃ¡ch */
    owns: readonly string[];
    sources: readonly string[];
    notes?: string;
}

/** Cha â†Econ â€Emá»—i bÆ°á»›c sau ghi Ä‘Ã¨ bÆ°á»›c trÆ°á»›c; BÆ°á»›c 10 vÃ¡ lá»Ehá»•ng L0 cÃ²n sÃ³t */
export const STYLE_LAYERS: readonly StyleLayerDef[] = [
    // â”€â”€ BÆ°á»›c 1 Â· L0-vendor (A) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    {
        id: 'l0-vendor',
        phase: 'l0-vendor',
        step: 1,
        parent: null,
        owner: 'third-party',
        important: false,
        owns: ['jquery-ui', 'infragistics', 'spectrum'],
        sources: [
            'public/lib/generic/jqueryui/jquery-ui.css',
            'public/lib/generic/igniteui/css/structure/infragistics.css',
            'public/lib/generic/spectrum/spectrum.css',
        ],
        notes: 'injectBaseStyles â€EtÆ°Æ¡ng Ä‘Æ°Æ¡ng 3 URL Ä‘áº§u BASIC_STYLESHEET_URLS',
    },
    // â”€â”€ BÆ°á»›c 2 Â· L0-base â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    {
        id: 'l0-base',
        phase: 'l0-base',
        step: 2,
        parent: 'l0-vendor',
        owner: 'legacy-ref/base.scss',
        important: true,
        owns: ['legacy-uk-components', 'html/body', 'global-scrollbar-10px'],
        sources: [
            'legacy-ref/base.scss â†Epublic/.../base.css',
            'legacy-ref/base-s6-lite.scss â†Ebase-lite.css (kiá»ƒm tra S6)',
        ],
        notes: 'Inject async. prod táº£i sau bundle',
    },
    // â”€â”€ BÆ°á»›c 3 Â· L1-shell â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    {
        id: 'l1-shell',
        phase: 'l1-shell',
        step: 3,
        parent: 'l0-base',
        owner: 'shims/shell-shim.scss',
        important: false,
        owns: ['html/body overflow', 'document font-size', 'demo FOUC'],
        sources: ['shims/shell-shim.scss'],
    },
    // â”€â”€ BÆ°á»›c 4 Â· L1-shims â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    {
        id: 'l1-shims',
        phase: 'l1-shims',
        step: 4,
        parent: 'l1-shell',
        owner: 'shims/*',
        important: false,
        owns: ['geometry', 'vue-dom', 'vendor-neutralize'],
        sources: ['shims/_index.scss', 'shared/_vendor-ignite-reset.scss'],
        notes: 'MÃ u chuyá»ƒn sang BÆ°á»›c 7. !important chá»Echo vendor-reset',
    },
    // â”€â”€ BÆ°á»›c 5 Â· L1-grids â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    {
        id: 'l1-grids',
        phase: 'l1-grids',
        step: 5,
        parent: 'l1-shims',
        owner: 'tgrid + ntsgrid',
        important: false,
        owns: ['mgrid/tgrid geometry', 'ntsgrid layout'],
        sources: ['../tgrid/tgrid.scss', '../ntsgrid/style/index.scss'],
    },
    // â”€â”€ BÆ°á»›c 6 Â· L1-layouts â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    {
        id: 'l1-layouts',
        phase: 'l1-layouts',
        step: 6,
        parent: 'l1-grids',
        owner: 'layout/*.scss',
        important: false,
        owns: ['header', 'master-layout', 'function-bar geometry', 'screen-header toolbar'],
        sources: [
            '../layout/ui-header.layout.scss',
            '../layout/ui-master-layout.scss',
            '../layout/ui-function-bar.layout.scss',
            '../layout/ui-screen-error-popup.layout.scss',
            '../layout/nts-screen-header.layout.scss',
        ],
    },
    // â”€â”€ BÆ°á»›c 7 Â· L2-theme â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    {
        id: 'l2-theme',
        phase: 'l2-theme',
        step: 7,
        parent: 'l1-layouts',
        owner: 'theme/hr-theme.scss',
        important: false,
        owns: ['brand-color', 'state', 'css-vars', 'component-chrome', 'uk-app-tokens'],
        sources: [
            'theme/hr-theme.scss',
            'theme/_hr-mixins.scss',
            'theme/_hr-css-vars.scss',
            'uk-app-theme.scss',
            'uk-app-shell.scss',
            'uk-app-components.scss',
            'uk-app-workspace-bundle.scss',
            'workspace-layout.scss',
            'app-layout-patterns.scss',
            'theme/_uk-app-tokens.scss',
            'theme/_uk-app-primitives.scss',
        ],
        notes: 'uk-app-theme = aggregator shell+components. tgrid ã¯ Tier 1 L5 ã§åˆEï¿½ï¿½',
    },
    {
        id: 'l2-tgrid-theme',
        phase: 'l2-theme',
        step: 7,
        parent: 'l2-theme',
        owner: 'tgrid/theme',
        important: false,
        owns: ['tgrid uk-vue-app spacious chrome'],
        sources: ['../tgrid/theme/tgrid-uk-app.scss', '../tgrid/theme/_tgrid-spacing.scss'],
        notes: 'L2 token å¾Eâ€E--uk-app-* / --hr-* å‚ï¿½Eã€‚legacy geometry ã¯ tgrid.scss',
    },
    // â”€â”€ BÆ°á»›c 8 Â· L3-overrides â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    {
        id: 'l3-overrides',
        phase: 'l3-overrides',
        step: 8,
        parent: 'l2-theme',
        owner: 'theme/hr-base-overrides',
        important: true,
        owns: ['proven-l0-leaks', 's6-stripped-partials'],
        sources: [
            'theme/_hr-base-overrides-core.scss',
            'theme/_hr-base-overrides-s6.scss',
        ],
        notes: 'mixin $important: true. scrollbar/overflow chá»Eá»EBÆ°á»›c 10',
    },
    // â”€â”€ BÆ°á»›c 9 Â· utilities â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    {
        id: 'utilities',
        phase: 'l3-overrides',
        step: 9,
        parent: 'l3-overrides',
        owner: 'index.scss tail',
        important: true,
        owns: ['.hidden utilities'],
        sources: ['index.scss'],
    },
    // â”€â”€ BÆ°á»›c 10 Â· L4-post-base-inline (B) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    {
        id: 'l4-post-base-inline',
        phase: 'l4-post-base-inline',
        step: 10,
        parent: 'l0-base',
        owner: 'post-base-inline-css.ts',
        important: true,
        owns: ['scrollbar-bullet-pill', 'overflow-y-auto-hosts', 'error-dialog-footer-border', 'help-button-popup'],
        sources: ['post-base-inline-css.ts', 'uk-app-l0-leaks.ts', 'load-base-styles.ts'],
        notes: 'L4 chá»Euk-app-l0-leaks (#fff). Shell = L1 frame-shim nhÃ¡nh uk-vue-app',
    },
] as const;

// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// L1 shim registry â€Eimport qua shims/_index.scss (thuá»™c BÆ°á»›c 4)
// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

export const SHIM_REGISTRY = [
    'shell-shim',
    'scrollbar-shim',
    'combobox-shim',
    'datepicker-panel-shim',
    'forms-shim',
    'searchbox-shim',
    'tree-shim',
    'treegrid-shim',
    'buttons-shim',
    'icons-shim',
    'feedback-shim',
    'frame-shim',
    'accordion-shim',
    'wizard-shim',
    'swaplist-shim',
    'helpbutton-shim',
    'sidebar-shim',
    'gridlist-shim',
    'listbox-shim',
    'listbox-hiring-shim',
    'tabpanel-shim',
    'widget-shim',
    'panel-shim',
    'misc-shim',
    'dialog-shim',
    'popup-shim',
    'userguide-shim',
    'fileupload-multi-shim',
    'pdf-preview-shim',
    'fixed-table-shim',
    'tabrounded-shim',
] as const;

// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// BÆ°á»›c 10 â€Erule inline (Ä‘á»“ng bá»Epost-base-inline-css.ts)
// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

export const POST_BASE_INLINE_RULE_IDS = [
    'scrollbar-bullet',
    'scrollbar-inset-edge',
    'overflow-y-auto-hosts',
    'dialog-error-footer-border',
    'help-button-popup',
    'uk-app-l0-leaks',
] as const;

export const POST_BASE_STYLE_ELEMENT_ID = 'hr-post-base-inline';

/** 3 tier + nguyÃªn táº¯c cÃ¢y â€Ethiáº¿t káº¿ CSS */
export const STYLE_TIERS = {
    /** L0â€“L6: legacy + shims + layouts â€Egeometry trÆ°á»›c, mÃ u sau */
    base: {
        id: 'tier-1-base',
        label: 'Base chung (rá»E+ thÃ¢n)',
        sources: ['legacy-ref/', 'shims/frame-shim.scss', 'layout/', 'theme/hr-theme.scss'],
        rule: 'KhÃ´ng !important â€EnhÃ¡nh html.uk-vue-app trong frame-shim',
    },
    /** uk.fn token + mÃ u + component */
    app: {
        id: 'tier-2-app',
        label: 'Base riÃªng (cÃ nh)',
        sources: ['uk-app-shell.scss', 'uk-app-components.scss', 'workspace-layout.scss'],
        rule: 'Chá»Etoken/mÃ u/æŒ™å‹• â€EkhÃ´ng Ä‘á»‹nh nghÄ©a láº¡i geometry L1',
    },
    /** Per-screen */
    detail: {
        id: 'tier-3-detail',
        label: 'Detail (lÃ¡)',
        sources: ['view/**/*.style.css', 'view/demo/**/*.scss', 'catalog-theme.scss'],
        excludes: ['tgrid/'],
        rule: 'Override cá»¥c bá»Eâ€EkhÃ´ng sá»­a shell chung',
    },
} as const;

/** L4 â€Echá»Ekhi L0 leak khÃ´ng sá»­a Ä‘Æ°á»£c á»Erá»E*/
export const STYLE_L4_POLICY = {
    allowed: ['scrollbar L0', 'overflow hosts', 'L0 #fff canvas leak', 'dialog border L0'],
    forbidden: ['shell geometry', 'pad-shell', 'pg-area layout', 'uk-app-page width'],
} as const;

/**
 * L2 hr-button-neutral â€Eclass do L1 shim sá»Ehá»¯u (geometry + variant riÃªng).
 * hr-theme.scss pháº£i :not(.class) cho má»—i entry â€Everify-style-stack.cjs kiá»ƒm tra.
 */
export const THEME_NEUTRAL_BUTTON_EXCLUDE_CLASSES = [
    'proceed',
    'green',
    'red',
    'danger',
    'link',
    'functional',
    'transparent',
    'yes',
    'no',
    'ntsButtonTableButton',
    'ntsUpDownButton',
    'nts-legend-button-trigger',
    'nts-switch-button',
    'tree-expander',
    'ui-igtree-expander',
    'move-button',
    'app-master-detail__list-btn',
    'btn-clear-current',
    'filter-apply-btn',
] as const;

/**
 * Ba cháº¿ Ä‘á»Eload CSS platform â€EkhÃ´ng trá»™n láº«n:
 *
 * 1. platform-bundle (dev/prod mÃ n hÃ¬nh): HTML `<link common.bundle.css>` + inject L0 vendor + L4.
 *    registerBundleStylesSideEffect() khÃ´ng import index.scss (trÃ¡nh trÃ¹ng).
 * 2. vite-inline (test/demo khÃ´ng cÃ³ bundle link): Vite import index.scss + inject L0 vendor + L4.
 *    KhÃ´ng load base.css / POST_BASE bundle.
 * 3. legacy-base (S6 lite / KO): inject L0 + base.css (+ POST_BASE náº¿u cáº§n overlay migration).
 */
export const STYLE_LOAD_MODES = ['platform-bundle', 'vite-inline', 'legacy-base'] as const;

export type StyleLoadMode = (typeof STYLE_LOAD_MODES)[number];

/** ID style cÅ© trÃªn DOM â€” xÃ³a khi inject L4 má»›i */
export const LEGACY_POST_BASE_STYLE_ELEMENT_ID = 'hr-scrollbar-override';
