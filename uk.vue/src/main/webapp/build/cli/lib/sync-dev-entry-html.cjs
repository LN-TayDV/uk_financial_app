// @ts-check
/// <reference types="node" />
/** Dev HTML entry trên hub — trước khi Vite serve (cross-module stack) */
const fs = require('fs');
const path = require('path');
const {
    discoverHtmlScreens,
    moduleSourceRoot,
    screenMainFile,
    webAppName,
} = require('../../screen-discovery/discover-screen-modules.cjs');
const { COMMON_ROOT } = require('./paths.cjs');
const { modulePathKey } = require('../../routing/module-view-routing.cjs');
const {
    createScreenImportMapScriptTag,
    createScreenResourceHeadLines,
} = require('./screen-importmap.cjs');

/** Vite-only — inject loadDevScreenView vào prebuilt common.bundle */
const DEV_SCREEN_LOADER_SRC =
    '/common/screen-runtime/src/mvvm/view/loaders/register-vite-dev-screen-loader.ts';

/** @param {string} modulePath @param {string} screenId @param {string} mainFile @param {string} webAppId */
function screenMainScriptSrc(modulePath, screenId, mainFile, webAppId) {
    const normalized = modulePath.replace(/\\/g, '/').replace(/^\/+|\/+$/g, '');
    return `/${webAppName(webAppId)}/view/${normalized}/${screenId}/${mainFile}`;
}

function screenHtmlTemplate(mainScriptSrc) {
    const importMap = createScreenImportMapScriptTag();
    const resources = createScreenResourceHeadLines().join('\n  ');
    return `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  ${importMap}
  <link rel="icon" href="/favicon.ico">
  ${resources}
  <script>window.__UK_SOFT_NAV__=true;</script>
  <title>UK Screen</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="${DEV_SCREEN_LOADER_SRC}"></script>
  <script type="module" src="${mainScriptSrc}"></script>
</body>
</html>
`;
}

/** @param {string} generatedRoot @param {string[]} activeScreenIds */
function pruneStaleGeneratedHtml(generatedRoot, activeScreenIds) {
    if (!fs.existsSync(generatedRoot)) {
        return;
    }
    const active = new Set(activeScreenIds);
    for (const entry of fs.readdirSync(generatedRoot, { withFileTypes: true })) {
        if (!entry.isDirectory() || entry.name.startsWith('.') || active.has(entry.name)) {
            continue;
        }
        fs.rmSync(path.join(generatedRoot, entry.name), { recursive: true, force: true });
    }
}

/**
 * @param {Array<{ webAppId: string, modulePath: string, webappRoot: string }>} moduleRefs
 */
function syncDevEntryHtmlForModules(moduleRefs) {
    for (const ref of moduleRefs) {
        const moduleRoot = moduleSourceRoot(ref.webappRoot, ref.modulePath);
        const screenIds = discoverHtmlScreens(moduleRoot, ref.modulePath);
        if (screenIds.length === 0) {
            continue;
        }
        const generatedRoot = path.join(
            COMMON_ROOT,
            'screen-runtime',
            '.generated',
            modulePathKey(ref.modulePath),
        );
        fs.mkdirSync(generatedRoot, { recursive: true });

        for (const screenId of screenIds) {
            const htmlDir = path.join(generatedRoot, screenId);
            fs.mkdirSync(htmlDir, { recursive: true });
            const mainSrc = screenMainScriptSrc(
                ref.modulePath,
                screenId,
                screenMainFile(ref.modulePath, screenId),
                ref.webAppId,
            );
            const htmlPath = path.join(htmlDir, 'index.html');
            const next = screenHtmlTemplate(mainSrc);
            if (!fs.existsSync(htmlPath) || fs.readFileSync(htmlPath, 'utf8') !== next) {
                fs.writeFileSync(htmlPath, next, 'utf8');
            }
        }
        pruneStaleGeneratedHtml(generatedRoot, screenIds);
    }
}

module.exports = { syncDevEntryHtmlForModules };
