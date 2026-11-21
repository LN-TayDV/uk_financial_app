// @ts-check
/// <reference types="node" />
/**
 * Kiá»ƒm tra cÃ¢y Ä‘iá»u hÆ°á»›ng mÃ n hÃ¬nh (navigation tree) â€” cáº¥p cáº¥u hÃ¬nh.
 *
 * PhÃ¡t hiá»‡n (theo ARCHITECTURE.md Â«MÃ´ hÃ¬nh Ä‘iá»u hÆ°á»›ng mÃ n hÃ¬nhÂ»):
 *   - MÃ n con (cÃ³ parentScreen) xuáº¥t hiá»‡n sai trÃªn menu chÃ­nh (isMainEntry === true).
 *   - VÃ²ng láº·p trong cÃ¢y phÃ¢n cáº¥p (parentScreen chain).
 *   - MÃ n con bá»‹ gÃ¡n sai cha (parentScreen khÃ´ng tá»“n táº¡i).
 *   - LiÃªn káº¿t chÃ©o bá»‹ hiá»ƒu nháº§m thÃ nh quan há»‡ phÃ¢n cáº¥p (navigationRelationship=hierarchy thiáº¿u parentScreen).
 *   - MÃ n thiáº¿u metadata Ä‘iá»u hÆ°á»›ng â†’ Ä‘Ã¡nh dáº¥u cáº§n review (khÃ´ng tá»± suy Ä‘oÃ¡n).
 *
 * Äá»c `runtime/types/routing-graph.generated.ts` (routing SSOT).
 * CÃ¡c trÆ°á»ng isMainEntry / parentScreen / navigationRelationship / contextContract
 * Ä‘Æ°á»£c populate bá»Ÿi build sync tá»« ScreenRegistration (@Bean); cho Ä‘áº¿n khi cÃ³,
 * validator bÃ¡o WARNING Â«cáº§n reviewÂ» thay vÃ¬ thoÃ¡t lá»—i.
 */

const fs = require('fs');
const path = require('path');

const { COMMON_ROOT } = require('./lib/paths.cjs');

const GRAPH_PATH = path.join(
    COMMON_ROOT,
    'runtime/types/routing-graph.generated.ts',
);

const errors = [];
const warnings = [];

function read(file) {
    return fs.readFileSync(file, 'utf8');
}

/**
 * TrÃ­ch xuáº¥t máº£ng ROUTING_GRAPH tá»« file generated TypeScript mÃ  khÃ´ng cáº§n ts-node.
 * Strip type annotations rá»“i dÃ¹ng regex Ä‘á»ƒ láº¥y cÃ¡c object literal.
 */
function extractRoutingGraph(src) {
    let body = src
        // xÃ³a comment dÃ²ng
        .replace(/\/\/[^\n]*/g, '')
        // xÃ³a comment block
        .replace(/\/\*[\s\S]*?\*\//g, '')
        // xÃ³a tá»« khÃ³a readonly vÃ  export
        .replace(/\breadonly\s+/g, '')
        .replace(/\bexport\b/g, '')
        // xÃ³a type annotation ngay trÆ°á»›c dáº¥u '=' trong khai bÃ¡o const (vd: ROUTING_GRAPH: Type[] = â†’ ROUTING_GRAPH = )
        .replace(/([A-Za-z_$][\w$]*)\s*:\s*[A-Za-z_$][\w$]*(?:\s*\|\s*[A-Za-z_$][\w$]*)*(?:\s*\[\s*\])?\s*=/g, '$1 = ')
        // xÃ³a type annotations : TypeName, : TypeName[], : 'literal', : boolean á»Ÿ cÃ¡c field khÃ¡c
        .replace(/:\s*[A-Za-z_$][\w$]*(?:\s*\|\s*[A-Za-z_$][\w$]*)*(?:\s*\[\s*\])?/g, ': ""')
        // xÃ³a as const
        .replace(/\bas const\b/g, '');

    // Láº¥y pháº§n máº£ng ROUTING_GRAPH = [ ... ]
    const arrMatch = body.match(/ROUTING_GRAPH\s*=\s*(\[[\s\S]*?\])/);
    if (!arrMatch) {
        const idx = body.indexOf('ROUTING_GRAPH');
        throw new Error(
            'KhÃ´ng tÃ¬m tháº¥y ROUTING_GRAPH array trong routing-graph.generated.ts. ' +
            (idx >= 0 ? 'Äoáº¡n xung quanh: ' + JSON.stringify(body.slice(Math.max(0, idx - 60), idx + 120)) : 'khÃ´ng cÃ³ chuá»—i ROUTING_GRAPH'),
        );
    }
    const arrSrc = arrMatch[1];

    const entries = [];
    // Má»—i entry lÃ  object literal { ... }, khÃ´ng lá»“ng object khÃ¡c bÃªn trong.
    const objRe = /\{[^{}]*\}/g;
    let m;
    while ((m = objRe.exec(arrSrc)) !== null) {
        const objText = m[0];
        const entry = {};
        const fRe = /([a-zA-Z_$][\w$]*)\s*:\s*(['"`](?:[^'"`\\]|\\.)*['"`]|true|false|\d+|null|undefined)/g;
        let fm;
        while ((fm = fRe.exec(objText)) !== null) {
            let key = fm[1];
            let raw = fm[2];
            if ((raw.startsWith("'") && raw.endsWith("'")) ||
                (raw.startsWith('"') && raw.endsWith('"')) ||
                (raw.startsWith('`') && raw.endsWith('`'))) {
                raw = raw.slice(1, -1);
            }
            entry[key] = raw;
        }
        if (entry.screenId) {
            entries.push(entry);
        }
    }
    return entries;
}

function buildIndex(entries) {
    return new Map(entries.map((e) => [e.screenId, e]));
}

function validateNavigationTree(entries) {
    const index = buildIndex(entries);
    const checks = [];
    const errs = [];
    const warns = [];

    let mainEntries = 0;
    let childScreens = 0;

    for (const entry of entries) {
        const check = {
            screenId: entry.screenId,
            path: entry.path,
            ok: true,
            errors: [],
            warnings: [],
        };

        // Quy táº¯c 1: mÃ n con KHÃ”NG Ä‘Æ°á»£c lÃ  Ä‘iá»ƒm vÃ o cáº¥p chÃ­nh.
        if (entry.parentScreen && entry.isMainEntry === 'true') {
            check.ok = false;
            check.errors.push(
                `MÃ n con (parentScreen=${entry.parentScreen}) khÃ´ng Ä‘Æ°á»£c Ä‘Ã¡nh dáº¥u isMainEntry: true â€” chá»‰ mÃ n Ä‘iá»ƒm vÃ o cáº¥p chÃ­nh má»›i xuáº¥t hiá»‡n trÃªn menu chÃ­nh.`,
            );
            errs.push(`${entry.screenId}: mÃ n con Ä‘Æ°á»£c Ä‘Ã¡nh lÃ  main entry (viá»‡c quy táº¯c thanh Ä‘iá»u hÆ°á»›ng chÃ­nh)`);
        }

        // Quy táº¯c 2: navigationRelationship === 'hierarchy' pháº£i Ä‘i kÃ¨m parentScreen.
        if (entry.navigationRelationship === 'hierarchy' && !entry.parentScreen) {
            check.ok = false;
            check.errors.push(
                `navigationRelationship='hierarchy' nhÆ°ng khÃ´ng cÃ³ parentScreen â€” khÃ´ng xÃ¡c Ä‘á»‹nh Ä‘Æ°á»£c mÃ n cha trong cÃ¢y phÃ¢n cáº¥p.`,
            );
            errs.push(`${entry.screenId}: navigationRelationship=hierarchy thiáº¿u parentScreen`);
        }

        // Quy táº¯c 3: náº¿u cÃ³ parentScreen thÃ¬ cha pháº£i tá»“n táº¡i.
        if (entry.parentScreen && !index.has(entry.parentScreen)) {
            check.ok = false;
            check.errors.push(
                `parentScreen='${entry.parentScreen}' khÃ´ng tá»“n táº¡i trong routing graph â€” mÃ n con bá»‹ gÃ¡n sai cha.`,
            );
            errs.push(`${entry.screenId}: parentScreen '${entry.parentScreen}' khÃ´ng tá»“n táº¡i`);
        }

        // Quy táº¯c 4: phÃ¡t hiá»‡n vÃ²ng láº·p trong chuá»—i parentScreen.
        if (entry.parentScreen) {
            const visited = new Set();
            let parent = entry.parentScreen;
            while (parent && !visited.has(parent)) {
                visited.add(parent);
                const p = index.get(parent);
                if (!p) break;
                parent = p.parentScreen;
                if (parent === entry.screenId) {
                    check.ok = false;
                    check.errors.push(
                        `VÃ²ng láº·p trong cÃ¢y phÃ¢n cáº¥p: ${entry.screenId} â†’ ... â†’ ${entry.screenId}`,
                    );
                    errs.push(`${entry.screenId}: vÃ²ng láº·p cÃ¢y phÃ¢n cáº¥p`);
                    break;
                }
            }
        }

        if (entry.parentScreen) childScreens += 1;
        if (entry.isMainEntry === 'true') mainEntries += 1;

        // Cáº£nh bÃ¡o thiáº¿u metadata Ä‘iá»u hÆ°á»›ng â€” cáº§n review.
        if (!entry.parentScreen && entry.isMainEntry === undefined) {
            check.warnings.push(
                'Thiáº¿u isMainEntry vÃ  parentScreen â€” khÃ´ng thá»ƒ xÃ¡c Ä‘á»‹nh vai trÃ² trong cÃ¢y Ä‘iá»u hÆ°á»›ng; cáº§n review domain/SPEC.',
            );
            warns.push(
                `${entry.screenId}: thiáº¿u metadata Ä‘iá»u hÆ°á»›ng (isMainEntry/parentScreen) â€” cáº§n review`,
            );
        }

        if (check.errors.length > 0) check.ok = false;
        checks.push(check);
    }

    return {
        ok: errs.length === 0,
        totalScreens: entries.length,
        mainEntries,
        childScreens,
        checks,
        errors: errs,
        warnings: warns,
    };
}

try {
    if (!fs.existsSync(GRAPH_PATH)) {
        errors.push(`routing-graph.generated.ts missing â€” run npm run uk -- sync`);
    } else {
        const src = read(GRAPH_PATH);
        const entries = extractRoutingGraph(src);
        const report = validateNavigationTree(entries);

        if (!report.ok) {
            report.errors.forEach((e) => errors.push(`  âœ— ${e}`));
        }
        report.warnings.forEach((w) => warnings.push(`  âš  ${w}`));

        console.log('[verify-navigation-tree]');
        console.log(`  Tá»•ng mÃ n hÃ¬nh: ${report.totalScreens}`);
        console.log(`  Äiá»ƒm vÃ o cáº¥p chÃ­nh (isMainEntry): ${report.mainEntries}`);
        console.log(`  MÃ n con (cÃ³ parentScreen): ${report.childScreens}`);
        console.log(`  Káº¿t quáº£: ${report.ok ? 'OK' : 'CÃ“ Lá»–I'}`);
    }
} catch (e) {
    errors.push(`verify-navigation-tree failed: ${e instanceof Error ? e.message : String(e)}`);
}

if (errors.length) {
    console.error('[verify-navigation-tree] FAILED');
    errors.forEach((e) => console.error(e));
    process.exit(1);
}

if (warnings.length) {
    console.warn('[verify-navigation-tree] warnings (cáº§n review):');
    warnings.forEach((w) => console.warn(w));
}

console.log('[verify-navigation-tree] OK');

