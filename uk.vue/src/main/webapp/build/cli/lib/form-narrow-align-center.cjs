#!/usr/bin/env node
/** Pattern D form: align="center" so maxWidth applies (C10). */
const fs = require('fs');
const path = require('path');

const REPO = path.resolve(__dirname, '../../../../../../..');
const VIEW = path.join(REPO, 'uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view');

function walk(dir, out = []) {
    if (!fs.existsSync(dir)) return out;
    for (const e of fs.readdirSync(dir, {withFileTypes: true})) {
        const p = path.join(dir, e.name);
        if (e.isDirectory()) walk(p, out);
        else if (e.name === 'index.vue') out.push(p);
    }
    return out;
}

let n = 0;
for (const mod of ['sys', 'form']) {
    for (const f of walk(path.join(VIEW, mod))) {
        let s = fs.readFileSync(f, 'utf8');
        if (!/:max-width=/.test(s)) continue;
        if (/align="center"/.test(s)) continue;
        let next = s.replace(
            /<app-page-layout([^>]*?)align="start"/g,
            '<app-page-layout$1align="center"',
        );
        if (next === s) {
            next = s.replace(/<app-page-layout(\s+)/, '<app-page-layout align="center"$1');
        }
        if (next !== s) {
            fs.writeFileSync(f, next);
            n++;
            console.log('narrow', path.relative(VIEW, f).replace(/\\/g, '/'));
        }
    }
}
console.log('n', n);
