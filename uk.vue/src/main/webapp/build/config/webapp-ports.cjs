// @ts-check
'use strict';
/** Đọc port từng webapp — SSOT build/config/ports.json + webapps.manifest.json */
const fs = require('fs');
const path = require('path');
const { WEB_APP_NAME } = require('../paths/app-config.cjs');

const PORTS_JSON = path.join(__dirname, 'ports.json');
/** @type {{ environments: Record<string, { gatewayPort?: number | null, springPort?: number, webapps?: Record<string, { springPort: number }> }> }} */
const PORTS = JSON.parse(fs.readFileSync(PORTS_JSON, 'utf8'));

/** @param {'local' | 'dev' | 'prod'} [profile] */
function activeProfile(profile) {
    return profile || (process.env.UK_PROFILE || 'dev');
}

/** @param {string} webAppId @param {'local' | 'dev' | 'prod'} [profile] */
function springPortFor(webAppId, profile) {
    const env = PORTS.environments[activeProfile(profile)];
    const fromWebapp = env?.webapps?.[webAppId]?.springPort;
    if (fromWebapp) {
        return fromWebapp;
    }
    return env?.springPort ?? 8085;
}

/** @param {'local' | 'dev' | 'prod'} [profile] */
function allSpringPorts(profile) {
    const env = PORTS.environments[activeProfile(profile)];
    const ids = Object.keys(env?.webapps || { fn: {} });
    return ids.map((id) => ({
        webAppId: id,
        springPort: springPortFor(id, profile),
        appName: WEB_APP_NAME[id],
    }));
}

/** @param {string} pathOnly — ví dụ /nts.uk.com.web/webapi/navigation/tree */
function resolveWebAppIdFromPath(pathOnly) {
    for (const [id, name] of Object.entries(WEB_APP_NAME)) {
        if (pathOnly.startsWith(`/${name}/`)) {
            return id;
        }
    }
    return 'fn';
}

/** @param {'local' | 'dev' | 'prod'} [profile] */
function uniqueSpringPorts(profile) {
    const seen = new Set();
    return allSpringPorts(profile).filter((entry) => {
        if (seen.has(entry.springPort)) {
            return false;
        }
        seen.add(entry.springPort);
        return true;
    });
}

/** @param {string} pathOnly @param {'local' | 'dev' | 'prod'} [profile] */
function springPortForPath(pathOnly, profile) {
    const env = PORTS.environments[activeProfile(profile)];
    return env?.springPort ?? springPortFor(resolveWebAppIdFromPath(pathOnly), profile);
}

/** @param {'local' | 'dev' | 'prod'} [profile] */
function gatewayPort(profile) {
    return PORTS.environments[activeProfile(profile)]?.gatewayPort ?? null;
}

module.exports = {
    PORTS,
    activeProfile,
    springPortFor,
    allSpringPorts,
    uniqueSpringPorts,
    resolveWebAppIdFromPath,
    springPortForPath,
    gatewayPort,
};
