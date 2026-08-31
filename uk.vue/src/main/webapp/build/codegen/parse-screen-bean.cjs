// @ts-check
/**
 * INFRA — quét entity Screen Bean (*.vm.ts) trên filesystem.
 *
 * findVmFiles + parseBeanScreen là SSOT discovery — mọi codegen (types, routing, manifest)
 * phải dùng chung kết quả parse, không tự walk view/ riêng.
 *
 * Runtime (screen-runtime/src) KHÔNG được duplicate logic này — chỉ đọc *.generated.ts / manifest JSON
 * và đăng ký in-memory khi module vm.ts được import/evaluate.
 */
const fs = require('fs');
const path = require('path');

/** @param {string} viewPath */
function screenIdFromPathJs(viewPath) {
    const normalized = viewPath.replace(/\\/g, '/');
    const slash = normalized.lastIndexOf('/');
    const screen = normalized.slice(slash + 1);
    const modulePath = normalized.slice(0, slash);
    const moduleKey = modulePath.replace(/\//g, '').toUpperCase();
    return `${moduleKey}_${screen.toUpperCase()}`;
}

/** @param {string} code */
function parseBeanScreen(code) {
    const classMatch = code.match(
        /@Bean\s*\([\s\S]*?\)\s*(?:export\s+)?class\s+(\w+)\s+extends\s+Screen(?:Model|Modal)(?:<[^>]*>)?/,
    );
    if (!classMatch) {
        return null;
    }
    const screenIdMatch = code.match(/screenId\s*:\s*['"]([^'"]+)['"]/);
    const pathMatch = code.match(/path\s*:\s*['"]([^'"]+)['"]/);
    const viewPath = pathMatch ? pathMatch[1] : '';
    const screenId = screenIdMatch ? screenIdMatch[1] : screenIdFromPathJs(viewPath);
    const registerOnly = /registerOnly\s*:\s*true/.test(code);
    const isScreenModal = /extends\s+ScreenModal\b/.test(code);
    return { className: classMatch[1], screenId, path: viewPath, registerOnly, isScreenModal };
}

/** @param {string} code */
function parseDefineScreenBean(code) {
    if (!/defineScreenBean\s*\(\s*\{/.test(code)) {
        return null;
    }
    const pathMatch = code.match(/path\s*:\s*['"]([^'"]+)['"]/);
    if (!pathMatch) {
        return null;
    }
    const viewPath = pathMatch[1];
    const screenIdMatch = code.match(/screenId\s*:\s*['"]([^'"]+)['"]/);
    const screenId = screenIdMatch ? screenIdMatch[1] : screenIdFromPathJs(viewPath);
    const registerOnly = /registerOnly\s*:\s*true/.test(code);
    const nameMatch = code.match(/name\s*:\s*['"]([^'"]+)['"]/);
    return {
        className: nameMatch?.[1] ?? 'DefinedScreenBean',
        screenId,
        path: viewPath,
        registerOnly,
        isScreenModal: false,
        viaDefineScreenBean: true,
    };
}

/** @param {string} code */
function parseScreenBeanEntry(code) {
    return parseBeanScreen(code) || parseDefineScreenBean(code);
}

/** @param {string} dir @param {string[]} out */
function findVmFiles(dir, out = []) {
    if (!fs.existsSync(dir)) {
        return out;
    }
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
        if (ent.name.startsWith('.') || ent.name === 'node_modules') {
            continue;
        }
        const full = path.join(dir, ent.name);
        if (ent.isDirectory()) {
            findVmFiles(full, out);
        } else if (ent.name.endsWith('.vm.ts')) {
            out.push(full);
        }
    }
    return out;
}

module.exports = {
    parseBeanScreen,
    parseDefineScreenBean,
    parseScreenBeanEntry,
    screenIdFromPathJs,
    findVmFiles,
};
