// @ts-check
/// <reference types="node" />
/** Trạng thái JVM Spring dev — fail-fast khi process thoát sớm */
/** @type {{ dead: boolean, code: number | null, signal: NodeJS.Signals | null }} */
const state = { dead: false, code: null, signal: null };

/**
 * @param {import('child_process').ChildProcess | null} child
 */
function trackSpringDevProcess(child) {
    state.dead = false;
    state.code = null;
    state.signal = null;
    if (!child) {
        return;
    }
    child.on('exit', (code, signal) => {
        state.dead = true;
        state.code = code;
        state.signal = signal;
    });
}

function isSpringDevProcessDead() {
    return state.dead;
}

function resetSpringDevProcessStatus() {
    state.dead = false;
    state.code = null;
    state.signal = null;
}

module.exports = {
    trackSpringDevProcess,
    isSpringDevProcessDead,
    resetSpringDevProcessStatus,
};
