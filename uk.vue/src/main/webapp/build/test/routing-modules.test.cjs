// @ts-check
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { COMMON_ROOT } = require('../cli/lib/paths.cjs');
const {
    resolveBuildTarget,
    resolveRoutingBuildModuleRefs,
} = require('../cli/lib/resolve-routing-modules.cjs');

describe('resolve-routing-modules', () => {
    it('modulePath ffr/001', () => {
        const ref = resolveBuildTarget(COMMON_ROOT, 'ffr/001');
        assert.equal(ref.webAppId, 'fn');
        assert.equal(ref.modulePath, 'ffr/001');
    });

    it('programId FUNC001A → func/001', () => {
        const ref = resolveBuildTarget(COMMON_ROOT, 'FUNC001A');
        assert.equal(ref.webAppId, 'fn');
        assert.equal(ref.modulePath, 'func/001');
    });

    it('view path ffr/001/a → ffr/001', () => {
        const ref = resolveBuildTarget(COMMON_ROOT, 'ffr/001/a');
        assert.equal(ref.modulePath, 'ffr/001');
    });

    it('default build list — product programs, không mock form/demo', () => {
        const refs = resolveRoutingBuildModuleRefs(COMMON_ROOT);
        const keys = refs.map((r) => `${r.webAppId}/${r.modulePath}`).sort();
        assert.ok(keys.includes('fn/func/001'));
        assert.ok(keys.includes('fn/form/101'));
        assert.equal(keys.includes('fn/form/001'), false);
        assert.equal(keys.includes('fn/form/002'), false);
        assert.equal(keys.includes('fn/form/102'), false);
        assert.equal(keys.includes('fn/demo/001'), false);
    });

    it('unknown module — throw', () => {
        assert.throws(() => resolveBuildTarget(COMMON_ROOT, 'foo/bar'), /not a screen module/);
    });
});
