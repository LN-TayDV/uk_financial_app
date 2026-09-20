import type {
    CalculationPathDef,
    PathInputDef,
    PathInputSourceKind,
} from '@view/demo/001/a/pages/finance-formulas/data/formula-calculation-paths';
import type {DataSourceKind} from '@view/demo/001/a/pages/finance-formulas/data/formula-data-source-taxonomy';
import {buildUserFetchNote} from '@view/demo/001/a/pages/finance-formulas/utils/formula-path-fetch-origin';
import {hintForParamKey} from '@view/demo/001/a/pages/finance-formulas/data/formula-param-upstream-hints';

const BCTC_PATTERN =
    /bctc|báo cáo|balance|p&l|income statement|cfi|cash flow stmt|creditors|stockholders|inventory|receivable|payable|ebit|depreciation|amortization|capex|nwc|working capital/i;
const MARKET_PATTERN =
    /bloomberg|thị trường|market|bond|yield|price|stock|equity price|index|chỉ số|reuters|spot|strike|forward|ytm/i;
const STAT_PATTERN =
    /xác suất|probability|pi\[|scenario|covariance|correlation|variance|std dev|σ|regression|monte carlo|sample|phân phối|matrix|ma trận/i;
const ASSUMP_PATTERN =
    /dự báo|forecast|terminal|growth|assumption|giả định|scenario sweep|target debt|sweep|projection/i;
const REF_PATTERN = /damodaran|cfa|ross|brealey|benchmark|industry|comparable|mckinsey|sách|publication|erp/i;
const FLOW_PATTERN = /cashflow|cash flow|wi\[|weights|debtlevels|fcff\[\]|vector|dòng tiền/i;

function kindToPathKind(kind: DataSourceKind): PathInputSourceKind {
    if (kind === 'output') return 'calculate';
    return kind;
}

function inferKind(input: PathInputDef): PathInputSourceKind {
    if (input.from !== 'user') return 'chain';
    if (input.sourceKind === 'calculate' || input.sourceFormulaNumber != null) return 'calculate';
    if (input.sourceKind && input.sourceKind !== 'manual') return input.sourceKind;

    const hint = hintForParamKey(input.id) ?? hintForParamKey(input.label);
    if (hint) return kindToPathKind(hint.kind);

    const blob = `${input.label} ${input.meaning} ${input.sourceHint ?? ''} ${input.dataOrigin ?? ''}`;
    if (input.sourceKind === 'manual' || BCTC_PATTERN.test(blob)) return 'bctc';
    if (FLOW_PATTERN.test(blob)) return 'flow_array';
    if (STAT_PATTERN.test(blob)) return 'statistical';
    if (MARKET_PATTERN.test(blob)) return 'market';
    if (ASSUMP_PATTERN.test(blob)) return 'assumption';
    if (REF_PATTERN.test(blob)) return 'reference';
    if (input.sourceKind === 'reference') return 'reference';
    return 'bctc';
}

function defaultDataOrigin(input: PathInputDef, kind: PathInputSourceKind): string {
    if (input.dataOrigin) return input.dataOrigin;
    const hint = hintForParamKey(input.id) ?? hintForParamKey(input.label);
    if (hint?.userFetch) return hint.userFetch;
    if (hint?.dataOrigin) return hint.dataOrigin;
    if (kind === 'calculate' && input.sourceFormulaNumber) {
        return input.sourceHint ?? `Chạy công thức #${input.sourceFormulaNumber} trước, lấy output.`;
    }
    if (kind === 'chain') return `Kết quả bước trước trong lộ trình — không nhập lại.`;
    const note = buildUserFetchNote({
        id: input.id,
        label: input.label,
        meaning: input.meaning,
        sourceKind: kind,
        dataOriginResolved: input.sourceHint ?? input.meaning,
        isExternal: true,
        sourceFormulaNumber: input.sourceFormulaNumber,
    });
    return note.whereToFetch;
}

/** Bổ sung sourceKind / dataOrigin / sourceFormulaNumber còn thiếu — chạy trên toàn CALCULATION_PATHS */
export function enrichPathInput(input: PathInputDef): PathInputDef {
    if (input.from !== 'user') {
        return {
            ...input,
            sourceKind: input.sourceKind ?? 'chain',
            dataOrigin: defaultDataOrigin(input, 'chain'),
        };
    }

    const kind = inferKind(input);
    const hint = hintForParamKey(input.id) ?? hintForParamKey(input.label);

    return {
        ...input,
        sourceKind: kind === 'bctc' && input.sourceKind === 'manual' ? 'manual' : kind,
        dataOrigin: defaultDataOrigin(input, kind),
        sourceFormulaNumber:
            input.sourceFormulaNumber ??
            (kind === 'calculate' && hint?.upstreamFormulas.length ? hint.upstreamFormulas[0] : undefined),
        sourceHint:
            input.sourceHint ??
            (hint && kind !== 'bctc' && kind !== 'manual' ? hint.devAction : undefined),
    };
}

export function enrichCalculationPath(path: CalculationPathDef): CalculationPathDef {
    return {
        ...path,
        steps: path.steps.map((step) => ({
            ...step,
            inputDefs: step.inputDefs.map(enrichPathInput),
        })),
    };
}
