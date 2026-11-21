// @ts-check
/**
 * Kiá»ƒm tra tsconfig â€” SSOT uk.vue hub. Product WAR: view/ only (khÃ´ng config).
 */
const fs = require('fs');
const path = require('path');
const { COMMON_ROOT } = require('./lib/paths.cjs');
const { listWebappRoots, getWebAppDef, screenModulesFor } = require('../config/webapps.cjs');
const { loadTsPathsJson } = require('../typescript/load-ts-paths.cjs');

const PATH_MARKERS = ['"@common/screen"', '"@/*"'];
const ALLOW_DUP_PATHS = new Set([
    path.normalize(path.join(COMMON_ROOT, 'build/typescript/ts-config.base.json')),
    path.normalize(path.join(COMMON_ROOT, 'build/typescript/ts-config-ui-test.json')),
    path.normalize(path.join(COMMON_ROOT, 'build/typescript/ts-config-tgrid-test.json')),
]);

const HUB_MUST_EXTEND = [
    'tsconfig.json',
    'runtime/tsconfig.json',
    'vue-ui/tsconfig.json',
    'build/tsconfig.json',
    'build/typescript/ts-config-view.json',
];

const PRODUCT_FORBIDDEN = [
    'config',
    'view/tsconfig.json',
    'view/jsconfig.json',
    'view/env.d.ts',
];

const errors = [];

function readJson(file) {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function walkConfigs(dir, acc = []) {
    if (!fs.existsSync(dir)) return acc;
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
        if (ent.name === 'node_modules' || ent.name === 'dist' || ent.name === '.tools') continue;
        const full = path.join(dir, ent.name);
        if (ent.isDirectory()) {
            walkConfigs(full, acc);
        } else if (/^(tsconfig|jsconfig)(.*)?\.json$/i.test(ent.name)) {
            acc.push(full);
        }
    }
    return acc;
}

function checkMustExtend(rootDir, relPaths, label) {
    for (const rel of relPaths) {
        const full = path.join(rootDir, rel);
        if (!fs.existsSync(full)) {
            errors.push(`[${label}] Missing config: ${rel}`);
            continue;
        }
        const json = readJson(full);
        if (!json.extends) {
            errors.push(`[${label}] ${rel} must use "extends" (no inline paths)`);
        }
    }
}

function checkProductWebappClean(entry) {
    for (const rel of PRODUCT_FORBIDDEN) {
        const full = path.join(entry.webappRoot, rel);
        if (fs.existsSync(full)) {
            errors.push(
                `[${entry.webAppId}] forbidden in product webapp: ${rel} â€” config/routing thuá»™c uk.vue hub`,
            );
        }
    }
}

try {
    loadTsPathsJson(COMMON_ROOT);
} catch (e) {
    errors.push(String(e.message || e));
}

checkMustExtend(COMMON_ROOT, HUB_MUST_EXTEND, 'hub');

const generatedViewTs = path.join(COMMON_ROOT, 'build/typescript/ts-config-product-views.generated.json');
if (!fs.existsSync(generatedViewTs)) {
    errors.push('Missing build/typescript/ts-config-product-views.generated.json â€” run npm run uk -- sync');
}

const monorepoViewTs = path.join(
    require('../config/webapps.cjs').monorepoRootFromCommonRoot(COMMON_ROOT),
    'tsconfig.product-views.json',
);
if (!fs.existsSync(monorepoViewTs)) {
    errors.push('Missing tsconfig.product-views.json at monorepo root â€” run npm run uk -- sync');
} else {
    const mono = readJson(monorepoViewTs);
    if (!mono.extends || !String(mono.extends).includes('ts-config-modules/all.json')) {
        errors.push('tsconfig.product-views.json must extend uk.vue ts-config-modules/all.json');
    }
}

const { moduleRoot } = require('../config/webapps.cjs');
for (const entry of listWebappRoots(COMMON_ROOT, { vueOnly: true, webAppId: 'all' })) {
    const gradleRoot = moduleRoot(COMMON_ROOT, entry.webAppId);
    const moduleTs = path.join(gradleRoot, 'tsconfig.json');
    const moduleJs = path.join(gradleRoot, 'jsconfig.json');
    if (!fs.existsSync(moduleTs)) {
        errors.push(`[${entry.webAppId}] Missing Gradle module tsconfig.json â€” run npm run uk -- sync`);
        continue;
    }
    if (!fs.existsSync(moduleJs)) {
        errors.push(`[${entry.webAppId}] Missing Gradle module jsconfig.json â€” run npm run uk -- sync`);
        continue;
    }
    const json = readJson(moduleTs);
    const extendsPath = String(json.extends || '');
    if (!extendsPath.includes('ts-config-modules/') || !extendsPath.endsWith(`/${entry.webAppId}.json`)) {
        errors.push(`[${entry.webAppId}] tsconfig.json must extend uk.vue ts-config-modules/${entry.webAppId}.json`);
    }
    if (json.include && json.include.length > 0) {
        errors.push(`[${entry.webAppId}] tsconfig.json must not duplicate include â€” hub owns paths (ts-config-modules/${entry.webAppId}.json)`);
    }
}

for (const entry of listWebappRoots(COMMON_ROOT, { vueOnly: true, webAppId: 'all' })) {
    if (!(screenModulesFor(COMMON_ROOT, entry.webAppId).length > 0)) {
        continue;
    }
    checkProductWebappClean(entry);
}

const configs = walkConfigs(COMMON_ROOT);

for (const file of configs) {
    const norm = path.normalize(file);
    const rel = file.replace(/\\/g, '/');
    const text = fs.readFileSync(file, 'utf8');

    if (!ALLOW_DUP_PATHS.has(norm)) {
        for (const marker of PATH_MARKERS) {
            if (text.includes(marker)) {
                errors.push(`${rel} duplicates paths â€” extend ts-config.base.json`);
                break;
            }
        }
    }

    if (/\.\.\/engine\//.test(text) || /"\.\.\/tools\//.test(text)) {
        errors.push(`${rel} stale path (engine/ or tools/) â€” use vite-config/ or cli/`);
    }

    if (/packages\/(ui|screen)|tooling\//.test(text)) {
        errors.push(`${rel} stale folder name (packages/ or tooling/)`);
    }

    if (/"extends"\s*:\s*"\.\.\/typescript\/js-config-scripts\.json"/.test(text)) {
        errors.push(`${rel} broken extends â€” use js-config-tools.json`);
    }
}

const hubScreenRuntimeTs = path.join(COMMON_ROOT, 'runtime/tsconfig.json');
if (fs.existsSync(hubScreenRuntimeTs)) {
    const json = readJson(hubScreenRuntimeTs);
    if (json.include) {
        errors.push('hub runtime/tsconfig.json must not override include â€” breaks nts.uk.vue.web / .vue resolve');
    }
}

if (errors.length) {
    console.error('[verify-tsconfig] FAILED');
    errors.forEach((e) => console.error(`  x ${e}`));
    process.exit(1);
}

console.log('[verify-tsconfig] OK');
console.log('  paths single source: build/typescript/ts-config.base.json');
console.log(`  checked ${configs.length} hub config files`);
console.log('  product webapp: view/ only');

