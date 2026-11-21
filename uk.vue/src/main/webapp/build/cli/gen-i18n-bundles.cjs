/**
 * Sinh `i18n/vi.json` + `i18n/en.json` cho các màn còn thiếu bundle.
 *
 * Nguồn: object `export const i18n = { vi: {...}, en: {...} }` trong
 * `.claude/screens/prototype/src/views/{mod}/{num}/{var}/*.vm.ts`.
 *
 * Vì sao cần: BE `/nts.uk.fn.web/webapi/i18n/resources/screen` đọc
 * `.claude/screens/{MOD}/{NUM}/{VAR}/i18n/{vi,en}.json`. Thiếu file → label
 * render key thô (`SET003_TITLE`) thay vì nhãn tiếng Việt.
 *
 * Chạy: node build/cli/gen-i18n-bundles.cjs [--dry]
 */
const fs = require('node:fs');
const path = require('node:path');

const REPO = path.resolve(__dirname, '..', '..', '..', '..', '..', '..');
const PROTO = path.join(REPO, '.claude', 'screens', 'prototype', 'src', 'views');
const SCREENS = path.join(REPO, '.claude', 'screens');

const DRY = process.argv.includes('--dry');

/** Cắt block `{...}` cân bằng từ vị trí `{`. */
function sliceBalanced(src, openIdx) {
    let depth = 0;
    for (let i = openIdx; i < src.length; i++) {
        const ch = src[i];
        if (ch === '{') {
            depth++;
        } else if (ch === '}') {
            depth--;
            if (depth === 0) {
                return {text: src.slice(openIdx, i + 1), end: i + 1};
            }
        }
    }
    return {text: '', end: -1};
}

/** Parse object literal phẳng `{ 'KEY': 'value', ... }` (một cấp, string only).
 *  Chấp nhận cả key có nháy (`'KEY':`) và key trần (`KEY:`) — prototype dùng cả hai. */
function parseFlatObject(text) {
    const out = {};
    const re = /(?:'([^']+)'|"([^"]+)"|([A-Za-z_$][\w$]*))\s*:\s*'((?:[^'\\]|\\.)*)'/g;
    let m;
    while ((m = re.exec(text)) !== null) {
        const key = m[1] ?? m[2] ?? m[3];
        out[key] = m[4].replace(/\\'/g, "'").replace(/\\n/g, '\n');
    }
    return out;
}

/** Trích `{ vi: {...}, en: {...} }` từ source. */
function extractI18n(src) {
    const start = src.indexOf('export const i18n');
    if (start < 0) {
        return null;
    }
    const open = src.indexOf('{', start);
    const block = sliceBalanced(src, open);
    if (!block.text) {
        return null;
    }

    const result = {};
    for (const lang of ['vi', 'en']) {
        const langIdx = block.text.search(new RegExp(`\\b${lang}\\s*:`));
        if (langIdx < 0) {
            continue;
        }
        const langOpen = block.text.indexOf('{', langIdx);
        const langBlock = sliceBalanced(block.text, langOpen);
        if (!langBlock.text) {
            continue;
        }
        result[lang] = parseFlatObject(langBlock.text);
    }

    return Object.keys(result).length > 0 ? result : null;
}

/** Map `dat/200/a` → `.claude/screens/DAT/200/a`. */
function toSpecDir(rel) {
    const parts = rel.split('/');
    if (parts.length < 3) {
        return null;
    }
    const [mod, num, variant] = parts;
    return path.join(SCREENS, mod.toUpperCase(), num, variant);
}

function findVmFiles(dir) {
    if (!fs.existsSync(dir)) {
        return [];
    }
    return fs
        .readdirSync(dir, {withFileTypes: true})
        .flatMap((e) => {
            const full = path.join(dir, e.name);
            if (e.isDirectory()) {
                return findVmFiles(full);
            }
            return e.name.endsWith('.vm.ts') ? [full] : [];
        });
}

function main() {
    const generated = [];
    const partial = [];
    const skipped = [];
    const failed = [];

    for (const modEntry of fs.readdirSync(PROTO, {withFileTypes: true})) {
        if (!modEntry.isDirectory()) {
            continue;
        }
        const modDir = path.join(PROTO, modEntry.name);

        for (const numEntry of fs.readdirSync(modDir, {withFileTypes: true})) {
            if (!numEntry.isDirectory()) {
                continue;
            }
            const numDir = path.join(modDir, numEntry.name);

            for (const varEntry of fs.readdirSync(numDir, {withFileTypes: true})) {
                if (!varEntry.isDirectory()) {
                    continue;
                }
                const varDir = path.join(numDir, varEntry.name);
                const rel = `${modEntry.name}/${numEntry.name}/${varEntry.name}`;
                const specDir = toSpecDir(rel);

                if (!specDir) {
                    failed.push(`${rel} (không map được spec dir)`);
                    continue;
                }

                const i18nDir = path.join(specDir, 'i18n');
                const viPath = path.join(i18nDir, 'vi.json');
                const enPath = path.join(i18nDir, 'en.json');

                const vmFiles = findVmFiles(varDir);
                if (vmFiles.length === 0) {
                    failed.push(`${rel} (không có .vm.ts)`);
                    continue;
                }

                const merged = {vi: {}, en: {}};
                for (const file of vmFiles) {
                    const parsed = extractI18n(fs.readFileSync(file, 'utf8'));
                    if (!parsed) {
                        continue;
                    }
                    Object.assign(merged.vi, parsed.vi || {});
                    Object.assign(merged.en, parsed.en || {});
                }

                if (Object.keys(merged.vi).length === 0) {
                    failed.push(`${rel} (không parse được i18n)`);
                    continue;
                }

                if (fs.existsSync(viPath) && fs.existsSync(enPath)) {
                    // Bundle đã có — kiểm tra xem có đủ key mà VM/template dùng không.
                    // Một số bundle cũ ở dạng nested (`{fields:{...}}`) không khớp
                    // key phẳng (`SET001A_NAME`) mà template tham chiếu → merge thêm.
                    const existingVi = readFlat(viPath);
                    const missing = Object.keys(merged.vi).filter((k) => !(k in existingVi));

                    if (missing.length === 0) {
                        skipped.push(rel);
                        continue;
                    }

                    partial.push(`${rel} (+${missing.length} key)`);
                    merged.vi = {...existingVi, ...merged.vi};
                    merged.en = {...readFlat(enPath), ...merged.en};
                }

                const screenId = `${modEntry.name.toUpperCase()}${numEntry.name}_${varEntry.name.toUpperCase()}`;
                const viDoc = {screenId, ...sorted(merged.vi)};
                const enDoc = {
                    screenId,
                    ...sorted(merged.en || merged.vi),
                };

                generated.push({
                    rel,
                    vi: Object.keys(viDoc).length - 1,
                    en: Object.keys(enDoc).length - 1,
                });

                if (!DRY) {
                    fs.mkdirSync(i18nDir, {recursive: true});
                    fs.writeFileSync(viPath, `${JSON.stringify(viDoc, null, 4)}\n`, 'utf8');
                    fs.writeFileSync(enPath, `${JSON.stringify(enDoc, null, 4)}\n`, 'utf8');
                }
            }
        }
    }

    console.log(`[gen-i18n] dry=${DRY}`);
    console.log(`[gen-i18n] generated: ${generated.length}`);
    for (const g of generated) {
        console.log(`  + ${g.rel}  vi=${g.vi} en=${g.en}`);
    }
    console.log(`[gen-i18n] merged vào bundle có sẵn: ${partial.length}`);
    for (const p of partial) {
        console.log(`  ~ ${p}`);
    }
    console.log(`[gen-i18n] skipped (đã đủ key): ${skipped.length}`);
    console.log(`[gen-i18n] failed: ${failed.length}`);
    for (const f of failed) {
        console.log(`  ! ${f}`);
    }
}

/** Sắp xếp key theo thứ tự alphabet để diff ổn định giữa các lần chạy. */
function sorted(obj) {
    const out = {};
    for (const key of Object.keys(obj).sort()) {
        out[key] = obj[key];
    }
    return out;
}

/**
 * Đọc bundle dạng phẳng `{KEY: "value"}`.
 * Bỏ qua field mô tả (`screenId`, `screenName`) và giá trị không phải string —
 * bundle cũ có block nested (`fields`, `messages`) không dùng được cho lookup phẳng.
 */
function readFlat(path) {
    if (!fs.existsSync(path)) {
        return {};
    }
    let payload;
    try {
        payload = JSON.parse(fs.readFileSync(path, 'utf8'));
    } catch {
        return {};
    }
    if (!payload || typeof payload !== 'object') {
        return {};
    }
    const out = {};
    for (const [key, value] of Object.entries(payload)) {
        if (typeof value === 'string' && value) {
            out[key] = value;
        }
    }
    return out;
}

main();