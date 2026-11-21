/**
 * Port prototype ViewModel → uk.fn screen module.
 *
 * Chuyển đổi một `.vm.ts` của prototype (module-level refs + i18n object + t())
 * thành ViewModel theo contract `uk.vue` MVVM (`@Bean` + `ScreenModel`).
 *
 * Chiến lược: KHÔNG chèn `this.` (quá rủi ro). Thay vào đó:
 *   - state/computed/action giữ ở module scope như prototype
 *   - class extends ScreenModel chỉ để expose chúng qua getter/field
 *   - `t('KEY')` được thay bằng nhãn tiếng Việt lấy từ i18n object
 *
 * Đây là công cụ nội bộ (build/cli), không phải sản phẩm.
 */
const fs = require('node:fs');
const path = require('node:path');

const PROTO_ROOT =
    'C:/Users/PC/Documents/AI_project/uk_financial_app/.claude/screens/prototype/src/views';

function toPascal(s) {
    return s
        .split(/[^a-zA-Z0-9]/)
        .filter(Boolean)
        .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
        .join('');
}

function parseRel(rel) {
    const norm = rel.replace(/\\/g, '/');
    const marker = '/views/';
    const idx = norm.indexOf(marker);
    const tail = idx >= 0 ? norm.slice(idx + marker.length) : norm;

    const m = /^(?<mod>[a-z]+)\/(?<num>\d+)\/(?<variant>[a-z]+)\/(?<file>[^/]+?)\.vm\.ts$/.exec(
        tail,
    );
    if (!m) {
        return null;
    }
    const {mod, num, variant, file} = m.groups;
    const base = file.replace(/\.a$/, '');
    return {
        moduleDir: `${mod}/${num}/${variant}`,
        screenId: `${mod.toUpperCase()}${num}_${variant.toUpperCase()}`,
        base,
        cls: toPascal(base),
        title: `${mod.toUpperCase()} ${num}`,
        variant,
    };
}

function sliceBalanced(src, openIdx) {
    let depth = 0;
    for (let i = openIdx; i < src.length; i++) {
        if (src[i] === '{') depth++;
        else if (src[i] === '}') {
            depth--;
            if (depth === 0) {
                return {text: src.slice(openIdx, i + 1), end: i + 1};
            }
        }
    }
    return {text: '', end: -1};
}

/** Trích i18n vi map từ `export const i18n = { vi: {...}, en: {...} }`. */
function extractI18nMap(src) {
    const map = {};
    const viIdx = src.indexOf('vi: {');
    if (viIdx < 0) {
        return map;
    }
    const open = src.indexOf('{', viIdx);
    const {text} = sliceBalanced(src, open);
    for (const m of text.matchAll(/'([^']+)'\s*:\s*'((?:[^'\\]|\\.)*)'/g)) {
        map[m[1]] = m[2].replace(/\\'/g, "'");
    }
    return map;
}

/** Bỏ `export const i18n = {...}`. */
function stripI18nObject(src) {
    const i18nIdx = src.indexOf('export const i18n');
    if (i18nIdx < 0) {
        return src;
    }
    const braceStart = src.indexOf('{', i18nIdx);
    const {end} = sliceBalanced(src, braceStart);
    return end > 0 ? src.slice(0, i18nIdx) + src.slice(end) : src;
}

/** Bỏ `export function t(...) {...}`. */
function stripTFunction(src) {
    const tIdx = src.indexOf('export function t(');
    if (tIdx < 0) {
        return src;
    }
    const braceStart = src.indexOf('{', tIdx);
    const {end} = sliceBalanced(src, braceStart);
    return end > 0 ? src.slice(0, tIdx) + src.slice(end) : src;
}

/** Thay `t('KEY')` → nhãn tiếng Việt. */
function replaceTKeyCalls(src, i18nMap) {
    return src.replace(/\bt\(\s*'([^']+)'\s*\)/g, (whole, key) => {
        const vi = i18nMap[key];
        if (vi === undefined) {
            return `'${key}'`;
        }
        return `'${vi.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
    });
}

/** Bỏ import prototype. */
function stripPrototypeImports(src) {
    return src
        .replace(/^import\s*\{[^}]*\}\s*from\s*'@\/[^']+'[^\n]*\n?/gm, '')
        .replace(/^import\s+type\s*\{[^}]*\}\s*from\s*'[^']+'[^\n]*\n?/gm, '')
        .replace(/^import\s*\{[^}]*\}\s*from\s*'vue'[^\n]*\n?/gm, '');
}

/** Tách type/interface ra module scope. */
function splitDeclarations(src) {
    const decls = [];
    const body = [];
    const lines = src.split('\n');

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const m = /^\s*(export\s+)?(type|interface)\s+(\w+)/.exec(line);
        if (!m) {
            body.push(line);
            continue;
        }

        const block = [line.replace(/^\s*export\s+/, '')];
        let depth = (line.match(/{/g) || []).length - (line.match(/}/g) || []).length;

        while (depth > 0 && i + 1 < lines.length) {
            i++;
            block.push(lines[i]);
            depth += (lines[i].match(/{/g) || []).length;
            depth -= (lines[i].match(/}/g) || []).length;
        }

        decls.push(block.join('\n'));
    }

    return {decls: decls.join('\n\n'), body: body.join('\n')};
}

/**
 * Sinh file VM.
 * Class chỉ expose state/hàm đã khai báo ở module scope — không chèn `this.`.
 */
function generateVm(rel) {
    const meta = parseRel(rel);
    if (!meta) {
        return {error: `không parse được path: ${rel}`};
    }

    const srcPath = path.join(PROTO_ROOT, rel);
    if (!fs.existsSync(srcPath)) {
        return {error: `không thấy file: ${srcPath}`};
    }

    const raw = fs.readFileSync(srcPath, 'utf8');
    const i18nMap = extractI18nMap(raw);

    let body = stripPrototypeImports(raw);
    body = stripI18nObject(body);
    body = stripTFunction(body);
    body = replaceTKeyCalls(body, i18nMap);

    const {decls, body: bodyOnly} = splitDeclarations(body);
    body = bodyOnly;

    body = body
        .replace(/^\s*\/\*\*[\s\S]*?\*\/\s*/, '')
        .split('\n')
        .map((l) => l.replace(/[ \t]+$/, '').replace(/;\s*$/, ''))
        .join('\n')
        .replace(/^\s*\n+/, '')
        .replace(/\n{3,}/g, '\n\n');

    // Sinh class body: expose các export ở module scope
    const exposed = [];
    for (const m of body.matchAll(/^export\s+(?:const|let|async\s+function|function)\s+(\w+)/gm)) {
        exposed.push(m[1]);
    }
    // Bỏ export để tránh xung đột module-level khi import
    body = body.replace(/^export\s+(?=(?:const|let|function|async))/gm, '');

    // Tìm hàm nạp dữ liệu để gọi trong mount()
    const loadFn =
        ['loadData', 'loadMetrics', 'loadFormulas', 'loadReference', 'loadConnections'].find(
            (n) => exposed.includes(n),
        ) ?? null;

    // Sinh getter/field cho class
    const classLines = exposed.map((name) => {
        const isFn = new RegExp(`(?:async\\s+)?function\\s+${name}\\s*\\(`).test(body);
        if (isFn) {
            return `    ${name} = ${name};`;
        }
        return `    readonly ${name} = ${name};`;
    });

    const mountBody = loadFn
        ? `    mount(): void {\n        void ${loadFn}();\n    }`
        : `    mount(): void {}`;

    const code = `/**
 * ${meta.title} — ${meta.variant.toUpperCase()}: port từ prototype.
 *
 * Chuyển đổi bởi build/cli/port-prototype-screens.cjs.
 * Logic nghiệp vụ giữ nguyên từ \`.claude/screens/prototype/src/views/${rel}\`.
 * Nguồn dữ liệu: mock của prototype (chưa có BE thật).
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, reactive, ref} from 'vue';
${decls ? `\n${decls}\n` : ''}
${body}
const ${meta.screenId}_REG = defineScreenRegistration({
    path: '${meta.moduleDir}',
    layout: {screenTitle: '${meta.title} ${meta.variant.toUpperCase()}'},
});

@Bean(${meta.screenId}_REG)
export class ${meta.cls} extends ScreenModel {
${classLines.join('\n')}
    init(): void {}

${mountBody}

    destroy(): void {}
}
`;

    return {code, meta, exposed};
}

module.exports = {generateVm, parseRel, PROTO_ROOT, extractI18nMap};

if (require.main === module) {
    const rel = process.argv[2];
    if (!rel) {
        console.error('usage: node port-prototype-screens.cjs <module/001/a/xxx.vm.ts>');
        process.exit(1);
    }
    const res = generateVm(rel);
    if (res.error) {
        console.error(res.error);
        process.exit(1);
    }
    console.log(res.code);
}