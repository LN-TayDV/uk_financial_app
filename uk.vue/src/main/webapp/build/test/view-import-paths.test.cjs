// @ts-check
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { describe, it } = require('node:test');

const { COMMON_ROOT } = require('../cli/lib/paths.cjs');
const {
    discoverAllViewScreens,
    createViewScreenTsPaths,
    toViewImport,
} = require('../paths/view-import-paths.cjs');

describe('view-import-paths', () => {
    it('discoverAllViewScreens — com demo + fn ffr', () => {
        const screens = discoverAllViewScreens(COMMON_ROOT);
        const paths = screens.map((s) => s.screenPath);
        assert.ok(paths.includes('demo/001/a'));
        assert.ok(paths.includes('ffr/001/a'));
        assert.ok(paths.includes('ffr/001/b'));
        assert.ok(paths.includes('ffr/003/a'));
    });

    it('createViewScreenTsPaths — @view alias per screen', () => {
        const tsPaths = createViewScreenTsPaths(COMMON_ROOT);
        assert.ok(tsPaths['@view/demo/001/a/*']);
        assert.ok(tsPaths['@view/ffr/001/a/*']);
    });

    it('toViewImport — cross-folder within screen', () => {
        const from = path.join(
            COMMON_ROOT,
            '../../../../uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/demo/001/a/pages/get-start/ControlListCatalogPage.vue',
        );
        const converted = toViewImport(from, '../../catalog/bootstrap/use-catalog-navigate');
        assert.equal(converted, '@view/demo/001/a/catalog/bootstrap/use-catalog-navigate');
    });

    it('toViewImport — cross-screen demo/001/b → demo/001/a', () => {
        const from = path.join(
            COMMON_ROOT,
            '../../../../uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/demo/001/b/index.vue',
        );
        const converted = toViewImport(from, '../a/catalog/shared/SplitCatalogShell.vue');
        assert.equal(converted, '@view/demo/001/a/catalog/shared/SplitCatalogShell.vue');
    });

    it('mergeProductViewPaths — giữ @common/screen + @view/*', () => {
        const { mergeProductViewPaths } = require('../codegen/generate-hub-view-tsconfig.cjs');
        const paths = mergeProductViewPaths(COMMON_ROOT);
        assert.ok(paths['@common/screen']);
        assert.ok(paths['@view/demo/001/a/*']);
        assert.ok(paths['nts.uk.vue.web']);
    });

    it('generateProductModuleTsconfigs — com/fn/at có tsconfig tại Gradle module root', () => {
        const { generateProductModuleTsconfigs } = require('../codegen/generate-monorepo-view-tsconfig.cjs');
        const { moduleRoot } = require('../config/webapps.cjs');
        const result = generateProductModuleTsconfigs(COMMON_ROOT);
        assert.ok(result.count >= 3);
        for (const webAppId of ['com', 'fn', 'at']) {
            const ts = path.join(moduleRoot(COMMON_ROOT, webAppId), 'tsconfig.json');
            assert.ok(fs.existsSync(ts), ts);
            const json = JSON.parse(fs.readFileSync(ts, 'utf8'));
            assert.ok(String(json.extends).includes('ts-config-view.json'));
            assert.ok(json.include.some((p) => p.includes('src/main/webapp/view')));
        }
    });

    it('toViewImport — same-dir ./ unchanged', () => {
        const from = path.join(
            COMMON_ROOT,
            '../../../../uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/demo/001/a/catalog/shared/CatalogFinLayoutModal.vue',
        );
        assert.equal(toViewImport(from, './CatalogFinLayoutPreviewHost.vue'), './CatalogFinLayoutPreviewHost.vue');
    });
});
