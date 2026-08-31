#!/usr/bin/env node
/** Fix broken `.minRows = Math.max(...)` lines left by bad $1 replace */
const fs = require('fs');
const path = require('path');
const VIEW = path.resolve(__dirname, '../../uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view');

function walk(d, a = []) {
    for (const e of fs.readdirSync(d, {withFileTypes: true})) {
        const p = path.join(d, e.name);
        if (e.isDirectory()) walk(p, a);
        else if (e.name === 'index.vue') a.push(p);
    }
    return a;
}

const fixed = [];
for (const file of walk(VIEW)) {
    let lines = fs.readFileSync(file, 'utf8').split(/\n/);
    let changed = false;
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        if (!/^\s*\.minRows\s*=/.test(line)) continue;
        // look back for XxxGrid.dataSource or const XxxGrid
        let grid = null;
        for (let j = i - 1; j >= Math.max(0, i - 15); j--) {
            const m = lines[j].match(/(\w+[Gg]rid)\.dataSource/);
            if (m) {
                grid = m[1];
                break;
            }
            const m2 = lines[j].match(/const\s+(\w+[Gg]rid)\s*=/);
            if (m2) {
                grid = m2[1];
                break;
            }
        }
        if (!grid) {
            console.error('NO GRID', path.relative(VIEW, file), i + 1, line.trim());
            continue;
        }
        // Fix Math.max(Math.min(n, ), 10) → Math.max(Math.min(n, 16), 10)
        let rhs = line.replace(/^\s*\.minRows\s*=\s*/, '');
        if (/Math\.min\(n,\s*\)/.test(rhs)) {
            rhs = rhs.replace(/Math\.min\(n,\s*\)/, 'Math.min(n, 16)');
        }
        const indent = line.match(/^\s*/)[0];
        lines[i] = `${indent}${grid}.minRows = ${rhs}`;
        changed = true;
    }
    if (changed) {
        fs.writeFileSync(file, lines.join('\n'));
        fixed.push(path.relative(VIEW, file).replace(/\\/g, '/'));
    }
}
console.log(JSON.stringify(fixed, null, 2));
