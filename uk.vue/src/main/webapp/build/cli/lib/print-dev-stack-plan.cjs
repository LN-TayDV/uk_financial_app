// @ts-check
/**
 * In kế hoạch dev stack — một Vite port / webapp (màn hình thuộc cùng webapp dùng chung port)
 */
const { DEV_PROXY_PORT } = require('./paths.cjs');
const { allSpringPorts, gatewayPort } = require('../../config/webapp-ports.cjs');
const { WEB_APP_NAME } = require('../../paths/app-config.cjs');
const { defaultDevPortForWebApp } = require('../../screen-discovery/discover-screen-modules.cjs');
const { buildDevRoutesFromRefs } = require('./dev-routes.cjs');
const { resolveDevStackModuleRefs } = require('./modules.cjs');

/**
 * @param {string} commonRoot
 * @param {string[]} [cliArgs]
 */
function collectDevStackPlan(commonRoot, cliArgs = []) {
    const moduleRefs = resolveDevStackModuleRefs(commonRoot, cliArgs);
    const routes = buildDevRoutesFromRefs(moduleRefs);
    const profile = /** @type {'dev'} */ ('dev');
    const springs = allSpringPorts(profile);
    const gw = gatewayPort(profile) ?? DEV_PROXY_PORT;

    /** @type {Map<string, { vitePort: number, modulePaths: string[] }>} */
    const viteByWebApp = new Map();
    for (const ref of moduleRefs) {
        const entry = viteByWebApp.get(ref.webAppId) ?? {
            vitePort: defaultDevPortForWebApp(ref.webAppId),
            modulePaths: [],
        };
        if (!entry.modulePaths.includes(ref.modulePath)) {
            entry.modulePaths.push(ref.modulePath);
        }
        viteByWebApp.set(ref.webAppId, entry);
    }

    return {
        gatewayPort: gw,
        moduleRefs,
        routes,
        springs,
        viteByWebApp,
    };
}

/**
 * @param {string} commonRoot
 * @param {string[]} [cliArgs]
 */
function printDevStackPlan(commonRoot, cliArgs = []) {
    const plan = collectDevStackPlan(commonRoot, cliArgs);

    console.log('');
    console.log('══════════════════════════════════════════════════════════');
    console.log('  UkPlatform Dev — module stack (mọi thứ qua gateway :8085)');
    console.log('══════════════════════════════════════════════════════════');
    console.log('  ① FE hub     vue-ui + screen-runtime → common.bundle');
    console.log('  ② FE webapp  một Vite port / webapp (màn hình = route trong Vite đó):');
    for (const [webAppId, entry] of plan.viteByWebApp) {
        const app = WEB_APP_NAME[webAppId] || webAppId;
        console.log(
            `       [${webAppId}] Vite :${entry.vitePort}  — ${entry.modulePaths.join(', ')}  (${app}/view/…)`,
        );
    }
    console.log('  ③ BE         uk.core python (webapi + static fallback):');
    for (const s of plan.springs) {
        console.log(`       [${s.webAppId}] ${s.appName}  →  :${s.springPort}`);
    }
    console.log(`  ④ Gateway    dev-proxy  →  http://127.0.0.1:${plan.gatewayPort}`);
    console.log('       /view/*  → Vite webapp tương ứng (module → cùng port)');
    console.log('       /webapi/* → uk.core python :8082');
    console.log('══════════════════════════════════════════════════════════');
    console.log('');

    return plan;
}

module.exports = { collectDevStackPlan, printDevStackPlan };
