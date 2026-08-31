'use strict';

const fs = require('fs');
const path = require('path');

/**
 * Build-time SSOT — đọc WEB_APP_NAME từ locator.ts (không duplicate, không require .js ESM)
 */
const LOCATOR_TS = path.join(__dirname, '../../vue-ui/src/request/locator.ts');

function resolveDefaultWebAppId() {
    const fromEnv = (process.env.UK_WEBAPP || '').trim().toLowerCase();
    if (fromEnv && fromEnv !== 'all') {
        return fromEnv;
    }
    return 'fn';
}

const DEFAULT_WEB_APP_ID = resolveDefaultWebAppId();

function loadWebAppNameFromLocator() {
    const src = fs.readFileSync(LOCATOR_TS, 'utf8');
    const block = src.match(/export const WEB_APP_NAME[^=]*=\s*\{([\s\S]*?)\};/);
    if (!block) {
        throw new Error('[app-config.cjs] WEB_APP_NAME not found in locator.ts');
    }
    const names = {};
    for (const line of block[1].split('\n')) {
        const m = line.match(/^\s*(\w+)\s*:\s*'([^']+)'/);
        if (m) {
            names[m[1]] = m[2];
        }
    }
    if (!names[DEFAULT_WEB_APP_ID]) {
        throw new Error(`[app-config.cjs] DEFAULT_WEB_APP_ID "${DEFAULT_WEB_APP_ID}" missing in locator.ts`);
    }
    return names;
}

const WEB_APP_NAME = loadWebAppNameFromLocator();

function webAppName(appId) {
    return WEB_APP_NAME[appId || DEFAULT_WEB_APP_ID];
}

function webApiBaseFor(appId) {
    return `/${webAppName(appId)}/webapi`;
}

function i18nScreenScriptPath(appId) {
    return `${webApiBaseFor(appId)}/i18n/resources/screen`;
}

module.exports = {
    DEFAULT_WEB_APP_ID,
    WEB_APP_NAME,
    webAppName,
    webApiBaseFor,
    i18nScreenScriptPath,
};
