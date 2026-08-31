// @ts-check
/**
 * Gate: mọi named import product từ `@common/screen` | `nts.uk.vue.web`
 * phải có trên public surface (screen-runtime/index.ts + export * vue-ui)
 * và (nếu có) trong common.bundle.js export {…} tail.
 *
 * Usage:
 *   node build/cli/lib/assert-common-screen-exports.cjs
 *   node build/cli/lib/assert-common-screen-exports.cjs --bundle-only
 *   node build/cli/lib/assert-common-screen-exports.cjs --no-bundle
 */
const fs = require('fs');
const path = require('path');
const { COMMON_ROOT, MONOREPO_ROOT } = require('./paths.cjs');
const { REQUIRED_COMMON_BUNDLE_EXPORTS, assertCommonBundleNamedExports } = require('./prune-runtime-dist.cjs');

const VIEW_ROOT = path.join(MONOREPO_ROOT, 'uk.fn');
const BARREL_PATH = path.join(COMMON_ROOT, 'screen-runtime/index.ts');
const VUE_UI_INDEX = path.join(COMMON_ROOT, 'vue-ui/src/index.ts');
const BUNDLE_JS = path.join(COMMON_ROOT, 'screen-runtime/dist-runtime/common.bundle.js');

const SPECIFIERS = new Set(['@common/screen', 'nts.uk.vue.web']);
/**
 * @param {string} dir
 * @param {string[]} out
 */
function walkViewFiles(dir, out = []) {
    if (!fs.existsSync(dir)) return out;
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
        const p = path.join(dir, ent.name);
        if (ent.isDirectory()) {
            if (ent.name === 'node_modules' || ent.name === 'dist' || ent.name === 'test-dist') continue;
            walkViewFiles(p, out);
        } else if (/\.(vue|ts)$/.test(ent.name) && !ent.name.endsWith('.d.ts')) {
            if (p.replace(/\\/g, '/').includes('/view/')) out.push(p);
        }
    }
    return out;
}

/**
 * @param {string} text
 * @returns {Map<string, number>}
 */
function collectNamedImports(text) {
    /** @type {Map<string, number>} */
    const counts = new Map();
    const importRe =
        /import\s*(type\s+)?\{([^}]+)\}\s*from\s*['"](@common\/screen|nts\.uk\.vue\.web)['"]/g;
    let m;
    while ((m = importRe.exec(text))) {
        const wholeType = Boolean(m[1]);
        for (const raw of m[2].split(',')) {
            let part = raw.trim();
            if (!part) continue;
            const isType = wholeType || /^type\s+/.test(part);
            part = part.replace(/^type\s+/, '').trim();
            const asMatch = part.match(/^(\w+)(?:\s+as\s+(\w+))?$/);
            if (!asMatch) continue;
            if (isType) continue;
            const name = asMatch[1];
            counts.set(name, (counts.get(name) || 0) + 1);
        }
    }
    return counts;
}

/**
 * @param {string} file
 * @param {Set<string>} seen
 * @param {number} depth
 * @returns {Set<string>}
 */
function collectExportNames(file, seen = new Set(), depth = 0) {
    /** @type {Set<string>} */
    const names = new Set();
    if (seen.has(file) || depth > 8 || !fs.existsSync(file)) return names;
    seen.add(file);
    const src = fs.readFileSync(file, 'utf8');

    const blockFrom = /export\s+(type\s+)?\{([^}]+)\}\s*from\s*['"][^'"]+['"]/g;
    let m;
    while ((m = blockFrom.exec(src))) {
        const blockIsType = Boolean(m[1]);
        for (const raw of m[2].split(',')) {
            const part = raw.trim();
            if (!part) continue;
            if (blockIsType || /^type\s+/.test(part)) continue;
            const asMatch = part.replace(/^type\s+/, '').match(/^(\w+)(?:\s+as\s+(\w+))?$/);
            if (asMatch) names.add(asMatch[2] || asMatch[1]);
        }
    }

    const blockLocal = /export\s+(type\s+)?\{([^}]+)\}\s*;/g;
    while ((m = blockLocal.exec(src))) {
        if (m[1]) continue;
        for (const raw of m[2].split(',')) {
            const part = raw.trim();
            if (!part || /^type\s+/.test(part)) continue;
            const asMatch = part.match(/^(\w+)(?:\s+as\s+(\w+))?$/);
            if (asMatch) names.add(asMatch[2] || asMatch[1]);
        }
    }

    const fn = /export\s+(?:async\s+)?function\s+(\w+)/g;
    while ((m = fn.exec(src))) names.add(m[1]);
    const c = /export\s+const\s+(\w+)/g;
    while ((m = c.exec(src))) names.add(m[1]);
    const cls = /export\s+class\s+(\w+)/g;
    while ((m = cls.exec(src))) names.add(m[1]);
    // export * as errors from '…'
    const ns = /export\s+\*\s+as\s+(\w+)\s+from\s*['"][^'"]+['"]/g;
    while ((m = ns.exec(src))) names.add(m[1]);
    // export { default as Foo } from '…' already handled by blockFrom

    const star = /export\s+\*\s+from\s*['"]([^'"]+)['"]/g;
    while ((m = star.exec(src))) {
        const spec = m[1];
        /** @type {string | null} */
        let next = null;
        if (spec === 'nts.uk.vue.web') {
            next = VUE_UI_INDEX;
        } else if (spec.startsWith('@/')) {
            next = path.join(COMMON_ROOT, 'vue-ui/src', spec.slice(2));
        } else if (spec.startsWith('.')) {
            next = path.resolve(path.dirname(file), spec);
        }
        if (!next) continue;
        const candidates = [];
        if (next.endsWith('.ts') || next.endsWith('.vue')) {
            candidates.push(next);
        } else {
            candidates.push(next + '.ts', path.join(next, 'index.ts'), next);
        }
        for (const cand of candidates) {
            if (fs.existsSync(cand) && fs.statSync(cand).isFile()) {
                for (const n of collectExportNames(cand, seen, depth + 1)) names.add(n);
                break;
            }
        }
    }
    return names;
}

/**
 * Aggregate product import counts (file occurrences).
 * @returns {{ symbolCounts: Map<string, number>, fileCount: number }}
 */
function scanProductImports() {
    const files = walkViewFiles(VIEW_ROOT);
    /** @type {Map<string, number>} */
    const symbolCounts = new Map();
    for (const f of files) {
        const text = fs.readFileSync(f, 'utf8');
        const local = collectNamedImports(text);
        for (const [name, n] of local) {
            // count files (not import sites): +1 if present
            symbolCounts.set(name, (symbolCounts.get(name) || 0) + 1);
        }
    }
    return { symbolCounts, fileCount: files.length };
}

/**
 * @param {{ skipBundle?: boolean, bundleOnly?: boolean, quiet?: boolean }} [opts]
 */
function assertCommonScreenExports(opts = {}) {
    const skipBundle = opts.skipBundle === true;
    const bundleOnly = opts.bundleOnly === true;

    if (!bundleOnly) {
        const { symbolCounts, fileCount } = scanProductImports();
        const exported = collectExportNames(BARREL_PATH);
        const missing = [...symbolCounts.keys()].filter((s) => !exported.has(s)).sort();

        if (!opts.quiet) {
            console.log(`[assert-common-exports] scanned ${fileCount} view files, ${symbolCounts.size} symbols`);
            console.log(`[assert-common-exports] barrel+vue surface: ${exported.size} names`);
        }

        if (missing.length) {
            const detail = missing
                .map((s) => `  - ${s} (used_by=${symbolCounts.get(s)})`)
                .join('\n');
            throw new Error(
                `[assert-common-exports] product imports missing from screen-runtime public surface:\n${detail}\n` +
                    `Fix: export from screen-runtime/index.ts (or vue-ui) then rebuild layer runtime --force`,
            );
        }

        // Hard list — always required even if scan misses a transient import
        const hardMissing = REQUIRED_COMMON_BUNDLE_EXPORTS.filter((s) => !exported.has(s));
        if (hardMissing.length) {
            throw new Error(
                `[assert-common-exports] REQUIRED_COMMON_BUNDLE_EXPORTS not on barrel: ${hardMissing.join(', ')}`,
            );
        }

        if (!opts.quiet) {
            console.log('[assert-common-exports] barrel surface OK');
        }
    }

    if (!skipBundle) {
        if (!fs.existsSync(BUNDLE_JS)) {
            if (bundleOnly) {
                throw new Error(`[assert-common-exports] missing bundle ${BUNDLE_JS}`);
            }
            if (!opts.quiet) {
                console.log(`[assert-common-exports] skip bundle check (missing ${path.relative(COMMON_ROOT, BUNDLE_JS)})`);
            }
        } else {
            assertCommonBundleNamedExports(BUNDLE_JS, REQUIRED_COMMON_BUNDLE_EXPORTS);
            if (!opts.quiet) {
                console.log('[assert-common-exports] common.bundle named exports OK');
            }
        }
    }

    return true;
}

module.exports = {
    assertCommonScreenExports,
    scanProductImports,
    collectExportNames,
    SPECIFIERS,
    BARREL_PATH,
    BUNDLE_JS,
    REQUIRED_COMMON_BUNDLE_EXPORTS,
};

if (require.main === module) {
    const args = process.argv.slice(2);
    try {
        assertCommonScreenExports({
            skipBundle: args.includes('--no-bundle'),
            bundleOnly: args.includes('--bundle-only'),
        });
        process.exit(0);
    } catch (err) {
        console.error(err instanceof Error ? err.message : err);
        process.exit(1);
    }
}
