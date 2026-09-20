/**
 * Điều tra API + vùng input evaluate theo 10 phase review (#1–510).
 *
 * Usage:
 *   node audit-formula-evaluate-coverage.mjs           # tóm tắt 10 phase
 *   node audit-formula-evaluate-coverage.mjs --phase 3   # chi tiết phase 3
 *   node audit-formula-evaluate-coverage.mjs --all       # JSON đầy đủ
 *   node audit-formula-evaluate-coverage.mjs --write     # ghi docs/generated JSON
 */
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, '../data');
const docsDir = path.join(__dirname, '../docs');

const REVIEW_TOTAL = 510;
const PHASE_SIZE = 50;

/** Khớp generate-formula-catalog.mjs */
const DEDICATED_REST = Object.freeze({
    53: 'ctx/func/formula/gordon-growth',
    62: 'ctx/func/formula/npv',
    106: 'ctx/func/formula/black-scholes-call',
    221: 'ctx/func/formula/dollar-var',
    487: 'ctx/func/formula/capital-structure/debt-scenarios',
    488: 'ctx/func/formula/capital-structure/ebit-stress',
    489: 'ctx/func/formula/capital-structure/min-wacc',
    490: 'ctx/func/formula/capital-structure/compare-plans',
    492: 'ctx/func/formula/scenario/apv-debt-scenarios',
    493: 'ctx/func/formula/scenario/max-apv',
    494: '(evaluate + APV engine — không endpoint REST riêng)',
    495: '(evaluate + APV engine — không endpoint REST riêng)',
    498: 'ctx/func/formula/scenario/rebalance-tangency',
    501: 'ctx/func/formula/scenario/return-stress',
    506: 'ctx/func/formula/scenario/integrated',
});

let repoRoot = __dirname;
for (let i = 0; i < 20; i++) {
    if (fs.existsSync(path.join(repoRoot, 'uk.fn', 'fn.ctx', 'func'))) break;
    repoRoot = path.dirname(repoRoot);
}
const EVAL_JAVA_ROOT = path.join(
    repoRoot,
    'uk.fn/fn.ctx/func/nts.uk.ctx.func.dom/src/main/java/nts/uk/ctx/func/dom/formula/eval',
);

function buildReviewPhases() {
    const phases = [];
    for (let id = 1; id <= 10; id++) {
        const start = (id - 1) * PHASE_SIZE + 1;
        const end = id === 10 ? REVIEW_TOTAL : id * PHASE_SIZE;
        phases.push({id, start, end, count: end - start + 1});
    }
    return phases;
}

const REVIEW_PHASES = buildReviewPhases();

function parseCatalog() {
    const text = fs.readFileSync(path.join(dataDir, 'finance-formula-full-catalog.ts'), 'utf8');
    return [...text.matchAll(/num:\s*(\d+),\s*desc:\s*'([^']*)'[\s\S]*?hasApi:\s*(true|false),\s*hasEvaluate:\s*(true|false)/g)].map(
        (m) => ({
            num: +m[1],
            desc: m[2],
            reserved: m[2].startsWith('(reserved'),
            hasApi: m[3] === 'true',
            hasEvaluate: m[4] === 'true',
        }),
    );
}

function parseSpecOfBlock(javaText) {
    const start = javaText.indexOf('private static FormulaEvalSpec specOf(int n)');
    if (start < 0) return '';
    const switchIdx = javaText.indexOf('return switch (n) {', start);
    const defaultIdx = javaText.indexOf('default ->', switchIdx);
    if (switchIdx < 0 || defaultIdx < 0) return '';
    return javaText.slice(switchIdx + 'return switch (n) {'.length, defaultIdx);
}

function parseCaseNumbers(caseHead) {
    return caseHead
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
        .map((s) => parseInt(s, 10));
}

function analyzeSpecExpression(expr) {
    const paramKeys = [...expr.matchAll(/paramSpec\(\s*"([^"]+)"/g)].map((m) => m[1]);
    const requiresCashFlows =
        /\bspecFlows\b|\bspecFlowsOnly\b|\bspecFlowsWithPeriod\b|\bspecFlowsPeriods\b|\bspecTwoFlows\b|\bspecCapital/.test(
            expr,
        ) || /,\s*true\s*,/.test(expr);
    const requiresCashFlows2 = /\bspecTwoFlows\b/.test(expr) || /,\s*true\s*,\s*true/.test(expr);
    const requiresCashFlows3 = /\bspecCapitalApv/.test(expr) || /requireFlows3/.test(expr);
    const requiresPeriods = /\bspecPeriods\b|\brequiresPeriods\b|"periods"/.test(expr);
    return {
        paramKeys,
        paramCount: paramKeys.length,
        requiresCashFlows,
        requiresCashFlows2,
        requiresCashFlows3,
        requiresPeriods
    };
}

function extractCaseExpression(block, arrowEnd) {
    let pos = arrowEnd;
    while (pos < block.length && /\s/.test(block[pos])) pos++;
    if (block[pos] === '{') {
        let depth = 0;
        let i = pos;
        while (i < block.length) {
            const ch = block[i];
            if (ch === '{') depth++;
            else if (ch === '}') {
                depth--;
                if (depth === 0) {
                    return block.slice(pos, i + 1);
                }
            }
            i++;
        }
        return block.slice(pos);
    }
    const rest = block.slice(pos);
    const m = rest.match(/^[\s\S]*?;(?=\r?\n[ \t]*(?:case\s|default\s)|\s*$)/);
    return m ? m[0].slice(0, -1) : rest.trim();
}

function parseSpecOfCases(block) {
    const specs = new Map();
    const caseRe = /case\s+([\d,\s]+)\s*->/g;
    let m;
    while ((m = caseRe.exec(block)) !== null) {
        const nums = parseCaseNumbers(m[1]);
        const expr = extractCaseExpression(block, m.index + m[0].length);
        const meta = analyzeSpecExpression(expr.replace(/\s+/g, ' ').trim());
        for (const n of nums) {
            specs.set(n, meta);
        }
    }
    return specs;
}

function parseJavaSpecs(phaseFile) {
    const filePath = path.join(EVAL_JAVA_ROOT, phaseFile);
    const text = fs.readFileSync(filePath, 'utf8');
    const block = parseSpecOfBlock(text);
    const phaseId = +phaseFile.replace(/\D/g, '');
    const specs = parseSpecOfCases(block);
    for (const [n, meta] of specs) {
        meta.evaluatePhase = phaseId;
    }
    return specs;
}

function mergeJavaSpecs() {
    const files = [
        'FormulaEvaluatePhase1.java',
        'FormulaEvaluatePhase2.java',
        'FormulaEvaluatePhase3.java',
        'FormulaEvaluatePhase4.java',
        'FormulaEvaluatePhase5.java',
    ];
    const all = new Map();
    for (const f of files) {
        for (const [n, spec] of parseJavaSpecs(f)) {
            all.set(n, spec);
        }
    }
    return all;
}

function uiRolloutPhase(num) {
    if (num >= 1 && num <= 70) return 1;
    if (num >= 71 && num <= 205) return 2;
    if (num >= 206 && num <= 405) return 3;
    if (num >= 406 && num <= 455) return 4;
    if (num >= 456 && num <= 510) return 5;
    return null;
}

function buildCoverage(catalog, javaSpecs) {
    return catalog.map((e) => {
        const spec = javaSpecs.get(e.num);
        const reviewPhase = REVIEW_PHASES.find((p) => e.num >= p.start && e.num <= p.end);
        const uiPhase = uiRolloutPhase(e.num);
        const hasDedicatedRest = typeof DEDICATED_REST[e.num] === 'string' && DEDICATED_REST[e.num].startsWith('ctx/');
        const hasApiScenarioNote = e.hasApi && !hasDedicatedRest;
        const hasGenericEvaluate = e.hasEvaluate && spec != null;
        const hasUiInput = hasGenericEvaluate && uiPhase != null;
        const inputKinds = [];
        if (spec?.paramCount > 0) inputKinds.push('params');
        if (spec?.requiresCashFlows) inputKinds.push('cashFlows');
        if (spec?.requiresCashFlows2) inputKinds.push('cashFlows2');
        if (spec?.requiresCashFlows3) inputKinds.push('cashFlows3');
        if (spec?.requiresPeriods) inputKinds.push('periods');

        return {
            num: e.num,
            desc: e.desc,
            reserved: e.reserved,
            reviewPhase: reviewPhase?.id ?? null,
            uiPhase,
            hasApiFlag: e.hasApi,
            hasDedicatedRest,
            hasApiScenarioNote,
            dedicatedRestPath: typeof DEDICATED_REST[e.num] === 'string' && DEDICATED_REST[e.num].startsWith('ctx/')
                ? DEDICATED_REST[e.num]
                : null,
            hasEvaluateFlag: e.hasEvaluate,
            hasJavaSpec: spec != null,
            hasGenericEvaluate,
            hasUiInput,
            uiPanel: hasUiInput ? `phase-${uiPhase} → FormulaParamForm` : null,
            evaluateApi: hasGenericEvaluate ? 'POST ctx/func/formula/evaluate' : null,
            specSource: spec ? `evaluate/specs?phase=${spec.evaluatePhase}` : null,
            paramCount: spec?.paramCount ?? 0,
            paramKeys: spec?.paramKeys ?? [],
            inputKinds,
            gaps: [],
        };
    }).map((row) => {
        if (row.reserved) {
            row.gaps.push('reserved-slot');
            return row;
        }
        if (row.hasEvaluateFlag && !row.hasJavaSpec) row.gaps.push('catalog-hasEvaluate-no-java-spec');
        if (row.hasJavaSpec && !row.hasEvaluateFlag) row.gaps.push('java-spec-catalog-no-evaluate');
        if (row.hasEvaluateFlag && row.hasJavaSpec && !row.hasUiInput) row.gaps.push('evaluate-no-ui-panel');
        if (row.hasApiFlag && !row.hasDedicatedRest && !row.hasApiScenarioNote) row.gaps.push('hasApi-flag-unmapped');
        if (row.hasDedicatedRest && !row.hasGenericEvaluate) row.gaps.push('rest-without-evaluate');
        return row;
    });
}

function summarizePhase(phaseId, rows) {
    const slice = rows.filter((r) => r.reviewPhase === phaseId);
    const active = slice.filter((r) => !r.reserved);
    const reserved = slice.filter((r) => r.reserved);
    const withDedicated = active.filter((r) => r.hasDedicatedRest);
    const withEvaluate = active.filter((r) => r.hasGenericEvaluate);
    const withUi = active.filter((r) => r.hasUiInput);
    const withGaps = active.filter((r) => r.gaps.length > 0);
    const flowOnly = active.filter((r) => r.inputKinds.includes('cashFlows') && r.paramCount === 0);

    return {
        phaseId,
        range: `#${slice[0]?.num}–${slice[slice.length - 1]?.num}`,
        total: slice.length,
        reserved: reserved.length,
        active: active.length,
        dedicatedRest: withDedicated.length,
        genericEvaluate: withEvaluate.length,
        uiInput: withUi.length,
        flowOnlyInput: flowOnly.length,
        gaps: withGaps.length,
        dedicatedNums: withDedicated.map((r) => r.num),
    };
}

function formatRowBrief(r) {
    const flags = [
        r.reserved ? 'RESERVED' : null,
        r.hasDedicatedRest ? 'REST' : null,
        r.hasGenericEvaluate ? 'EVAL' : null,
        r.hasUiInput ? 'UI' : null,
    ]
        .filter(Boolean)
        .join('+');
    const inputs =
        r.inputKinds.length > 0
            ? r.inputKinds.join(',')
            : r.reserved
                ? '—'
                : 'none';
    return `#${String(r.num).padStart(3, '0')} [${flags || '—'}] params=${r.paramCount} inputs=${inputs}${r.dedicatedRestPath && r.dedicatedRestPath.startsWith('ctx') ? ` REST=${r.dedicatedRestPath.split('/').pop()}` : ''}`;
}

function writeArtifacts(rows, summaries) {
    fs.mkdirSync(docsDir, {recursive: true});
    const jsonPath = path.join(dataDir, 'formula-evaluate-coverage.generated.json');
    fs.writeFileSync(jsonPath, JSON.stringify({
        generatedAt: new Date().toISOString(),
        rows,
        summaries
    }, null, 2), 'utf8');

    const mdLines = [
        '# Formula Evaluate & API Coverage (510 formulas)',
        '',
        '> AUTO-GENERATED — `node scripts/audit-formula-evaluate-coverage.mjs --write`',
        '',
        '## Định nghĩa',
        '',
        '| Cột | Ý nghĩa |',
        '|-----|---------|',
        '| **REST** | Endpoint POST riêng trong `FormulaWebService` (ngoài evaluate chung) |',
        '| **EVAL** | `POST ctx/func/formula/evaluate` + spec từ `evaluate/specs?phase=N` |',
        '| **UI** | `FormulaPhaseCalculatorPanel` → `FormulaParamForm` (tab phase-1…5) |',
        '| **params / cashFlows** | Loại input trên form |',
        '',
        '## Tóm tắt 10 phase review',
        '',
        '| Phase | Range | Active | Reserved | REST riêng | Evaluate+spec | UI input | Gaps |',
        '|-------|-------|--------|----------|------------|---------------|----------|------|',
    ];

    for (const s of summaries) {
        mdLines.push(
            `| P${s.phaseId} | ${s.range} | ${s.active} | ${s.reserved} | ${s.dedicatedRest} | ${s.genericEvaluate} | ${s.uiInput} | ${s.gaps} |`,
        );
    }

    mdLines.push('', '## REST riêng theo phase', '');
    for (const s of summaries) {
        if (s.dedicatedNums.length === 0) continue;
        mdLines.push(`- **P${s.phaseId}**: ${s.dedicatedNums.map((n) => `#${n}`).join(', ')}`);
    }

    mdLines.push('', '## Gaps toàn catalog', '');
    const gapRows = rows.filter((r) => r.gaps.length > 0);
    if (gapRows.length === 0) {
        mdLines.push('_Không có gap._');
    } else {
        for (const r of gapRows) {
            mdLines.push(`- #${r.num}: ${r.gaps.join(', ')}`);
        }
    }

    mdLines.push('', '## Chi tiết theo phase', '');
    for (const s of summaries) {
        mdLines.push(`### Review P${s.phaseId} (${s.range})`, '');
        const slice = rows.filter((r) => r.reviewPhase === s.phaseId);
        for (const r of slice) {
            mdLines.push(`- ${formatRowBrief(r)} — ${r.desc.slice(0, 72)}${r.desc.length > 72 ? '…' : ''}`);
        }
        mdLines.push('');
    }

    fs.writeFileSync(path.join(docsDir, 'FORMULA_EVALUATE_COVERAGE.md'), mdLines.join('\n'), 'utf8');
    console.log(`Wrote ${jsonPath}`);
    console.log(`Wrote ${path.join(docsDir, 'FORMULA_EVALUATE_COVERAGE.md')}`);
}

function main() {
    const catalog = parseCatalog();
    const javaSpecs = mergeJavaSpecs();
    const rows = buildCoverage(catalog, javaSpecs);
    const summaries = REVIEW_PHASES.map((p) => summarizePhase(p.id, rows));

    const args = process.argv.slice(2);
    const phaseArg = args.find((a) => a.startsWith('--phase='))?.split('=')[1] ?? (args.includes('--phase') ? args[args.indexOf('--phase') + 1] : null);
    const write = args.includes('--write');
    const all = args.includes('--all');

    console.log('=== Formula API + Input Coverage (10 review phases) ===\n');
    for (const s of summaries) {
        console.log(
            `P${s.phaseId} ${s.range}: active=${s.active} reserved=${s.reserved} | REST=${s.dedicatedRest} EVAL+UI=${s.uiInput} flow-only=${s.flowOnlyInput} gaps=${s.gaps}`,
        );
        if (s.dedicatedNums.length) console.log(`  REST riêng: ${s.dedicatedNums.join(', ')}`);
    }

    const totals = {
        catalog: rows.length,
        reserved: rows.filter((r) => r.reserved).length,
        evaluate: rows.filter((r) => r.hasGenericEvaluate).length,
        dedicatedRest: rows.filter((r) => r.hasDedicatedRest).length,
        uiInput: rows.filter((r) => r.hasUiInput).length,
        gaps: rows.filter((r) => r.gaps.length > 0).length,
        javaSpecs: javaSpecs.size,
    };
    console.log('\n--- Totals ---');
    console.log(JSON.stringify(totals, null, 2));

    if (phaseArg) {
        const pid = +phaseArg;
        console.log(`\n=== Detail review P${pid} ===\n`);
        rows
            .filter((r) => r.reviewPhase === pid)
            .forEach((r) => console.log(formatRowBrief(r) + ' | ' + r.desc));
    }

    if (all) {
        console.log('\n' + JSON.stringify(rows, null, 2));
    }

    if (write) writeArtifacts(rows, summaries);

    const mismatches = rows.filter((r) => !r.reserved && r.hasEvaluateFlag !== r.hasGenericEvaluate);
    if (mismatches.length) {
        console.error(`\nWARN: catalog vs java spec mismatch: ${mismatches.map((r) => r.num).join(', ')}`);
        process.exitCode = 1;
    }
}

main();
