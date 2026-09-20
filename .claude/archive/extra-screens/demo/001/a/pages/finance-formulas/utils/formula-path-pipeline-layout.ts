import type {
    CalculationPathDef,
    PathInputDef,
    PathStepDef
} from '@view/demo/001/a/pages/finance-formulas/data/formula-calculation-paths';
import {DATA_SOURCE_TAXONOMY} from '@view/demo/001/a/pages/finance-formulas/data/formula-data-source-taxonomy';
import {
    type RecursiveSourceNode,
    resolveDataSourceKind,
} from '@view/demo/001/a/pages/finance-formulas/utils/formula-data-source-engine';
import {
    formulaIdentityLabel,
    formulaStepNodeFields,
    paramInputNodeFields,
} from '@view/demo/001/a/pages/finance-formulas/utils/formula-i18n-vi';
import type {
    GraphColumnBand,
    RadialLayoutEdge,
    RadialLayoutNode,
    RadialLayoutResult,
} from '@view/demo/001/a/pages/finance-formulas/utils/formula-path-radial-layout';

export type PipelineLayoutOptions = {
    axisGap?: number;
    cardPitch?: number;
    nodeHalfW?: number;
    nodeHalfH?: number;
    headerH?: number;
    padding?: number;
};

const DEFAULTS: Required<PipelineLayoutOptions> = {
    axisGap: 188,
    cardPitch: 96,
    nodeHalfW: 78,
    nodeHalfH: 48,
    headerH: 48,
    padding: 44,
};

function stepFormulaId(step: PathStepDef): string {
    return `pipeline-step-${step.id}`;
}

function chainNodeId(step: PathStepDef): string {
    return `pipeline-chain-${step.id}`;
}

function inputNodeId(step: PathStepDef, input: PathInputDef): string {
    return `pipeline-in-${step.id}-${input.id}`;
}

function needsInputNode(input: PathInputDef, pathFormulaNums: Set<number>): boolean {
    if (input.from !== 'user') {
        return false;
    }
    if (input.sourceFormulaNumber != null && pathFormulaNums.has(input.sourceFormulaNumber)) {
        return false;
    }
    if (input.sourceKind === 'calculate' && input.sourceFormulaNumber != null) {
        return false;
    }
    return true;
}

function chainPriorStep(step: PathStepDef, stepById: Map<string, PathStepDef>): PathStepDef | undefined {
    const chainIn = step.inputDefs.find((i) => i.from !== 'user');
    return chainIn ? stepById.get(chainIn.from) : undefined;
}

type StackItem = { id: string; node: RecursiveSourceNode };

/**
 * Lưu đồ trục dọc: mỗi bước = trục IN (thẻ xếp dọc) + trục kết quả.
 * Kết quả trục bước N → thẻ CHUỖI đầu trục IN bước N+1.
 */
export function buildPipelineLayout(
    path: CalculationPathDef,
    options?: PipelineLayoutOptions,
): RadialLayoutResult {
    const cfg = {...DEFAULTS, ...options};
    const steps = path.steps;
    const stepById = new Map(steps.map((s) => [s.id, s]));
    const pathFormulaNums = new Set(steps.map((s) => s.formulaNumber));

    const nodes: RadialLayoutNode[] = [];
    const edges: RadialLayoutEdge[] = [];
    const columns: GraphColumnBand[] = [];
    const formulaPos = new Map<string, { x: number; y: number }>();

    let maxStack = 1;
    for (const step of steps) {
        const prior = chainPriorStep(step, stepById);
        const ins = step.inputDefs.filter((i) => needsInputNode(i, pathFormulaNums)).length;
        maxStack = Math.max(maxStack, ins + (prior ? 1 : 0));
    }

    const stackSpan = (maxStack - 1) * cfg.cardPitch;
    const stackTopY = cfg.headerH + cfg.padding + cfg.cardPitch / 2;

    steps.forEach((step, si) => {
        const stepOrder = si + 1;
        const inAxisX = cfg.padding + si * 2 * cfg.axisGap + cfg.nodeHalfW;
        const outAxisX = cfg.padding + (si * 2 + 1) * cfg.axisGap + cfg.nodeHalfW;
        const isFinal = si === steps.length - 1;
        const prior = chainPriorStep(step, stepById);

        const inCol: GraphColumnBand = {
            x: inAxisX - cfg.nodeHalfW - 10,
            width: cfg.nodeHalfW * 2 + 20,
            railX: inAxisX,
            axisKind: 'in',
            title: `Bước ${stepOrder}`,
            subtitle: 'Thu thập IN',
            contentTop: stackTopY - cfg.nodeHalfH,
            contentBottom: stackTopY + stackSpan + cfg.nodeHalfH,
        };
        const stepIdentity = formulaIdentityLabel(step.formulaNumber, step.title);
        const outCol: GraphColumnBand = {
            x: outAxisX - cfg.nodeHalfW - 10,
            width: cfg.nodeHalfW * 2 + 20,
            railX: outAxisX,
            axisKind: 'out',
            title: isFinal ? 'Kết quả OUT' : `Bước ${stepOrder}`,
            subtitle: stepIdentity.vi
                ? `${stepIdentity.headline} — ${stepIdentity.vi}`
                : stepIdentity.headline,
            contentTop: stackTopY - cfg.nodeHalfH,
            contentBottom: stackTopY + stackSpan + cfg.nodeHalfH,
        };
        columns.push(inCol, outCol);

        const stack: StackItem[] = [];

        if (prior) {
            const chainInput = step.inputDefs.find((i) => i.from === prior.id);
            const chainFields = chainInput
                ? paramInputNodeFields(chainInput.id, chainInput.label, chainInput.meaning)
                : paramInputNodeFields(prior.outputDef.key, prior.outputDef.label, prior.outputDef.meaning);
            stack.push({
                id: chainNodeId(step),
                node: {
                    id: chainNodeId(step),
                    label: chainFields.label,
                    labelVi: chainFields.labelVi,
                    kind: 'chain',
                    paramKey: 'chain',
                    dataOrigin: `${prior.formulaNumber} · ${prior.outputDef.key}`,
                    devAction: `CHUỖI ← bước ${si}: ${prior.formulaNumber}`,
                    isLeaf: true,
                    depth: 1,
                    stepOrder,
                    children: [],
                },
            });
        }

        step.inputDefs
            .filter((i) => needsInputNode(i, pathFormulaNums))
            .sort((a, b) => a.label.localeCompare(b.label))
            .forEach((input) => {
                const kind = resolveDataSourceKind(input);
                const meta = DATA_SOURCE_TAXONOMY[kind];
                const fields = paramInputNodeFields(input.id, input.label, input.meaning);
                stack.push({
                    id: inputNodeId(step, input),
                    node: {
                        id: inputNodeId(step, input),
                        label: fields.label,
                        labelVi: fields.labelVi,
                        kind,
                        paramKey: input.id,
                        dataOrigin: input.dataOrigin ?? input.meaning,
                        devAction: `${meta.short}: ${fields.label}`,
                        isLeaf: true,
                        depth: 1,
                        stepOrder,
                        children: [],
                    },
                });
            });

        const n = Math.max(stack.length, 1);
        const localSpan = (n - 1) * cfg.cardPitch;
        const localTop = stackTopY + (stackSpan - localSpan) / 2;

        stack.forEach((item, idx) => {
            const y = localTop + idx * cfg.cardPitch;
            nodes.push({node: item.node, x: inAxisX, y, depth: 1});
            inCol.contentTop = Math.min(inCol.contentTop!, y - cfg.nodeHalfH - 8);
            inCol.contentBottom = Math.max(inCol.contentBottom!, y + cfg.nodeHalfH + 8);
        });

        const formulaY = localTop + localSpan / 2;
        const stepFields = formulaStepNodeFields(step.formulaNumber, step.title);
        const formulaNode: RecursiveSourceNode = {
            id: stepFormulaId(step),
            label: stepFields.label,
            labelVi: stepFields.labelVi,
            kind: isFinal ? 'output' : 'calculate',
            formulaNumber: step.formulaNumber,
            dataOrigin: step.equation,
            devAction: `Bước ${stepOrder}: evaluate → \`${step.outputDef.key}\``,
            isLeaf: false,
            depth: 0,
            stepOrder,
            children: [],
        };
        nodes.push({node: formulaNode, x: outAxisX, y: formulaY, depth: 0});
        formulaPos.set(stepFormulaId(step), {x: outAxisX, y: formulaY});
        outCol.contentTop = Math.min(outCol.contentTop!, formulaY - cfg.nodeHalfH - 8);
        outCol.contentBottom = Math.max(outCol.contentBottom!, formulaY + cfg.nodeHalfH + 8);

        for (const item of stack) {
            const placed = nodes.find((n) => n.node.id === item.id);
            if (!placed) continue;
            edges.push({
                fromId: stepFormulaId(step),
                toId: item.id,
                x1: outAxisX,
                y1: formulaY,
                x2: inAxisX,
                y2: placed.y,
            });
        }

        if (prior) {
            const from = formulaPos.get(stepFormulaId(prior));
            const chain = nodes.find((n) => n.node.id === chainNodeId(step));
            if (from && chain) {
                edges.push({
                    fromId: chainNodeId(step),
                    toId: stepFormulaId(prior),
                    x1: chain.x,
                    y1: chain.y,
                    x2: from.x,
                    y2: from.y,
                    label: `← ${prior.formulaNumber}`,
                });
            }
        }
    });

    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    for (const n of nodes) {
        minX = Math.min(minX, n.x - cfg.nodeHalfW);
        maxX = Math.max(maxX, n.x + cfg.nodeHalfW);
        minY = Math.min(minY, n.y - cfg.nodeHalfH);
        maxY = Math.max(maxY, n.y + cfg.nodeHalfH);
    }

    const width = maxX - minX + cfg.padding * 2;
    const height = maxY - minY + cfg.padding * 2 + cfg.headerH;

    const offsetX = cfg.padding - minX;
    const offsetY = cfg.headerH + cfg.padding - minY;

    return {
        nodes: nodes.map((n) => ({...n, x: n.x + offsetX, y: n.y + offsetY})),
        edges: edges.map((e) => ({
            ...e,
            x1: e.x1 + offsetX,
            y1: e.y1 + offsetY,
            x2: e.x2 + offsetX,
            y2: e.y2 + offsetY,
        })),
        columns: columns.map((c) => ({
            ...c,
            x: c.x + offsetX,
            railX: (c.railX ?? 0) + offsetX,
            contentTop: (c.contentTop ?? 0) + offsetY,
            contentBottom: (c.contentBottom ?? 0) + offsetY,
        })),
        width,
        height,
        layoutKind: 'pipeline',
    };
}
