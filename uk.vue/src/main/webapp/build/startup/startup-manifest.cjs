// @ts-check
/**
 * 起動契約 — 単一ソース（build/layers/manifest.cjs と同型）
 *
 * 原則:
 * 1) FE build (sync→ui→runtime→screens) は BE / Vite より必ず先
 *    sync = Phase 0 entity scan — sinh *.generated.ts trước layer ② bundle
 * 2) Vite 所有者は 1 つだけ — npm / Node（run-screen.cjs）が担当
 * 3) FE build は npm（screenBuild* / build-layers）が BE 起動前に実行
 */
const { DEFAULT_SCREEN_MODULE } = require('../screen-discovery/discover-screen-modules.cjs');
const { loadRoutingCatalog } = require('../codegen/load-routing-catalog.cjs');

function loadDefaultDevStackModules() {
    const { modules } = loadRoutingCatalog();
    return modules.map((m) => m.modulePath).sort();
}

const DEFAULT_DEV_STACK_MODULES = loadDefaultDevStackModules();

/**
 * 起動フェーズ — order が実行順の契約
 * @type {Record<string, { order: number, id: string, label: string, labelVi: string, requires?: string[] }>}
 */
const STARTUP_PHASES = {
    PREPARE: {
        order: 0,
        id: 'prepare',
        label: '準備',
        labelVi: 'Chuẩn bị (paths, shutdown hook)',
    },
    FREE_PORTS: {
        order: 1,
        id: 'free-ports',
        label: 'ポート解放',
        labelVi: 'Giải phóng port (proxy, API, Vite)',
        requires: ['PREPARE'],
    },
    FE_BUILD: {
        order: 2,
        id: 'fe-build',
        label: 'FE build',
        labelVi: 'Build FE: sync → ui → runtime → screens',
        requires: ['PREPARE'],
    },
    VITE: {
        order: 3,
        id: 'vite',
        label: 'Vite dev',
        labelVi: 'Khởi động Vite (sau FE build)',
        requires: ['FE_BUILD'],
    },
    SPRING: {
        order: 4,
        id: 'spring',
        label: 'Python BE',
        labelVi: 'Khởi động uk.core runserver (sau FE build)',
        requires: ['FE_BUILD'],
    },
    GATE: {
        order: 5,
        id: 'gate',
        label: '待機',
        labelVi: 'Chờ BE + Vite sẵn sàng',
        requires: ['VITE', 'SPRING'],
    },
    PROXY: {
        order: 6,
        id: 'proxy',
        label: 'Dev proxy',
        labelVi: 'Gateway :8085 (sau GATE)',
        requires: ['GATE'],
    },
};

/**
 * 入口プロファイル — どのフェーズを誰が実行するか
 * @type {Record<string, {
 *   id: string,
 *   label: string,
 *   phases: string[],
 *   feOwner: 'npm' | 'python',
 *   viteOwner: 'npm' | null,
 *   springOwner: 'python' | 'external',
 *   parallelAfterFe?: string[],
 * }>}
 */
const ENTRY_PROFILES = {
    PYTHON_BE: {
        id: 'python-be',
        label: 'uk.core manage.py runserver',
        phases: ['SPRING@python'],
        feOwner: 'npm',
        viteOwner: null,
        springOwner: 'python',
    },
    NPM_DEV: {
        id: 'npm-dev',
        label: 'npm run dev',
        phases: ['PREPARE', 'FREE_PORTS', 'FE_BUILD@npm', 'VITE@npm', 'SPRING@external', 'GATE', 'PROXY@npm'],
        feOwner: 'npm',
        viteOwner: 'npm',
        springOwner: 'external',
        parallelAfterFe: ['VITE', 'SPRING'],
    },
    NPM_STATIC: {
        id: 'npm-static',
        label: 'npm run uk -- dev --static',
        phases: ['FE_BUILD@npm', 'SPRING@external'],
        feOwner: 'npm',
        viteOwner: null,
        springOwner: 'external',
    },
};

/** @param {string} raw */
function parseDevModuleList(raw) {
    const trimmed = (raw || '').trim();
    if (!trimmed || trimmed === '*') {
        return null;
    }
    if (trimmed.toLowerCase() === 'all') {
        return null;
    }
    return trimmed
        .split(',')
        .map((s) => s.trim().replace(/\\/g, '/').replace(/^\/+|\/+$/g, ''))
        .filter(Boolean);
}

module.exports = {
    DEFAULT_SCREEN_MODULE,
    DEFAULT_DEV_STACK_MODULES,
    STARTUP_PHASES,
    ENTRY_PROFILES,
    parseDevModuleList,
};
