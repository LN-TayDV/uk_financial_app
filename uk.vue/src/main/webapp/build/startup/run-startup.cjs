// @ts-check
/// <reference types="node" />
/**
 * 起動オーケストレータ — フェーズ順序をコードで強制
 */
const path = require('path');
const { spawnSync } = require('child_process');
const { STARTUP_PHASES } = require('./startup-manifest.cjs');
const { COMMON_ROOT, SCRIPTS_DIR } = require('../cli/lib/paths.cjs');

/** @type {Set<string>} */
const completedPhases = new Set();

function isQuietStartup() {
    return process.env.UK_QUIET_STARTUP === '1';
}

/**
 * @param {string} phaseId
 * @param {string} [detail]
 */
function beginPhase(phaseId, detail = '') {
    const phase = STARTUP_PHASES[phaseId];
    if (!phase) {
        throw new Error(`Unknown startup phase: ${phaseId}`);
    }
    for (const req of phase.requires || []) {
        if (!completedPhases.has(req)) {
            console.error(
                `[startup] ✗ P${phase.order} ${phase.labelVi} — chưa xong P${STARTUP_PHASES[req].order} ${STARTUP_PHASES[req].labelVi}`,
            );
            process.exit(1);
        }
    }
    if (isQuietStartup()) {
        return;
    }
    const suffix = detail ? ` — ${detail}` : '';
    console.log(`[startup] ▶ P${phase.order} ${phase.labelVi}${suffix}`);
}

/**
 * @param {string} phaseId
 */
function endPhase(phaseId) {
    completedPhases.add(phaseId);
    if (isQuietStartup()) {
        return;
    }
    const phase = STARTUP_PHASES[phaseId];
    console.log(`[startup] ◀ P${phase.order} ${phase.labelVi}`);
}

/** FE 3 層 — blocking (Vite layer orchestrator) */
function runFeLayersBlocking() {
    beginPhase('FE_BUILD', 'build-layers.cjs');
    const result = spawnSync(process.execPath, [path.join(SCRIPTS_DIR, 'build-layers.cjs')], {
        stdio: 'inherit',
        cwd: COMMON_ROOT,
    });
    if ((result.status ?? 1) !== 0) {
        process.exit(result.status ?? 1);
    }
    endPhase('FE_BUILD');
}

function markPrepareDone() {
    if (!completedPhases.has('PREPARE')) {
        beginPhase('PREPARE');
        endPhase('PREPARE');
    }
}

/**
 * @param {() => void} fn
 */
function runFreePortsPhase(fn) {
    markPrepareDone();
    beginPhase('FREE_PORTS');
    fn();
    endPhase('FREE_PORTS');
}

/**
 * Vite / Spring 並行は FE_BUILD 完了後のみ許可
 * @param {string} phaseId
 */
function assertFeBuildDone(phaseId) {
    if (!completedPhases.has('FE_BUILD')) {
        const phase = STARTUP_PHASES[phaseId];
        console.error(
            `[startup] ✗ ${phase?.labelVi || phaseId} — bị chặn: phải hoàn thành FE build (P2) trước`,
        );
        process.exit(1);
    }
}

/**
 * @param {string} phaseId
 * @param {() => void} fn
 */
function runAfterFeBuild(phaseId, fn) {
    assertFeBuildDone(phaseId);
    beginPhase(phaseId);
    fn();
    endPhase(phaseId);
}

/**
 * @param {() => void | Promise<void>} fn
 */
async function runGatePhase(fn) {
    for (const req of STARTUP_PHASES.GATE.requires || []) {
        if (!completedPhases.has(req)) {
            console.error(`[startup] ✗ GATE — thiếu phase ${req}`);
            process.exit(1);
        }
    }
    beginPhase('GATE');
    await fn();
    endPhase('GATE');
}

/**
 * @param {() => void} fn
 */
function runProxyPhase(fn) {
    beginPhase('PROXY');
    fn();
    endPhase('PROXY');
}

function markFeBuildDone(detail = 'skipped') {
    markPrepareDone();
    if (!completedPhases.has('FE_BUILD')) {
        beginPhase('FE_BUILD', detail);
        endPhase('FE_BUILD');
    }
}

function resetStartupStateForTests() {
    completedPhases.clear();
}

/**
 * @param {() => void | Promise<void>} fn
 */
async function runFreePortsPhaseAsync(fn) {
    markPrepareDone();
    beginPhase('FREE_PORTS');
    await fn();
    endPhase('FREE_PORTS');
}

/**
 * @param {string} phaseId
 * @param {() => void | Promise<void>} fn
 */
async function runAfterFeBuildAsync(phaseId, fn) {
    assertFeBuildDone(phaseId);
    beginPhase(phaseId);
    await fn();
    endPhase(phaseId);
}

module.exports = {
    beginPhase,
    endPhase,
    runFeLayersBlocking,
    markPrepareDone,
    markFeBuildDone,
    runFreePortsPhase,
    runFreePortsPhaseAsync,
    assertFeBuildDone,
    runAfterFeBuild,
    runAfterFeBuildAsync,
    runGatePhase,
    runProxyPhase,
    resetStartupStateForTests,
    completedPhases,
};
