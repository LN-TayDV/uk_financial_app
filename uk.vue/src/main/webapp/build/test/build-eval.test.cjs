// @ts-check
const assert = require('node:assert/strict');
const { describe, it } = require('node:test');

const {
    evaluateModuleBuildNeed,
    evaluateFastSkipAll,
} = require('../cli/lib/build-eval.cjs');

describe('build-eval — evaluateModuleBuildNeed', () => {
    it('force → rebuild', () => {
        assert.equal(
            evaluateModuleBuildNeed({
                force: true,
                distMtime: 100,
                sourceMtime: 50,
                commonMtime: 50,
            }),
            true,
        );
    });

    it('no dist → rebuild', () => {
        assert.equal(
            evaluateModuleBuildNeed({
                distMtime: 0,
                sourceMtime: 10,
                commonMtime: 10,
            }),
            true,
        );
    });

    it('source newer than dist → rebuild', () => {
        assert.equal(
            evaluateModuleBuildNeed({
                distMtime: 100,
                sourceMtime: 200,
                commonMtime: 50,
            }),
            true,
        );
    });

    it('common changed and newer → rebuild', () => {
        assert.equal(
            evaluateModuleBuildNeed({
                distMtime: 100,
                sourceMtime: 80,
                commonMtime: 150,
                commonChanged: true,
            }),
            true,
        );
    });

    it('common changed but not newer → skip', () => {
        assert.equal(
            evaluateModuleBuildNeed({
                distMtime: 200,
                sourceMtime: 100,
                commonMtime: 150,
                commonChanged: true,
            }),
            false,
        );
    });

    it('common newer than dist — auto detect (no commonChanged flag)', () => {
        assert.equal(
            evaluateModuleBuildNeed({
                distMtime: 100,
                sourceMtime: 80,
                commonMtime: 150,
            }),
            true,
        );
    });

    it('all up-to-date → skip', () => {
        assert.equal(
            evaluateModuleBuildNeed({
                distMtime: 300,
                sourceMtime: 200,
                commonMtime: 250,
                commonChanged: false,
            }),
            false,
        );
    });
});

describe('build-eval — evaluateFastSkipAll', () => {
    const manifest = {
        version: 1,
        commonMtime: 1000,
        viewMtime: 2000,
        uiMtime: 3000,
    };

    it('force → no fast skip', () => {
        assert.equal(
            evaluateFastSkipAll({
                force: true,
                manifest,
                commonMtime: 1000,
                viewMtime: 2000,
                uiMtime: 3000,
                modulesDistReady: true,
            }),
            false,
        );
    });

    it('missing manifest → no fast skip', () => {
        assert.equal(
            evaluateFastSkipAll({
                manifest: null,
                commonMtime: 1000,
                viewMtime: 2000,
                uiMtime: 3000,
                modulesDistReady: true,
            }),
            false,
        );
    });

    it('manifest version mismatch → no fast skip', () => {
        assert.equal(
            evaluateFastSkipAll({
                manifest: { ...manifest, version: 2 },
                commonMtime: 1000,
                viewMtime: 2000,
                uiMtime: 3000,
                modulesDistReady: true,
            }),
            false,
        );
    });

    it('commonMtime mismatch → no fast skip', () => {
        assert.equal(
            evaluateFastSkipAll({
                manifest,
                commonMtime: 999,
                viewMtime: 2000,
                uiMtime: 3000,
                modulesDistReady: true,
            }),
            false,
        );
    });

    it('view/ui mtime mismatch → no fast skip', () => {
        assert.equal(
            evaluateFastSkipAll({
                manifest,
                commonMtime: 1000,
                viewMtime: 2001,
                uiMtime: 3000,
                modulesDistReady: true,
            }),
            false,
        );
    });

    it('missing module dist → no fast skip', () => {
        assert.equal(
            evaluateFastSkipAll({
                manifest,
                commonMtime: 1000,
                viewMtime: 2000,
                uiMtime: 3000,
                modulesDistReady: false,
            }),
            false,
        );
    });

    it('manifest match + dist ready → fast skip', () => {
        assert.equal(
            evaluateFastSkipAll({
                manifest,
                commonMtime: 1000,
                viewMtime: 2000,
                uiMtime: 3000,
                modulesDistReady: true,
            }),
            true,
        );
    });
});
