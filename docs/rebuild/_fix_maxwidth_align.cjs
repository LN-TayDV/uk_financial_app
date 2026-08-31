#!/usr/bin/env node
/** Add align="center" when max-width present without align */
const fs = require('fs');
const path = require('path');
const VIEW = path.resolve(__dirname, '../../uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view');
const open = JSON.parse(fs.readFileSync(path.join(__dirname, '_fleet_audit_open.json'), 'utf8'));
const fixed = [];
for (const o of open) {
    if (!(o.defects || []).includes('max-width-no-center')) continue;
    const p = path.join(VIEW, o.path, 'index.vue');
    let s = fs.readFileSync(p, 'utf8');
    const before = s;
    s = s.replace(/<app-page-layout(\s[^>]*)>/g, (full, attrs) => {
        if (!/max-width|maxWidth|:max-width/.test(attrs)) return full;
        if (/\balign=/.test(attrs)) return full;
        return `<app-page-layout align="center"${attrs}>`;
    });
    if (s !== before) {
        fs.writeFileSync(p, s);
        fixed.push(o.path);
    }
}
console.log(JSON.stringify(fixed));
