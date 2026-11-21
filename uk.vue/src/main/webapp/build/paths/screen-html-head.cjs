'use strict';

const { i18nScreenScriptPath } = require('./app-config.cjs');
const {
    createScreenImportMapScriptTag,
    COMMON_BUNDLE,
    COMMON_BUNDLE_CSS,
    VUE_RUNTIME,
} = require('../cli/lib/screen-importmap.cjs');

/** HTML head — i18n script を bundle より先に取得（critical path 短縮） */
function i18nScreenPreloadHref(appId) {
    return i18nScreenScriptPath(appId);
}

/**
 * prod HTML head fragments — importmap FIRST, then CSS / modulepreload.
 * Callers must not insert modulepreload before these lines.
 */
function createScreenHtmlHeadLines(appId) {
    const i18nScript = i18nScreenPreloadHref(appId);
    return [
        createScreenImportMapScriptTag(),
        `<script>window.__UK_SOFT_NAV__=true;</script>`,
        `<link rel="preload" href="${COMMON_BUNDLE_CSS}" as="style">`,
        `<link rel="stylesheet" href="${COMMON_BUNDLE_CSS}">`,
        `<script async src="${i18nScript}"></script>`,
        `<link rel="modulepreload" href="${COMMON_BUNDLE}">`,
        `<link rel="modulepreload" href="${VUE_RUNTIME}">`,
    ];
}

module.exports = {
    i18nScreenPreloadHref,
    createScreenHtmlHeadLines,
};
