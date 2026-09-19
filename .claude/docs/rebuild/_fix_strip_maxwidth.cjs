#!/usr/bin/env node
/** Remove letterbox :max-width on desk screens (C10 full width) */
const fs = require('fs');
const path = require('path');
const VIEW = path.resolve(__dirname, '../../uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view');
const paths = [
    'frp/002/a', 'frp/002/b', 'frp/003/a', 'frp/003/b',
    'frs/001/b', 'frs/001/c', 'frs/004/b',
    'fse/002/b', 'fst/001/b', 'fst/002/b', 'fst/002/c',
    'fov/001/b', 'ffr/001/a',
];
const fixed = [];
for (const rel of paths) {
    const p = path.join(VIEW, rel, 'index.vue');
    if (!fs.existsSync(p)) continue;
    let s = fs.readFileSync(p, 'utf8');
    const before = s;
    s = s.replace(/\s*:max-width="[^"]*"/g, '');
    s = s.replace(/\s*:max-width='[^']*'/g, '');
    s = s.replace(/\s*max-width="[^"]*"/g, '');
    if (s !== before) {
        fs.writeFileSync(p, s);
        fixed.push(rel);
    }
}
console.log(JSON.stringify(fixed));
