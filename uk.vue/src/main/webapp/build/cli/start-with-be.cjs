// @ts-check
/// <reference types="node" />
/**
 * Điều phối dev stack đa webapp (fn / com / at).
 * Ý nghĩa với dev: một cổng :8085 cho browser; click menu đổi webapp vẫn đúng Vite + API.
 */
const { spawnHidden } = require('./lib/spawn-hidden.cjs');
const path = require('path');
const { resolveProjectNode } = require('./resolve-project-node.cjs');
const { buildDevRoutesFromRefs, defaultDevPortForWebApp } = require('./lib/dev-routes.cjs');
const { resolveDevStackModuleRefs } = require('./lib/modules.cjs');
const {
    COMMON_ROOT,
    DEV_PROXY_PORT,
    SCRIPTS_DIR,
} = require('./lib/paths.cjs');
const { ensurePortsFree, sleep, waitForPort, waitForSpringOnPort, killPort, isPortListening, waitPortsReleased } = require('./lib/ports.cjs');
const { isFeOnlyMode } = require('./lib/dev-run-mode.cjs');
const { registerShutdown, trackChild } = require('./lib/shutdown.cjs');
const { spawnViteDevForWebApp } = require('./lib/vite-run.cjs');
const { resolveDevChildSpawnOptions } = require('./lib/fe-stack-stdio.cjs');
const { resolveSpringJvmTargets } = require('./lib/spring-dev-modules.cjs');
const {
    markPrepareDone,
    runFreePortsPhaseAsync,
    runFeLayersBlocking,
    runAfterFeBuildAsync,
    runGatePhase,
    runProxyPhase,
    markFeBuildDone,
} = require('../startup/run-startup.cjs');

registerShutdown();
markPrepareDone();

const cliArgs = process.argv.slice(2);

const moduleRefs = resolveDevStackModuleRefs(COMMON_ROOT, cliArgs);
const routes = buildDevRoutesFromRefs(moduleRefs);

if (routes.length === 0) {
    console.error('[uk.vue] Không có module. Chạy: npm run uk -- list --app all');
    process.exit(1);
}

/**
 * [Port] Chuẩn bị cổng trước khi bind — runFe tin tưởng killFePorts đã chạy, chỉ chờ giải phóng.
 */
async function prepareFePorts(routeList) {
    if (process.env.UK_SKIP_KILL_PORTS === '1') {
        const portList = [DEV_PROXY_PORT, ...routeList.map((r) => r.vitePort)];
        await waitPortsReleased(portList, 6);
        return 0;
    }
    if (isFeOnlyMode()) {
        const { ensureFePortsFree } = require('./lib/ports.cjs');
        return ensureFePortsFree(routeList);
    }
    return ensurePortsFree(routeList);
}

/**
 * [Vite] Mỗi webapp một Vite — HMR độc lập, proxy route theo URL.
 * Retry có giới hạn: crash lặp thường do port chưa kịp nhả sau kill.
 */
async function startViteForWebApp(webAppId, attempt = 0) {
    const vitePort = defaultDevPortForWebApp(webAppId);
    if (await isPortListening(vitePort)) {
        killPort(vitePort, { log: false });
        await waitPortsReleased([vitePort], 5);
    }
    const child = spawnViteDevForWebApp(webAppId);
    trackChild(child);
    child.on('exit', (code) => {
        if (code !== 0 && code !== null) {
            if (attempt >= 3) {
                console.error(`[startup] Vite stopped (${webAppId}) — giving up`);
                process.exit(1);
            }
            setTimeout(() => {
                startViteForWebApp(webAppId, attempt + 1).catch((err) => {
                    console.error('[startup]', err instanceof Error ? err.message : err);
                    process.exit(1);
                });
            }, 1500);
        }
    });
    return child;
}

(async () => {
    try {
        // [1] FREE_PORTS — đảm bảo không còn process cũ chiếm cổng dev.
        await runFreePortsPhaseAsync(async () => {
            await prepareFePorts(routes);
        });

        // [2] FE_BUILD — skip when UK_SKIP_FE_BUILD=1; npm start vẫn build tại đây.
        if (process.env.UK_SKIP_FE_BUILD === '1') {
            markFeBuildDone('đã build ở foreground (run/start-demo)');
        } else {
            runFeLayersBlocking();
        }

        // [3] VITE — bật HMR từng webapp; entry HTML đồng bộ trước để import đúng bundle dev.
        await runAfterFeBuildAsync('VITE', async () => {
            const { syncDevEntryHtmlForModules } = require('./lib/sync-dev-entry-html.cjs');
            const { assertGeneratedHtmlHasVueImportMap } = require('./lib/assert-generated-importmap.cjs');
            syncDevEntryHtmlForModules(moduleRefs);
            assertGeneratedHtmlHasVueImportMap({ fail: true });
            const webAppIds = [...new Set(moduleRefs.map((ref) => ref.webAppId))];
            for (const webAppId of webAppIds) {
                await startViteForWebApp(webAppId);
            }
        });

        // [4] BE — FE-only mode expects T1 uk.core runserver on :8082.
        await runAfterFeBuildAsync('SPRING', async () => {
            if (isFeOnlyMode()) {
                if (process.env.UK_QUIET_STARTUP !== '1') {
                    console.log('[startup] BE bỏ qua — chạy: run-be.cjs / uk.core python manage.py runserver 8082');
                }
                return;
            }
            const { startSpringsDev } = require('./start-springs-dev.cjs');
            await startSpringsDev();
        });

        // [5] GATE — chờ đủ điều kiện: API (Spring) + asset dev (Vite) trước khi mở gateway.
        await runGatePhase(async () => {
            const springTargets = resolveSpringJvmTargets();
            const vitePorts = [...new Set(routes.map((route) => route.vitePort))];
            if (process.env.UK_QUIET_STARTUP !== '1') {
                const springLabel = springTargets.length === 1
                    ? `uk.core :${springTargets[0].port}`
                    : springTargets.map((s) => `:${s.port}`).join(', ');
                console.log(`[startup] chờ Spring ${springLabel} + Vite…`);
            }
            await Promise.all([
                ...springTargets.map((s) => waitForSpringOnPort(s.port, 120_000)),
                ...vitePorts.map((port) => waitForPort(port, 120_000)),
            ]);
            await sleep(500);
        });

        // [6] PROXY — cổng duy nhất dev mở browser (:8085); route FE/BE theo path và cookie.
        runProxyPhase(() => {
            const nodeExe = resolveProjectNode();
            if (!nodeExe) {
                console.error('[uk.vue] Cần Node 18+');
                process.exit(1);
            }

            const proxy = spawnHidden(nodeExe, [path.join(SCRIPTS_DIR, 'dev-proxy.cjs')], {
                ...resolveDevChildSpawnOptions('proxy'),
                cwd: COMMON_ROOT,
                env: {
                    ...process.env,
                    UK_PROFILE: 'dev',
                    DEV_PROXY_PORT: String(DEV_PROXY_PORT),
                    SCREEN_DEV_ROUTES: JSON.stringify(routes),
                },
            });
            trackChild(proxy);
        });
    } catch (err) {
        console.error('[uk.vue]', err instanceof Error ? err.message : err);
        process.exit(1);
    }
})();
