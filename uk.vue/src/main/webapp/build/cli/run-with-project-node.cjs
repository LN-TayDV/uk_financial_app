// @ts-check
/// <reference types="node" />
/**
 * Wrapper chạy lệnh bằng Node 18+ (Vite, tsc, vue-tsc).
 * Luôn đặt cwd = `common/`.
 */
const { spawnSync } = require('child_process');
const path = require('path');
const { resolveProjectNode, BUNDLED_NODE_VERSION } = require('./resolve-project-node.cjs');

const args = process.argv.slice(2);
if (args.length === 0) {
    console.error('Usage: node build/cli/run-with-project-node.cjs <entry> [...args]');
    process.exit(1);
}

const nodeExe = resolveProjectNode();
if (!nodeExe) {
    console.error('');
    console.error('[uk.fn.common] Cần Node.js 18 trềElên.');
    console.error(`  Hiện tại: v${process.versions.node} (${process.execPath})`);
    console.error('');
    console.error('  Cách xử lý:');
    console.error('    1. Cài Node 20 LTS — https://nodejs.org/');
    console.error('    2. Hoặc chạy: npm run node:install  (đặt Node vào .tools/node/)');
    console.error('');
    process.exit(1);
}

if (nodeExe !== process.execPath) {
    console.log(
        `[uk.fn.common] Node hệ thống v${process.versions.node} → dùng .tools/node/${BUNDLED_NODE_VERSION}`,
    );
}

const [entry, ...rest] = args;
const entryPath = path.isAbsolute(entry) ? entry : path.join(process.cwd(), entry);

const registerPaths = path.join(__dirname, 'register-tsconfig-paths.cjs');
const result = spawnSync(nodeExe, ['-r', registerPaths, entryPath, ...rest], {
    stdio: 'inherit',
    cwd: path.join(__dirname, '../..'),
    env: process.env,
});

process.exit(result.status ?? 1);
