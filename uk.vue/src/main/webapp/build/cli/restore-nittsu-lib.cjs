// @ts-check
/// <reference types="node" />
/**
 * KhÃ´i phá»¥c L0 nittsu (base.css, numbered icons, â€¦) tá»« base.web khi public/lib rá»—ng (0 byte).
 *
 * Nguá»“n (theo thá»© tá»±):
 *   1. UK_NITTSU_LIB_SOURCE â€” thÆ° má»¥c nittsu hoáº·c lib chá»©a nittsu/
 *   2. build/vendor/nittsu-lib.source â€” má»™t dÃ²ng path (gitignore tÃ¹y chá»n)
 *   3. Auto-detect base.web cáº¡nh monorepo (test-uk/UniversalK/â€¦)
 */
const fs = require('fs');
const path = require('path');
const { COMMON_ROOT, MONOREPO_ROOT } = require('./lib/paths.cjs');
const { detail } = require('./lib/build-log.cjs');

const PUBLIC_LIB = path.join(COMMON_ROOT, 'vue-ui/public/lib');
const PUBLIC_NITTSU = path.join(PUBLIC_LIB, 'nittsu');
const DIST_RUNTIME_LIB = path.join(COMMON_ROOT, 'runtime/dist-runtime/lib');
const CONFIG_FILE = path.join(COMMON_ROOT, 'build/vendor/nittsu-lib.source');

const SAMPLE_REL = path.join('ui', 'style', 'stylesheets', 'base.css');
const SAMPLE_ICON_REL = path.join('ui', 'style', 'stylesheets', 'images', 'icons', 'numbered', '1.svg');
/** Type stubs / generic â€” thÆ°á»ng 0 byte sau migration, cáº§n cho tsc ui-test */
const LIB_STUB_FILES = ['generic/jquery/jquery.d.ts'];

/** @param {string} filePath */
function fileSize(filePath) {
    try {
        return fs.statSync(filePath).size;
    } catch {
        return -1;
    }
}

/** @param {string} nittsuRoot */
function isValidNittsuSource(nittsuRoot) {
    const base = path.join(nittsuRoot, SAMPLE_REL);
    const icon = path.join(nittsuRoot, SAMPLE_ICON_REL);
    return fileSize(base) > 1000 && fileSize(icon) > 0;
}

/**
 * @param {string} raw
 * @returns {string | null}
 */
function normalizeNittsuRoot(raw) {
    if (!raw || !raw.trim()) {
        return null;
    }
    const resolved = path.resolve(raw.trim());
    if (!fs.existsSync(resolved)) {
        return null;
    }
    if (isValidNittsuSource(resolved)) {
        return resolved;
    }
    const nested = path.join(resolved, 'nittsu');
    if (isValidNittsuSource(nested)) {
        return nested;
    }
    return null;
}

/** @returns {string | null} */
function resolveNittsuLibSource() {
    const fromEnv = normalizeNittsuRoot(process.env.UK_NITTSU_LIB_SOURCE ?? '');
    if (fromEnv) {
        return fromEnv;
    }

    if (fs.existsSync(CONFIG_FILE)) {
        const line = fs.readFileSync(CONFIG_FILE, 'utf8').trim().split(/\r?\n/)[0]?.trim();
        const fromConfig = normalizeNittsuRoot(line ?? '');
        if (fromConfig) {
            return fromConfig;
        }
    }

    /** @type {string[]} */
    const candidates = [
        path.join(
            MONOREPO_ROOT,
            '../../test-uk/UniversalK/nts.uk/uk.base/base.web/nts.uk.com.js.web/src/main/webapp/lib/nittsu',
        ),
        path.join(
            MONOREPO_ROOT,
            '../../test-uk/UniversalK/nts.uk/uk.base/base.web/nts.uk.fn.js.web/src/main/webapp/lib/nittsu',
        ),
        path.join(MONOREPO_ROOT, '../test-uk/UniversalK/nts.uk/uk.base/base.web/nts.uk.com.js.web/src/main/webapp/lib/nittsu'),
        path.join(MONOREPO_ROOT, 'uk.base/base.web/nts.uk.com.js.web/src/main/webapp/lib/nittsu'),
    ];

    for (const candidate of candidates) {
        const root = normalizeNittsuRoot(candidate);
        if (root) {
            return root;
        }
    }
    return null;
}

/**
 * @param {string} fromDir
 * @param {string} toDir
 */
function copyTreeIfNeeded(fromDir, toDir) {
    let copied = 0;
    let skipped = 0;
    for (const entry of fs.readdirSync(fromDir, { withFileTypes: true })) {
        const src = path.join(fromDir, entry.name);
        const dest = path.join(toDir, entry.name);
        if (entry.isDirectory()) {
            fs.mkdirSync(dest, { recursive: true });
            const sub = copyTreeIfNeeded(src, dest);
            copied += sub.copied;
            skipped += sub.skipped;
            continue;
        }
        if (!entry.isFile()) {
            continue;
        }
        const srcSize = fileSize(src);
        if (srcSize <= 0) {
            skipped += 1;
            continue;
        }
        const destSize = fileSize(dest);
        if (destSize > 0 && destSize >= srcSize) {
            skipped += 1;
            continue;
        }
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        fs.copyFileSync(src, dest);
        copied += 1;
    }
    return { copied, skipped };
}

/** @param {string} publicFile */
function mirrorToDistRuntime(publicFile) {
    const rel = path.relative(PUBLIC_LIB, publicFile);
    if (rel.startsWith('..')) {
        return;
    }
    const distTarget = path.join(DIST_RUNTIME_LIB, rel);
    fs.mkdirSync(path.dirname(distTarget), { recursive: true });
    fs.copyFileSync(publicFile, distTarget);
}

/** @param {string} libRoot â€” base.web .../webapp/lib */
function restoreLibStubFiles(libRoot) {
    let copied = 0;
    for (const rel of LIB_STUB_FILES) {
        const src = path.join(libRoot, rel);
        const dest = path.join(PUBLIC_LIB, rel);
        const srcSize = fileSize(src);
        if (srcSize <= 0) {
            continue;
        }
        const destSize = fileSize(dest);
        if (destSize > 0 && destSize >= srcSize) {
            continue;
        }
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        fs.copyFileSync(src, dest);
        mirrorToDistRuntime(dest);
        copied += 1;
        detail(`restore-nittsu stub ${rel.replace(/\\/g, '/')}`);
    }
    return copied;
}

/**
 * @returns {{ restored: number, source: string | null, skipped: boolean }}
 */
function restoreNittsuLib() {
    const sampleDest = path.join(PUBLIC_NITTSU, SAMPLE_REL);
    const sampleIconDest = path.join(PUBLIC_NITTSU, SAMPLE_ICON_REL);
    const alreadyOk = fileSize(sampleDest) > 1000 && fileSize(sampleIconDest) > 0;

    const sourceRoot = resolveNittsuLibSource();
    if (!sourceRoot) {
        if (!alreadyOk) {
            detail(
                'restore-nittsu skip â€” set UK_NITTSU_LIB_SOURCE to base.web .../lib/nittsu (numbered icons are 0-byte stubs)',
            );
        }
        return { restored: 0, source: null, skipped: alreadyOk };
    }

    let copied = restoreLibStubFiles(path.dirname(sourceRoot));

    if (alreadyOk && process.env.FORCE_RESTORE_NITTSU_LIB !== '1') {
        return { restored: copied, source: sourceRoot, skipped: true };
    }

    fs.mkdirSync(PUBLIC_NITTSU, { recursive: true });
    const tree = copyTreeIfNeeded(sourceRoot, PUBLIC_NITTSU);
    copied += tree.copied;
    detail(`restore-nittsu from ${sourceRoot.replace(/\\/g, '/')} (${tree.copied} files, ${tree.skipped} unchanged)`);

    if (copied > 0 && fs.existsSync(DIST_RUNTIME_LIB)) {
        copyTreeIfNeeded(PUBLIC_NITTSU, path.join(DIST_RUNTIME_LIB, 'nittsu'));
    }

    return { restored: copied, source: sourceRoot, skipped: false };
}

if (require.main === module) {
    const result = restoreNittsuLib();
    const base = path.join(PUBLIC_NITTSU, SAMPLE_REL);
    const icon = path.join(PUBLIC_NITTSU, SAMPLE_ICON_REL);
    if (fileSize(base) <= 1000 || fileSize(icon) <= 0) {
        console.error('[restore-nittsu-lib] FAILED â€” nittsu assets still empty');
        console.error('  Set UK_NITTSU_LIB_SOURCE=.../base.web/.../webapp/lib/nittsu');
        process.exit(1);
    }
    console.log(
        `[restore-nittsu-lib] OK restored=${result.restored}${result.source ? ` source=${result.source}` : ' (already present)'}`,
    );
}

module.exports = { restoreNittsuLib, resolveNittsuLibSource, PUBLIC_NITTSU };

