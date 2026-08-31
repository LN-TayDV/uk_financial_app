// @ts-check
/**
 * Bundle từng *.test.ts → một file .cjs (không mirror toàn bộ src qua tsc).
 */
const fs = require('fs');
const path = require('path');

/** @param {string} commonRoot */
function loadEsbuild(commonRoot) {
    return require(path.join(commonRoot, 'node_modules/esbuild'));
}

/**
 * @param {object} opts
 * @param {string} opts.commonRoot
 * @param {string} opts.uiSrc
 * @param {string[]} opts.entries — đường dẫn tuyệt đối tới *.test.ts
 * @param {string} opts.outDir — thư mục gốc output (giữ path tương đối từ uiSrc)
 */
async function bundleTestFiles({ commonRoot, uiSrc, entries, outDir }) {
    const esbuild = loadEsbuild(commonRoot);
    const vueIndex = path.join(commonRoot, 'node_modules/vue/index.js');
    const outputs = [];

    for (const entry of entries) {
        const rel = path
            .relative(uiSrc, entry)
            .replace(/\\/g, '/')
            .replace(/\.test\.ts$/, '.test.cjs');
        const outfile = path.join(outDir, rel);
        fs.mkdirSync(path.dirname(outfile), { recursive: true });
        await esbuild.build({
            entryPoints: [entry],
            bundle: true,
            platform: 'node',
            format: 'cjs',
            outfile,
            sourcemap: true,
            logLevel: 'silent',
            alias: {
                vue: vueIndex,
                '@': uiSrc,
            },
            loader: { '.ts': 'ts' },
        });
        outputs.push(outfile);
    }
    return outputs;
}

module.exports = { bundleTestFiles };
