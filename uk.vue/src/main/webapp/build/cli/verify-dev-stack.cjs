// @ts-check
/// <reference types="node" />
/**
 * Dev stack smoke â€” gateway :8085, module Ä‘á»™c láº­p fn/com/at giao tiáº¿p qua proxy
 *
 *   npm run uk -- verify-dev
 *   npm run uk -- verify-dev --url http://localhost:8085
 */
const http = require('http');
const { COMMON_ROOT, devBaseUrl } = require('./lib/paths.cjs');
const { PORTS } = require('../config/webapp-ports.cjs');
const { WEB_APP_NAME } = require('../paths/app-config.cjs');
const { discoverAllModuleRefs } = require('../screen-discovery/discover-screen-modules.cjs');
const { DEFAULT_DEV_STACK_MODULES } = require('../startup/startup-manifest.cjs');

const gatewayPort = PORTS.environments.dev.gatewayPort ?? 8085;
const baseUrl = (() => {
    const idx = process.argv.indexOf('--url');
    if (idx >= 0 && process.argv[idx + 1]) {
        return process.argv[idx + 1].replace(/\/+$/, '');
    }
    return devBaseUrl(gatewayPort);
})();

/** @type {string[]} */
const errors = [];

/**
 * @param {string} method
 * @param {string} urlPath
 * @param {string} [body]
 */
function request(method, urlPath, body) {
    const url = new URL(urlPath, baseUrl);
    return new Promise((resolve, reject) => {
        const req = http.request(
            url,
            {
                method,
                headers: body
                    ? { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body) }
                    : undefined,
                timeout: 15_000,
            },
            (res) => {
                const chunks = [];
                res.on('data', (c) => chunks.push(c));
                res.on('end', () => {
                    resolve({
                        status: res.statusCode ?? 0,
                        body: Buffer.concat(chunks).toString('utf8'),
                        headers: res.headers,
                    });
                });
            },
        );
        req.on('error', reject);
        req.on('timeout', () => {
            req.destroy();
            reject(new Error('timeout'));
        });
        if (body) {
            req.write(body);
        }
        req.end();
    });
}

/** @param {string} label @param {string} path @param {{ minBytes?: number }} [opts] */
async function expectGetOk(label, path, opts = {}) {
    try {
        const res = await request('GET', path);
        if (res.status < 200 || res.status >= 400) {
            errors.push(`${label}: GET ${path} â†’ HTTP ${res.status}`);
            return;
        }
        const minBytes = opts.minBytes ?? 0;
        if (minBytes > 0 && Buffer.byteLength(res.body, 'utf8') < minBytes) {
            errors.push(`${label}: GET ${path} â†’ empty body (${Buffer.byteLength(res.body, 'utf8')} bytes)`);
            return;
        }
        console.log(`  âœ“ GET ${path} â†’ ${res.status}`);
    } catch (e) {
        errors.push(`${label}: GET ${path} â†’ ${e instanceof Error ? e.message : e}`);
    }
}

/** @param {string} webAppId @param {string} apiPath */
async function expectPostJsonOk(webAppId, apiPath) {
    const appName = WEB_APP_NAME[webAppId];
    if (!appName) {
        errors.push(`unknown webAppId: ${webAppId}`);
        return;
    }
    const path = `/${appName}/webapi/${apiPath.replace(/^\/+/, '')}`;
    try {
        const res = await request('POST', path, '{}');
        if (res.status < 200 || res.status >= 400) {
            errors.push(`${webAppId}: POST ${path} â†’ HTTP ${res.status}`);
            return;
        }
        if (!res.body.includes('"links"') && !res.body.includes('"masters"')) {
            errors.push(`${webAppId}: POST ${path} â€” response not navigation tree JSON`);
            return;
        }
        console.log(`  âœ“ POST ${path} â†’ ${res.status}`);
    } catch (e) {
        errors.push(`${webAppId}: POST ${path} â†’ ${e instanceof Error ? e.message : e}`);
    }
}

(async () => {
    console.log(`[verify-dev-stack] ${baseUrl}`);

    await expectGetOk('common', '/common/runtime/dist-runtime/common.bundle.js');
    await expectGetOk('common-css', '/common/runtime/dist-runtime/common.bundle.css');
    await expectGetOk('lib-numbered-icon', '/lib/nittsu/ui/style/stylesheets/images/icons/numbered/1.svg', {
        minBytes: 50,
    });

    const refs = discoverAllModuleRefs(COMMON_ROOT, { webAppId: 'all' })
        .filter((r) => DEFAULT_DEV_STACK_MODULES.includes(r.modulePath));

    for (const ref of refs) {
        const appName = WEB_APP_NAME[ref.webAppId];
        const screenUrl = `/${appName}/view/${ref.modulePath}/a/`;
        await expectGetOk(`${ref.webAppId} ${ref.modulePath}`, screenUrl);
    }

    await expectPostJsonOk('com', 'navigation/tree');

    if (errors.length) {
        console.error('\n[verify-dev-stack] FAILED');
        errors.forEach((e) => console.error(`  âœ— ${e}`));
        console.error('\n  Cháº¡y stack: uk.core runserver + npm run dev');
        process.exit(1);
    }

    console.log('\n[verify-dev-stack] OK â€” module Ä‘á»™c láº­p, gateway routing thÃ´ng nhau');
})();

