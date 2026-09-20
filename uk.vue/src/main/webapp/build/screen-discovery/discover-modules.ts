/// <reference types="node" />
/**
 * Discovery re-export â€” single source: discover-screen-modules.cjs
 */
import { createRequire } from 'node:module';
import path from 'path';
import { fileURLToPath } from 'url';

const require = createRequire(import.meta.url);
const buildDir = path.dirname(fileURLToPath(import.meta.url));
const core = require(path.join(buildDir, 'discover-screen-modules.cjs'));

export const {
    WEB_APP_NAME,
    DEFAULT_WEB_APP_ID,
    webAppName,
    discoverModules,
    isModuleRoot,
    normalizeModulePath,
    assertModuleExists,
    defaultDevPortFor,
    viewBaseFor,
    webApiBaseFor,
    webappViewRoot,
    moduleSourceRoot,
    getWebappRoot,
    getWebappRootForModule,
    resolveWebAppIdForModule,
} = core;
