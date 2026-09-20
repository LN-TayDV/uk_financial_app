import type {
    CalculationPathDef,
    PathInputDef,
    PathStepDef
} from '@view/demo/001/a/pages/finance-formulas/data/formula-calculation-paths';
import {CALCULATION_PATHS} from '@view/demo/001/a/pages/finance-formulas/data/formula-calculation-paths';
import type {DataSourceKind} from '@view/demo/001/a/pages/finance-formulas/data/formula-data-source-taxonomy';
import {DATA_SOURCE_TAXONOMY} from '@view/demo/001/a/pages/finance-formulas/data/formula-data-source-taxonomy';
import {hintForParamKey} from '@view/demo/001/a/pages/finance-formulas/data/formula-param-upstream-hints';
import {
    formulaStepNodeFields,
    paramInputNodeFields,
} from '@view/demo/001/a/pages/finance-formulas/utils/formula-i18n-vi';
import type {FormulaCatalogEntry} from '@view/demo/001/a/pages/finance-formulas/data/finance-formula-full-catalog';
import {FORMULA_FULL_CATALOG} from '@view/demo/001/a/pages/finance-formulas/data/finance-formula-full-catalog';

export const MAX_RECURSE_DEPTH = 5;

export type RecursiveSourceNode = {
    id: string;
    label: string;
    /** Diễn giải tiếng Việt — dòng phụ (chuẩn identity) */
    labelVi?: string | null;
    kind: DataSourceKind;
    formulaNumber?: number;
    paramKey?: string;
    dataOrigin: string;
    devAction: string;
    isLeaf: boolean;
    depth: number;
    children: RecursiveSourceNode[];
    /** Thứ tự bước trong lộ trình (pipeline layout) */
    stepOrder?: number;
};

const BCTC_PATTERN =
    /bctc|báo cáo|balance|p&l|income statement|cfi|cash flow stmt|creditors|stockholders|inventory|receivable|payable|ebit|depreciation|amortization|capex|nwc|working capital/i;
const MARKET_PATTERN =
    /bloomberg|thị trường|market|bond|yield|price|stock|equity price|index|chỉ số|reuters|spot|strike|forward|ytm/i;
const STAT_PATTERN =
    /xác suất|probability|pi\[|scenario|covariance|correlation|variance|std dev|σ|regression|monte carlo|sample|phân phối|matrix|ma trận/i;
const ASSUMP_PATTERN =
    /dự báo|forecast|terminal|growth|assumption|giả định|scenario sweep|target debt|sweep|projection/i;
const REF_PATTERN = /damodaran|cfa|ross|brealey|benchmark|industry|comparable|mckinsey|sách|publication/i;

const catalogByNum = new Map(FORMULA_FULL_CATALOG.map((e) => [e.num, e]));

export function catalogEntry(num: number): FormulaCatalogEntry | undefined {
    return catalogByNum.get(num);
}

export function resolveDataSourceKind(input: PathInputDef, text?: string): DataSourceKind {
    if (input.from !== 'user') {
        return 'chain';
    }
    if (input.sourceKind === 'calculate' || input.sourceFormulaNumber != null) {
        return 'calculate';
    }
    if (
        input.sourceKind &&
        input.sourceKind !== 'manual' &&
        input.sourceKind !== 'reference' &&
        input.sourceKind !== 'chain'
    ) {
        return input.sourceKind;
    }
    const blob = `${text ?? ''} ${input.meaning} ${input.sourceHint ?? ''} ${input.dataOrigin ?? ''}`;
    if (input.sourceKind === 'manual' || BCTC_PATTERN.test(blob)) return 'bctc';
    if (STAT_PATTERN.test(blob)) return 'statistical';
    if (MARKET_PATTERN.test(blob)) return 'market';
    if (ASSUMP_PATTERN.test(blob)) return 'assumption';
    if (REF_PATTERN.test(blob)) return 'reference';
    if (input.sourceKind === 'reference') return 'reference';
    return 'bctc';
}

function leafNode(
    id: string,
    label: string,
    kind: DataSourceKind,
    dataOrigin: string,
    devAction: string,
    depth: number,
    paramKey?: string,
    labelVi?: string | null,
): RecursiveSourceNode {
    return {
        id,
        label,
        labelVi: labelVi ?? null,
        kind,
        paramKey,
        dataOrigin,
        devAction,
        isLeaf: true,
        depth,
        children: [],
    };
}

function formulaNode(
    id: string,
    formulaNumber: number,
    label: string,
    equation: string,
    devAction: string,
    depth: number,
    children: RecursiveSourceNode[],
    labelVi?: string | null,
): RecursiveSourceNode {
    return {
        id,
        label,
        labelVi: labelVi ?? null,
        kind: 'output',
        formulaNumber,
        dataOrigin: equation,
        devAction,
        isLeaf: children.length === 0,
        depth,
        children,
    };
}

export function buildRecursivePathTree(path: CalculationPathDef): RecursiveSourceNode {
    const steps = path.steps;
    const stepById = new Map(steps.map((s) => [s.id, s]));
    const last = steps.at(-1)!;
    const visited = new Set<number>();

    return {
        id: `path-root-${path.id}`,
        label: `${last.outputDef.label} (${last.outputDef.key})`,
        kind: 'output',
        formulaNumber: last.formulaNumber,
        dataOrigin: path.target,
        devAction: `Mục tiêu: ${path.targetMeaning}`,
        isLeaf: false,
        depth: 0,
        children: [expandStepRecursive(last, stepById, path, 1, visited)],
    };
}

function expandStepRecursive(
    step: PathStepDef,
    stepById: Map<string, PathStepDef>,
    path: CalculationPathDef,
    depth: number,
    visited: Set<number>,
): RecursiveSourceNode {
    if (depth > MAX_RECURSE_DEPTH || visited.has(step.formulaNumber)) {
        const cycle = formulaStepNodeFields(step.formulaNumber, step.title);
        return formulaNode(
            `cycle-${step.id}`,
            step.formulaNumber,
            cycle.label,
            step.equation,
            'Dừng đệ quy — tránh vòng lặp',
            depth,
            [],
            cycle.labelVi,
        );
    }
    visited.add(step.formulaNumber);

    const children = step.inputDefs.map((input) =>
        expandInputRecursive(input, step, stepById, path, depth + 1, visited),
    );

    visited.delete(step.formulaNumber);

    const stepFields = formulaStepNodeFields(step.formulaNumber, step.title);
    return formulaNode(
        `step-${step.id}`,
        step.formulaNumber,
        stepFields.label,
        step.equation,
        `Evaluate ${step.formulaNumber} → \`${step.outputDef.key}\``,
        depth,
        children,
        stepFields.labelVi,
    );
}

function expandInputRecursive(
    input: PathInputDef,
    step: PathStepDef,
    stepById: Map<string, PathStepDef>,
    path: CalculationPathDef,
    depth: number,
    visited: Set<number>,
): RecursiveSourceNode {
    const kind = resolveDataSourceKind(input);

    if (kind === 'chain' && input.from !== 'user') {
        const prior = stepById.get(input.from);
        if (prior) {
            const fields = paramInputNodeFields(input.id, input.label, input.meaning);
            return {
                id: `chain-${step.id}-${input.id}`,
                label: fields.label,
                labelVi: fields.labelVi,
                kind: 'chain',
                paramKey: input.id,
                dataOrigin: input.dataOrigin ?? `Output ${prior.formulaNumber}`,
                devAction: `CHUỖI ← bước trước: ${prior.formulaNumber}`,
                isLeaf: false,
                depth,
                children: [expandStepRecursive(prior, stepById, path, depth + 1, visited)],
            };
        }
    }

    if (kind === 'calculate' && input.sourceFormulaNumber != null) {
        return expandFormulaByNumber(
            input.sourceFormulaNumber,
            input.label,
            input.id,
            depth,
            visited,
            input.sourceHint ?? input.dataOrigin,
        );
    }

    const hint = hintForParamKey(input.id) ?? hintForParamKey(input.label);
    if (hint?.upstreamFormulas.length && kind !== 'bctc') {
        const fields = paramInputNodeFields(input.id, input.label, input.meaning);
        return {
            id: `hint-${step.id}-${input.id}`,
            label: fields.label,
            labelVi: fields.labelVi,
            kind: hint.kind,
            paramKey: input.id,
            formulaNumber: hint.upstreamFormulas[0],
            dataOrigin: input.dataOrigin ?? hint.dataOrigin,
            devAction: hint.devAction,
            isLeaf: false,
            depth,
            children: [
                expandFormulaByNumber(
                    hint.upstreamFormulas[0],
                    input.label,
                    input.id,
                    depth + 1,
                    visited,
                    hint.dataOrigin,
                ),
            ],
        };
    }

    const fields = paramInputNodeFields(input.id, input.label, input.meaning);
    return leafNode(
        `leaf-${step.id}-${input.id}`,
        fields.label,
        kind,
        input.dataOrigin ?? input.meaning,
        buildLeafDevAction(input, kind),
        depth,
        input.id,
        fields.labelVi,
    );
}

function expandFormulaByNumber(
    formulaNumber: number,
    label: string,
    paramKey: string,
    depth: number,
    visited: Set<number>,
    dataOriginHint?: string,
): RecursiveSourceNode {
    if (depth > MAX_RECURSE_DEPTH || visited.has(formulaNumber)) {
        const stepFields = formulaStepNodeFields(formulaNumber, label);
        return leafNode(
            `calc-cycle-${formulaNumber}`,
            stepFields.label,
            'calculate',
            dataOriginHint ?? 'Upstream',
            `Dừng tại công thức ${formulaNumber}`,
            depth,
            paramKey,
            stepFields.labelVi,
        );
    }

    const located = locateStepInPaths(formulaNumber);
    if (located) {
        const {step, path} = located;
        const stepById = new Map(path.steps.map((s) => [s.id, s]));
        const paramFields = paramInputNodeFields(paramKey, label);
        const stepFields = formulaStepNodeFields(formulaNumber, step.title);
        return {
            id: `calc-path-${formulaNumber}-${paramKey}`,
            label: `${paramFields.label} ← ${stepFields.label}`,
            labelVi: paramFields.labelVi ?? stepFields.labelVi,
            kind: 'calculate',
            formulaNumber,
            paramKey,
            dataOrigin: dataOriginHint ?? step.equation,
            devAction: `Tính công thức ${formulaNumber}`,
            isLeaf: false,
            depth,
            children: [expandStepRecursive(step, stepById, path, depth + 1, visited)],
        };
    }

    const entry = catalogEntry(formulaNumber);
    if (entry) {
        return expandCatalogFormula(entry, depth, visited, paramKey, label);
    }

    const fallback = formulaStepNodeFields(formulaNumber, label);
    return leafNode(
        `calc-${formulaNumber}`,
        fallback.label,
        'calculate',
        dataOriginHint ?? 'Catalog',
        `Evaluate công thức ${formulaNumber}`,
        depth,
        paramKey,
        fallback.labelVi,
    );
}

function locateStepInPaths(formulaNumber: number): { step: PathStepDef; path: CalculationPathDef } | undefined {
    for (const path of CALCULATION_PATHS) {
        const step = path.steps.find((s) => s.formulaNumber === formulaNumber);
        if (step) return {step, path};
    }
    return undefined;
}

function expandCatalogFormula(
    entry: FormulaCatalogEntry,
    depth: number,
    visited: Set<number>,
    paramKey: string,
    label: string,
): RecursiveSourceNode {
    if (depth > MAX_RECURSE_DEPTH || visited.has(entry.num)) {
        return leafNode(`cat-cycle-${entry.num}`, `#${entry.num}`, 'calculate', entry.desc, 'Dừng catalog', depth, paramKey);
    }
    visited.add(entry.num);

    const params = inferParamsFromDesc(entry.desc);
    const children = params.map((p, i) => {
        const hint = hintForParamKey(p);
        const kind = hint?.kind ?? moduleDefaultKind(entry.module);
        if (hint?.upstreamFormulas.length && (kind === 'calculate' || kind === 'statistical')) {
            return expandFormulaByNumber(hint.upstreamFormulas[0], p, p, depth + 1, visited, hint.dataOrigin);
        }
        return leafNode(
            `cat-${entry.num}-${i}`,
            p,
            kind,
            hint?.dataOrigin ?? entry.module,
            hint?.devAction ?? `Nhập ${p}`,
            depth + 1,
            p,
        );
    });

    visited.delete(entry.num);

    return formulaNode(
        `cat-${entry.num}-${paramKey}`,
        entry.num,
        `#${entry.num} ${label}`,
        entry.desc,
        `Evaluate #${entry.num}`,
        depth,
        children,
    );
}

function inferParamsFromDesc(desc: string): string[] {
    const tokens = desc.match(/[A-Z][A-Za-z0-9Δ]+|\bWi\b|\bRi\b|\bRm\b|\bPi\b/g);
    if (!tokens) return ['params'];
    const skip = new Set(['NPV', 'PV', 'FV', 'IRR', 'CAPM', 'WACC', 'APV', 'DCF', 'EV', 'EPS', 'ROE', 'ROA', 'T']);
    return [...new Set(tokens.filter((t) => !skip.has(t)))].slice(0, 6);
}

function moduleDefaultKind(module: string): DataSourceKind {
    switch (module) {
        case 'RISK_RETURN':
        case 'PORTFOLIO_MANAGEMENT':
            return 'statistical';
        case 'COST_OF_CAPITAL':
        case 'BOND_VALUATION':
        case 'STOCK_VALUATION':
        case 'OPTIONS':
            return 'market';
        case 'FINANCIAL_STATEMENTS':
        case 'FINANCIAL_RATIOS':
        case 'WORKING_CAPITAL':
        case 'CASH_FLOW_MANAGEMENT':
        case 'CORPORATE_TAX':
            return 'bctc';
        case 'VALUATION_MODELS':
        case 'CAPITAL_BUDGETING':
            return 'assumption';
        default:
            return 'reference';
    }
}

function buildLeafDevAction(input: PathInputDef, kind: DataSourceKind): string {
    const meta = DATA_SOURCE_TAXONOMY[kind];
    return `${meta.short}: ${input.label} — ${input.dataOrigin ?? input.meaning}`;
}

export function collectLeavesByKind(root: RecursiveSourceNode): Map<DataSourceKind, RecursiveSourceNode[]> {
    const map = new Map<DataSourceKind, RecursiveSourceNode[]>();
    walk(root, (n) => {
        if (n.isLeaf && n.children.length === 0) {
            const list = map.get(n.kind) ?? [];
            list.push(n);
            map.set(n.kind, list);
        }
    });
    return map;
}

function walk(node: RecursiveSourceNode, fn: (n: RecursiveSourceNode) => void): void {
    fn(node);
    for (const c of node.children) walk(c, fn);
}
