// @ts-check
/// <reference types="node" />
/**
 * Build prod mÃ n hÃ¬nh nhanh â€” common qua import map, esbuild chá»‰ bundle dÆ°á»›i view
 */
const fs = require('fs');
const path = require('path');
const esbuild = require('esbuild');
const { parse, compileScript } = require('@vue/compiler-sfc');
const {
    discoverScreens,
    moduleKeyFromPath,
    moduleSourceRoot,
    screenMainFile,
    screenStyleFile,
    screenViewFile,
    viewBaseFor,
} = require('../../screen-discovery/discover-screen-modules.cjs');
const { COMMON_ROOT } = require('./paths.cjs');
const { createViewScreenViteAliases } = require('../../paths/view-import-paths.cjs');
const { createScreenHtmlHeadLines } = require('../../paths/screen-html-head.cjs');
const { DEFAULT_WEB_APP_ID } = require('../../paths/app-config.cjs');

const UI_SRC = path.join(COMMON_ROOT, 'vue-ui/src');
const DIST_ROOT = path.join(COMMON_ROOT, 'runtime/dist');

const SCREEN_EXTERNALS = [
    'vue',
    '@common/screen',
    'nts.uk.vue.web',
    'nts.uk.vue.web/style.css',
];

const SLOT_I18N_TEXT =
    />([^<]*?)i18n\(\s*(['"])([^'"]+)\2\s*\)([^<]*?)</g;
const ATTR_I18N_TEXT =
    /(\s)(:?)([\w-]+)="i18n\(\s*(['"])([^'"]+)\4\s*\)"/g;
const I18N_IMPORT = "import { i18n } from 'nts.uk.vue.web';";

const { transformScreenBeanVm } = require('../../codegen/transform-screen-bean-vm.cjs');
const { parseBeanScreen } = require('../../codegen/parse-screen-bean.cjs');
const { generateScreenAssetManifest } = require('../../codegen/generate-screen-asset-manifest.cjs');
const { pruneModuleDistFromSource } = require('./prune-screen-dist.cjs');
const { injectScreenViewImports } = require('../../plugins/screen-view-import.cjs');
const {
    getModuleSourceMtime,
    loadBuildManifest,
    recordModuleBuildEngine,
} = require('./screen-build-incremental.cjs');

/** TÃªn class export tá»« ffr001.a.vm.ts */
function screenBeanClassName(modulePath, screenId) {
    const moduleKey = modulePath.replace(/\\/g, '/').replace(/\//g, '');
    return `${moduleKey.charAt(0).toUpperCase()}${moduleKey.slice(1)}${screenId.toUpperCase()}`;
}

/**
 * Entry prod mÃ n chÃ­nh â€” export mountScreen cho soft-nav; HTML script tá»± mount má»™t láº§n.
 * @param {string} modulePath
 * @param {string} screenId
 */
function createProdScreenEntrySource(modulePath, screenId) {
    const moduleKey = modulePath.replace(/\\/g, '/').replace(/\//g, '');
    const vmFile = `${moduleKey}.${screenId}.vm.ts`;
    const className = screenBeanClassName(modulePath, screenId);
    return `import { mountBean } from '@common/screen';
import { ${className} } from './${vmFile}';
import Index from './index.vue';

/** Soft-nav gá»i láº¡i Ä‘Æ°á»£c (dynamic import khÃ´ng re-run side effects). */
export async function mountScreen() {
    return mountBean(${className}, Index);
}

/** Full page load â€” chá»‰ auto-mount khi file nÃ y lÃ  &lt;script type=module src&gt; trong HTML. */
const __ukHtmlEntry =
    typeof document !== 'undefined' &&
    [...document.querySelectorAll('script[type="module"][src]')].some((el) => {
        const src = el.getAttribute('src');
        if (!src) return false;
        try {
            const abs = new URL(src, document.baseURI).href;
            return abs === import.meta.url || import.meta.url.endsWith(new URL(src, document.baseURI).pathname);
        } catch {
            return false;
        }
    });
if (__ukHtmlEntry) {
    void mountScreen().catch((err) => {
        console.error('[Bean] mount failed (${modulePath}/${screenId})', err);
    });
}
`;
}

/**
 * Entry prod mÃ n phá»¥ (registerOnly) â€” @Bean + export Index cho loadScreenVm (khÃ´ng mountBean).
 * @param {string} modulePath
 * @param {string} screenId
 */
function createModalScreenEntrySource(modulePath, screenId) {
    const moduleKey = modulePath.replace(/\\/g, '/').replace(/\//g, '');
    const vmFile = `${moduleKey}.${screenId}.vm.ts`;
    return `import './${vmFile}';
import Index from './index.vue';

export default Index;
`;
}

/** Template â€” chuyá»ƒn i18n('KEY') sang biá»ƒu thá»©c Vue + bind prop */
function transformVmI18n(code) {
    let next = code.replace(
        /(<template[^>]*>)([\s\S]*?)(<\/template>)/i,
        (_all, open, body, close) => {
            let tpl = body.replace(
                SLOT_I18N_TEXT,
                (match, before, quote, key, after) => {
                    if (before.includes('{{') || after.includes('}}')) {
                        return match;
                    }
                    return `>${before}{{ i18n(${quote}${key}${quote}) }}${after}<`;
                },
            );
            tpl = tpl.replace(
                ATTR_I18N_TEXT,
                (match, sp, bind, attr, quote, key) => {
                    if (bind === ':') {
                        return match;
                    }
                    return `${sp}:${attr}="i18n(${quote}${key}${quote})"`;
                },
            );
            return `${open}${tpl}${close}`;
        },
    );
    if (/\bi18n\s*\(/.test(next) && !/import\s*\{[^}]*\bi18n\b/.test(next)) {
        next = next.replace(/(<script\s+setup[^>]*>)/i, `$1\n${I18N_IMPORT}`);
    }
    return next;
}

const SAFE_NTS_UK_IMPORTS = new Set(['i18n', 'useI18nText', 'getMessage', 'resolveI18nKey']);

/** Chá»‰ i18n tá»« import map â€” esbuild external, khÃ´ng cáº§n Vite full */
function hasHeavyNtsUkImport(text) {
    const blocks = [...text.matchAll(/import\s*\{([^}]+)\}\s*from\s*['"]nts\.uk\.vue\.web['"]/g)];
    if (blocks.length === 0) {
        return /from\s+['"]nts\.uk\.vue\.web(?:\/|['"])/.test(text);
    }
    for (const block of blocks) {
        const names = block[1]
            .split(',')
            .map((part) => part.trim().split(/\s+as\s+/i).pop().trim())
            .filter(Boolean);
        if (names.some((name) => !SAFE_NTS_UK_IMPORTS.has(name))) {
            return true;
        }
    }
    return false;
}

function createImportMapJson() {
    const { createScreenImportMapObject } = require('./screen-importmap.cjs');
    return createScreenImportMapObject();
}

/** @param {string} filePath @param {string} source */
function compileVueSfc(filePath, source) {
    const code = injectScreenViewImports(transformVmI18n(source), filePath);
    const { descriptor, errors } = parse(code, { filename: filePath });
    if (errors.length > 0) {
        throw new Error(`${filePath}: ${errors[0].message}`);
    }
    if (!descriptor.scriptSetup && !descriptor.script) {
        throw new Error(`${filePath}: script setup ãŒå¿…è¦ã§ã™`);
    }

    const compiled = compileScript(descriptor, {
        id: filePath.replace(/\\/g, '/'),
        inlineTemplate: true,
    });

    let js = compiled.content;
    for (const style of descriptor.styles) {
        if (style.src) {
            const stylePath = path.resolve(path.dirname(filePath), style.src).replace(/\\/g, '/');
            js += `\nimport ${JSON.stringify(stylePath)};`;
        } else if (style.content.trim()) {
            throw new Error(`${filePath}: ã‚¤ãƒ³ãƒ©ã‚¤ãƒ³ style ã¯ Vite ãƒ“ãƒ«ãƒ‰ã‚’ä½¿ç”¨ã—ã¦ãã ã•ã„`);
        }
    }
    return js;
}

function createVuePlugin() {
    return {
        name: 'uk-screen-vue',
        setup(build) {
            build.onLoad({ filter: /\.vue$/ }, (args) => {
                console.error('[DEBUG-LOAD-VUE]', args.path);
                const source = fs.readFileSync(args.path, 'utf8');
                const contents = compileVueSfc(args.path, source);
                const resolveDir = path.dirname(args.path);
                return { contents, loader: 'ts', resolveDir };
            });
            build.onLoad({ filter: /\.vm\.ts$/ }, (args) => {
                let source = fs.readFileSync(args.path, 'utf8');
                const transformed = transformScreenBeanVm(source);
                if (transformed) {
                    source = transformed;
                }
                // Prod mountBean â€” khÃ´ng auto-bootstrap (trÃ¡nh loadScreenVm song song)
                source = source.replace(
                    /markScreenVmHtmlEntry\s*\(\s*import\.meta\.url\s*\)/g,
                    "markScreenVmHtmlEntry('prod:mount-bean')",
                );
                return { contents: source, loader: 'ts' };
            });
        },
    };
}

/**
 * Báº¯t buá»™c Vite â€” component .vue local hoáº·c import trá»±c tiáº¿p nts.uk.vue.web
 * @param {string} webappRoot
 * @param {string} modulePath
 */
function moduleNeedsFullVite(webappRoot, modulePath) {
    const moduleRoot = moduleSourceRoot(webappRoot, modulePath);
    if (!fs.existsSync(moduleRoot)) {
        return true;
    }

    const sourceMtime = getModuleSourceMtime(webappRoot, modulePath);
    const manifest = loadBuildManifest();
    const cached = /** @type {{ sourceMtime?: number, buildEngine?: string } | undefined} */ (
        manifest?.modules?.[modulePath]
    );
    if (cached?.buildEngine && cached.sourceMtime === sourceMtime) {
        return cached.buildEngine === 'vite';
    }

    /** @param {string} dir */
    function walk(dir) {
        for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
            if (ent.name.startsWith('.') || ent.name === 'node_modules') {
                continue;
            }
            const full = path.join(dir, ent.name);
            if (ent.isDirectory()) {
                if (walk(full)) {
                    return true;
                }
                continue;
            }
            if (!/\.(ts|vue)$/.test(ent.name)) {
                continue;
            }
            if (ent.name.endsWith('.vue') && ent.name !== screenViewFile()) {
                return true;
            }
            const text = fs.readFileSync(full, 'utf8');
            if (hasHeavyNtsUkImport(text)) {
                return true;
            }
        }
        return false;
    }

    return walk(moduleRoot);
}

/**
 * @param {string} webappRoot
 * @param {string} modulePath
 */
async function buildModuleFast(webappRoot, modulePath) {
    const moduleRoot = moduleSourceRoot(webappRoot, modulePath);
    const screenIds = discoverScreens(moduleRoot, modulePath);
    if (screenIds.length === 0) {
        throw new Error(`No screens in ${modulePath}`);
    }

    const viewBase = viewBaseFor(modulePath);
    const distModuleDir = path.join(DIST_ROOT, modulePath.replace(/\\/g, '/'));
    const assetsDir = path.join(distModuleDir, 'assets');
    fs.mkdirSync(assetsDir, { recursive: true });

    for (const screenId of screenIds) {
        const screenDir = path.join(moduleRoot, screenId);
        const vmPath = path.join(screenDir, screenMainFile(modulePath, screenId));
        const vmCode = fs.readFileSync(vmPath, 'utf8');
        const beanMeta = parseBeanScreen(vmCode);
        const registerOnly = beanMeta?.registerOnly ?? false;

        const prodEntryName = `${moduleKeyFromPath(modulePath)}.${screenId}.prod-entry.ts`;
        const prodEntryPath = path.join(screenDir, prodEntryName);
        const entrySource = registerOnly
            ? createModalScreenEntrySource(modulePath, screenId)
            : createProdScreenEntrySource(modulePath, screenId);
        fs.writeFileSync(prodEntryPath, entrySource, 'utf8');

        const viewAliases = Object.fromEntries(
            createViewScreenViteAliases(COMMON_ROOT).map(({ find, replacement }) => [find, replacement]),
        );

        const result = await esbuild.build({
            entryPoints: [prodEntryPath],
            bundle: true,
            format: 'esm',
            platform: 'browser',
            target: 'es2020',
            outdir: assetsDir,
            entryNames: screenId,
            assetNames: `${screenId}-[name]-[hash]`,
            external: SCREEN_EXTERNALS,
            plugins: [createVuePlugin()],
            alias: {
                ...viewAliases,
                '@': `${UI_SRC}/`,
                '@screen': path.join(COMMON_ROOT, 'runtime/src'),
            },
            loader: { '.ts': 'ts' },
            logLevel: 'silent',
            metafile: false,
        });

        if (result.errors.length > 0) {
            throw new Error(result.errors.map((e) => e.text).join('\n'));
        }

        fs.unlinkSync(prodEntryPath);

        const cssOut = path.join(assetsDir, `${screenId}.css`);
        const cssGenerated = fs.readdirSync(assetsDir).filter((n) => n.startsWith(`${screenId}-`) && n.endsWith('.css'));
        if (cssGenerated.length > 0) {
            fs.renameSync(path.join(assetsDir, cssGenerated[0]), cssOut);
        } else {
            const styleSrc = path.join(screenDir, screenStyleFile(modulePath, screenId));
            if (fs.existsSync(styleSrc)) {
                fs.copyFileSync(styleSrc, cssOut);
            }
        }

        // registerOnly â€” chá»‰ chunk modal (loadScreenVm); xÃ³a HTML cÅ© náº¿u cÃ³
        if (registerOnly) {
            const staleHtmlDir = path.join(distModuleDir, screenId);
            if (fs.existsSync(staleHtmlDir)) {
                fs.rmSync(staleHtmlDir, { recursive: true, force: true });
            }
        } else {
            const htmlDir = path.join(distModuleDir, screenId);
            fs.mkdirSync(htmlDir, { recursive: true });
            const cssLink = fs.existsSync(cssOut) && fs.statSync(cssOut).size > 0
                ? `  <link rel="stylesheet" href="${viewBase}assets/${screenId}.css">\n`
                : '';
            const htmlHead = createScreenHtmlHeadLines(DEFAULT_WEB_APP_ID).join('\n  ');
            const html = `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  ${htmlHead}
  <link rel="icon" href="${viewBase}favicon.ico">
  <title>UK Screen</title>
  <script type="module" crossorigin src="${viewBase}assets/${screenId}.js"></script>
${cssLink}</head>
<body>
  <div id="app"></div>
</body>
</html>
`;
            fs.writeFileSync(path.join(htmlDir, 'index.html'), html, 'utf8');
        }
    }

    pruneModuleDistFromSource(webappRoot, modulePath);

    if (process.env.UK_DEFER_MANIFEST !== '1') {
        generateScreenAssetManifest();
    }

    const nestedCommon = path.join(distModuleDir, 'common');
    if (fs.existsSync(nestedCommon)) {
        fs.rmSync(nestedCommon, { recursive: true, force: true });
    }
}

module.exports = {
    buildModuleFast,
    moduleNeedsFullVite,
    recordModuleBuildEngine,
    createProdScreenEntrySource,
    createModalScreenEntrySource,
    transformVmI18n,
    hasHeavyNtsUkImport,
    screenBeanClassName,
    createImportMapJson,
};

