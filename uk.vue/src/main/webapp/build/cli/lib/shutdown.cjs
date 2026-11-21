// @ts-check
/// <reference types="node" />
/** Kết thúc hàng loạt process con (SIGINT / SIGTERM) */
/** @type {import('child_process').ChildProcess[]} */
const children = [];

/** @param {import('child_process').ChildProcess} child */
function trackChild(child) {
    children.push(child);
}

function killAllChildren() {
    for (const child of children) {
        if (child.killed || child.exitCode !== null) {
            continue;
        }
        try {
            child.kill('SIGTERM');
        } catch {
            // ignore
        }
    }
}

function registerShutdown() {
    const handler = () => {
        killAllChildren();
        process.exit(0);
    };
    process.on('SIGINT', handler);
    process.on('SIGTERM', handler);
}

module.exports = { trackChild, registerShutdown };
