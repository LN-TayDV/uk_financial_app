/// <reference types="node" />
import fs from 'fs';
import path from 'path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'url';
import { screenMainFile } from './screen-naming';
import { webAppName, type WebAppId } from '../../screen-runtime/src/url/view-routing';

const require = createRequire(import.meta.url);
const buildDir = path.dirname(fileURLToPath(import.meta.url));
const core = require(path.join(buildDir, 'discover-screen-modules.cjs')) as {
    discoverScreens: (moduleRoot: string, modulePath: string) => string[];
    discoverHtmlScreens: (moduleRoot: string, modulePath: string) => string[];
};

/** Cho Vite — danh sách screen id dưới module (a, b, …) */
export function discoverScreens(moduleRoot: string, modulePath: string): string[] {
    return core.discoverScreens(moduleRoot, modulePath);
}

/** HTML entry — bỏ registerOnly (modal) */
export function discoverHtmlScreens(moduleRoot: string, modulePath: string): string[] {
    return core.discoverHtmlScreens(moduleRoot, modulePath);
}

export type SyncEntryHtmlOptions = {
    /**
     * prod Vite build — common.bundle.css do import map plugin inject nên
     * không đưa vào entry HTML (nếu có thì Vite rebundle 173KB mỗi màn hình)
     */
    prodBuild?: boolean;
    /** Dev gateway — script src có prefix nts.uk.*.web (giống URL trình duyệt) */
    webAppId?: WebAppId;
};

/**
 * Prod Vite staging under `.generated/{module}/.prod-entry/` —
 * NEVER overwrite live hub entries (`{screenId}/index.html`) that `uk run` serves.
 */
export function moduleProdEntryHtmlRoot(generatedRoot: string): string {
    return path.join(generatedRoot, '.prod-entry');
}

/** HTML entry — prodBuild writes under `.prod-entry`; otherwise live `.generated/{screenId}` */
export function syncEntryHtml(
    modulePath: string,
    screenIds: string[],
    generatedRoot: string,
    options?: SyncEntryHtmlOptions,
): void {
    const htmlRoot =
        options?.prodBuild === true ? moduleProdEntryHtmlRoot(generatedRoot) : generatedRoot;
    fs.mkdirSync(htmlRoot, { recursive: true });

    for (const screenId of screenIds) {
        const htmlDir = path.join(htmlRoot, screenId);
        fs.mkdirSync(htmlDir, { recursive: true });
        const mainSrc = screenMainScriptSrc(
            modulePath,
            screenId,
            screenMainFile(modulePath, screenId),
            options,
        );
        const htmlPath = path.join(htmlDir, 'index.html');
        const next = screenHtmlTemplate(mainSrc, options?.prodBuild === true);
        if (!fs.existsSync(htmlPath) || fs.readFileSync(htmlPath, 'utf8') !== next) {
            fs.writeFileSync(htmlPath, next, 'utf8');
        }
    }

    pruneStaleGeneratedHtml(htmlRoot, screenIds);
}

/** Xóa HTML dev của màn đã gỡ / đổi tên */
function pruneStaleGeneratedHtml(generatedRoot: string, activeScreenIds: string[]): void {
    if (!fs.existsSync(generatedRoot)) {
        return;
    }
    const active = new Set(activeScreenIds);
    for (const entry of fs.readdirSync(generatedRoot, { withFileTypes: true })) {
        // Keep `.prod-entry` staging (and any other dot-dirs) out of prune
        if (!entry.isDirectory() || entry.name.startsWith('.') || active.has(entry.name)) {
            continue;
        }
        fs.rmSync(path.join(generatedRoot, entry.name), { recursive: true, force: true });
    }
}

function screenMainRelPath(modulePath: string, screenId: string, mainFile: string): string {
    const normalized = modulePath.replace(/\\/g, '/').replace(/^\/+|\/+$/g, '');
    return `view/${normalized}/${screenId}/${mainFile}`;
}

function screenMainScriptSrc(
    modulePath: string,
    screenId: string,
    mainFile: string,
    options?: SyncEntryHtmlOptions,
): string {
    const rel = screenMainRelPath(modulePath, screenId, mainFile);
    if (options?.prodBuild || !options?.webAppId) {
        return `/${rel}`;
    }
    return `/${webAppName(options.webAppId)}/${rel}`;
}

/** Vite-only — inject loadDevScreenView vào prebuilt common.bundle */
const DEV_SCREEN_LOADER_SRC =
    '/common/screen-runtime/src/mvvm/view/loaders/register-vite-dev-screen-loader.ts';

const {
    createScreenImportMapScriptTag,
    createScreenResourceHeadLines,
} = require(path.join(buildDir, '../cli/lib/screen-importmap.cjs')) as {
    createScreenImportMapScriptTag: () => string;
    createScreenResourceHeadLines: () => string[];
};

function screenHtmlTemplate(mainScriptSrc: string, prodBuild = false): string {
    /**
     * Dev: importmap FIRST, then CSS/modulepreload.
     * Spec: modulepreload before importmap → map ignored → bare "vue" fails.
     */
    const importMap = createScreenImportMapScriptTag();
    const resources = createScreenResourceHeadLines().join('\n  ');
    const devHead = prodBuild
        ? ''
        : `  ${importMap}
  ${resources}
`;
    // Hai thẻ script[src] — giữ isScreenVmHtmlEntry (khớp *.vm.ts); module chạy theo thứ tự
    const bodyScripts = prodBuild
        ? `  <script type="module" src="${mainScriptSrc}"></script>`
        : `  <script type="module" src="${DEV_SCREEN_LOADER_SRC}"></script>
  <script type="module" src="${mainScriptSrc}"></script>`;
    return `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="icon" href="/favicon.ico">
${devHead}  <script>window.__UK_SOFT_NAV__=true;</script>
  <title>UK Screen</title>
</head>
<body>
  <div id="app"></div>
${bodyScripts}
</body>
</html>
`;
}
