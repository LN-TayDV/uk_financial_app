#!/usr/bin/env node
/** Strip :max-width from desk app-page-layout (C10). Form screens keep maxWidth + align=center. */
const fs = require('fs');
const path = require('path');

const REPO = path.resolve(__dirname, '../../../../../../..');
const VIEW = path.join(REPO, 'uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view');
const deskRe = /^(data|cf|cfo|apar|home|gov|siif|cbm|func)\//;

function walk(dir, out = []) {
    for (const e of fs.readdirSync(dir, {withFileTypes: true})) {
        const p = path.join(dir, e.name);
        if (e.isDirectory()) walk(p, out);
        else if (e.name === 'index.vue') out.push(p);
    }
    return out;
}

let n = 0;
for (const f of walk(VIEW)) {
    const rel = path.relative(VIEW, f).replace(/\\/g, '/');
    if (!deskRe.test(rel)) continue;
    let s = fs.readFileSync(f, 'utf8');
    const next = s
        .replace(/<app-page-layout([^>]*?)\s+:max-width="\d+"/g, '<app-page-layout$1')
        .replace(/<app-page-layout([^>]*?)\s+:max-width='\d+'/g, '<app-page-layout$1')
        .replace(/<app-page-layout([^>]*?)\s+max-width="\d+"/g, '<app-page-layout$1');
    if (next !== s) {
        fs.writeFileSync(f, next);
        n++;
        console.log('stripped', rel);
    }
}
console.log('files', n);
