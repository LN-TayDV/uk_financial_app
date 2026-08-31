#!/usr/bin/env node
/**
 * Gate: product view index.vue must not use HTML table unless ADR allowlisted.
 * Allowlist: docs/rebuild/html-table-adr-allowlist.json
 */
const fs = require('fs');
const path = require('path');

const REPO = path.resolve(__dirname, '../../../../../../..');
const VIEW = path.join(
    REPO,
    'uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view',
);
const ALLOW = path.join(
    REPO,
    'docs/rebuild/html-table-adr-allowlist.json',
);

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

const allow = fs.existsSync(ALLOW)
    ? new Set(JSON.parse(fs.readFileSync(ALLOW, 'utf8')).paths || [])
    : new Set();

const tableRe = /<table[\s>]/i;
const offenders = [];
for (const file of walk(VIEW)) {
    const rel = path.relative(VIEW, file).replace(/\\/g, '/');
    const text = fs.readFileSync(file, 'utf8');
    if (!tableRe.test(text)) continue;
    if (allow.has(rel)) continue;
    offenders.push(rel);
}

if (offenders.length) {
    console.error('FAIL: HTML <table> in product screens (not ADR-allowlisted):\n');
    for (const o of offenders) console.error('  -', o);
    console.error(
        `\nAdd nts-t-grid OR list path in ${path.relative(REPO, ALLOW)} with uk-design.md ADR.`,
    );
    process.exit(1);
}
console.log('PASS: no non-allowlisted HTML <table> in product index.vue');
