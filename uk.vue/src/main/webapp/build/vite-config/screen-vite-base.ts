/// <reference types="node" />
/**
 * Vite dev/build â€” quy Æ°á»›c path xem build/paths/dev-urls.ts.
 *
 * dev:  base=/  â†’ assets lÃ  /common/..., /view/... (khÃ´ng gáº¯n viewBase)
 * prod: base=viewBase â†’ build output
 */
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { resolve, dirname } from 'node:path';
import type { Plugin, UserConfigExport } from 'vite';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { discoverScreens, discoverHtmlScreens, syncEntryHtml, moduleProdEntryHtmlRoot } from '../screen-discovery/discover-screens';
import {
    DEFAULT_WEB_APP_ID,
    viewBaseFor,
    webApiBaseFor,
    type WebAppId,
} from '../../screen-runtime/src/url/view-routing';
import {
    getWebappRootForModule,
    resolveWebAppIdForModule,
    resolveModuleDef,
    resolveModuleRoot,
} from '../screen-discovery/screen-modules';
import {
    createViteAliasesForDev,
    createViteAliasesForProdBuild,
    moduleDistDir,
    moduleGeneratedDir,
    generatedHtmlEntry,
    COMMON_PATHS,
    VITE_RESOLVE_EXTENSIONS,
} from '../paths/common-paths';
import { createScreenBeanVmPlugin } from '../plugins/screen-bean-vm-plugin';
import { createScreenViewImportPlugin } from '../plugins/screen-view-import-plugin';
import { createVmI18nTemplatePlugin } from '../plugins/vm-i18n-template-plugin';
import { createVueMissingStyleGuardPlugin } from '../plugins/vue-missing-style-guard-plugin';
import { createHubCommonDevPlugin, toViteFsUrl } from '../plugins/hub-common-dev-plugin';
import { createHubCommonImportRewritePlugin } from '../plugins/hub-common-import-rewrite-plugin';
import {
    createServePrebuiltCommonPlugin,
    useViteSourcePlatform,
} from '../plugins/serve-prebuilt-common-plugin';

const requireCjs = createRequire(import.meta.url);
const { DEV_HOST } = requireCjs('../cli/lib/paths.cjs');
const { generateScreenAssetManifest } = requireCjs(
    resolve(dirname(fileURLToPath(import.meta.url)), '../codegen/generate-screen-asset-manifest.cjs'),
) as { generateScreenAssetManifest: () => { written: number } };
const { createScreenHtmlHeadLines } = requireCjs(
    resolve(dirname(fileURLToPath(import.meta.url)), '../paths/screen-html-head.cjs'),
) as { createScreenHtmlHeadLines: (appId?: string) => string[] };
const { springPortFor } = requireCjs(
    resolve(dirname(fileURLToPath(import.meta.url)), '../config/webapp-ports.cjs'),
) as { springPortFor: (webAppId: string, profile?: string) => number };
const { getWebAppDef, webappRootForApp, screenModulesFor } = requireCjs(
    resolve(dirname(fileURLToPath(import.meta.url)), '../config/webapps.cjs'),
) as {
    getWebAppDef: (commonRoot: string, webAppId: string) => object;
    webappRootForApp: (commonRoot: string, webAppId: string) => string;
    screenModulesFor: (commonRoot: string, webAppId: string) => string[];
};
const { defaultDevPortForWebApp } = requireCjs(
    resolve(dirname(fileURLToPath(import.meta.url)), '../screen-discovery/discover-screen-modules.cjs'),
) as { defaultDevPortForWebApp: (webAppId: string) => number };

const { uiPublicDir, commonRoot, commonNodeModules, viteCacheDir } = COMMON_PATHS;

const SCREEN_BUILD_EXTERNALS = new Set([
    '@common/screen',
    'nts.uk.vue.web',
    'nts.uk.vue.web/style.css',
    'vue',
]);

const { uiSrcRoot, screenPackageRoot, commonBundleJs, commonBundleCss, uiEntry } = COMMON_PATHS;

/**
 * Dev optimizeDeps.
 * KhÃ´ng prebundle `vue` â€” pháº£i cÃ¹ng instance vá»›i common.bundle (`from "vue"` â†’ importmap
 * vue.runtime.esm-bundler.js). Prebundle deps/vue.js â†’ dual Vue â†’ mount tráº¯ng.
 */
function createDevOptimizeDeps() {
    const source = useViteSourcePlatform();
    return {
        // Chá» prebundle xong trÆ°á»›c request Ä‘áº§u â€” trÃ¡nh transform on-the-fly hÃ ng phÃºt
        holdUntilCrawlEnd: true,
        include: ['dayjs', 'katex'],
        exclude: source
            ? ['vue']
            : ['vue', 'nts.uk.vue.web', '@common/screen'],
        ...(source
            ? {
                  // Crawl platform source má»™t láº§n khi Vite start
                  entries: [uiEntry, resolve(screenPackageRoot, 'index.ts')],
              }
            : {}),
    };
}

function viteDevLogLevel(): 'info' | 'warn' | 'error' {
    if (process.env.UK_BUILD_VERBOSE === '1') {
        return 'info';
    }
    if (process.env.UK_QUIET_STARTUP === '1') {
        return 'error';
    }
    return 'warn';
}

/** Build prod mÃ n hÃ¬nh â€” common / UI qua import map, chá»‰ bundle dÆ°á»›i view */
function isScreenBuildExternal(id: string): boolean {
    if (SCREEN_BUILD_EXTERNALS.has(id)) {
        return true;
    }
    const normalized = id.replace(/\\/g, '/');
    if (normalized.includes('/dist-runtime/common.bundle')) {
        return true;
    }
    if (normalized.includes('/vue-ui/')) {
        return true;
    }
    const uiRoot = uiSrcRoot.replace(/\\/g, '/');
    const screenRoot = screenPackageRoot.replace(/\\/g, '/');
    if (normalized === uiRoot || normalized.startsWith(`${uiRoot}/`)) {
        return true;
    }
    if (normalized.startsWith(`${screenRoot}/`)) {
        if (normalized.includes('/.generated/') || normalized.includes('/dist/')) {
            return false;
        }
        return true;
    }
    if (normalized === commonBundleJs.replace(/\\/g, '/') || normalized === commonBundleCss.replace(/\\/g, '/')) {
        return true;
    }
    return false;
}

function isScreenProdBuild(): boolean {
    const ev = process.env.npm_lifecycle_event;
    return process.argv.includes('build')
        || ev === 'build'
        || ev === 'screen:build'
        || ev === 'screen:build:all'
        || ev === 'demo:build';
}

/** HTML prod â€” importmap already first inside createScreenHtmlHeadLines */
function createScreenProdImportMapPlugin(webAppId: string): Plugin {
    const headInject = createScreenHtmlHeadLines(webAppId).join('\n  ');

    return {
        name: 'screen-prod-importmap',
        apply: 'build',
        transformIndexHtml(html) {
            // Avoid double-inject if entry HTML already has importmap
            if (/type\s*=\s*["']importmap["']/i.test(html)) {
                return html;
            }
            return html.replace('<head>', `<head>\n  ${headInject}`);
        },
    };
}

/**
 * Sau prod build â€” Ä‘áº£m báº£o HTML á»Ÿ dist/{module}/{screenId}/index.html.
 * Dev entry trÃªn hub â†’ Vite thÆ°á»ng output pháº³ng; legacy junction â†’ nested common/screen-runtime/.generated/.
 */
function createFlattenScreenDistPlugin(
    modulePath: string,
    screenIds: string[],
    distRoot: string,
): Plugin {
    const key = modulePath.replace(/\\/g, '/').replace(/\//g, '-');
    const nestedCandidates = [
        resolve(distRoot, 'common/screen-runtime/.generated', key),
        resolve(distRoot, 'screen-runtime/.generated', key),
    ];

    return {
        name: 'flatten-screen-dist',
        apply: 'build',
        closeBundle() {
            for (const screenId of screenIds) {
                const destDir = resolve(distRoot, screenId);
                const dest = resolve(destDir, 'index.html');
                if (fs.existsSync(dest)) {
                    continue;
                }
                for (const nestedBase of nestedCandidates) {
                    const nestedSrc = resolve(nestedBase, screenId, 'index.html');
                    if (!fs.existsSync(nestedSrc)) {
                        continue;
                    }
                    fs.mkdirSync(destDir, { recursive: true });
                    fs.renameSync(nestedSrc, dest);
                    break;
                }
            }
            for (const nestedName of ['common', 'screen-runtime'] as const) {
                const nestedDir = resolve(distRoot, nestedName);
                if (fs.existsSync(nestedDir)) {
                    fs.rmSync(nestedDir, { recursive: true, force: true });
                }
            }
        },
    };
}

function createRegenerateManifestPlugin(): Plugin {
    return {
        name: 'regenerate-screen-asset-manifest',
        apply: 'build',
        closeBundle() {
            if (process.env.UK_DEFER_MANIFEST !== '1') {
                generateScreenAssetManifest();
            }
        },
    };
}

/** Gateway :8085 â€” HMR qua IPv4 loopback (trÃ¡nh hang localhost â†’ ::1) */
function gatewayHmrConfig(proxyPort: string | undefined): {
    hmr: false | { host: string; clientPort: number };
    origin?: string;
} | Record<string, never> {
    if (!proxyPort) {
        return {};
    }
    const origin = `http://${DEV_HOST}:${proxyPort}`;
    if (process.env.UK_DISABLE_GATEWAY_HMR === '1') {
        return { hmr: false, origin };
    }
    return {
        origin,
        hmr: {
            host: DEV_HOST,
            clientPort: Number(proxyPort),
        },
    };
}
/** KhÃ´ng full reload khi prebuilt common.bundle thay Ä‘á»•i */
function createIgnoreCommonBundleHmrPlugin(): Plugin {
    return {
        name: 'ignore-common-bundle-hmr',
        handleHotUpdate({ file }) {
            const norm = file.replace(/\\/g, '/');
            if (
                norm.includes('dist-runtime/common.bundle')
                || norm.includes('/screen-runtime/dist-runtime/')
                || norm.includes('/vue-ui/dist/')
            ) {
                return [];
            }
        },
    };
}

/** Prod build root=hub â€” HTML entry script `/view/...` trá» vá» product webapp/view */
function createProductViewRootResolvePlugin(webappRoot: string): Plugin {
    return {
        name: 'product-view-root-resolve',
        apply: 'build',
        enforce: 'pre',
        resolveId(source) {
            const norm = source.replace(/\\/g, '/');
            if (!norm.startsWith('/view/')) {
                return null;
            }
            return resolve(webappRoot, norm.slice(1));
        },
    };
}

/** browser URL â†’ hub `.generated/.../index.html` (há»— trá»£ full + legacy /view/) */
function createViewRoutingPlugin(
    viewBase: string,
    modulePath: string,
    defaultScreenId?: string,
): Plugin {
    const normalizedModule = modulePath.replace(/\\/g, '/').replace(/^\/+|\/+$/g, '');
    const legacyViewBase = `/view/${normalizedModule}/`;

    function matchViewBase(pathOnly: string): string | null {
        if (pathOnly.startsWith(viewBase)) {
            return viewBase;
        }
        if (pathOnly.startsWith(legacyViewBase)) {
            return legacyViewBase;
        }
        return null;
    }

    return {
        name: 'view-routing',
        configureServer(server) {
            server.middlewares.use((req, res, next) => {
                if (req.headers['accept'] === 'text/x-vite-ping') {
                    res.writeHead(204);
                    res.end();
                    return;
                }

                const raw = req.url ?? '';
                const pathOnly = raw.split('?')[0].split('#')[0];
                const suffix = raw.slice(pathOnly.length);
                const matchedBase = matchViewBase(pathOnly);

                if (!matchedBase) {
                    next();
                    return;
                }

                const remainder = pathOnly.slice(matchedBase.length).replace(/\/$/, '');

                if (
                    remainder.startsWith('@')
                    || remainder.startsWith('__vite')
                    || remainder.startsWith('node_modules/')
                ) {
                    next();
                    return;
                }

                if (!remainder) {
                    if (defaultScreenId) {
                        res.writeHead(302, { Location: `${matchedBase}${defaultScreenId}/${suffix}` });
                        res.end();
                        return;
                    }
                    next();
                    return;
                }

                const screen = remainder.split('/')[0];

                if (pathOnly === `${matchedBase}${screen}`) {
                    res.writeHead(302, { Location: `${matchedBase}${screen}/${suffix}` });
                    res.end();
                    return;
                }

                if (remainder.includes('.')) {
                    next();
                    return;
                }

                req.url = `${toViteFsUrl(generatedHtmlEntry(modulePath, screen))}${suffix}`;
                next();
            });
        },
    };
}

/**
 * Module product (programs.json) + catalog demo/001 trÃªn Vite webapp fn.
 * Demo khÃ´ng vÃ o product WAR; chá»‰ gáº¯n á»Ÿ createWebAppViteConfig (dev) Ä‘á»ƒ
 * http://127.0.0.1:8085/.../view/demo/001/a/ khÃ´ng 404.
 */
function listWebAppModulePaths(webAppId: string): string[] {
    const paths = screenModulesFor(commonRoot, webAppId);
    if (webAppId !== 'fn' || paths.includes('demo/001')) {
        return paths;
    }
    try {
        const webappRoot = webappRootForApp(commonRoot, webAppId);
        resolveModuleDef('demo/001', webappRoot);
        return [...paths, 'demo/001'];
    } catch {
        return paths;
    }
}

/** Dev stack â€” má»™t Vite / webapp; má»i screenModules dÃ¹ng chung port (vd fn: ffr/001 + ffr/003) */
export function createWebAppViteConfig(webAppId: string): UserConfigExport {
    const webappRoot = webappRootForApp(commonRoot, webAppId);
    const webappConfigDir = resolve(commonRoot, 'config');
    const modulePaths = listWebAppModulePaths(webAppId);
    if (modulePaths.length === 0) {
        throw new Error(`No ProgramsManager modules for webApp: ${webAppId} â€” npm run uk -- sync`);
    }

    const vitePort = Number(process.env.SCREEN_VITE_PORT ?? defaultDevPortForWebApp(webAppId));
    const springPort = springPortFor(webAppId, 'dev');
    const moduleCacheDir = resolve(viteCacheDir, 'screens', `webapp-${webAppId}`);
    const viewPlugins: Plugin[] = [];
    let screenCount = 0;

    for (const modulePath of modulePaths) {
        const moduleDef = resolveModuleDef(modulePath, webappRoot);
        const moduleRoot = resolveModuleRoot(moduleDef.modulePath, webappRoot);
        const screenIds = discoverScreens(moduleRoot, moduleDef.modulePath);
        const htmlScreenIds = discoverHtmlScreens(moduleRoot, moduleDef.modulePath);
        const generatedRoot = moduleGeneratedDir(moduleDef.modulePath);
        const viewBase = viewBaseFor(moduleDef.modulePath, webAppId as WebAppId);

        if (screenIds.length === 0) {
            continue;
        }
        screenCount += screenIds.length;

        syncEntryHtml(moduleDef.modulePath, htmlScreenIds, generatedRoot, {
            webAppId: webAppId as WebAppId,
        });
        viewPlugins.push(createViewRoutingPlugin(viewBase, moduleDef.modulePath, screenIds[0]));
    }

    if (screenCount === 0) {
        throw new Error(`No screens for webApp ${webAppId} (${modulePaths.join(', ')})`);
    }

    const proxyPort = process.env.DEV_PROXY_PORT;

    return defineConfig(({ command }) => {
        const isDev = command === 'serve';
        if (!isDev) {
            throw new Error('createWebAppViteConfig is dev-only â€” prod build uses createScreenViteConfig per module');
        }

        return {
            logLevel: viteDevLogLevel(),
            clearScreen: false,
            plugins: [
                createServePrebuiltCommonPlugin(),
                createHubCommonImportRewritePlugin(commonRoot),
                createVueMissingStyleGuardPlugin(),
                vue(),
                createScreenViewImportPlugin(),
                createScreenBeanVmPlugin(),
                createVmI18nTemplatePlugin(),
                ...viewPlugins,
                createHubCommonDevPlugin(commonRoot),
                createIgnoreCommonBundleHmrPlugin(),
            ],
            base: '/',
            root: webappRoot,
            envDir: commonRoot,
            cacheDir: moduleCacheDir,
            publicDir: uiPublicDir,
            resolve: {
                preserveSymlinks: true,
                extensions: [...VITE_RESOLVE_EXTENSIONS],
                alias: createViteAliasesForDev(
                    requireCjs('../paths/view-import-paths.cjs').createViewScreenViteAliases(commonRoot),
                ),
                dedupe: ['vue'],
                modules: [commonNodeModules, 'node_modules'],
            },
            optimizeDeps: createDevOptimizeDeps(),
            css: {
                preprocessorOptions: {
                    scss: {
                        silenceDeprecations: ['legacy-js-api'],
                        loadPaths: [commonRoot],
                    },
                },
            },
            server: {
                host: true,
                port: vitePort,
                strictPort: true,
                fs: {
                    allow: [commonRoot, webappRoot, webappConfigDir],
                },
                watch: {
                    ignored: [
                        '**/.generated/**',
                        '**/screen-runtime/dist/**',
                        '**/screen-runtime/dist-runtime/**',
                        '**/vue-ui/dist/**',
                        '**/build/vite-config/**',
                    ],
                },
                ...(proxyPort ? gatewayHmrConfig(proxyPort) : {}),
                proxy: {
                    [webApiBaseFor(webAppId as WebAppId)]: {
                        target: `http://${DEV_HOST}:${springPort}`,
                        changeOrigin: true,
                    },
                },
                ...(useViteSourcePlatform()
                    ? {
                          warmup: {
                              clientFiles: [
                                  uiEntry.replace(/\\/g, '/'),
                                  resolve(screenPackageRoot, 'index.ts').replace(/\\/g, '/'),
                              ],
                          },
                      }
                    : {}),
            },
        };
    });
}

export function createScreenViteConfig(modulePath: string): UserConfigExport {
    const webappRoot = getWebappRootForModule(commonRoot, modulePath);
    const webAppId = resolveWebAppIdForModule(commonRoot, modulePath);
    const webappConfigDir = resolve(commonRoot, 'config');
    const moduleDef = resolveModuleDef(modulePath, webappRoot);
    const moduleRoot = resolveModuleRoot(moduleDef.modulePath, webappRoot);
    const generatedRoot = moduleGeneratedDir(moduleDef.modulePath);
    const distRoot = moduleDistDir(moduleDef.modulePath);
    const viewBase = viewBaseFor(moduleDef.modulePath, webAppId);
    const screenIds = discoverScreens(moduleRoot, moduleDef.modulePath);
    const htmlScreenIds = discoverHtmlScreens(moduleRoot, moduleDef.modulePath);
    const vitePort = Number(process.env.SCREEN_VITE_PORT ?? moduleDef.devPort);
    const springPort = springPortFor(webAppId, 'dev');
    const proxyPort = process.env.DEV_PROXY_PORT;
    const moduleCacheKey = moduleDef.modulePath.replace(/\\/g, '/').replace(/\//g, '-');
    const moduleCacheDir = resolve(viteCacheDir, 'screens', moduleCacheKey);

    if (screenIds.length === 0) {
        throw new Error(
            `No screens found in ${moduleRoot} (expected webapp/view/.../{screenId}/index.vue + *.vm.ts)`,
        );
    }

    const prodBuild = isScreenProdBuild();

    // Prod stubs go under `.prod-entry/` â€” never clobber hub `.generated/{id}/index.html`
    // (those files are served by `uk run` and must keep the vue importmap).
    syncEntryHtml(moduleDef.modulePath, htmlScreenIds, generatedRoot, {
        prodBuild,
        webAppId: prodBuild ? undefined : webAppId,
    });

    const htmlEntryRoot = prodBuild ? moduleProdEntryHtmlRoot(generatedRoot) : generatedRoot;
    const pageInputs = Object.fromEntries(
        htmlScreenIds.map((screenId) => [
            screenId,
            resolve(htmlEntryRoot, screenId, 'index.html'),
        ]),
    );

    return defineConfig(({ command }) => {
        const isDev = command === 'serve';

        return {
            logLevel: isDev ? viteDevLogLevel() : (process.env.UK_BUILD_VERBOSE === '1' ? 'info' : 'warn'),
            clearScreen: false,
            plugins: [
                ...(isDev ? [createServePrebuiltCommonPlugin()] : []),
                createHubCommonImportRewritePlugin(commonRoot),
                createVueMissingStyleGuardPlugin(),
                vue(),
                createScreenViewImportPlugin(),
                createScreenBeanVmPlugin(),
                createVmI18nTemplatePlugin(),
                ...(isDev
                    ? [
                        createViewRoutingPlugin(viewBase, moduleDef.modulePath, screenIds[0]),
                        createHubCommonDevPlugin(commonRoot),
                        createIgnoreCommonBundleHmrPlugin(),
                    ]
                    : [
                        createProductViewRootResolvePlugin(webappRoot),
                        createScreenProdImportMapPlugin(webAppId),
                        createFlattenScreenDistPlugin(moduleDef.modulePath, htmlScreenIds, distRoot),
                        createRegenerateManifestPlugin(),
                    ]),
            ],
            base: isDev ? '/' : viewBase,
            root: isDev ? webappRoot : commonRoot,
            // .env / optimizeDeps theo common (trÃ¡nh láº¥y ~/.node_modules á»Ÿ thÆ° má»¥c cha webapp)
            envDir: commonRoot,
            cacheDir: moduleCacheDir,
            publicDir: uiPublicDir,
            resolve: {
                preserveSymlinks: true,
                extensions: [...VITE_RESOLVE_EXTENSIONS],
                alias: isDev
                    ? createViteAliasesForDev(
                        requireCjs('../paths/view-import-paths.cjs').createViewScreenViteAliases(commonRoot),
                    )
                    : createViteAliasesForProdBuild(
                        requireCjs('../paths/view-import-paths.cjs').createViewScreenViteAliases(commonRoot),
                    ),
                dedupe: ['vue'],
                modules: [commonNodeModules, 'node_modules'],
            },
            optimizeDeps: isDev ? createDevOptimizeDeps() : { include: ['vue', 'dayjs', 'katex'] },
            css: {
                preprocessorOptions: {
                    scss: {
                        silenceDeprecations: ['legacy-js-api'],
                        loadPaths: [commonRoot],
                    },
                },
            },
            build: {
                outDir: distRoot,
                emptyOutDir: true,
                copyPublicDir: false,
                sourcemap: false,
                reportCompressedSize: false,
                cssMinify: true,
                modulePreload: false,
                rollupOptions: {
                    input: pageInputs,
                    ...(isDev
                        ? {}
                        : {
                            external: isScreenBuildExternal,
                        }),
                },
            },
            server: {
                host: true,
                port: vitePort,
                strictPort: true,
                fs: {
                    allow: [commonRoot, webappRoot, webappConfigDir],
                },
                watch: {
                    ignored: [
                        '**/.generated/**',
                        '**/screen-runtime/dist/**',
                        '**/screen-runtime/dist-runtime/**',
                        '**/vue-ui/dist/**',
                        '**/build/vite-config/**',
                    ],
                },
                ...(proxyPort ? gatewayHmrConfig(proxyPort) : {}),
                proxy: {
                    [webApiBaseFor(webAppId)]: {
                        target: `http://${DEV_HOST}:${springPort}`,
                        changeOrigin: true,
                    },
                },
                ...(isDev && useViteSourcePlatform()
                    ? {
                          warmup: {
                              clientFiles: [
                                  uiEntry.replace(/\\/g, '/'),
                                  resolve(screenPackageRoot, 'index.ts').replace(/\\/g, '/'),
                              ],
                          },
                      }
                    : {}),
            },
        };
    });
}

export { COMMON_PATHS, getWebappRootForModule, resolveWebAppIdForModule };
