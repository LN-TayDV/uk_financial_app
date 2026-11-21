// @ts-check
/// <reference types="node" />
/**
 * Đồng hồ dev stack — run-screen gọi để biết lúc nào được coi là "ready".
 * Ý nghĩa: chỉ ready khi BE + gateway + (tuỳ chọn) demo trả lời HTTP.
 */
const http = require('http');
const { isPortListening, waitForSpringOnPort, sleep } = require('./lib/ports.cjs');
const { isExternalSpring } = require('./lib/dev-run-mode.cjs');
const { DEV_PROXY_PORT, loopbackHttpOptions } = require('./lib/paths.cjs');
const { listDefaultDemoUrls } = require('./lib/demo-urls.cjs');
const { readTimer, endPhase, startPhase, initSession } = require('./lib/dev-timer.cjs');
const { resolveActiveWebAppIds, resolveSpringJvmTargets } = require('./lib/spring-dev-modules.cjs');
const { hasFlag } = require('./lib/uk-cli-args.cjs');
const { openBrowser } = require('./lib/open-browser.cjs');

const gatewayPort = Number(process.env.DEV_PROXY_PORT ?? DEV_PROXY_PORT);
const timeoutMs = Number(process.env.UK_DEMO_WAIT_MS ?? 45_000);
const waitAllDemos = process.env.UK_WAIT_ALL_DEMOS === '1';
const demoCheckMs = Number(process.env.UK_DEMO_CHECK_MS ?? 12_000);

/** @param {string} path */
function httpGetOk(path) {
    return new Promise((resolve) => {
        const req = http.get(
            loopbackHttpOptions(gatewayPort, path, { timeout: 5000 }),
            (res) => {
                res.resume();
                resolve(res.statusCode !== undefined && res.statusCode >= 200 && res.statusCode < 400);
            },
        );
        req.on('error', () => resolve(false));
        req.on('timeout', () => {
            req.destroy();
            resolve(false);
        });
    });
}

/**
 * @param {string} webAppId
 * @param {number} port
 * @param {number} deadline
 * @param {{ externalSpring?: boolean, timeoutMs?: number }} [options]
 */
async function waitSpringReady(webAppId, port, deadline, options = {}) {
    const phaseId = `spring-${webAppId}`;
    const timer = readTimer();
    if (!timer.phases[phaseId]) {
        startPhase(phaseId, webAppId, { port });
    }
    const remain = Math.max(5000, Math.min(options.timeoutMs ?? 120_000, deadline - Date.now()));
    await waitForSpringOnPort(port, remain, { externalSpring: options.externalSpring === true });
    endPhase(phaseId, `${webAppId} sẵn sàng`);
}

/**
 * @param {{ webAppId: string, modulePath: string, screenId?: string, url: string, label: string }} demo
 * @param {number} deadline
 */
async function waitDemoReady(demo, deadline) {
    const checkPath = new URL(demo.url).pathname;
    const started = Date.now();
    while (Date.now() < deadline) {
        if (await httpGetOk(checkPath)) {
            return demo;
        }
        const waited = Date.now() - started;
        if (waited > 0 && waited % 8000 < 1600) {
            console.log(`[uk.dev] … chờ ${demo.label} (${Math.round(waited / 1000)}s)`);
        }
        await sleep(800);
    }
    throw new Error(`[uk.dev] Timeout — ${demo.label} chưa phản hồi (${checkPath})`);
}

/**
 * @param {{ webAppId?: string, modulePath?: string, screenId?: string }} [target]
 */
async function waitForDevStackReady(target) {
    void target;
    if (!readTimer().sessionStart) {
        initSession();
    }

    const deadline = Date.now() + timeoutMs;
    const springTargets = resolveSpringJvmTargets();
    const activeIds = resolveActiveWebAppIds();
    const externalSpring = isExternalSpring();
    const springWaitMs = externalSpring ? 45_000 : timeoutMs;

    // [1] Spring — runFe: chờ T1; full stack: chờ JVM vừa spawn.
    startPhase('springs', externalSpring
        ? `Spring :${springTargets[0].port} (runBe — chờ BE sẵn sàng)`
        : (springTargets.length === 1
            ? `Spring Boot uk.core :${springTargets[0].port}`
            : `Spring Boot (${springTargets.map((t) => t.id).join(' + ')})`));

    await Promise.all(
        springTargets.map((entry) => waitSpringReady(
            entry.id,
            entry.port,
            deadline,
            { externalSpring, timeoutMs: springWaitMs },
        )),
    );
    endPhase('springs', 'Spring Boot sẵn sàng');

    // [2] Gateway — dev-proxy :8085 phải listen trước khi mở browser.
    startPhase('gateway', `gateway :${gatewayPort}`);
    while (Date.now() < deadline) {
        if (await isPortListening(gatewayPort)) {
            break;
        }
        await sleep(500);
    }
    if (!(await isPortListening(gatewayPort))) {
        throw new Error(
            `[uk run] gateway :${gatewayPort} timeout — dev-proxy chưa lên (thường do Vite/GATE chưa xong). `
            + `Thử: uk.core runserver (T1) rồi npm run dev (T2), hoặc npm run uk -- kill-ports. `
            + `Log: uk.vue/build/logs/`,
        );
    }
    endPhase('gateway', 'Gateway thành công');

    const demos = listDefaultDemoUrls(gatewayPort).filter((d) => activeIds.includes(d.webAppId));
    const primary = demos[0];

    if (!primary) {
        return { gatewayPort, ready: [], primary: undefined };
    }

    if (!waitAllDemos) {
        // [3] Smoke một demo — fail mềm: vẫn báo ready nếu gateway OK (dev F5 sau).
        startPhase('demo', `màn hình chính (${primary.webAppId})`);
        const demoDeadline = Math.min(deadline, Date.now() + demoCheckMs);
        try {
            await waitDemoReady(primary, demoDeadline);
            endPhase('demo', `${primary.label} OK — mở browser (các webapp khác: F5 nếu cần)`);
            return { gatewayPort, ready: [primary], primary };
        } catch (err) {
            endPhase('demo', 'bỏ qua smoke — gateway đã sẵn sàng');
            console.warn(
                `[uk.dev] Smoke ${primary.label} chưa OK — vẫn mở browser (${err instanceof Error ? err.message : err})`,
            );
            return { gatewayPort, ready: [primary], primary };
        }
    }

    startPhase('demo', 'màn hình theo webapp');
    /** @type {typeof demos} */
    const ready = [];
    await Promise.all(
        demos.map(async (demo) => {
            ready.push(await waitDemoReady(demo, deadline));
        }),
    );
    endPhase('demo', `${ready.length} webapp OK trên :${gatewayPort}`);

    return {
        gatewayPort,
        ready,
        primary: ready[0] ?? primary,
    };
}

module.exports = { waitForDevStackReady, openBrowser, gatewayPort };

if (require.main === module) {
    const args = process.argv.slice(2);
    waitForDevStackReady()
        .then((result) => {
            if (!hasFlag(args, '--no-open')) {
                for (const entry of result.ready) {
                    openBrowser(entry.url);
                }
            }
        })
        .catch((err) => {
            console.error(err instanceof Error ? err.message : err);
            process.exit(1);
        });
}
