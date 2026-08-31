// @ts-check
const assert = require('node:assert/strict');
const { describe, it } = require('node:test');

const {
    DEFAULT_SCREEN_MODULE,
    webAppName,
    discoverModules,
    getWebappRoot,
    getWebappRootForModule,
    resolveWebAppIdForModule,
    discoverAllModuleRefs,
    moduleKeyFromPath,
    normalizeModulePath,
    screenModelFile,
    viewBaseFor,
    webApiBaseFor,
    defaultDevPortFor,
    moduleSourceRoot,
} = require('../screen-discovery/discover-screen-modules.cjs');
const { COMMON_ROOT } = require('../cli/lib/paths.cjs');

describe('discover-screen-modules', () => {
    const webappRoot = getWebappRoot(COMMON_ROOT);

    it('normalizeModulePath', () => {
        assert.equal(normalizeModulePath('demo/001'), 'demo/001');
        assert.equal(normalizeModulePath('\\demo\\001\\'), 'demo/001');
        assert.equal(normalizeModulePath('/ffr/001/'), 'ffr/001');
    });

    it('moduleKeyFromPath', () => {
        assert.equal(moduleKeyFromPath('demo/001'), 'demo001');
        assert.equal(moduleKeyFromPath('ffr/001'), 'ffr001');
    });

    it('screenModelFile', () => {
        assert.equal(screenModelFile('demo/001', 'a'), 'demo001.a.vm.ts');
    });

    it('viewBaseFor / webApiBaseFor', () => {
        const app = webAppName();
        assert.equal(viewBaseFor('demo/001'), `/${app}/view/demo/001/`);
        assert.equal(webApiBaseFor(), `/${app}/webapi/`);
    });

    it('defaultDevPortFor — stable per module', () => {
        const p1 = defaultDevPortFor('demo/001');
        const p2 = defaultDevPortFor('demo/001');
        const p3 = defaultDevPortFor('ffr/001');
        assert.equal(p1, p2);
        assert.notEqual(p1, p3);
        assert.ok(p1 >= 5200 && p1 < 6000);
    });

    it('defaultDevPortForWebApp — fn modules share one port', () => {
        const { defaultDevPortForWebApp } = require('../screen-discovery/discover-screen-modules.cjs');
        const fnPort = defaultDevPortForWebApp('fn');
        assert.equal(fnPort, defaultDevPortForWebApp('fn'));
        assert.notEqual(fnPort, defaultDevPortForWebApp('com'));
        assert.notEqual(defaultDevPortFor('ffr/001'), defaultDevPortFor('ffr/003'));
        assert.notEqual(defaultDevPortFor('ffr/001'), fnPort);
    });

    it('moduleSourceRoot', () => {
        const root = moduleSourceRoot(webappRoot, 'ffr/001');
        assert.match(root.replace(/\\/g, '/'), /view\/ffr\/001$/);
    });

    it('discoverModules — includes default fn catalog module', () => {
        const modules = discoverModules(webappRoot);
        assert.ok(modules.length > 0, 'at least one screen module');
        assert.ok(
            modules.includes(DEFAULT_SCREEN_MODULE),
            `expected ${DEFAULT_SCREEN_MODULE} in ${modules.join(', ')}`,
        );
    });

    it('resolveWebAppIdForModule — demo→com, ffr→fn', () => {
        const prev = process.env.UK_WEBAPP;
        delete process.env.UK_WEBAPP;
        try {
            assert.equal(resolveWebAppIdForModule(COMMON_ROOT, 'demo/001'), 'com');
            assert.equal(resolveWebAppIdForModule(COMMON_ROOT, 'ffr/001'), 'fn');
            const comRoot = getWebappRootForModule(COMMON_ROOT, 'demo/001');
            assert.match(comRoot.replace(/\\/g, '/'), /nts\.uk\.com\.web\/src\/main\/webapp$/);
        } finally {
            if (prev !== undefined) {
                process.env.UK_WEBAPP = prev;
            } else {
                delete process.env.UK_WEBAPP;
            }
        }
    });

    it('discoverAllModuleRefs — fn + com modules', () => {
        const refs = discoverAllModuleRefs(COMMON_ROOT, { webAppId: 'all' });
        const paths = refs.map((r) => `${r.webAppId}:${r.modulePath}`);
        assert.ok(paths.some((p) => p === 'com:demo/001'), paths.join(', '));
        assert.ok(paths.some((p) => p.startsWith('fn:ffr/')), paths.join(', '));
    });
});
