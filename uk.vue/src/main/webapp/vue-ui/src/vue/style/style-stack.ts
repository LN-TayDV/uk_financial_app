/**
 * ══════════════════════════════════════════════════════════════════════════╁E * STYLE STACK  EĐọc từ Bước 1 ↁEBước 10 (A ↁEB: yếu ↁEmạnh trọng cascade)
 * ══════════════════════════════════════════════════════════════════════════╁E *
 *   Bước   Layer              Nguồn chính
 *   ────   ─────              ───────────
 *    1  A  l0-vendor          jQuery UI · IgniteUI · Spectrum
 *    2     l0-base            base.css / base-lite.css
 *    3     l1-shell           shims/shell-shim.scss
 *    4     l1-shims           shims/_index.scss
 *    5     l1-grids           tgrid · ntsgrid�E�Enification 対象外！E *    6     l1-layouts         ui-header · master-layout · function-bar
 *    7     l2-theme           hr-theme · uk-app-shell · uk-app-components
 *    8     l3-overrides       _hr-base-overrides-*.scss
 *    9     utilities          .hidden !important (cuối bundle)
 *   10  B  l4-post-base-inline  uk-app-l0-leaks.ts + scrollbar/overflow
 *
 * ── Cây CSS�E�EềEↁElá  Ekhông chắp vá�E�────────────────────────────────────
 *   RềE  L0 legacy-ref     … KO gốc, không sửa cho Vue
 *   Thân L1 frame-shim     … geometry html.uk-vue-app�E�Ehông !important�E�E *   Cành L2 uk-app-*       … token + màu + component chrome
 *   Lá   Tier 3 view/*     … màn hình / catalog
 *   L4   chềEL0 leak       … base.css #fff sau parse�E�Ehông định nghĩa shell�E�E *
 * Hai kênh load (cùng thứ tự logic trên):
 *   • common.bundle.css  ↁEBước 3 E  (build: index.scss, HTML <link>)
 *   • injectBaseStyles() ↁEBước 1 vendor (chèn TRƯỚC bundle link) + Bước 2 base (skip nếu có bundle) + Bước 10 L4
 *
 * Dev: JS nts.uk.vue.web = source; CSS = prebuild common.bundle.css (không HMR trùng  Eregister-bundle-styles.ts)
 *
 * L0 static (/lib/*): vue-ui/public/lib  Ehub-common-dev-plugin (dev) · arc.fe.common.dir (Spring)
 *
 * Đổi layer/shim: cập nhật section M28 (lưu đềE và chạy npm run verify:style-stack
 * Theme MSN: theme/_uk-app-theme-msn.scss ↁEBước 7 (--uk-app-* / --cat-* / --hr-*)
 */

// ───────────────────────────────────────────────────────────────────────────
// Bước 1 ↁE10  Ethứ tự cascade (đọc một lần là hiểu toàn bềEstack)
// ───────────────────────────────────────────────────────────────────────────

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

/** Sub-layer trọng cùng bước cascade (vd. tgrid theme sau L2 token) */
export type StyleLayerSubId = 'l2-tgrid-theme';

export type StyleLayerId = StyleCascadePhase | StyleLayerSubId;

// ───────────────────────────────────────────────────────────────────────────
// Kênh runtime  Einject vào <head> (async, sau common.bundle.css)
// ───────────────────────────────────────────────────────────────────────────

/** Thứ tự DOM thực tế: vendor (inject trước bundle) ↁEbundle (HTML) ↁEbase (skip) ↁEL4 */
export const STYLE_RUNTIME_ORDER = [
    'l0-vendor',
    'bundle',
    'l0-base',
    'l4-post-base-inline',
] as const;

export type StyleRuntimePhase = (typeof STYLE_RUNTIME_ORDER)[number];

// ───────────────────────────────────────────────────────────────────────────
// Kênh bundle  Egộp trọng common.bundle.css (build: index.scss)
// ───────────────────────────────────────────────────────────────────────────

/** Thứ tự @use trọng index.scss  EBước 3 ↁE9 */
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

// ───────────────────────────────────────────────────────────────────────────
// Định nghĩa từng layer  Ethứ tự mảng = STYLE_CASCADE_ORDER (Bước 1 ↁE10)
// ───────────────────────────────────────────────────────────────────────────

export interface StyleLayerDef {
    /** Khớp STYLE_CASCADE_ORDER hoặc sub-layer (vd. l2-tgrid-theme) */
    id: StyleLayerId;
    phase: StyleRuntimePhase | StyleBundlePhase;
    /** Bước trọng cascade (1 = A, 10 = B) */
    step: number;
    /** ID layer cha (cha trọng cascade) */
    parent: string | null;
    owner: string;
    important: boolean;
    /** Thuộc tính phụ trách */
    owns: readonly string[];
    sources: readonly string[];
    notes?: string;
}

/** Cha ↁEcon  Emỗi bước sau ghi đè bước trước; Bước 10 vá lềEhổng L0 còn sót */
export const STYLE_LAYERS: readonly StyleLayerDef[] = [
    // ── Bước 1 · L0-vendor (A) ─────────────────────────────────────────────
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
        notes: 'injectBaseStyles  Etương đương 3 URL đầu BASIC_STYLESHEET_URLS',
    },
    // ── Bước 2 · L0-base ────────────────────────────────────────────────────
    {
        id: 'l0-base',
        phase: 'l0-base',
        step: 2,
        parent: 'l0-vendor',
        owner: 'legacy-ref/base.scss',
        important: true,
        owns: ['legacy-uk-components', 'html/body', 'global-scrollbar-10px'],
        sources: [
            'legacy-ref/base.scss ↁEpublic/.../base.css',
            'legacy-ref/base-s6-lite.scss ↁEbase-lite.css (kiểm tra S6)',
        ],
        notes: 'Inject async. prod tải sau bundle',
    },
    // ── Bước 3 · L1-shell ───────────────────────────────────────────────────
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
    // ── Bước 4 · L1-shims ───────────────────────────────────────────────────
    {
        id: 'l1-shims',
        phase: 'l1-shims',
        step: 4,
        parent: 'l1-shell',
        owner: 'shims/*',
        important: false,
        owns: ['geometry', 'vue-dom', 'vendor-neutralize'],
        sources: ['shims/_index.scss', 'shared/_vendor-ignite-reset.scss'],
        notes: 'Màu chuyển sang Bước 7. !important chềEcho vendor-reset',
    },
    // ── Bước 5 · L1-grids ───────────────────────────────────────────────────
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
    // ── Bước 6 · L1-layouts ─────────────────────────────────────────────────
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
    // ── Bước 7 · L2-theme ───────────────────────────────────────────────────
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
        notes: 'uk-app-theme = aggregator shell+components. tgrid は Tier 1 L5 で刁E��',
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
        notes: 'L2 token 征E E--uk-app-* / --hr-* 参�E。legacy geometry は tgrid.scss',
    },
    // ── Bước 8 · L3-overrides ───────────────────────────────────────────────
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
        notes: 'mixin $important: true. scrollbar/overflow chềEềEBước 10',
    },
    // ── Bước 9 · utilities ──────────────────────────────────────────────────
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
    // ── Bước 10 · L4-post-base-inline (B) ───────────────────────────────────
    {
        id: 'l4-post-base-inline',
        phase: 'l4-post-base-inline',
        step: 10,
        parent: 'l0-base',
        owner: 'post-base-inline-css.ts',
        important: true,
        owns: ['scrollbar-bullet-pill', 'overflow-y-auto-hosts', 'error-dialog-footer-border', 'help-button-popup'],
        sources: ['post-base-inline-css.ts', 'uk-app-l0-leaks.ts', 'load-base-styles.ts'],
        notes: 'L4 chềEuk-app-l0-leaks (#fff). Shell = L1 frame-shim nhánh uk-vue-app',
    },
] as const;

// ───────────────────────────────────────────────────────────────────────────
// L1 shim registry  Eimport qua shims/_index.scss (thuộc Bước 4)
// ───────────────────────────────────────────────────────────────────────────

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

// ───────────────────────────────────────────────────────────────────────────
// Bước 10  Erule inline (đồng bềEpost-base-inline-css.ts)
// ───────────────────────────────────────────────────────────────────────────

export const POST_BASE_INLINE_RULE_IDS = [
    'scrollbar-bullet',
    'scrollbar-inset-edge',
    'overflow-y-auto-hosts',
    'dialog-error-footer-border',
    'help-button-popup',
    'uk-app-l0-leaks',
] as const;

export const POST_BASE_STYLE_ELEMENT_ID = 'hr-post-base-inline';

/** 3 tier + nguyên tắc cây  Ethiết kế CSS */
export const STYLE_TIERS = {
    /** L0–L6: legacy + shims + layouts  Egeometry trước, màu sau */
    base: {
        id: 'tier-1-base',
        label: 'Base chung (rềE+ thân)',
        sources: ['legacy-ref/', 'shims/frame-shim.scss', 'layout/', 'theme/hr-theme.scss'],
        rule: 'Không !important  Enhánh html.uk-vue-app trọng frame-shim',
    },
    /** uk.fn token + màu + component */
    app: {
        id: 'tier-2-app',
        label: 'Base riêng (cành)',
        sources: ['uk-app-shell.scss', 'uk-app-components.scss', 'workspace-layout.scss'],
        rule: 'ChềEtoken/màu/挙動  Ekhông định nghĩa lại geometry L1',
    },
    /** Per-screen */
    detail: {
        id: 'tier-3-detail',
        label: 'Detail (lá)',
        sources: ['view/**/*.style.css', 'view/demo/**/*.scss', 'catalog-theme.scss'],
        excludes: ['tgrid/'],
        rule: 'Override cục bềE Ekhông sửa shell chung',
    },
} as const;

/** L4  EchềEkhi L0 leak không sửa được ềErềE*/
export const STYLE_L4_POLICY = {
    allowed: ['scrollbar L0', 'overflow hosts', 'L0 #fff canvas leak', 'dialog border L0'],
    forbidden: ['shell geometry', 'pad-shell', 'pg-area layout', 'uk-app-page width'],
} as const;

/**
 * L2 hr-button-neutral  Eclass do L1 shim sềEhữu (geometry + variant riêng).
 * hr-theme.scss phải :not(.class) cho mỗi entry  Everify-style-stack.cjs kiểm tra.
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
 * Ba chế đềEload CSS platform  Ekhông trộn lẫn:
 *
 * 1. platform-bundle (dev/prod màn hình): HTML `<link common.bundle.css>` + inject L0 vendor + L4.
 *    registerBundleStylesSideEffect() không import index.scss (tránh trùng).
 * 2. vite-inline (test/demo không có bundle link): Vite import index.scss + inject L0 vendor + L4.
 *    Không load base.css / POST_BASE bundle.
 * 3. legacy-base (S6 lite / KO): inject L0 + base.css (+ POST_BASE nếu cần overlay migration).
 */
export const STYLE_LOAD_MODES = ['platform-bundle', 'vite-inline', 'legacy-base'] as const;

export type StyleLoadMode = (typeof STYLE_LOAD_MODES)[number];

/** ID style cũ trên DOM — xóa khi inject L4 mới */
export const LEGACY_POST_BASE_STYLE_ELEMENT_ID = 'hr-scrollbar-override';
