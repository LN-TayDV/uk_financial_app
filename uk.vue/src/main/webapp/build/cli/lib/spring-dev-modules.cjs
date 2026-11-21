// @ts-check
/// <reference types="node" />
const { COMMON_ROOT } = require('./paths.cjs');
const { listWebapps } = require('../../config/webapps.cjs');

/**
 * @returns {string[]}
 */
function allWebAppIds() {
    return listWebapps(COMMON_ROOT)
        .filter((w) => w.vuePipeline !== false)
        .map((w) => w.id);
}

/**
 * @returns {boolean}
 */
function isUnifiedPlatform() {
    // Chỉ còn 1 webapp trên classpath (fn — com/at đã gộp 2026-07-27) → luôn 1 JVM đọc platform.json.
    // Gradle (preparePlatformDev) chỉ xuất platform.json, không có file {webAppId}.json riêng —
    // nhánh "per-webapp" bên dưới sẽ tìm file không tồn tại nếu không chặn ở đây.
    if (allWebAppIds().length <= 1) {
        return true;
    }
    const raw = (process.env.UK_SPRING_MODULES || process.env.UK_WEBAPP || 'all').trim().toLowerCase();
    return raw === 'all' || raw === 'platform';
}

/**
 * @returns {string[]}
 */
function resolveActiveWebAppIds() {
    const raw = (process.env.UK_SPRING_MODULES || process.env.UK_WEBAPP || 'all').trim();
    const known = allWebAppIds();
    if (raw.toLowerCase() === 'all' || raw.toLowerCase() === 'platform') {
        return known;
    }
    /** @type {string[]} */
    const ids = [];
    for (const part of raw.split(/[,;]/)) {
        const id = part.trim().toLowerCase();
        if (id && known.includes(id) && !ids.includes(id)) {
            ids.push(id);
        }
    }
    return ids.length > 0 ? ids : known;
}

/** @deprecated */
function resolveActiveSpringIds() {
    return resolveActiveWebAppIds();
}

const CORE_BOOT_MODULE = ':uk.core';

/**
 * @param {string} webAppId
 * @param {'dev'|'prod'} [profile]
 */
function springPortForWebApp(webAppId, profile = 'dev') {
    const { springPortFor } = require('../../config/webapp-ports.cjs');
    return springPortFor(webAppId, profile);
}

function platformSpringPort() {
    const ids = resolveActiveWebAppIds();
    return springPortForWebApp(ids[0] || 'fn', 'dev');
}

/**
 * @returns {Array<{ id: string, port: number }>}
 */
function resolveSpringJvmTargets() {
    if (isUnifiedPlatform() || resolveActiveWebAppIds().length > 1) {
        return [{ id: 'platform', port: platformSpringPort() }];
    }
    return resolveActiveWebAppIds().map((id) => ({
        id,
        port: springPortForWebApp(id, 'dev'),
    }));
}

module.exports = {
    CORE_BOOT_MODULE,
    allWebAppIds,
    isUnifiedPlatform,
    resolveActiveWebAppIds,
    resolveActiveSpringIds,
    platformSpringPort,
    resolveSpringJvmTargets,
};
