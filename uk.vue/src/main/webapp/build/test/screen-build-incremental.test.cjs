// @ts-check
const assert = require('node:assert/strict');
const { describe, it } = require('node:test');

const {
    partitionModules,
    moduleDistDir,
    getWebappRoot,
} = require('../cli/lib/screen-build-incremental.cjs');
const { discoverModules } = require('../screen-discovery/discover-screen-modules.cjs');
const { COMMON_ROOT } = require('../cli/lib/paths.cjs');

describe('screen-build-incremental â€” integration', () => {
    const webappRoot = getWebappRoot(COMMON_ROOT);
    const modules = discoverModules(webappRoot);

    it('moduleDistDir', () => {
        const dir = moduleDistDir('demo/001');
        assert.match(dir.replace(/\\/g, '/'), /runtime\/dist\/demo\/001$/);
    });

    it('partitionModules â€” valid structure', () => {
        assert.ok(modules.length > 0, 'need at least one module');
        const sample = modules.slice(0, 2);
        const { toBuild, skipped } = partitionModules(webappRoot, sample);
        assert.ok(Array.isArray(toBuild));
        assert.ok(Array.isArray(skipped));
        assert.equal(toBuild.length + skipped.length, sample.length);
    });

    it('partitionModules â€” all modules partitionable', () => {
        const { toBuild, skipped } = partitionModules(webappRoot, modules);
        assert.equal(toBuild.length + skipped.length, modules.length);
    });
});

