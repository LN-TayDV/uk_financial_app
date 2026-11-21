// @ts-check
/**
 * INFRA â€” quÃ©t entity Screen Bean (*.vm.ts) trÃªn filesystem.
 *
 * findVmFiles + parseBeanScreen lÃ  SSOT discovery â€” má»i codegen (types, routing, manifest)
 * pháº£i dÃ¹ng chung káº¿t quáº£ parse, khÃ´ng tá»± walk view/ riÃªng.
 *
 * Runtime (runtime/src) KHÃ”NG Ä‘Æ°á»£c duplicate logic nÃ y â€” chá»‰ Ä‘á»c *.generated.ts / manifest JSON
 * vÃ  Ä‘Äƒng kÃ½ in-memory khi module vm.ts Ä‘Æ°á»£c import/evaluate.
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
// Base classes, besides ScreenModel/ScreenModal themselves, that are known (by direct source
// inspection, not inference) to extend ScreenModel â€” so a @Bean class extending one of these is
// still a real screen. This parser works one file at a time (no cross-file/import resolution),
// so an indirect base class has to be named here explicitly rather than resolved automatically.
// (Empty for now â€” every current @Bean screen extends ScreenModel/ScreenModal directly.)
const KNOWN_SCREEN_MODEL_SUBCLASSES = [];

/** @param {string} code */
function parseBeanScreen(code) {
    const baseAlternation = ['Screen(?:Model|Modal)', ...KNOWN_SCREEN_MODEL_SUBCLASSES].join('|');
    const classMatch = code.match(
        new RegExp(`@Bean\\s*\\([\\s\\S]*?\\)\\s*(?:export\\s+)?class\\s+(\\w+)\\s+extends\\s+(?:${baseAlternation})(?:<[^>]*>)?`),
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

