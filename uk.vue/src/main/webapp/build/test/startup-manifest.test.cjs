// @ts-check
const assert = require('node:assert/strict');
const { describe, it } = require('node:test');

const {
    DEFAULT_DEV_STACK_MODULES,
    STARTUP_PHASES,
    ENTRY_PROFILES,
    parseDevModuleList,
} = require('../startup/startup-manifest.cjs');
const {
    beginPhase,
    endPhase,
    assertFeBuildDone,
    resetStartupStateForTests,
} = require('../startup/run-startup.cjs');

describe('startup-manifest', () => {
    it('phases have monotonic order', () => {
        const orders = Object.values(STARTUP_PHASES).map((p) => p.order);
        const sorted = [...orders].sort((a, b) => a - b);
        assert.deepEqual(orders.sort((a, b) => a - b), sorted);
        assert.equal(new Set(orders).size, orders.length);
    });

    it('FE_BUILD is required before VITE and SPRING', () => {
        assert.ok(STARTUP_PHASES.VITE.requires?.includes('FE_BUILD'));
        assert.ok(STARTUP_PHASES.SPRING.requires?.includes('FE_BUILD'));
        assert.ok(STARTUP_PHASES.PROXY.requires?.includes('GATE'));
    });

    it('npm dev profile owns vite exclusively', () => {
        const npm = ENTRY_PROFILES.NPM_DEV;
        assert.equal(npm.viteOwner, 'npm');
        assert.equal(npm.feOwner, 'npm');
        assert.equal(ENTRY_PROFILES.PYTHON_BE.viteOwner, null);
    });

    it('default dev stack modules match routing SSOT (fn+com+at)', () => {
        assert.deepEqual(DEFAULT_DEV_STACK_MODULES, ['demo/001', 'ffr/001', 'ffr/003', 'hbm/001']);
    });

    it('parseDevModuleList', () => {
        assert.deepEqual(parseDevModuleList('demo/001, ffr/001'), ['demo/001', 'ffr/001']);
        assert.equal(parseDevModuleList('*'), null);
    });
});

describe('run-startup phase guard', () => {
    it('blocks VITE before FE_BUILD', () => {
        resetStartupStateForTests();
        /** @type {number | null} */
        let exitCode = null;
        const originalExit = process.exit;
        process.exit = (code) => {
            exitCode = code ?? 1;
            throw new Error('exit');
        };
        try {
            beginPhase('VITE');
        } catch {
            // expected
        }
        process.exit = originalExit;
        assert.equal(exitCode, 1);
    });

    it('allows parallel phases after FE_BUILD', () => {
        resetStartupStateForTests();
        beginPhase('PREPARE');
        endPhase('PREPARE');
        beginPhase('FE_BUILD', 'test');
        endPhase('FE_BUILD');
        beginPhase('VITE');
        endPhase('VITE');
        beginPhase('SPRING');
        endPhase('SPRING');
    });
});
