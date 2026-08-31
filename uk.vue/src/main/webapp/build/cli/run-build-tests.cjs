// @ts-check
/// <reference types="node" />
/**
 * Build unit tests — build/test/*.test.cjs
 */
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const { resolveProjectNode } = require('./resolve-project-node.cjs');

const commonRoot = path.join(__dirname, '../..');
const TEST_DIR = path.join(commonRoot, 'build/test');
const nodeExe = resolveProjectNode() || process.execPath;

/** @returns {string[]} */
function collectBuildTests() {
    if (!fs.existsSync(TEST_DIR)) {
        return [];
    }
    return fs
        .readdirSync(TEST_DIR)
        .filter((name) => name.endsWith('.test.cjs'))
        .map((name) => path.join(TEST_DIR, name))
        .sort();
}

function nodeSupportsTestRunner() {
    const r = spawnSync(nodeExe, ['--test', '--help'], { encoding: 'utf8' });
    return r.status === 0;
}

const files = collectBuildTests();
if (!files.length) {
    console.error('[build-test] No *.test.cjs in', TEST_DIR);
    process.exit(1);
}

if (!nodeSupportsTestRunner()) {
    console.error('[build-test] Node --test runner unavailable');
    process.exit(1);
}

console.log(`[build-test] ${files.length} file(s)`);
const r = spawnSync(nodeExe, ['--test', ...files], {
    stdio: 'inherit',
    cwd: commonRoot,
    env: process.env,
});

process.exit(r.status === 0 ? 0 : 1);
