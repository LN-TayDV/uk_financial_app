// @ts-check
/// <reference types="node" />
/**
 * Hiển thị OS/ARCH máy dev — để kiểm tra khi migrate (vd Mac M2 darwin-arm64)
 */
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const {
    BUNDLED_NODE_VERSION,
    bundledNodeExe,
    nodeDistSlug,
    resolveNodeCommand,
} = require('./lib/bundled-node.cjs');

const ROOT = path.join(__dirname, '../..');

function tryEsbuildPlatform() {
    const slug = nodeDistSlug().replace('-', '-');
    const map = {
        'darwin-arm64': '@esbuild/darwin-arm64',
        'darwin-x64': '@esbuild/darwin-x64',
        'linux-arm64': '@esbuild/linux-arm64',
        'linux-x64': '@esbuild/linux-x64',
        'win32-x64': '@esbuild/win32-x64',
        'win32-arm64': '@esbuild/win32-arm64',
    };
    const key = `${process.platform}-${process.arch}`;
    const pkg = map[key];
    if (!pkg) {
        return { ok: false, detail: `unknown platform ${key}` };
    }
    const pkgPath = path.join(ROOT, 'node_modules', pkg);
    return {
        ok: fs.existsSync(pkgPath),
        detail: pkg,
        path: pkgPath,
    };
}

function nodeVersion(cmd) {
    const r = spawnSync(cmd, ['-v'], { encoding: 'utf8' });
    return r.status === 0 ? (r.stdout || '').trim() : '(not found)';
}

console.log('[uk.fn] Platform check');
console.log(`  OS        : ${process.platform}`);
console.log(`  ARCH      : ${process.arch}`);
console.log(`  Node slug : ${nodeDistSlug()}  (bundled installer target)`);

const bundled = bundledNodeExe(ROOT);
const resolved = resolveNodeCommand(ROOT);
console.log(`  Bundled   : ${bundled ?? '(not installed — npm run node:install)'}`);
console.log(`  Resolved  : ${resolved} → ${nodeVersion(resolved)}`);

const esbuild = tryEsbuildPlatform();
console.log(
    `  esbuild   : ${esbuild.ok ? 'OK' : 'MISSING'} (${esbuild.detail})`,
);
if (!esbuild.ok && esbuild.path) {
    console.log(`             → run: npm install`);
}

if (process.platform === 'darwin' && process.arch === 'arm64') {
    console.log('');
    console.log('[uk.fn] Mac Apple Silicon (M1/M2/M3) — native arm64 build path OK');
}

if (process.platform === 'darwin' && process.arch === 'x64') {
    console.log('');
    console.warn('[uk.fn] Terminal đang chạy Rosetta (x64). Khuyến nghị: Terminal native arm64');
    console.warn('         để npm cài @esbuild/darwin-arm64 thay vì darwin-x64.');
}

console.log('  BE host   : uk.core python (manage.py runserver)');
console.log('  FE hub    : npm run / npm run dev');
