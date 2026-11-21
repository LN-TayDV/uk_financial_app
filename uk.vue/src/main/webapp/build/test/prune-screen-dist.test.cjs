// @ts-check
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { describe, it } = require('node:test');

const {
    parseAssetScreenId,
    pruneModuleDist,
    pruneOrphanModuleDirs,
    pruneGeneratedHtmlDir,
} = require('../cli/lib/prune-screen-dist.cjs');

describe('prune-screen-dist', () => {
    it('parseAssetScreenId — a.js và hash Vite', () => {
        assert.equal(parseAssetScreenId('a.js'), 'a');
        assert.equal(parseAssetScreenId('a-6b1752d1.js'), 'a');
        assert.equal(parseAssetScreenId('b.css'), 'b');
    });

    it('pruneModuleDist — xóa màn cũ + hash thừa', () => {
        const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'uk-prune-'));
        const distModule = path.join(tmp, 'demo', '001');
        const assets = path.join(distModule, 'assets');
        fs.mkdirSync(assets, { recursive: true });
        fs.writeFileSync(path.join(assets, 'a.js'), 'ok', 'utf8');
        fs.writeFileSync(path.join(assets, 'a-6b1752d1.js'), 'old', 'utf8');
        fs.writeFileSync(path.join(assets, 'b.js'), 'stale', 'utf8');
        fs.mkdirSync(path.join(distModule, 'a'), { recursive: true });
        fs.writeFileSync(path.join(distModule, 'a', 'index.html'), '<html/>', 'utf8');
        fs.mkdirSync(path.join(distModule, 'b'), { recursive: true });
        fs.writeFileSync(path.join(distModule, 'b', 'index.html'), '<html/>', 'utf8');

        const pruned = pruneModuleDist(distModule, ['a'], ['a']);

        assert.ok(pruned.assets.includes('b.js'));
        assert.ok(pruned.assets.includes('a-6b1752d1.js'));
        assert.ok(!fs.existsSync(path.join(assets, 'b.js')));
        assert.ok(!fs.existsSync(path.join(assets, 'a-6b1752d1.js')));
        assert.ok(fs.existsSync(path.join(assets, 'a.js')));
        assert.ok(pruned.htmlDirs.includes('b'));
        assert.ok(!fs.existsSync(path.join(distModule, 'b')));
        assert.ok(fs.existsSync(path.join(distModule, 'a', 'index.html')));

        fs.rmSync(tmp, { recursive: true, force: true });
    });

    it('pruneModuleDist — giữ hash Vite khi chưa có canonical (esbuild fast path ngược lại)', () => {
        const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'uk-prune-vite-'));
        const distModule = path.join(tmp, 'demo', '001');
        const assets = path.join(distModule, 'assets');
        fs.mkdirSync(assets, { recursive: true });
        fs.writeFileSync(path.join(assets, 'a-6b1752d1.js'), 'vite', 'utf8');
        fs.writeFileSync(path.join(assets, 'index-99e376e6.css'), 'css', 'utf8');
        fs.mkdirSync(path.join(distModule, 'a'), { recursive: true });
        fs.writeFileSync(path.join(distModule, 'a', 'index.html'), '<html/>', 'utf8');

        const pruned = pruneModuleDist(distModule, ['a'], ['a']);

        assert.deepEqual(pruned.assets, []);
        assert.ok(fs.existsSync(path.join(assets, 'a-6b1752d1.js')));

        fs.rmSync(tmp, { recursive: true, force: true });
    });

    it('pruneOrphanModuleDirs — xóa module dist không còn trong source', () => {
        const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'uk-prune-mod-'));
        const distRoot = path.join(tmp, 'dist');
        const orphan = path.join(distRoot, 'old', '999');
        fs.mkdirSync(path.join(orphan, 'assets'), { recursive: true });
        fs.writeFileSync(path.join(orphan, 'assets', 'x.js'), 'x', 'utf8');

        const removed = pruneOrphanModuleDirs(tmp, distRoot);
        assert.deepEqual(removed, ['old/999']);
        assert.ok(!fs.existsSync(orphan));

        fs.rmSync(tmp, { recursive: true, force: true });
    });

    it('pruneGeneratedHtmlDir — xóa entry dev đổi tên', () => {
        const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'uk-prune-gen-'));
        fs.mkdirSync(path.join(tmp, 'a'), { recursive: true });
        fs.mkdirSync(path.join(tmp, 'old-id'), { recursive: true });
        fs.writeFileSync(path.join(tmp, 'a', 'index.html'), '<html/>', 'utf8');
        fs.writeFileSync(path.join(tmp, 'old-id', 'index.html'), '<html/>', 'utf8');

        const removed = pruneGeneratedHtmlDir(tmp, ['a']);
        assert.deepEqual(removed, ['old-id']);
        assert.ok(!fs.existsSync(path.join(tmp, 'old-id')));

        fs.rmSync(tmp, { recursive: true, force: true });
    });
});
