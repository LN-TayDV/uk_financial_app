// @ts-check
/**
 * Program registry SSOT — JSON (preferred) or legacy ProgramsManager.java.
 */
const fs = require('fs');
const path = require('path');

const WEBAPP_ROOT = path.resolve(__dirname, '../../..');
const JAVA_ROOT = path.join(WEBAPP_ROOT, '../java');
const PROGRAMS_MANAGER = path.join(
    JAVA_ROOT,
    'application/web/navigation/programs/ProgramsManager.java',
);
const PROGRAM_ID_CONSTS = path.join(
    JAVA_ROOT,
    'application/web/navigation/programs/ProgramIdConsts.java',
);

/** BE Program.pPath — '/view/demo/001/a' → 'demo/001/a' */
function normalizeProgramPath(pPath) {
    return pPath
        .replace(/\\/g, '/')
        .replace(/^\/+/, '')
        .replace(/^view\//, '')
        .replace(/\/+$/, '');
}

/** @param {string} source */
function parseProgramIdConsts(source) {
    /** @type {Map<string, string>} */
    const map = new Map();
    const re = /public\s+static\s+final\s+String\s+(\w+)\s*=\s*"([^"]+)"\s*;/g;
    let m;
    while ((m = re.exec(source)) !== null) {
        map.set(m[1], m[2]);
    }
    return map;
}

/**
 * @param {string} source
 * @param {Map<string, string>} idConsts
 * @returns {Map<string, { programId: string, path: string, webAppId: string, pPath: string }>}
 */
function parseProgramsManager(source, idConsts) {
    /** @type {Map<string, { programId: string, path: string, webAppId: string, pPath: string }>} */
    const programs = new Map();
    const re =
        /new\s+Program\s*\(\s*WebAppId\.(\w+)\s*,\s*(?:ProgramIdConsts\.(\w+)|"([^"]+)")\s*,\s*"[^"]*"\s*,\s*"([^"]+)"\s*\)/g;
    let m;
    while ((m = re.exec(source)) !== null) {
        const webAppId = m[1].toLowerCase();
        const constName = m[2];
        const literalId = m[3];
        const programId = constName ? idConsts.get(constName) ?? constName : literalId;
        const rawPath = m[4];
        if (!programId) {
            continue;
        }
        programs.set(programId, {
            programId,
            webAppId,
            path: normalizeProgramPath(rawPath),
            pPath: rawPath,
        });
    }
    return programs;
}

/**
 * @param {string} jsonPath
 * @returns {Map<string, { programId: string, path: string, webAppId: string, pPath: string }>}
 */
function loadProgramsFromJson(jsonPath) {
    /** @type {Map<string, { programId: string, path: string, webAppId: string, pPath: string }>} */
    const programs = new Map();
    if (!fs.existsSync(jsonPath)) {
        return programs;
    }
    const raw = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
    const list = Array.isArray(raw) ? raw : (raw.programs || []);
    for (const item of list) {
        if (!item || !item.programId) {
            continue;
        }
        const pPath = item.pPath || (item.path ? `/view/${item.path}` : '');
        const normPath = item.path || normalizeProgramPath(pPath);
        programs.set(item.programId, {
            programId: item.programId,
            webAppId: (item.webAppId || 'fn').toString().toLowerCase(),
            path: normPath,
            pPath,
        });
    }
    return programs;
}

/** @param {{ programsManagerPath?: string, programIdConstsPath?: string, programsJsonPath?: string, commonRoot?: string }} [options] */
function loadProgramsFromJava(options = {}) {
    if (options.programsJsonPath && fs.existsSync(options.programsJsonPath)) {
        return loadProgramsFromJson(options.programsJsonPath);
    }
    const managerPath = options.programsManagerPath ?? PROGRAMS_MANAGER;
    if (managerPath.endsWith('.json') && fs.existsSync(managerPath)) {
        return loadProgramsFromJson(managerPath);
    }
    const constsPath = options.programIdConstsPath ?? PROGRAM_ID_CONSTS;
    if (!fs.existsSync(managerPath)) {
        return new Map();
    }
    const idConsts = fs.existsSync(constsPath)
        ? parseProgramIdConsts(fs.readFileSync(constsPath, 'utf8'))
        : new Map();
    return parseProgramsManager(fs.readFileSync(managerPath, 'utf8'), idConsts);
}

/** Program registry SSOT — JSON preferred; cache theo mtime (1 parse / process). */
function loadAllProgramsFromJava(commonRoot) {
    const { programsRegistryJavaPaths } = require('../config/webapps.cjs');
    const { programsManagerPath, programIdConstsPath, programsJsonPath } =
        programsRegistryJavaPaths(commonRoot);
    const managerMtime = fs.existsSync(programsManagerPath) ? fs.statSync(programsManagerPath).mtimeMs : 0;
    const constsMtime = fs.existsSync(programIdConstsPath) ? fs.statSync(programIdConstsPath).mtimeMs : 0;
    if (
        loadAllProgramsFromJava._cache
        && loadAllProgramsFromJava._cache.managerMtime === managerMtime
        && loadAllProgramsFromJava._cache.constsMtime === constsMtime
    ) {
        return loadAllProgramsFromJava._cache.programs;
    }
    const programs = loadProgramsFromJava({
        programsJsonPath: programsJsonPath || undefined,
        programsManagerPath,
        programIdConstsPath,
    });
    loadAllProgramsFromJava._cache = { managerMtime, constsMtime, programs };
    return programs;
}

/**
 * @param {string} commonRoot
 * @param {string} [webAppId] — lọc theo WebAppId; bỏ trống = tất cả
 */
function loadProgramsForWebApp(commonRoot, webAppId) {
    const all = loadAllProgramsFromJava(commonRoot);
    if (!webAppId) {
        return all;
    }
    const id = webAppId.trim().toLowerCase();
    /** @type {Map<string, { programId: string, path: string, webAppId: string, pPath: string }>} */
    const filtered = new Map();
    for (const [programId, program] of all) {
        if (program.webAppId === id) {
            filtered.set(programId, program);
        }
    }
    return filtered;
}

/**
 * Module path (vd ffr/001) từ ProgramsManager — lọc theo webAppId.
 * @param {string} commonRoot
 * @param {string} [webAppId]
 * @returns {string[]}
 */
function modulePathsFromPrograms(commonRoot, webAppId) {
    const { modulePathFromViewPath } = require('./routing-path-utils.cjs');
    const programs = webAppId
        ? loadProgramsForWebApp(commonRoot, webAppId)
        : loadAllProgramsFromJava(commonRoot);
    /** @type {Set<string>} */
    const paths = new Set();
    for (const [, program] of programs) {
        const modulePath = modulePathFromViewPath(program.path);
        if (modulePath) {
            paths.add(modulePath);
        }
    }
    return [...paths].sort();
}

module.exports = {
    loadProgramsFromJava,
    loadProgramsFromJson,
    loadAllProgramsFromJava,
    loadProgramsForWebApp,
    modulePathsFromPrograms,
    normalizeProgramPath,
    parseProgramIdConsts,
    parseProgramsManager,
    PROGRAMS_MANAGER,
};
