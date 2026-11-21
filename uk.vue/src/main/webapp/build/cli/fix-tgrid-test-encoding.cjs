// @ts-check
/**
 * Sửa chuỗi it() bị hỏng encoding trong tgrid/test/*.test.ts
 * Chạy một lần: node build/cli/fix-tgrid-test-encoding.cjs
 */
const fs = require('fs');
const path = require('path');

const TEST_DIR = path.join(__dirname, '../../vue-ui/src/vue/tgrid/test');

function fixItLine(line, index) {
    if (!line.includes('it(')) {
        return line;
    }
    const broken = /it\(\s*['`]([^'`]*?)(?: E|宁E|E,)\s*\(\)\s*=>/.exec(line);
    if (broken) {
        const stub = broken[1]
            .replace(/[^\x20-\x7E\u00C0-\u1EF9]/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
        const label = stub || `test case ${index + 1}`;
        return line.replace(broken[0], `it('${label}', () =>`);
    }
    if (line.includes(' E')) {
        return line.replace(/ E/g, ' — ');
    }
    return line;
}

function fixFile(filePath) {
    const original = fs.readFileSync(filePath, 'utf8');
    const lines = original.split(/\r?\n/);
    let changed = false;
    const fixed = lines.map((line, i) => {
        const next = fixItLine(line, i);
        if (next !== line) {
            changed = true;
        }
        return next;
    });
    if (changed) {
        fs.writeFileSync(filePath, fixed.join('\n'), 'utf8');
        return true;
    }
    return false;
}

let count = 0;
for (const name of fs.readdirSync(TEST_DIR)) {
    if (!name.endsWith('.test.ts') || name.endsWith('.component.test.ts')) {
        continue;
    }
    if (fixFile(path.join(TEST_DIR, name))) {
        count += 1;
        console.log('fixed:', name);
    }
}
console.log(`done — ${count} file(s)`);
