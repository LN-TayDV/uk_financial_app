// @ts-check
/// <reference types="node" />
/**
 * [T2] Điểm vào FE stack (npm run / run-screen) — terminal báo FE sẵn sàng;
 * Vite + proxy chạy nền, không cần giữ terminal mở suốt phiên.
 */
const path = require('path');
const { spawnSync } = require('child_process');
const { COMMON_ROOT, TOOLS_DIR } = require('./lib/paths.cjs');
const { waitForDevStackReady, openBrowser } = require('./wait-dev-stack.cjs');
const { printDevReadySummary } = require('./lib/dev-ready-log.cjs');
const { hasFlag } = require('./lib/uk-cli-args.cjs');
const { startDevStackChild } = require('./lib/start-dev-stack-child.cjs');
const { startPhase, endPhase, initSession } = require('./lib/dev-timer.cjs');
const { isPortListening, sleep } = require('./lib/ports.cjs');

/**
 * [Kiểm tra hậu] Sau khi báo "ready", xác nhận stack nền thật sự còn sống —
 * tránh báo ready trong khi Vite/proxy vừa crash (dev sẽ mở browser và thấy trắng).
 */
async function assertFeStackRunning(child, gatewayPort) {
    await sleep(1500);
    if (child.exitCode !== null && child.exitCode !== undefined) {
        throw new Error(
            `FE stack thoát sớm (code ${child.exitCode}) — xem uk.vue/build/logs/fe-dev-stack.log`,
        );
    }
    if (child.pid) {
        try {
            process.kill(child.pid, 0);
        } catch {
            throw new Error(
                'FE stack không còn chạy — xem uk.vue/build/logs/fe-dev-stack.log',
            );
        }
    }
    if (!(await isPortListening(gatewayPort))) {
        throw new Error(
            `Gateway :${gatewayPort} tắt ngay sau ready — xem uk.vue/build/logs/fe-dev-stack.log`,
        );
    }
}

/** Chạy script phụ trong cùng terminal (build, kill port khi gọi tay npm). */
function runScript(name, extraEnv = {}) {
    const result = spawnSync(process.execPath, [path.join(TOOLS_DIR, name)], {
        stdio: 'inherit',
        cwd: COMMON_ROOT,
        env: { ...process.env, UK_QUIET_STARTUP: '1', ...extraEnv },
    });
    if ((result.status ?? 1) !== 0) {
        process.exit(result.status ?? 1);
    }
}

(async () => {
    const args = process.argv.slice(2);
    const noOpen = hasFlag(args, '--no-open');
    const forceBuild = hasFlag(args, '--force');
    const wantBuild = forceBuild || hasFlag(args, '--build');
    initSession();

    // [1] Dọn port FE cũ — không giết BE :8082 (T1 bắt buộc).
    const skipKill = hasFlag(args, '--skip-kill-ports') || process.env.UK_SKIP_KILL_PORTS === '1';
    if (!skipKill) {
        runScript('kill-fe-ports.cjs');
    }

    // [2] Build FE 3 lớp — mặc định skip (incremental dist). `--build` / `--force` mới rebuild.
    if (wantBuild) {
        startPhase('fe-build', 'FE build (local)');
        if (forceBuild) {
            process.env.FORCE_SCREEN_BUILD = '1';
        }
        runScript('build-layers.cjs');
        endPhase('fe-build', 'Build FE thành công');
    }

    // [3] Bật Vite + gateway nền — tách khỏi terminal orchestrator để IDE không xoay mãi.
    startPhase('vite-stack', 'Vite + gateway');
    const stackChild = await startDevStackChild({
        UK_SKIP_FE_BUILD: '1',
        UK_SKIP_SPRING_START: '1',
        UK_SKIP_KILL_PORTS: process.env.UK_SKIP_KILL_PORTS,
        UK_SPRING_MODULES: process.env.UK_SPRING_MODULES || 'all',
    }, { detached: true });

    // [4] Chờ BE (T1) + gateway + smoke demo — dev biết lúc nào được mở browser.
    const result = await waitForDevStackReady();

    endPhase('vite-stack', 'Vite + gateway thành công');
    await assertFeStackRunning(stackChild, result.gatewayPort);
    printDevReadySummary(result.gatewayPort);

    const { printSessionReady, PREFIX } = require('./lib/dev-timer.cjs');
    const { devBaseUrl } = require('./lib/paths.cjs');
    const demoUrl = result.primary?.url
        ?? `${devBaseUrl(result.gatewayPort)}/nts.uk.fn.web/view/ffr/001/a/`;
    printSessionReady(demoUrl);
    console.log(
        `${PREFIX} FE ready :${result.gatewayPort} — Vite + gateway chạy nền `
        + '(log: uk.vue/build/logs/fe-dev-stack.log)',
    );
    console.log(`${PREFIX} Dừng FE: npm run uk -- kill-ports`);

    // [5] Mở demo mặc định — tắt bằng -PukNoOpen hoặc --no-open.
    if (!noOpen) {
        const toOpen = result.primary ? [result.primary] : result.ready;
        for (const entry of toOpen) {
            openBrowser(entry.url);
        }
    }
})().catch((err) => {
    console.error('[run]', err instanceof Error ? err.message : err);
    process.exit(1);
});
