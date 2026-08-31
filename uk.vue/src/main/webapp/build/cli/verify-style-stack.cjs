// @ts-check
/// <reference types="node" />
/**
 * Kiểm tra Style Stack L0–L4 — SHIM_REGISTRY, L4, index.scss, overflow policy
 */
const fs = require('fs');
const path = require('path');
const { COMMON_ROOT } = require('./lib/paths.cjs');

const STYLE_ROOT = path.join(COMMON_ROOT, 'vue-ui/src/vue/style');
const SHIMS_DIR = path.join(STYLE_ROOT, 'shims');
const STACK_TS = path.join(STYLE_ROOT, 'style-stack.ts');
const SHIM_INDEX = path.join(SHIMS_DIR, '_index.scss');
const BUNDLE_INDEX = path.join(STYLE_ROOT, 'index.scss');
const POST_BASE_TS = path.join(STYLE_ROOT, 'post-base-inline-css.ts');
const OVERFLOW_POLICY_TS = path.join(STYLE_ROOT, 'overflow-policy.ts');
const UI_SRC = path.join(COMMON_ROOT, 'vue-ui/src');

/** @param {string} file */
function read(file) {
    return fs.readFileSync(file, 'utf8');
}

/** @param {string} content @param {string} name */
function extractStringArray(content, name) {
    const re = new RegExp(`export const ${name} = \\[([\\s\\S]*?)\\] as const`, 'm');
    const m = content.match(re);
    if (!m) {
        throw new Error(`Missing export const ${name} in style-stack.ts`);
    }
    return [...m[1].matchAll(/'([^']+)'/g)].map((x) => x[1]);
}

function main() {
    const errors = [];
    const warnings = [];

    const stackSrc = read(STACK_TS);
    const registry = extractStringArray(stackSrc, 'SHIM_REGISTRY');
    const postBaseIds = extractStringArray(stackSrc, 'POST_BASE_INLINE_RULE_IDS');
    const buttonExcludes = extractStringArray(stackSrc, 'THEME_NEUTRAL_BUTTON_EXCLUDE_CLASSES');
    const hrThemeSrc = read(path.join(STYLE_ROOT, 'theme/hr-theme.scss'));
    const hrMixinsSrc = read(path.join(STYLE_ROOT, 'theme/_hr-mixins.scss'));

    for (const cls of buttonExcludes) {
        if (!hrThemeSrc.includes(`:not(.${cls})`)) {
            errors.push(`hr-theme.scss missing :not(.${cls}) — sync THEME_NEUTRAL_BUTTON_EXCLUDE_CLASSES`);
        }
    }
    if (!hrThemeSrc.includes('hr-swaplist-move-icons')) {
        errors.push('hr-theme.scss must @include hr-swaplist-move-icons (SwapList move arrows)');
    }
    if (!hrMixinsSrc.includes('@mixin hr-swaplist-move-icons')) {
        errors.push('_hr-mixins.scss missing @mixin hr-swaplist-move-icons');
    }
    const swaplistShimSrc = read(path.join(SHIMS_DIR, 'swaplist-shim.scss'));
    if (!swaplistShimSrc.includes('.ntsSwapList .ntsMoveDataArea .move-button')) {
        errors.push('swaplist-shim.scss missing .ntsSwapList .ntsMoveDataArea .move-button geometry');
    }

    const shimIndexSrc = read(SHIM_INDEX);
    const bundleIndexSrc = read(BUNDLE_INDEX);
    const postBaseSrc = read(POST_BASE_TS);

    for (const name of registry) {
        const useLine = `@use './${name}.scss';`;
        if (!shimIndexSrc.includes(useLine)) {
            errors.push(`shims/_index.scss missing: ${useLine}`);
        }
    }

    const diskShims = fs
        .readdirSync(SHIMS_DIR)
        .filter((f) => f.endsWith('-shim.scss'))
        .map((f) => f.replace('.scss', ''))
        .sort();
    const registrySorted = [...registry].sort();

    for (const name of diskShims) {
        if (!registry.includes(name)) {
            errors.push(`Orphan shim on disk (not in SHIM_REGISTRY): ${name}`);
        }
    }
    for (const name of registrySorted) {
        if (!diskShims.includes(name)) {
            errors.push(`SHIM_REGISTRY entry missing file: ${name}.scss`);
        }
    }

    if (!bundleIndexSrc.includes("@use './shims/index'")) {
        errors.push('index.scss must @use ./shims/index as l1-shims (L1 registry)');
    }

    const themeIndexSrc = read(path.join(STYLE_ROOT, 'theme/index.scss'));
    const themeLiteSrc = read(path.join(STYLE_ROOT, 'theme/index-lite.scss'));
    if (/@use\s+['"]hr-base-overrides/.test(themeIndexSrc)) {
        errors.push('theme/index.scss must be L2 only — move hr-base-overrides to index.scss Bước 8');
    }
    if (/@use\s+['"]hr-base-overrides/.test(themeLiteSrc)) {
        errors.push('theme/index-lite.scss must be L2 only — L3 via index.scss alias');
    }
    const ukAppThemePos = bundleIndexSrc.indexOf("@use './uk-app-theme'");
    const l3Pos = bundleIndexSrc.indexOf("@use './theme/hr-base-overrides'");
    if (l3Pos < 0) {
        errors.push('index.scss must @use ./theme/hr-base-overrides after uk-app-theme (Bước 8)');
    } else if (ukAppThemePos < 0 || l3Pos < ukAppThemePos) {
        errors.push('index.scss: hr-base-overrides must come after uk-app-theme (L3 > L2)');
    }

    const l0LeaksSrc = read(path.join(STYLE_ROOT, 'uk-app-l0-leaks.ts'));
    for (const forbidden of ['--uk-app-pad-shell', 'pg-area', 'uk-app-page-max-width', 'padding-inline:28px']) {
        if (l0LeaksSrc.includes(forbidden)) {
            errors.push(`uk-app-l0-leaks.ts must not define shell geometry: ${forbidden}`);
        }
    }

    const frameShimSrc = read(path.join(SHIMS_DIR, 'frame-shim.scss'));
    if (!/html\.uk-vue-app/.test(frameShimSrc)) {
        errors.push('frame-shim.scss must define html.uk-vue-app geometry branch (L1 thân)');
    }
    if (/div#header[^}]*\.pg-area|\.pg-area[^}]*justify-content/.test(frameShimSrc.replace(/\/\*[\s\S]*?\*\//g, ''))) {
        errors.push('frame-shim.scss must not define #header .pg-area — use ui-header.layout.scss (L1-layouts)');
    }

    const headerLayoutSrc = read(path.join(COMMON_ROOT, 'vue-ui/src/vue/layout/ui-header.layout.scss'));
    if (!/html\.uk-vue-app[^}]*\.pg-area[^}]*padding-left:\s*10px/s.test(headerLayoutSrc)) {
        errors.push('ui-header.layout.scss must pin pg-name padding-left: 10px for html.uk-vue-app');
    }

    const ukAppShellSrc = read(path.join(STYLE_ROOT, 'uk-app-shell.scss'));
    if (/--uk-app-pad-shell/.test(ukAppShellSrc)) {
        errors.push('uk-app-shell.scss must not set pad-shell — geometry belongs in frame-shim L1');
    }

    for (const id of postBaseIds) {
        if (!postBaseSrc.includes(`'${id}'`)) {
            errors.push(`post-base-inline-css.ts missing block id: ${id}`);
        }
    }

    if (!read(path.join(STYLE_ROOT, 'load-base-styles.ts')).includes('ensurePostBaseInlineStyles')) {
        errors.push('load-base-styles.ts must call ensurePostBaseInlineStyles (L4)');
    }

    const mixinsSrc = read(path.join(STYLE_ROOT, 'theme/_hr-mixins.scss'));
    if (!postBaseSrc.includes('HR_OVERFLOW_Y_AUTO_HOSTS')) {
        errors.push('post-base-inline-css.ts must use HR_OVERFLOW_Y_AUTO_HOSTS from overflow-policy.ts');
    }
    if (!mixinsSrc.includes('hr-overflow-y-auto-hosts')) {
        errors.push('_hr-mixins.scss must define hr-overflow-y-auto-hosts mixin');
    }

    const l3CoreSrc = read(path.join(STYLE_ROOT, 'theme/_hr-base-overrides-core.scss'));
    const scrollbarShimSrc = read(path.join(SHIMS_DIR, 'scrollbar-shim.scss'));
    if (!/hr-scrollbar-webkit\(\$global: true/.test(scrollbarShimSrc)) {
        errors.push('scrollbar-shim must @include hr-scrollbar-webkit($global: true) for L1 FOUC guard');
    }
    if (/hr-scrollbar-document/.test(scrollbarShimSrc)) {
        errors.push('scrollbar-shim must use hr-scrollbar-moz + hr-scrollbar-webkit (not hr-scrollbar-document)');
    }
    if (/hr-overflow-y-auto-hosts/.test(scrollbarShimSrc)) {
        errors.push('scrollbar-shim must not include overflow hosts (L4 post-base only)');
    }
    if (!postBaseSrc.includes('HR_SCROLLBAR_BULLET_CSS')) {
        errors.push('post-base-inline-css.ts must export HR_SCROLLBAR_BULLET_CSS (L4 ghi đè base.css)');
    }
    if (!postBaseIds.includes('scrollbar-bullet')) {
        errors.push('POST_BASE_INLINE_RULE_IDS must include scrollbar-bullet');
    }
    if (/scrollbar-global/.test(postBaseSrc)) {
        errors.push('post-base-inline-css.ts must not include scrollbar-global');
    }
    if (/hr-scrollbar-document|hr-scrollbar-webkit|hr-overflow-y-auto-hosts/.test(l3CoreSrc)) {
        errors.push('_hr-base-overrides-core must not @include global scrollbar/overflow (L4 only)');
    }

    const overflowHosts = extractStringArray(read(OVERFLOW_POLICY_TS).replace(
        /export const HR_OVERFLOW_Y_AUTO_HOSTS[\s\S]*?as const/,
        (block) => block,
    ), 'HR_OVERFLOW_Y_AUTO_HOSTS');
    for (const host of overflowHosts) {
        if (!mixinsSrc.includes(host.replace(/"/g, "'"))) {
            errors.push(`_hr-mixins.scss hr-overflow-y-auto-hosts missing host: ${host}`);
        }
    }

    /** Cấm overflow:scroll — chỉ ngoại lệ DOM đo lường (bỏ qua comment) */
    const scrollBan = [
        /overflowY:\s*['"]scroll['"]/,
        /overflowX:\s*['"]scroll['"]/,
        /overflow:\s*['"]scroll['"]/,
        /overflow-y:\s*scroll\b/,
        /(?<!-)overflow:\s*scroll\b/,
    ];
    const scrollAllow = new Set([
        path.join(UI_SRC, 'vue/style/overflow-policy.ts'),
        path.join(UI_SRC, 'vue/tgrid/grid-layout.ts'),
        path.join(UI_SRC, 'vue/tgrid/tgrid.scss'),
        path.join(UI_SRC, 'vue/tgrid/composables/useTGridShellLayout.ts'),
    ]);

    /** @param {string} src */
    function stripComments(src) {
        return src
            .replace(/\/\*[\s\S]*?\*\//g, '')
            .replace(/\/\/.*$/gm, '');
    }

    /** @param {string} dir */
    function walkSrc(dir, acc = []) {
        for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
            const full = path.join(dir, ent.name);
            if (ent.isDirectory()) {
                if (ent.name === 'test-dist' || ent.name === 'node_modules' || ent.name === 'dist' || ent.name === 'legacy-ref') {
                    continue;
                }
                walkSrc(full, acc);
            } else if (/\.(ts|vue|scss)$/.test(ent.name)) {
                acc.push(full);
            }
        }
        return acc;
    }

    for (const file of walkSrc(UI_SRC)) {
        if (scrollAllow.has(file)) continue;
        const src = stripComments(read(file));
        for (const re of scrollBan) {
            if (re.test(src)) {
                errors.push(`overflow:scroll forbidden (use auto): ${path.relative(COMMON_ROOT, file)}`);
                break;
            }
        }
    }

    // Theme thống nhất MSN — không cho phép preset cũ quay lại
    const presetFile = path.join(STYLE_ROOT, 'theme/_uk-app-theme-presets.scss');
    if (fs.existsSync(presetFile)) {
        errors.push('Remove theme/_uk-app-theme-presets.scss — use _uk-app-theme-msn.scss only');
    }
    if (/uk-app-theme-presets|uk-app-theme-financial-flat|uk-app-theme-classic/.test(stackSrc)) {
        errors.push('style-stack.ts must not reference removed theme presets');
    }
    if (!fs.existsSync(path.join(STYLE_ROOT, 'theme/_uk-app-theme-msn.scss'))) {
        errors.push('Missing theme/_uk-app-theme-msn.scss (single MSN source)');
    }

    /** L1 shim được phép dùng hr-tokens tạm — màu chính nằm L2 */
    const l1ColorAllowlist = new Set(['accordion-shim', 'forms-shim', 'buttons-shim']);
    for (const name of diskShims) {
        const src = read(path.join(SHIMS_DIR, `${name}.scss`));
        if (/hr-tokens|theme\/hr-tokens/.test(src) && !l1ColorAllowlist.has(name)) {
            warnings.push(`L1 shim uses theme tokens (move color to L2): ${name}`);
        }
    }

    if (errors.length) {
        console.error('[verify-style-stack] FAILED');
        errors.forEach((e) => console.error(`  ✗ ${e}`));
        process.exit(1);
    }

    console.log('[verify-style-stack] OK');
    console.log(`  shims: ${registry.length}`);
    console.log(`  L4 rules: ${postBaseIds.length}`);
    if (warnings.length) {
        console.log('  warnings:');
        warnings.forEach((w) => console.warn(`    ⚠ ${w}`));
    }
}

main();
