import type {
    CalculationPathDef,
    PathInputSourceKind,
} from '@view/demo/001/a/pages/finance-formulas/data/formula-calculation-paths';
import {
    buildUserFetchNote,
    type PathInputFetchNote,
} from '@view/demo/001/a/pages/finance-formulas/utils/formula-path-fetch-origin';

export const PATH_ROADMAP_UI = {
    intro: 'Bấm từng số liệu để xem chi tiết: là gì, mở báo cáo/dòng nào, hoặc lấy từ bước nào.',
    inLabel: 'Lấy số liệu ở đâu',
    calcLabel: 'Công thức',
    outLabel: 'Kết quả bước này',
    nextLabel: 'Tiếp theo trong lộ trình',
    flowDown: 'tính',
    pathEnd: 'Kết thúc lộ trình',
    noteToggle: 'Xem hướng dẫn lấy số',
};

export type InputDataThinking = {
    what: string;
    dataSource: string;
    fetchNote: PathInputFetchNote;
};

export type StepDataSourceItem = {
    id: string;
    label: string;
    what: string;
    source: string;
    kindShort: string;
    kindCss: string;
    fetchNote: PathInputFetchNote;
};

export type StepDataThinking = {
    what: string;
    how: string;
    dataSources: StepDataSourceItem[];
    outputSummary: string;
    next: string;
};

export type EnrichedInputForThinking = {
    id: string;
    label: string;
    meaning: string;
    sourceKind: PathInputSourceKind;
    dataOriginResolved: string;
    isExternal: boolean;
    fromStepId?: string;
    fromFormulaNumber?: number;
    fromStepTitle?: string;
    sourceFormulaNumber?: number;
};

export type EnrichedStepForThinking = {
    id: string;
    stepIndex: number;
    formulaNumber: number;
    titleVi: string;
    equation: string;
    narrative: string;
    outputDef: { key: string; label: string; meaning: string };
    enrichedInputs: Array<EnrichedInputForThinking & { dataThinking: InputDataThinking }>;
};

function kindCss(kind: PathInputSourceKind): string {
    const map: Record<string, string> = {
        manual: 'bctc',
        bctc: 'bctc',
        market: 'market',
        statistical: 'statistical',
        assumption: 'assumption',
        reference: 'reference',
        flow_array: 'flow_array',
        calculate: 'calculate',
        chain: 'chain',
    };
    return map[kind] ?? 'reference';
}

function kindShort(kind: PathInputSourceKind): string {
    const map: Record<string, string> = {
        manual: 'BCTC',
        bctc: 'BCTC',
        market: 'TT',
        statistical: 'TK',
        assumption: 'GD',
        reference: 'TC',
        flow_array: 'DÒNG',
        calculate: 'TÍNH',
        chain: 'CHUỖI',
    };
    return map[kind] ?? kind;
}

export function buildInputDataThinking(input: EnrichedInputForThinking): InputDataThinking {
    const fetchNote = buildUserFetchNote(input);
    return {
        what: fetchNote.what,
        dataSource: fetchNote.whereToFetch,
        fetchNote,
    };
}

export function buildStepDataThinking(
    step: EnrichedStepForThinking,
    nextStep: EnrichedStepForThinking | undefined,
    path: CalculationPathDef,
): StepDataThinking {
    const what = step.narrative?.trim() || step.titleVi;
    const outputSummary = `${step.outputDef.label} (${step.outputDef.key}) — ${step.outputDef.meaning}`;

    const dataSources: StepDataSourceItem[] = step.enrichedInputs.map((input) => ({
        id: input.id,
        label: input.label,
        what: input.dataThinking.what,
        source: input.dataThinking.dataSource,
        kindShort: kindShort(input.sourceKind),
        kindCss: kindCss(input.sourceKind),
        fetchNote: input.dataThinking.fetchNote,
    }));

    let next: string;
    if (nextStep) {
        const chainInputs = nextStep.enrichedInputs.filter(
            (i) => i.sourceKind === 'chain' && i.fromStepId === step.id,
        );
        if (chainInputs.length) {
            const names = chainInputs.map((i) => i.label).join(', ');
            next = `Chuyển sang bước ${nextStep.stepIndex + 1}: ${nextStep.titleVi} (#${nextStep.formulaNumber}) — cần ${names}.`;
        } else {
            next = `Chuyển sang bước ${nextStep.stepIndex + 1}: ${nextStep.titleVi} (#${nextStep.formulaNumber}).`;
        }
    } else {
        next = `${PATH_ROADMAP_UI.pathEnd}: ${step.outputDef.label} — ${path.targetMeaning}`;
    }

    return {what, how: step.equation, dataSources, outputSummary, next};
}

/** @deprecated */
export const PATH_DATA_THINKING_GUIDE = {headline: '', intro: PATH_ROADMAP_UI.intro, sections: [] as const};
export const PATH_AUTHOR_CHECKLIST = [] as const;
