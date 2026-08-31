import type {
    CalculationPathDef,
    PathInputDef,
    PathInputSourceKind,
    PathStepDef,
} from '@view/demo/001/a/pages/finance-formulas/data/formula-calculation-paths';
import {DATA_SOURCE_TAXONOMY} from '@view/demo/001/a/pages/finance-formulas/data/formula-data-source-taxonomy';
import {hintForParamKey} from '@view/demo/001/a/pages/finance-formulas/data/formula-param-upstream-hints';
import {resolveFormulaEquationByNumber} from '@view/demo/001/a/pages/finance-formulas/utils/formula-equation-resolve';
import {
    buildInputDataThinking,
    buildStepDataThinking,
    type InputDataThinking,
    type StepDataThinking,
} from '@view/demo/001/a/pages/finance-formulas/utils/formula-path-data-thinking';

export type {InputDataThinking, StepDataThinking};
export {PATH_ROADMAP_UI} from '@view/demo/001/a/pages/finance-formulas/utils/formula-path-data-thinking';
export type {PathInputFetchNote} from '@view/demo/001/a/pages/finance-formulas/utils/formula-path-fetch-origin';

export type EnrichedPathInput = PathInputDef & {
    fromStepId?: string;
    fromFormulaNumber?: number;
    fromStepTitle?: string;
    isExternal: boolean;
    sourceKind: PathInputSourceKind;
    dataOriginResolved: string;
    devAction: string;
    dataThinking: InputDataThinking;
};

export type EnrichedPathStep = PathStepDef & {
    enrichedInputs: EnrichedPathInput[];
    stepIndex: number;
    devStepAction: string;
    devApiHint: string;
    dataThinking: StepDataThinking;
};

export type RunbookChecklistItem = {
    order: number;
    kind: PathInputSourceKind | 'evaluate' | 'done';
    title: string;
    detail: string;
    formulaNumber?: number;
    stepIndex?: number;
};

export type TraceNode = {
    id: string;
    label: string;
    kind: PathInputSourceKind | 'output';
    formulaNumber?: number;
    devAction: string;
    dataOrigin: string;
    children: TraceNode[];
};

export const SOURCE_KIND_META: Record<
    PathInputSourceKind,
    { label: string; short: string; verb: string; css: string }
> = {
    manual: {
        label: 'BCTC / nhập tay',
        short: 'BCTC',
        verb: DATA_SOURCE_TAXONOMY.bctc.verb,
        css: 'bctc',
    },
    bctc: {
        label: DATA_SOURCE_TAXONOMY.bctc.label,
        short: DATA_SOURCE_TAXONOMY.bctc.short,
        verb: DATA_SOURCE_TAXONOMY.bctc.verb,
        css: 'bctc',
    },
    market: {
        label: DATA_SOURCE_TAXONOMY.market.label,
        short: DATA_SOURCE_TAXONOMY.market.short,
        verb: DATA_SOURCE_TAXONOMY.market.verb,
        css: 'market',
    },
    statistical: {
        label: DATA_SOURCE_TAXONOMY.statistical.label,
        short: DATA_SOURCE_TAXONOMY.statistical.short,
        verb: DATA_SOURCE_TAXONOMY.statistical.verb,
        css: 'statistical',
    },
    assumption: {
        label: DATA_SOURCE_TAXONOMY.assumption.label,
        short: DATA_SOURCE_TAXONOMY.assumption.short,
        verb: DATA_SOURCE_TAXONOMY.assumption.verb,
        css: 'assumption',
    },
    reference: {
        label: DATA_SOURCE_TAXONOMY.reference.label,
        short: DATA_SOURCE_TAXONOMY.reference.short,
        verb: DATA_SOURCE_TAXONOMY.reference.verb,
        css: 'reference',
    },
    calculate: {
        label: DATA_SOURCE_TAXONOMY.calculate.label,
        short: DATA_SOURCE_TAXONOMY.calculate.short,
        verb: DATA_SOURCE_TAXONOMY.calculate.verb,
        css: 'calculate',
    },
    chain: {
        label: DATA_SOURCE_TAXONOMY.chain.label,
        short: DATA_SOURCE_TAXONOMY.chain.short,
        verb: DATA_SOURCE_TAXONOMY.chain.verb,
        css: 'chain',
    },
    flow_array: {
        label: DATA_SOURCE_TAXONOMY.flow_array.label,
        short: DATA_SOURCE_TAXONOMY.flow_array.short,
        verb: DATA_SOURCE_TAXONOMY.flow_array.verb,
        css: 'flow_array',
    },
};

export function pathInputKindCss(input: Pick<EnrichedPathInput, 'sourceKind'>): string {
    return input.sourceKind === 'manual' ? 'bctc' : input.sourceKind;
}

const REF_PATTERN =
    /bloomberg|damodaran|thị trường|market|erp|tra cứu|benchmark|chính phủ|regression|ước lượng|reuters|index|chỉ số/i;
const MANUAL_PATTERN = /bctc|báo cáo|balance|p&l|cfi|income statement|cash flow stmt|nhập trực tiếp|user nhập/i;

export function enrichPathSteps(path: CalculationPathDef): EnrichedPathStep[] {
    const stepById = new Map(path.steps.map((s) => [s.id, s]));
    const enriched = path.steps.map((step, stepIndex) => {
        const enrichedInputs = step.inputDefs.map((input) => {
            const base = enrichInput(input, stepById, path);
            return {
                ...base,
                dataThinking: buildInputDataThinking(base),
            };
        });
        return {
            ...step,
            equation: resolveFormulaEquationByNumber(step.formulaNumber, step.equation) ?? step.equation,
            stepIndex,
            enrichedInputs,
            devStepAction: buildStepDevAction(step, enrichedInputs),
            devApiHint: `POST evaluate { formulaNumber: ${step.formulaNumber}, params, cashFlows* }`,
            dataThinking: null as unknown as StepDataThinking,
        };
    });
    return enriched.map((step, index) => ({
        ...step,
        dataThinking: buildStepDataThinking(step, enriched[index + 1], path),
    }));
}

function enrichInput(
    input: PathInputDef,
    stepById: Map<string, PathStepDef>,
    path: CalculationPathDef,
): EnrichedPathInput {
    if (input.from !== 'user') {
        const prior = stepById.get(input.from);
        const sourceKind: PathInputSourceKind = 'chain';
        return {
            ...input,
            isExternal: false,
            fromStepId: input.from,
            fromFormulaNumber: prior?.formulaNumber,
            fromStepTitle: prior?.titleVi,
            sourceKind,
            dataOriginResolved:
                input.dataOrigin ??
                (prior
                    ? `Kết quả bước #${prior.formulaNumber} (${prior.titleVi}) — output ${prior.outputDef.label}; không lấy lại từ BCTC.`
                    : `Output bước trước trong lộ trình`),
            devAction: prior
                ? `Dùng output \`${prior.outputDef.key}\` từ bước #${prior.formulaNumber} — không gõ lại`
                : input.meaning,
        } as EnrichedPathInput;
    }

    const sourceKind = input.sourceKind ?? inferSourceKind(input);
    const dataOriginResolved = input.dataOrigin ?? resolveDataOrigin(input, sourceKind);
    const devAction = buildInputDevAction(input, sourceKind, path);

    return {
        ...input,
        isExternal: true,
        sourceKind,
        dataOriginResolved,
        devAction,
    };
}

function inferSourceKind(input: PathInputDef): PathInputSourceKind {
    if (input.sourceKind) return input.sourceKind;
    if (input.sourceFormulaNumber != null) return 'calculate';
    const hint = hintForParamKey(input.id) ?? hintForParamKey(input.label);
    if (hint) return hint.kind === 'output' ? 'calculate' : hint.kind;
    const text = `${input.meaning} ${input.sourceHint ?? ''} ${input.dataOrigin ?? ''}`;
    if (REF_PATTERN.test(text)) return 'reference';
    if (MANUAL_PATTERN.test(text)) return 'bctc';
    return 'reference';
}

function resolveDataOrigin(input: PathInputDef, kind: PathInputSourceKind): string {
    if (input.dataOrigin) return input.dataOrigin;
    if (kind === 'calculate' && input.sourceFormulaNumber) {
        return input.sourceHint ?? `Tính bằng evaluate #${input.sourceFormulaNumber} trước`;
    }
    if (kind === 'reference') {
        return input.sourceHint ?? input.meaning;
    }
    return input.meaning;
}

function buildInputDevAction(
    input: PathInputDef,
    kind: PathInputSourceKind,
    path: CalculationPathDef,
): string {
    const meta = SOURCE_KIND_META[kind];
    switch (kind) {
        case 'manual':
        case 'bctc':
            return `${meta.short}: nhập \`${input.label}\` — ${input.dataOrigin ?? input.meaning}`;
        case 'market':
        case 'statistical':
        case 'assumption':
        case 'flow_array':
            return `${meta.short}: \`${input.label}\` — ${input.dataOrigin ?? input.meaning}`;
        case 'reference':
            return `Tra cứu \`${input.label}\` (${input.sourceHint ?? input.meaning}) → nhập vào evaluate`;
        case 'calculate': {
            const n = input.sourceFormulaNumber!;
            const inPath = path.formulaNumbers.includes(n);
            return inPath
                ? `Chạy #${n} trong lộ trình này → copy output vào param \`${input.label}\``
                : `Chạy evaluate #${n} (ngoài lộ trình) → copy output vào param \`${input.label}\``;
        }
        default:
            return input.meaning;
    }
}

function labelsByKind(inputs: EnrichedPathInput[], kinds: PathInputSourceKind[]): string[] {
    return inputs.filter((i) => kinds.includes(i.sourceKind)).map((i) => i.label);
}

function buildStepDevAction(step: PathStepDef, inputs: EnrichedPathInput[]): string {
    const parts: string[] = [`Gọi evaluate #${step.formulaNumber}`];
    const bctc = labelsByKind(inputs, ['manual', 'bctc']);
    const mkt = labelsByKind(inputs, ['market']);
    const stat = labelsByKind(inputs, ['statistical']);
    const assump = labelsByKind(inputs, ['assumption']);
    const flow = labelsByKind(inputs, ['flow_array']);
    const ref = labelsByKind(inputs, ['reference']);
    const calc = labelsByKind(inputs, ['calculate']);
    const chain = labelsByKind(inputs, ['chain']);
    if (bctc.length) parts.push(`BCTC: ${bctc.join(', ')}`);
    if (mkt.length) parts.push(`TT: ${mkt.join(', ')}`);
    if (stat.length) parts.push(`TK: ${stat.join(', ')}`);
    if (assump.length) parts.push(`GD: ${assump.join(', ')}`);
    if (flow.length) parts.push(`DÒNG: ${flow.join(', ')}`);
    if (ref.length) parts.push(`TC: ${ref.join(', ')}`);
    if (calc.length) parts.push(`TÍNH: ${calc.join(', ')}`);
    if (chain.length) parts.push(`CHUỖI: ${chain.join(', ')}`);
    parts.push(`→ lưu output \`${step.outputDef.key}\``);
    return parts.join(' · ');
}

const COLLECT_KINDS: PathInputSourceKind[] = [
    'bctc',
    'manual',
    'market',
    'statistical',
    'assumption',
    'flow_array',
    'reference',
    'calculate',
];

export function buildRunbookChecklist(path: CalculationPathDef): RunbookChecklistItem[] {
    const steps = enrichPathSteps(path);
    const items: RunbookChecklistItem[] = [];
    let order = 1;

    const byKind = new Map<PathInputSourceKind, Map<string, EnrichedPathInput>>();
    for (const k of COLLECT_KINDS) byKind.set(k, new Map());

    for (const step of steps) {
        for (const input of step.enrichedInputs) {
            if (input.sourceKind === 'chain') continue;
            const bucket = byKind.get(input.sourceKind === 'manual' ? 'bctc' : input.sourceKind);
            if (bucket && !bucket.has(input.id)) bucket.set(input.id, input);
        }
    }

    const pushGroup = (kind: PathInputSourceKind, title: string) => {
        const map = byKind.get(kind);
        if (!map?.size) return;
        items.push({
            order: order++,
            kind,
            title,
            detail: [...map.values()].map((i) => `${i.label}: ${i.dataOriginResolved}`).join(' · '),
        });
    };

    pushGroup('bctc', 'Thu thập BCTC / sổ sách');
    pushGroup('market', 'Lấy dữ liệu thị trường');
    pushGroup('statistical', 'Ước lượng thống kê / xác suất');
    pushGroup('assumption', 'Nhập giả định / dự báo');
    pushGroup('flow_array', 'Chuẩn bị vector dòng tiền (cashFlows*)');
    pushGroup('reference', 'Tra cứu tham chiếu ngoài');

    const calcAll = byKind.get('calculate');
    if (calcAll) {
        for (const input of calcAll.values()) {
            items.push({
                order: order++,
                kind: 'calculate',
                title: `Tính trước: ${input.label}`,
                detail: input.devAction,
                formulaNumber: input.sourceFormulaNumber,
            });
        }
    }

    for (const step of steps) {
        items.push({
            order: order++,
            kind: 'evaluate',
            title: `Bước ${step.stepIndex + 1}: #${step.formulaNumber} → ${step.outputDef.key}`,
            detail: step.devStepAction,
            formulaNumber: step.formulaNumber,
            stepIndex: step.stepIndex,
        });
    }

    const last = steps.at(-1);
    if (last) {
        items.push({
            order: order++,
            kind: 'done',
            title: `Xong — output cuối: ${last.outputDef.label}`,
            detail: last.outputDef.meaning,
        });
    }

    return items;
}

export function buildOutputTraceTree(path: CalculationPathDef): TraceNode {
    const steps = enrichPathSteps(path);
    const stepById = new Map(steps.map((s) => [s.id, s]));
    const last = steps.at(-1)!;

    return {
        id: 'root-out',
        label: `${last.outputDef.label} (${last.outputDef.key})`,
        kind: 'output',
        formulaNumber: last.formulaNumber,
        devAction: `Kết quả sau bước cuối #${last.formulaNumber}`,
        dataOrigin: last.outputDef.meaning,
        children: [buildStepTraceNode(last, stepById, new Set())],
    };
}

function buildStepTraceNode(
    step: EnrichedPathStep,
    stepById: Map<string, EnrichedPathStep>,
    visiting: Set<string>,
): TraceNode {
    const children: TraceNode[] = [];

    for (const input of step.enrichedInputs) {
        if (input.sourceKind === 'chain' && input.fromStepId) {
            if (visiting.has(input.fromStepId)) {
                children.push({
                    id: `cycle-${input.id}`,
                    label: input.label,
                    kind: 'chain',
                    devAction: 'Đã tham chiếu — tránh vòng lặp',
                    dataOrigin: input.dataOriginResolved,
                    children: [],
                });
                continue;
            }
            const prior = stepById.get(input.fromStepId);
            if (prior) {
                visiting.add(input.fromStepId);
                children.push(buildStepTraceNode(prior, stepById, visiting));
                visiting.delete(input.fromStepId);
            }
        } else {
            children.push({
                id: `leaf-${step.id}-${input.id}`,
                label: input.label,
                kind: input.sourceKind,
                formulaNumber: input.sourceFormulaNumber,
                devAction: input.devAction,
                dataOrigin: input.dataOriginResolved,
                children:
                    input.sourceKind === 'calculate' && input.sourceFormulaNumber
                        ? [
                            {
                                id: `calc-${input.sourceFormulaNumber}`,
                                label: `#${input.sourceFormulaNumber}`,
                                kind: 'calculate',
                                formulaNumber: input.sourceFormulaNumber,
                                devAction: `Evaluate #${input.sourceFormulaNumber} → lấy output`,
                                dataOrigin: input.sourceHint ?? 'Công thức catalog',
                                children: [],
                            },
                        ]
                        : [],
            });
        }
    }

    return {
        id: `step-${step.id}`,
        label: `#${step.formulaNumber} ${step.titleVi}`,
        kind: 'output',
        formulaNumber: step.formulaNumber,
        devAction: step.devStepAction,
        dataOrigin: step.equation,
        children,
    };
}

export function collectExternalInputs(path: CalculationPathDef): PathInputDef[] {
    const seen = new Set<string>();
    const result: PathInputDef[] = [];
    for (const step of path.steps) {
        for (const input of step.inputDefs) {
            if (input.from === 'user' && !seen.has(input.id)) {
                seen.add(input.id);
                result.push(input);
            }
        }
    }
    return result;
}

export function buildPathFlowMermaid(path: CalculationPathDef): string {
    const lines: string[] = [
        'flowchart TB',
        '  classDef ext fill:#dbeafe,stroke:#2563eb',
        '  classDef formula fill:#f0fdf4,stroke:#16a34a',
        '  classDef out fill:#ffedd5,stroke:#ea580c',
    ];

    path.steps.forEach((step, index) => {
        const sid = step.id.replace(/[^a-zA-Z0-9_]/g, '_');
        const fId = `${sid}_f`;
        const outId = `${sid}_out`;
        const eq = step.equation.replace(/"/g, "'");

        lines.push(`  ${fId}["#${step.formulaNumber} ${step.titleVi}<br/>${eq}"]:::formula`);
        lines.push(`  ${outId}["OUT: ${step.outputDef.label}<br/>${step.outputDef.meaning.replace(/"/g, "'")}"]:::out`);
        lines.push(`  ${fId} --> ${outId}`);

        step.inputDefs.forEach((input, i) => {
            const inId = `${sid}_in${i}`;
            const label =
                input.from === 'user'
                    ? `IN: ${input.label}<br/>${input.meaning.replace(/"/g, "'")}`
                    : `← #${stepByIdNum(path, input.from)} ${input.label}`;
            lines.push(`  ${inId}["${label.replace(/"/g, "'")}"]:::ext`);
            lines.push(`  ${inId} --> ${fId}`);
        });

        if (index > 0) {
            const prev = path.steps[index - 1];
            const prevOut = `${prev.id.replace(/[^a-zA-Z0-9_]/g, '_')}_out`;
            lines.push(`  ${prevOut} -.->|"${prev.outputDef.key}"| ${fId}`);
        }
    });

    return lines.join('\n');
}

function stepByIdNum(path: CalculationPathDef, stepId: string): number | string {
    return path.steps.find((s) => s.id === stepId)?.formulaNumber ?? stepId;
}

/** Tra bước đã enrich theo # catalog trong lộ trình hiện tại. */
export function findEnrichedStepByFormulaNumber(
    path: CalculationPathDef,
    formulaNumber: number,
): EnrichedPathStep | undefined {
    return enrichPathSteps(path).find((s) => s.formulaNumber === formulaNumber);
}
