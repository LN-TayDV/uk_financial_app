// @ts-check
/// <reference types="node" />
/**
 * Dừng stack dev — kill theo PID file + port (cross-platform).
 *
 * Bug cũ: rememberStackPids ghi `.dev-stack.pids.json` nhưng stop* chỉ kill port
 * → Node/Vite detached vẫn giữ lock `node_modules`. Fix: taskkill /T theo PID trước.
 */
const fs = require('fs');
const path = require('path');
const { DEV_PROXY_PORT } = require('./paths.cjs');
const { BE_PORT } = require('./dev-run-mode.cjs');
const { allSpringPorts, activeProfile } = require('../../config/webapp-ports.cjs');
const { killPort, killVitePortRange, killProcessTree, waitPortsReleased, sleep } = require('./ports.cjs');

const PID_FILE = path.join(__dirname, '../../.dev-stack.pids.json');

/** @returns {{ fe: string[], spring: string[] }} */
function readPidRegistry() {
    if (!fs.existsSync(PID_FILE)) {
        return { fe: [], spring: [] };
    }
    try {
        const raw = JSON.parse(fs.readFileSync(PID_FILE, 'utf8'));
        if (Array.isArray(raw.pids)) {
            return { fe: raw.pids.map(String), spring: [] };
        }
        return {
            fe: (raw.fe || []).map(String),
            spring: (raw.spring || []).map(String),
        };
    } catch {
        return { fe: [], spring: [] };
    }
}

/** @param {{ fe: string[], spring: string[] }} registry */
function writePidRegistry(registry) {
    try {
        fs.writeFileSync(
            PID_FILE,
            JSON.stringify({ fe: registry.fe, spring: registry.spring, at: Date.now() }, null, 2),
        );
    } catch {
        /* ignore */
    }
}

/**
 * @param {number[]} pids
 * @param {'fe' | 'spring'} [kind]
 */
function rememberStackPids(pids, kind = 'fe') {
    const registry = readPidRegistry();
    const key = kind === 'spring' ? 'spring' : 'fe';
    const merged = [...new Set([...registry[key], ...pids.filter(Boolean).map(String)])];
    registry[key] = merged;
    writePidRegistry(registry);
}

/**
 * @param {('fe' | 'spring')[]} kinds
 * @returns {number} số PID đã gửi kill
 */
function killRememberedPids(kinds) {
    const registry = readPidRegistry();
    let sent = 0;
    for (const kind of kinds) {
        for (const pid of registry[kind] || []) {
            killProcessTree(pid);
            sent += 1;
            console.log(`[kill-stack] tree PID ${pid} (${kind})`);
        }
        registry[kind] = [];
    }
    writePidRegistry(registry);
    return sent;
}

function clearPidFile() {
    try {
        if (fs.existsSync(PID_FILE)) {
            fs.unlinkSync(PID_FILE);
        }
    } catch {
        /* ignore */
    }
}

/** Full reset — Spring + FE orchestrator + port sweep */
async function stopBackgroundDevStack() {
    const pidKilled = killRememberedPids(['fe', 'spring']);
    for (const entry of allSpringPorts(activeProfile())) {
        killPort(entry.springPort, { log: false });
    }
    killPort(BE_PORT, { log: false });
    killPort(DEV_PROXY_PORT, { log: false });
    killVitePortRange();
    const ports = [
        BE_PORT,
        DEV_PROXY_PORT,
        ...allSpringPorts(activeProfile()).map((e) => e.springPort),
    ];
    await waitPortsReleased(ports, 6);
    killVitePortRange();
    await sleep(200);
    clearPidFile();
    return pidKilled;
}

/** Chỉ FE — giữ Spring :8082 (runBe terminal T1) */
async function stopFeDevStack() {
    const pidKilled = killRememberedPids(['fe']);
    killPort(DEV_PROXY_PORT, { log: false });
    killVitePortRange();
    await waitPortsReleased([DEV_PROXY_PORT], 6);
    killVitePortRange();
    await sleep(200);
    return pidKilled;
}

module.exports = {
    stopBackgroundDevStack,
    stopFeDevStack,
    rememberStackPids,
    killRememberedPids,
    clearPidFile,
    PID_FILE,
};
