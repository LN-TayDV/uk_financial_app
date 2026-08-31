// @ts-check
/// <reference types="node" />
/**
 * Gateway WAR — dev-proxy :8085 (profile local, UK_WAR_STACK=1)
 * Dùng khi backend WAR đã chạy độc lập trên :8082/:8089/:8083
 */
const path = require('path');
const { spawn } = require('child_process');
const { gatewayPort } = require('../config/webapp-ports.cjs');
const { buildWarRoutesFromManifest } = require('./lib/war-routes.cjs');
const { MONOREPO_ROOT, SCRIPTS_DIR } = require('./lib/paths.cjs');
const { resolveProjectNode } = require('./resolve-project-node.cjs');
const { killPort, waitForPort } = require('./lib/ports.cjs');
const { registerShutdown, trackChild } = require('./lib/shutdown.cjs');

const UK_BUILD = path.join(MONOREPO_ROOT, 'uk.build');
const MANIFEST = path.join(UK_BUILD, 'modules.manifest.json');
const GATEWAY = gatewayPort('local') ?? 8085;
const noKill = process.argv.includes('--no-kill');

registerShutdown();

function startProxy() {
    const routes = buildWarRoutesFromManifest(MANIFEST);
    const nodeExe = resolveProjectNode();
    if (!nodeExe) {
        console.error('[war-proxy] Cần Node 18+');
        process.exit(1);
    }

    const proxy = spawn(nodeExe, [path.join(SCRIPTS_DIR, 'dev-proxy.cjs')], {
        stdio: 'inherit',
        cwd: path.dirname(SCRIPTS_DIR),
        env: {
            ...process.env,
            UK_PROFILE: 'local',
            UK_WAR_STACK: '1',
            DEV_PROXY_PORT: String(GATEWAY),
            SCREEN_DEV_ROUTES: JSON.stringify(routes),
        },
    });
    trackChild(proxy);
    proxy.on('exit', (code) => process.exit(code ?? 0));
    return proxy;
}

(async () => {
    if (!noKill) {
        killPort(GATEWAY);
    }
    startProxy();
    await waitForPort(GATEWAY, 30_000);
    console.log(`\n[war-proxy] Gateway http://localhost:${GATEWAY} (dev-proxy, WAR stack)\n`);
})().catch((err) => {
    console.error('[war-proxy]', err instanceof Error ? err.message : err);
    process.exit(1);
});
