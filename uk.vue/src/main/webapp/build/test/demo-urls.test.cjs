// @ts-check
const assert = require('node:assert/strict');
const { describe, it } = require('node:test');

const { DEFAULT_DEMO_SCREENS, listDefaultDemoUrls } = require('../cli/lib/demo-urls.cjs');
const { loadRoutingCatalog } = require('../codegen/load-routing-catalog.cjs');
const { COMMON_ROOT } = require('../cli/lib/paths.cjs');

describe('demo-urls', () => {
    it('màn mặc định mỗi webapp — có trong routing SSOT (ProgramsManager)', () => {
        const { modules, screens } = loadRoutingCatalog(COMMON_ROOT);
        for (const demo of DEFAULT_DEMO_SCREENS) {
            assert.ok(
                modules.some((m) => m.webAppId === demo.webAppId && m.modulePath === demo.modulePath),
                `${demo.webAppId}/${demo.modulePath} — gỡ khỏi ProgramsManager, đổi màn mặc định`,
            );
            const viewPath = `${demo.modulePath}/${demo.screenId}`;
            assert.ok(
                screens.some((s) => s.webAppId === demo.webAppId && s.path === viewPath),
                `thiếu @Bean screen ${viewPath}`,
            );
        }
    });

    it('mỗi webapp chỉ một màn mặc định', () => {
        const ids = DEFAULT_DEMO_SCREENS.map((d) => d.webAppId);
        assert.equal(new Set(ids).size, ids.length);
    });

    it('URL theo gateway port', () => {
        const urls = listDefaultDemoUrls(8085);
        assert.ok(urls.every((u) => u.url.startsWith('http://127.0.0.1:8085/')));
        assert.ok(urls.some((u) => u.url.endsWith('/nts.uk.fn.web/view/home/001/a/')));
    });
});
