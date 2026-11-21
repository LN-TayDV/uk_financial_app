#!/usr/bin/env node
/**
 * Gate: visible UI labels must not be screen codes (NAV-LABEL).
 * Scans text= / title= attrs and short tag text nodes in product index.vue.
 */
const fs = require('fs');
const path = require('path');

const REPO = path.resolve(__dirname, '../../../../../../..');
const VIEW = path.join(
    REPO,
    'uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view',
);

const CODE =
    /\b(?:SET|MAIN|DATA|DEMO|FUNC|FORM|SYS|CFO|APAR|CBM|SIIF|GOV|HOME|CF)-\d{2,3}(?:-[A-Z0-9]+)?\b|\bDEMO001\b|\bFUNC001\b/;

function walk(dir, out = []) {
    if (!fs.existsSync(dir)) return out;
    for (const ent of fs.readdirSync(dir, {withFileTypes: true})) {
        const p = path.join(dir, ent.name);
        if (ent.isDirectory()) {
            if (ent.name === 'demo' || ent.name === 'node_modules') continue;
            walk(p, out);
        } else if (ent.name === 'index.vue') {
            out.push(p);
        }
    }
    return out;
}

function templateish(src) {
    return src.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<!--[\s\S]*?-->/g, '');
}

const offenders = [];
for (const file of walk(VIEW)) {
    const rel = path.relative(VIEW, file).replace(/\\/g, '/');
    const text = templateish(fs.readFileSync(file, 'utf8'));
    const hits = new Set();

    for (const m of text.matchAll(/\b(?:text|title|label|aria-label|placeholder)\s*=\s*"([^"]*)"/gi)) {
        if (CODE.test(m[1])) hits.add(m[1].trim());
    }
    for (const m of text.matchAll(/\b(?:text|title|label|aria-label|placeholder)\s*=\s*'([^']*)'/gi)) {
        if (CODE.test(m[1])) hits.add(m[1].trim());
    }
    // Short text nodes that are basically a code (e.g. >DATA-04</)
    for (const m of text.matchAll(/>(\s*[A-Z]{2,6}-?\d{0,3}[A-Z0-9-]{0,12}\s*)</g)) {
        const t = m[1].trim();
        if (t && CODE.test(t) && t.length <= 24) hits.add(t);
    }

    if (hits.size) offenders.push({rel, hits: [...hits]});
}

if (offenders.length) {
    console.error('FAIL: screen codes used as UI labels (product index.vue):\n');
    for (const o of offenders) {
        console.error(`  - ${o.rel}: ${o.hits.join(' | ')}`);
    }
    process.exit(1);
}
console.log('PASS: no screen-code labels in product index.vue attrs/short text');
