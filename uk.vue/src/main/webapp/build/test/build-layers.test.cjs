// @ts-check
/**
 * 3 層ビルド — manifest / 判定ロジック
 */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {describe, it} = require('node:test');

const {
    BUILD_LAYER_MANIFEST,
    BUILD_LAYER_ORDER,
    parseLayerId,
} = require('../layers/manifest.cjs');
const {
    evaluateLayerBuildNeed,
    evaluateRuntimeLayerBuildNeed,
} = require('../cli/lib/build-layer-eval.cjs');

const commonRoot = path.join(__dirname, '../..');

describe('build-layers — manifest', () => {
    it('3 層が順序付きで定義されている', () => {
        assert.equal(BUILD_LAYER_ORDER.length, 3);
        assert.deepEqual(BUILD_LAYER_ORDER, ['ui', 'runtime', 'screens']);
        for (const id of BUILD_LAYER_ORDER) {
            const layer = BUILD_LAYER_MANIFEST[id];
            assert.ok(fs.existsSync(layer.script), `missing script for ${id}: ${layer.script}`);
            assert.ok(layer.outputs.length > 0);
        }
    });

    it('parseLayerId — 別名', () => {
        assert.equal(parseLayerId('ui'), 'ui');
        assert.equal(parseLayerId('runtime'), 'runtime');
        assert.equal(parseLayerId('lib'), 'runtime');
        assert.equal(parseLayerId('screens'), 'screens');
        assert.equal(parseLayerId('all'), null);
    });
});

describe('build-layer-eval', () => {
    it('evaluateLayerBuildNeed — dist なしは rebuild', () => {
        assert.equal(
            evaluateLayerBuildNeed({ outputMtimes: [0], sourceMtime: 100 }),
            true,
        );
    });

    it('evaluateLayerBuildNeed — source 古ければ skip', () => {
        assert.equal(
            evaluateLayerBuildNeed({ outputMtimes: [200], sourceMtime: 100 }),
            false,
        );
    });

    it('evaluateRuntimeLayerBuildNeed — UI 変更で rebuild', () => {
        assert.equal(
            evaluateRuntimeLayerBuildNeed({
                bundleMtimes: [100, 100],
                uiSourceMtime: 200,
                runtimeSourceMtime: 50,
            }),
            true,
        );
    });
});
