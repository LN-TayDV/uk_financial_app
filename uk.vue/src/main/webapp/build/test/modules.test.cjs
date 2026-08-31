// @ts-check
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { describe, it } = require('node:test');

const { getWebappRoot } = require('../screen-discovery/discover-screen-modules.cjs');
const { DEFAULT_DEV_STACK_MODULES } = require('../startup/startup-manifest.cjs');
const { resolveDevStackModules, resolveDevStackModuleRefs } = require('../cli/lib/modules.cjs');

const commonRoot = path.join(__dirname, '../..');
const webappRoot = getWebappRoot(commonRoot);

describe('resolveDevStackModules', () => {
    it('CLI 引数あり — そのまま検証して返す', () => {
        const mods = resolveDevStackModules(webappRoot, ['demo/001']);
        assert.deepEqual(mods, ['demo/001']);
    });

    it('引数なし — DEFAULT_DEV_STACK_MODULES のうち存在する module', () => {
        const mods = resolveDevStackModules(webappRoot, []);
        for (const m of mods) {
            assert.ok(DEFAULT_DEV_STACK_MODULES.includes(m), `unexpected module ${m}`);
        }
        assert.ok(mods.includes('demo/001'), 'demo/001 should be in dev stack');
    });
});

describe('resolveDevStackModuleRefs — default stack', () => {
    it('引数なし — demo/001 (com) + ffr/* (fn)', () => {
        const refs = resolveDevStackModuleRefs(commonRoot, []);
        assert.ok(refs.length >= 2);
        const paths = refs.map((r) => r.modulePath);
        assert.ok(paths.includes('demo/001'), 'demo/001 should be in dev stack');
        assert.ok(paths.includes('ffr/001'), 'ffr/001 should be in dev stack');
        for (const ref of refs) {
            const viewRoot = path.join(ref.webappRoot, 'view', ref.modulePath.replace(/\//g, path.sep));
            assert.ok(fs.existsSync(viewRoot), `module root exists: ${ref.webAppId}/${ref.modulePath}`);
        }
    });
});
