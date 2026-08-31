// @ts-check
/// <reference types="node" />
/**
 * Bộ đếm thời gian runFe — start/end từng phase, lưu JSON cho Gradle ↔ Node.
 */
const fs = require('fs');
const path = require('path');
const { COMMON_ROOT } = require('./paths.cjs');

const TIMER_FILE = path.join(COMMON_ROOT, 'build/.uk-dev-timer.json');
const PREFIX = '[uk run]';

/** @param {number} ms */
function formatSec(ms) {
    const sec = Math.max(0, ms / 1000);
    if (sec < 60) {
        return `${sec.toFixed(1)}s`;
    }
    const m = Math.floor(sec / 60);
    const s = Math.round(sec % 60);
    return s > 0 ? `${m}m ${s}s` : `${m}m`;
}

/** @returns {{ sessionStart: number, phases: Record<string, { label?: string, startMs: number, endMs?: number, port?: number }> }} */
function readTimer() {
    try {
        if (fs.existsSync(TIMER_FILE)) {
            return JSON.parse(fs.readFileSync(TIMER_FILE, 'utf8'));
        }
    } catch {
        /* ignore */
    }
    return { sessionStart: Date.now(), phases: {} };
}

/** @param {ReturnType<typeof readTimer>} data */
function writeTimer(data) {
    fs.mkdirSync(path.dirname(TIMER_FILE), { recursive: true });
    fs.writeFileSync(TIMER_FILE, JSON.stringify(data, null, 2));
}

function initSession() {
    const data = { sessionStart: Date.now(), phases: {} };
    writeTimer(data);
    console.log(`${PREFIX} ▶ runFe`);
    return data;
}

/**
 * @param {string} id
 * @param {string} label — e.g. "com" hoặc "FE build"
 * @param {{ port?: number }} [meta]
 */
function startPhase(id, label, meta = {}) {
    const data = readTimer();
    if (!data.sessionStart) {
        data.sessionStart = Date.now();
    }
    data.phases[id] = {
        label,
        startMs: Date.now(),
        ...meta,
    };
    writeTimer(data);
    console.log(`${PREFIX} ▶ start ${label}`);
}

/**
 * @param {string} id
 * @param {string} [successMessage]
 */
function endPhase(id, successMessage = 'thành công') {
    const data = readTimer();
    const phase = data.phases[id];
    const endMs = Date.now();
    const startMs = phase?.startMs ?? data.sessionStart ?? endMs;
    const label = phase?.label ?? id;
    if (phase) {
        phase.endMs = endMs;
        data.phases[id] = phase;
        writeTimer(data);
    }
    const elapsed = formatSec(endMs - startMs);
    console.log(`${PREFIX} ◀ end ${label} (${elapsed}) — ${successMessage}`);
    return endMs - startMs;
}

function sessionElapsedMs() {
    const data = readTimer();
    return Date.now() - (data.sessionStart ?? Date.now());
}

function printSessionReady(demoUrl) {
    const total = formatSec(sessionElapsedMs());
    console.log('');
    console.log(`${PREFIX} Ready in ${total}  →  ${demoUrl}`);
    console.log('');
}

module.exports = {
    TIMER_FILE,
    PREFIX,
    formatSec,
    readTimer,
    writeTimer,
    initSession,
    startPhase,
    endPhase,
    sessionElapsedMs,
    printSessionReady,
};
