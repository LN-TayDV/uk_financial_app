// @ts-check
/**
 * view/.../index.vue — auto-inject script API + component import từ registry (Vite / esbuild).
 */

/** @typedef {{ symbol: string, from: string, test: RegExp }} ScreenImportRule */

/** @type {ScreenImportRule[]} */
const SCREEN_IMPORT_RULES = [
    { symbol: 'getModel', from: '@common/screen', test: /\bgetModel\s*\(/ },
    { symbol: 'vmModel', from: '@common/screen', test: /\bvmModel\s*\(/ },
    { symbol: 'vmReadonly', from: '@common/screen', test: /\bvmReadonly\s*\(/ },
    { symbol: 'i18n', from: 'nts.uk.vue.web', test: /\bi18n\s*\(/ },
];

/** @param {string} filePath */
function isScreenIndexVue(filePath) {
    const normalized = filePath.replace(/\\/g, '/');
    return /(?:^|[/\\])view[/\\].+[/\\]index\.vue$/i.test(normalized);
}

/** @param {string} source @param {string} from @param {string} symbol */
function hasNamedImport(source, from, symbol) {
    const re = new RegExp(
        `import\\s*\\{[^}]*\\b${symbol}\\b[^}]*\\}\\s*from\\s*['"]${from.replace(/\//g, '\\/')}['"]`,
    );
    return re.test(source);
}

/** @param {string} source @param {ScreenImportRule[]} rules */
function buildScriptImportLines(source, rules) {
    /** @type {Map<string, string[]>} */
    const byFrom = new Map();

    for (const rule of rules) {
        if (!rule.test.test(source) || hasNamedImport(source, rule.from, rule.symbol)) {
            continue;
        }
        const list = byFrom.get(rule.from) ?? [];
        if (!list.includes(rule.symbol)) {
            list.push(rule.symbol);
            byFrom.set(rule.from, list);
        }
    }

    return [...byFrom.entries()].map(
        ([from, symbols]) => `import { ${symbols.join(', ')} } from '${from}';`,
    );
}

/** @param {string} source */
function injectSetupViewCall(source) {
    if (/\.setupView\s*\(\s*\)/.test(source)) {
        return source;
    }
    const match = source.match(
        /const\s+(\w+)\s*=\s*getModel\s*\(\s*['"][^'"]+['"]\s*\)\s*;/,
    );
    if (!match) {
        return source;
    }
    const [statement, varName] = match;
    const setupLine = `${varName}.setupView();`;
    if (source.includes(setupLine)) {
        return source;
    }
    return source.replace(statement, `${statement}\n${setupLine}`);
}

/**
 * @param {string} source
 * @param {string} [filePath]
 */
function injectScreenViewImports(source, filePath = '') {
    if (filePath && !isScreenIndexVue(filePath)) {
        return source;
    }

    // Lazy require — tránh Vite bundle config kèm fs (Dynamic require of "fs")
    const { buildComponentImportLines } = require('./screen-component-registry.cjs');

    let next = source;

    const importLines = [
        ...buildScriptImportLines(next, SCREEN_IMPORT_RULES),
        ...buildComponentImportLines(next),
    ];

    if (importLines.length > 0) {
        const scriptOpen =
            /<script\s+(?:lang\s*=\s*["']ts["']\s+setup|setup(?:\s+lang\s*=\s*["']ts["'])?)\s*>/i;
        const match = next.match(scriptOpen);
        if (match && match.index !== undefined) {
            const insertAt = match.index + match[0].length;
            const injection = `\n${importLines.join('\n')}`;
            if (next.slice(insertAt, insertAt + injection.length) !== injection) {
                next = `${next.slice(0, insertAt)}${injection}${next.slice(insertAt)}`;
            }
        }
    }

    next = injectSetupViewCall(next);
    return next;
}

module.exports = {
    injectScreenViewImports,
    injectSetupViewCall,
    SCREEN_IMPORT_RULES,
    isScreenIndexVue,
};
