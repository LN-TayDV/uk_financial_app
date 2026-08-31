// @ts-check
/// <reference types="node" />
/**
 * Dev gateway HTML gate — bare `import "vue"` needs importmap on every `.generated` entry,
 * and importmap MUST appear before any link[rel=modulepreload].
 */
const fs = require('fs');
const path = require('path');
const { COMMON_ROOT } = require('./paths.cjs');
const { analyzeImportMapOrder } = require('./screen-importmap.cjs');

const GENERATED_ROOT = path.join(COMMON_ROOT, 'screen-runtime', '.generated');

/** @param {string} html */
function htmlHasVueImportMap(html) {
    return analyzeImportMapOrder(html).hasMap;
}

/**
 * @param {{ fail?: boolean }} [opts]
 * @returns {{ ok: boolean, missing: string[], badOrder: string[] }}
 */
function assertGeneratedHtmlHasVueImportMap(opts = {}) {
    const fail = opts.fail !== false;
    /** @type {string[]} */
    const missing = [];
    /** @type {string[]} */
    const badOrder = [];
    if (!fs.existsSync(GENERATED_ROOT)) {
        return { ok: true, missing, badOrder };
    }
    /** @param {string} dir */
    function walk(dir) {
        for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
            if (ent.name.startsWith('.')) {
                continue; // skip .prod-entry staging
            }
            const full = path.join(dir, ent.name);
            if (ent.isDirectory()) {
                walk(full);
                continue;
            }
            if (ent.name !== 'index.html') {
                continue;
            }
            const html = fs.readFileSync(full, 'utf8');
            const rel = path.relative(GENERATED_ROOT, full).replace(/\\/g, '/');
            const order = analyzeImportMapOrder(html);
            if (!order.hasMap) {
                missing.push(rel);
            } else if (!order.mapBeforePreload) {
                badOrder.push(rel);
            }
        }
    }
    walk(GENERATED_ROOT);
    if ((missing.length > 0 || badOrder.length > 0) && fail) {
        const parts = [];
        if (missing.length) {
            parts.push(
                `${missing.length} missing vue importmap:\n  - ${missing.slice(0, 8).join('\n  - ')}`,
            );
        }
        if (badOrder.length) {
            parts.push(
                `${badOrder.length} importmap AFTER modulepreload (browser ignores map):\n  - ${badOrder.slice(0, 8).join('\n  - ')}`,
            );
        }
        throw new Error(
            `[importmap] ${parts.join('\n')}\nFix: syncDevEntryHtmlForModules — importmap must be first in <head>`,
        );
    }
    return {
        ok: missing.length === 0 && badOrder.length === 0,
        missing,
        badOrder,
    };
}

module.exports = {
    GENERATED_ROOT,
    htmlHasVueImportMap,
    assertGeneratedHtmlHasVueImportMap,
};
