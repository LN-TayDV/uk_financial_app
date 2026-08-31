// @ts-check
/// <reference types="node" />
/**
 * Component test — esbuild + @vue/compiler-sfc + happy-dom
 */
const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const esbuild = require('esbuild');
const { parse, compileScript, compileTemplate } = require('@vue/compiler-sfc');

const { resolveProjectNode } = require('./resolve-project-node.cjs');

const commonRoot = path.join(__dirname, '../..');
const UI_SRC = path.join(commonRoot, 'vue-ui/src');
const BUNDLE_DIR = path.join(UI_SRC, 'test-dist/components');
const SETUP_FILE = path.join(UI_SRC, 'test/happy-dom-setup.cjs');
const nodeExe = resolveProjectNode() || process.execPath;

function collectTests() {
    /** @param {string} dir @param {string[]} acc */
    function walk(dir, acc = []) {
        if (!fs.existsSync(dir)) {
            return acc;
        }
        for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
            const full = path.join(dir, ent.name);
            if (ent.isDirectory()) {
                const norm = full.replace(/\\/g, '/');
                if (norm.includes('/vue/tgrid/') && !norm.endsWith('/vue/tgrid/test')) {
                    continue;
                }
                walk(full, acc);
                continue;
            }
            if (ent.name.endsWith('.component.test.ts')) {
                acc.push(full);
            }
        }
        return acc.sort();
    }
    return walk(UI_SRC);
}

function vueSfcPlugin() {
    return {
        name: 'vue-sfc',
        setup(build) {
            build.onResolve({ filter: /\.vue$/ }, (args) => ({
                path: path.isAbsolute(args.path) ? args.path : path.join(args.resolveDir, args.path),
                namespace: 'vue-sfc',
            }));
            build.onLoad({ filter: /\.vue$/, namespace: 'vue-sfc' }, async (args) => {
                const source = fs.readFileSync(args.path, 'utf8');
                const { descriptor, errors } = parse(source, { filename: args.path });
                if (errors.length) {
                    throw new Error(errors.map((e) => e.message).join('\n'));
                }
                const id = Buffer.from(args.path).toString('base64').slice(0, 8);
                const script = compileScript(descriptor, { id, inlineTemplate: false });
                let code = script.content.replace('export default', 'const __sfc__ =');
                if (descriptor.template) {
                    const template = compileTemplate({
                        id,
                        source: descriptor.template.content,
                        filename: args.path,
                        compilerOptions: { bindingMetadata: script.bindings },
                    });
                    if (template.errors.length) {
                        throw new Error(template.errors.map((/** @type {any} */ e) => e.message ?? String(e)).join('\n'));
                    }
                    code += `\n${template.code}\n__sfc__.render = render;\nexport default __sfc__;`;
                } else {
                    code += '\nexport default __sfc__;';
                }
                return { contents: code, loader: 'ts', resolveDir: path.dirname(args.path) };
            });
        },
    };
}

/** @param {string} entry */
async function bundleTest(entry) {
    if (!fs.existsSync(BUNDLE_DIR)) {
        fs.mkdirSync(BUNDLE_DIR, { recursive: true });
    }
    const base = path.basename(entry).replace(/\.component\.test\.ts$/, '');
    const outfile = path.join(BUNDLE_DIR, `${base}.component.test.cjs`);

    await esbuild.build({
        entryPoints: [entry],
        bundle: true,
        platform: 'node',
        format: 'cjs',
        outfile,
        sourcemap: true,
        logLevel: 'silent',
        inject: [SETUP_FILE],
        alias: {
            vue: path.join(commonRoot, 'node_modules/vue/index.js'),
            '@': UI_SRC,
        },
        loader: { '.ts': 'ts' },
        plugins: [vueSfcPlugin()],
    });
    return outfile;
}

async function main() {
    const tests = collectTests();
    if (!tests.length) {
        console.log('[component-test] No *.component.test.ts');
        process.exit(0);
    }

    console.log(`[component-test] bundle + run: ${tests.length} file(s)`);
    let failed = false;
    for (const entry of tests) {
        try {
            const outfile = await bundleTest(entry);
            const r = spawnSync(nodeExe, ['--test', outfile], { stdio: 'inherit', cwd: commonRoot });
            if (r.status !== 0) {
                failed = true;
            }
        } catch (err) {
            console.error('[component-test] bundle failed:', entry, err);
            failed = true;
        }
    }
    process.exit(failed ? 1 : 0);
}

main();
