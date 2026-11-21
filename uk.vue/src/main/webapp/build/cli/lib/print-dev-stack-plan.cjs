// @ts-check
/**
 * In káº¿ hoáº¡ch dev stack â€” má»™t Vite port / webapp (mÃ n hÃ¬nh thuá»™c cÃ¹ng webapp dÃ¹ng chung port)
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
    console.log('â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•');
    console.log('  UkPlatform Dev â€” module stack (má»i thá»© qua gateway :8085)');
    console.log('â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•');
    console.log('  â‘  FE hub     vue-ui + runtime â†’ common.bundle');
    console.log('  â‘¡ FE webapp  má»™t Vite port / webapp (mÃ n hÃ¬nh = route trong Vite Ä‘Ã³):');
    for (const [webAppId, entry] of plan.viteByWebApp) {
        const app = WEB_APP_NAME[webAppId] || webAppId;
        console.log(
            `       [${webAppId}] Vite :${entry.vitePort}  â€” ${entry.modulePaths.join(', ')}  (${app}/view/â€¦)`,
        );
    }
    console.log('  â‘¢ BE         uk.core python (webapi + static fallback):');
    for (const s of plan.springs) {
        console.log(`       [${s.webAppId}] ${s.appName}  â†’  :${s.springPort}`);
    }
    console.log(`  â‘£ Gateway    dev-proxy  â†’  http://127.0.0.1:${plan.gatewayPort}`);
    console.log('       /view/*  â†’ Vite webapp tÆ°Æ¡ng á»©ng (module â†’ cÃ¹ng port)');
    console.log('       /webapi/* â†’ uk.core python :8082');
    console.log('â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•');
    console.log('');

    return plan;
}

module.exports = { collectDevStackPlan, printDevStackPlan };

