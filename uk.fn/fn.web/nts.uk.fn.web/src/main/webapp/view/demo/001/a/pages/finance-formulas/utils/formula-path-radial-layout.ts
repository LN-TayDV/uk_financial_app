import type {RecursiveSourceNode} from '@view/demo/001/a/pages/finance-formulas/utils/formula-data-source-engine';

export type RadialLayoutNode = {
    node: RecursiveSourceNode;
    x: number;
    y: number;
    depth: number;
};

export type RadialLayoutEdge = {
    fromId: string;
    toId: string;
    x1: number;
    y1: number;
    x2: number;
    y2: number;
    /** Nhãn cạnh CHUỖI / TÍNH */
    label?: string;
};

export type GraphColumnBand = {
    x: number;
    width: number;
    title: string;
    subtitle?: string;
    /** Trục IN (thẻ xếp dọc) hoặc trục kết quả */
    axisKind?: 'in' | 'out';
    /** Tâm trục — vẽ đường dọc flowchart */
    railX?: number;
    contentTop?: number;
    contentBottom?: number;
};

export type RadialLayoutResult = {
    nodes: RadialLayoutNode[];
    edges: RadialLayoutEdge[];
    width: number;
    height: number;
    columns?: GraphColumnBand[];
    layoutKind?: 'pipeline' | 'tree';
};

export type RadialLayoutOptions = {
    ringStep?: number;
    nodeHalfW?: number;
    nodeHalfH?: number;
    padding?: number;
};

const DEFAULTS: Required<RadialLayoutOptions> = {
    ringStep: 128,
    nodeHalfW: 84,
    nodeHalfH: 48,
    padding: 72,
};

function leafWeight(node: RecursiveSourceNode): number {
    if (!node.children.length) return 1;
    return node.children.reduce((sum, c) => sum + leafWeight(c), 0);
}

function maxDepth(node: RecursiveSourceNode, d = 0): number {
    if (!node.children.length) return d;
    return Math.max(...node.children.map((c) => maxDepth(c, d + 1)));
}

function assignRadial(
    node: RecursiveSourceNode,
    startAngle: number,
    endAngle: number,
    depth: number,
    cx: number,
    cy: number,
    ringStep: number,
    nodes: RadialLayoutNode[],
    edges: RadialLayoutEdge[],
    parent?: RadialLayoutNode,
): void {
    const angle = (startAngle + endAngle) / 2;
    const radius = depth * ringStep;
    const a = angle - Math.PI / 2;
    const x = cx + radius * Math.cos(a);
    const y = cy + radius * Math.sin(a);

    const placed: RadialLayoutNode = {node, x, y, depth};
    nodes.push(placed);

    if (parent) {
        edges.push({
            fromId: parent.node.id,
            toId: node.id,
            x1: parent.x,
            y1: parent.y,
            x2: x,
            y2: y,
        });
    }

    if (!node.children.length) return;

    const total = node.children.reduce((s, c) => s + leafWeight(c), 0);
    const span = endAngle - startAngle;
    let cursor = startAngle;
    for (const child of node.children) {
        const sweep = span * (leafWeight(child) / total);
        assignRadial(child, cursor, cursor + sweep, depth + 1, cx, cy, ringStep, nodes, edges, placed);
        cursor += sweep;
    }
}

/** Radial tree — hub OUT ở tâm, lá IN ở vòng ngoài */
export function buildRadialLayout(
    root: RecursiveSourceNode,
    options?: RadialLayoutOptions,
): RadialLayoutResult {
    const cfg = {...DEFAULTS, ...options};
    const depth = maxDepth(root);
    const cx = cfg.padding + depth * cfg.ringStep + cfg.nodeHalfW;
    const cy = cx;

    const nodes: RadialLayoutNode[] = [];
    const edges: RadialLayoutEdge[] = [];
    assignRadial(root, 0, Math.PI * 2, 0, cx, cy, cfg.ringStep, nodes, edges);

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

    const offsetX = cfg.padding - minX;
    const offsetY = cfg.padding - minY;

    const normalizedNodes = nodes.map((n) => ({
        ...n,
        x: n.x + offsetX,
        y: n.y + offsetY,
    }));

    const normalizedEdges = edges.map((e) => {
        const dx = offsetX;
        const dy = offsetY;
        return {
            ...e,
            x1: e.x1 + dx,
            y1: e.y1 + dy,
            x2: e.x2 + dx,
            y2: e.y2 + dy,
        };
    });

    return {
        nodes: normalizedNodes,
        edges: normalizedEdges,
        width: maxX - minX + cfg.padding * 2,
        height: maxY - minY + cfg.padding * 2,
    };
}

/** Fit scale + pan để content vừa viewport */
export function fitRadialView(
    layout: RadialLayoutResult,
    viewportW: number,
    viewportH: number,
): { scale: number; panX: number; panY: number } {
    if (viewportW <= 0 || viewportH <= 0) {
        return {scale: 1, panX: 0, panY: 0};
    }
    const scale = Math.min(viewportW / layout.width, viewportH / layout.height, 1.15) * 0.92;
    const panX = (viewportW - layout.width * scale) / 2;
    const panY = (viewportH - layout.height * scale) / 2;
    return {scale, panX, panY};
}

export function edgeCurvePath(x1: number, y1: number, x2: number, y2: number): string {
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    const cx = mx + (y2 - y1) * 0.12;
    const cy = my - (x2 - x1) * 0.12;
    return `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`;
}
