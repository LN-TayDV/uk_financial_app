// @ts-check
/**
 * ã‚¯ãƒªãƒ†ã‚£ã‚«ãƒ«ãƒ¢ã‚¸ãƒ¥ãƒ¼ãƒ«ã«å¯¾å¿œã™ã‚‹ãƒ†ã‚¹ãƒˆãƒ•ã‚¡ã‚¤ãƒ«ãŒã‚ã‚‹ã‹æ¤œè¨¼
 */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {describe, it} = require('node:test');

const commonRoot = path.join(__dirname, '../..');
const vueSrc = path.join(commonRoot, 'vue-ui/src');
const runtimeRoot = path.join(commonRoot, 'runtime');

/** @type {Array<{ source: string; tests: string[]; root?: string }>} */
const CRITICAL_MODULES = [
    {
        source: 'vue/controls/misc/helpbutton-position.ts',
        tests: ['vue/controls/misc/test/helpbutton-position.test.ts'],
    },
    {
        source: 'vue/errors/useErrors.ts',
        tests: ['vue/errors/test/useErrors.test.ts'],
    },
    {
        source: 'vue/errors/error-focus.ts',
        tests: ['vue/errors/test/error-focus.test.ts'],
    },
    {
        source: 'vue/errors/useNtsControlError.ts',
        tests: ['vue/errors/test/useNtsControlError.test.ts'],
    },
    {
        source: 'vue/errors/resolve-error-i18n.ts',
        tests: ['vue/errors/test/resolve-error-i18n.test.ts'],
    },
    {
        source: 'vue/validation/validators-full.ts',
        tests: ['vue/validation/test/validators-full.test.ts'],
    },
    {
        source: 'vue/style/post-base-inline-css.ts',
        tests: ['vue/style/test/post-base-inline-css.test.ts'],
    },
    {
        source: 'vue/style/uk-app-l0-leaks.ts',
        tests: ['vue/style/test/uk-app-shell-l4.test.ts'],
    },
    {
        source: 'vue/style/style-stack.ts',
        tests: ['vue/style/test/style-stack.test.ts'],
    },
    {
        source: 'resource/i18n-resource.ts',
        tests: ['resource/test/get-control-name.test.ts'],
    },
    {
        source: 'text/count-half.ts',
        tests: ['text/test/count-half.test.ts'],
    },
    {
        source: 'vue/controls/search/search-engine.ts',
        tests: ['vue/controls/search/test/search-engine.test.ts'],
    },
    {
        source: 'vue/datepicker/datepicker-validation.ts',
        tests: ['vue/datepicker/test/datepicker-validation.test.ts'],
    },
    {
        source: 'vue/controls/misc/NtsHelpButton.vue',
        tests: ['vue/controls/misc/test/NtsHelpButton.component.test.ts'],
    },
    {
        source: 'vue/style/theme-variant.ts',
        tests: ['vue/style/test/theme-variant.test.ts'],
    },
    {
        source: 'vue/static-path.ts',
        tests: ['vue/static-path/test/static-path.test.ts'],
    },
    {
        source: 'view-context.ts',
        tests: ['test/view-context.test.ts', 'test/constraint-fe.test.ts'],
    },
    {
        source: 'request/load-primitive-constraints.ts',
        tests: ['request/test/load-primitive-constraints.test.ts'],
    },
    {
        source: 'src/mvvm/constraints/define-constraints.ts',
        root: runtimeRoot,
        tests: ['test/define-constraints.test.ts', 'test/screen-constraints.test.ts'],
    },
    {
        source: 'src/mvvm/view-model/screen-vm-bindings.ts',
        root: runtimeRoot,
        tests: ['test/screen-vm-bindings.test.ts'],
    },
    {
        source: 'vue/validation/helpers.ts',
        tests: ['vue/validation/test/helpers.test.ts'],
    },
    {
        source: 'request/locator.ts',
        tests: ['request/test/locator.test.ts'],
    },
    {
        source: 'request/query-string.ts',
        tests: ['request/test/query-string.test.ts'],
    },
    {
        source: 'text/string-ops.ts',
        tests: ['text/test/string-ops.test.ts'],
    },
    {
        source: 'number/index.ts',
        tests: ['number/test/index.test.ts'],
    },
    {
        source: 'src/url/screen-paths.ts',
        root: runtimeRoot,
        tests: ['test/parse-screen-view-path.test.ts'],
    },
    {
        source: 'src/mvvm/registration/screen-bean.registry.ts',
        root: runtimeRoot,
        tests: ['test/screen-bean.test.ts'],
    },
    {
        source: 'vue/feedback/NtsErrorButton.vue',
        tests: ['vue/feedback/test/NtsErrorButton.component.test.ts'],
    },
    {
        source: 'vue/controls/forms/NtsNumberEditor.vue',
        tests: ['vue/controls/forms/test/NtsEditorInputDraft.component.test.ts'],
    },
    {
        source: 'vue/controls/forms/NtsTextEditor.vue',
        tests: ['vue/controls/forms/test/NtsEditorInputDraft.component.test.ts'],
    },
    {
        source: 'vue/controls/forms/useControlInputDraft.ts',
        tests: ['vue/controls/forms/test/NtsEditorInputDraft.component.test.ts'],
    },
    {
        source: 'vue/layout/UiScreenErrorPopup.vue',
        tests: [
            'vue/layout/test/UiScreenErrorPopup.component.test.ts',
            'vue/layout/test/ui-screen-error-popup.layout.test.ts',
        ],
    },
    {
        source: 'vue/layout/ui-screen-error-popup.layout.scss',
        tests: ['vue/layout/test/ui-screen-error-popup.layout.test.ts'],
    },
    {
        source: 'src/layout/ScreenLayout.vue',
        root: runtimeRoot,
        tests: ['test/screen-layout.test.ts'],
    },
    {
        source: 'src/mvvm/shell/mount-screen.ts',
        root: runtimeRoot,
        tests: ['test/mount-screen.test.ts'],
    },
    {
        source: 'src/mvvm/lifecycle/screen-lifecycle-runner.ts',
        root: runtimeRoot,
        tests: ['test/screen-lifecycle-runner.test.ts'],
    },
];

/** @type {string[]} */
const BUILD_TESTS = [
    'build-log.test.cjs',
    'build-eval.test.cjs',
    'discover-screen-modules.test.cjs',
    'screen-prod-esbuild.test.cjs',
    'uk-cli-args.test.cjs',
    'phase-timer.test.cjs',
    'screen-build-incremental.test.cjs',
    'build-layers.test.cjs',
    'startup-manifest.test.cjs',
    'parse-screen-bean.test.cjs',
    'modules.test.cjs',
    'sync-codegen.test.cjs',
    'prune-screen-dist.test.cjs',
    'dev-proxy-routing.test.cjs',
];

describe('test-coverage-manifest', () => {
    it('UI / runtime ã‚¯ãƒªãƒ†ã‚£ã‚«ãƒ«ãƒ¢ã‚¸ãƒ¥ãƒ¼ãƒ«ã«ãƒ†ã‚¹ãƒˆãŒã‚ã‚‹', () => {
        for (const entry of CRITICAL_MODULES) {
            const base = entry.root ?? vueSrc;
            const sourcePath = path.join(base, entry.source);
            assert.ok(fs.existsSync(sourcePath), `missing source: ${entry.source}`);
            const hasTest = entry.tests.some((rel) => fs.existsSync(path.join(base, rel)));
            assert.ok(hasTest, `missing test for ${entry.source}`);
        }
    });

    it('build ãƒ‘ã‚¤ãƒ—ãƒ©ã‚¤ãƒ³ã®ãƒ†ã‚¹ãƒˆä¸€å¼ãŒã‚ã‚‹', () => {
        for (const name of BUILD_TESTS) {
            const p = path.join(commonRoot, 'build/test', name);
            assert.ok(fs.existsSync(p), `missing build test: ${name}`);
        }
    });

    it('co test runner runtime va component', () => {
        assert.ok(fs.existsSync(path.join(commonRoot, 'build/cli/run-runtime-tests.cjs')));
        assert.ok(fs.existsSync(path.join(commonRoot, 'build/cli/run-component-tests.cjs')));
    });
});

