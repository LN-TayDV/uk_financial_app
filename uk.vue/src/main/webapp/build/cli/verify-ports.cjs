// @ts-check
/**
 * ports.json ↔ application-{local,dev,prod}.properties — mỗi product webapp độc lập
 */
const fs = require('fs');
const path = require('path');
const { COMMON_ROOT, PORTS } = require('./lib/paths.cjs');
const { listWebapps, moduleRoot } = require('../config/webapps.cjs');

const errors = [];

/** @param {string} label @param {string} file @param {number} expected */
function expectServerPort(label, file, expected) {
    if (!fs.existsSync(file)) {
        errors.push(`${label}: missing ${path.basename(file)}`);
        return;
    }
    const src = fs.readFileSync(file, 'utf8');
    const match = src.match(/^server\.port=(\$\{SERVER_PORT:(\d+)\}|(\d+))/m);
    if (!match) {
        errors.push(`${label}: ${path.basename(file)} missing server.port`);
        return;
    }
    const actual = Number(match[2] ?? match[3]);
    if (actual !== expected) {
        errors.push(`${label}: ${path.basename(file)} server.port=${actual}, expected ${expected}`);
    }
}

/** @param {string} label @param {string} file @param {number} expectedProxy */
function expectDevProxyPort(label, file, expectedProxy) {
    if (!fs.existsSync(file)) {
        return;
    }
    const src = fs.readFileSync(file, 'utf8');
    if (!src.includes(`arc.dev.proxy.port=${expectedProxy}`)) {
        errors.push(`${label}: arc.dev.proxy.port should be ${expectedProxy}`);
    }
}

/** @param {string} webAppId @param {string} resourcesDir */
function verifyWebappPorts(webAppId, resourcesDir) {
    const localPort = PORTS.environments.local.webapps?.[webAppId]?.springPort;
    const devPort = PORTS.environments.dev.webapps?.[webAppId]?.springPort;
    const devGateway = PORTS.environments.dev.gatewayPort;
    const label = webAppId;

    if (localPort) {
        expectServerPort(label, path.join(resourcesDir, 'application-local.properties'), localPort);
    }
    if (devPort) {
        expectServerPort(label, path.join(resourcesDir, 'application-dev.properties'), devPort);
        expectDevProxyPort(label, path.join(resourcesDir, 'application-dev.properties'), devGateway);
    }
}

for (const def of listWebapps(COMMON_ROOT)) {
    const resourcesDir = path.join(moduleRoot(COMMON_ROOT, def.id), 'src/main/resources');
    verifyWebappPorts(def.id, resourcesDir);
}

const fnResources = path.join(moduleRoot(COMMON_ROOT, 'fn'), 'src/main/resources');
const prodFile = path.join(fnResources, 'application-prod.properties');
const prodDefault = PORTS.environments.prod.springPort;
if (!fs.existsSync(prodFile)) {
    errors.push('fn: missing application-prod.properties');
} else {
    const prodSrc = fs.readFileSync(prodFile, 'utf8');
    if (!prodSrc.includes(`SERVER_PORT:${prodDefault}`)) {
        errors.push(`fn: application-prod.properties expected SERVER_PORT default ${prodDefault}`);
    }
}

if (errors.length) {
    console.error('[verify-ports] FAILED');
    errors.forEach((e) => console.error(`  ✗ ${e}`));
    process.exit(1);
}

console.log('[verify-ports] OK');
for (const def of listWebapps(COMMON_ROOT)) {
    const localPort = PORTS.environments.local.webapps?.[def.id]?.springPort;
    const devPort = PORTS.environments.dev.webapps?.[def.id]?.springPort;
    console.log(`  ${def.id} local :${localPort} dev :${devPort}`);
}
console.log(`  gateway dev :${PORTS.environments.dev.gatewayPort}`);
