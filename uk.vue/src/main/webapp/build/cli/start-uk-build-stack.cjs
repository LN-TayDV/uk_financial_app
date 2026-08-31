// @ts-check
/// <reference types="node" />
/**
 * WAR uk.build — khởi động module độc lập + dev-proxy :8085
 *
 *   node start-uk-build-stack.cjs fn              # fn WAR + gateway
 *   node start-uk-build-stack.cjs fn com --war-only   # chỉ backend (nhiều terminal)
 *   node start-uk-build-stack.cjs all             # fn→com→at tuần tự + gateway
 *   node start-war-proxy.cjs                      # chỉ gateway (backend đã chạy)
 */
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const { allSpringPorts, gatewayPort } = require('../config/webapp-ports.cjs');
const { WEB_APP_NAME } = require('../paths/app-config.cjs');
const { MONOREPO_ROOT, SCRIPTS_DIR } = require('./lib/paths.cjs');
const { buildWarRoutesFromManifest } = require('./lib/war-routes.cjs');
const { resolveProjectNode } = require('./resolve-project-node.cjs');
const { killPort, waitForPort, waitForSpringOnPort, waitPortsReleased } = require('./lib/ports.cjs');
const { registerShutdown, trackChild } = require('./lib/shutdown.cjs');

const UK_BUILD = path.join(MONOREPO_ROOT, 'uk.build');
const LOG_DIR = path.join(UK_BUILD, 'logs');
const MANIFEST = path.join(UK_BUILD, 'modules.manifest.json');
const GATEWAY = gatewayPort('local') ?? 8085;

const argv = process.argv.slice(2);
const warOnly = argv.includes('--war-only');
const proxyOnly = argv.includes('--proxy-only');
const positional = argv.filter((a) => a && !a.startsWith('--'));

/** @type {Record<string, { warFile: string, appName: string, screenModules?: string[] }>} */
function loadProducts() {
    const root = JSON.parse(fs.readFileSync(MANIFEST, 'utf8'));
    /** @type {Record<string, { warFile: string, appName: string, screenModules?: string[] }>} */
    const map = {};
    for (const p of root.products) {
        map[p.webAppId] = p;
    }
    return map;
}

/** @param {string[]} args */
function resolveWebAppIds(args) {
    if (args.length === 0 || args.includes('all')) {
        return ['fn', 'com', 'at'];
    }
    return args.map((a) => a.trim().toLowerCase());
}

/**
 * @param {string} warPath
 * @param {number} backendPort
 * @param {string} webAppId
 */
function startWar(warPath, backendPort, webAppId) {
    fs.mkdirSync(LOG_DIR, { recursive: true });
    const logPath = path.join(LOG_DIR, `${webAppId}.log`);
    const logStream = fs.createWriteStream(logPath, { flags: 'a' });
    logStream.write(`\n--- ${new Date().toISOString()} java -jar :${backendPort} ---\n`);

    const java = process.env.JAVA_HOME
        ? path.join(process.env.JAVA_HOME, 'bin', process.platform === 'win32' ? 'java.exe' : 'java')
        : 'java';
    const args = [
        '-XX:TieredStopAtLevel=1',
        '-Dspring.jmx.enabled=false',
        '-Dspring.main.lazy-initialization=false',
        '-jar', warPath,
        '--spring.profiles.active=local,h2',
        `--server.port=${backendPort}`,
    ];
    const child = spawn(java, args, {
        stdio: ['ignore', 'pipe', 'pipe'],
        cwd: MONOREPO_ROOT,
        shell: false,
    });
    child.stdout?.pipe(logStream);
    child.stderr?.pipe(logStream);
    trackChild(child);
    console.log(`[uk-build-stack] ${webAppId} log → uk.build/logs/${webAppId}.log`);
    return child;
}

function startDevProxy() {
    const routes = buildWarRoutesFromManifest(MANIFEST);
    const nodeExe = resolveProjectNode();
    if (!nodeExe) {
        console.error('[uk-build-stack] Cần Node 18+');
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
    return proxy;
}

/** @param {string[]} webAppIds */
async function main(webAppIds) {
    registerShutdown();
    const products = loadProducts();
    const springs = allSpringPorts('local');

    /** @type {number[]} */
    const portsToFree = [];
    if (!warOnly) {
        portsToFree.push(GATEWAY);
    }
    for (const id of webAppIds) {
        const entry = springs.find((s) => s.webAppId === id);
        if (entry) {
            portsToFree.push(entry.springPort);
        }
    }
    for (const port of portsToFree) {
        killPort(port);
    }
    await waitPortsReleased(portsToFree);

    /** @type {{ id: string, port: number, war: string }[]} */
    const started = [];

    for (const id of webAppIds) {
        const def = products[id];
        if (!def) {
            console.error(`[uk-build-stack] Unknown webApp: ${id}`);
            process.exit(1);
        }
        const warPath = path.join(UK_BUILD, def.warFile);
        if (!fs.existsSync(warPath)) {
            console.error(`[uk-build-stack] Thiếu WAR: uk.build/${def.warFile} — WAR lifecycle retired; use npm run / uk.core python`);
            process.exit(1);
        }
        const entry = springs.find((s) => s.webAppId === id);
        if (!entry) {
            console.error(`[uk-build-stack] Không có port trong ports.json: ${id}`);
            process.exit(1);
        }
        console.log(`[uk-build-stack] ${id} → java -jar :${entry.springPort} (${def.warFile})`);
        startWar(warPath, entry.springPort, id);
        console.log(`[uk-build-stack] Đợi ${id} /actuator/health…`);
        await waitForSpringOnPort(entry.springPort, 300_000);
        console.log(`[uk-build-stack] ✓ ${id} sẵn sàng :${entry.springPort}`);
        started.push({ id, port: entry.springPort, war: def.warFile });
    }

    if (warOnly) {
        console.log('\n[uk-build-stack] Backend only — chạy gateway: npm run uk -- module proxy\n');
        for (const id of webAppIds) {
            const def = products[id];
            const backend = started.find((s) => s.id === id);
            console.log(`  ${id}: http://localhost:${backend?.port}/${def.appName}/`);
        }
        console.log('');
        return;
    }

    startDevProxy();
    await waitForPort(GATEWAY, 30_000);

    console.log('\n[uk-build-stack] Ready — dev-proxy :8085 (WAR stack)\n');
    console.log(`  Gateway: http://localhost:${GATEWAY}`);
    for (const id of webAppIds) {
        const def = products[id];
        const appName = WEB_APP_NAME[id] || def.appName;
        const screen = def.screenModules?.[0];
        if (screen) {
            console.log(`  ${id}: http://localhost:${GATEWAY}/${appName}/view/${screen}/a/`);
        } else {
            console.log(`  ${id}: http://localhost:${GATEWAY}/${appName}/`);
        }
        const backend = started.find((s) => s.id === id);
        if (backend) {
            console.log(`       (backend :${backend.port})`);
        }
    }
    console.log('');
}

if (proxyOnly) {
    require('./start-war-proxy.cjs');
} else {
    const ids = resolveWebAppIds(positional);
    main(ids).catch((err) => {
        console.error('[uk-build-stack]', err instanceof Error ? err.message : err);
        process.exit(1);
    });
}
