import type {RecursiveSourceNode} from '@view/demo/001/a/pages/finance-formulas/utils/formula-data-source-engine';
import type {
    RadialLayoutEdge,
    RadialLayoutNode,
    RadialLayoutResult,
} from '@view/demo/001/a/pages/finance-formulas/utils/formula-path-radial-layout';

export type HorizontalLayoutOptions = {
    columnStep?: number;
    nodeHalfW?: number;
    nodeHalfH?: number;
    rowGap?: number;
    padding?: number;
};

const DEFAULTS: Required<HorizontalLayoutOptions> = {
    columnStep: 168,
    nodeHalfW: 74,
    nodeHalfH: 44,
    rowGap: 12,
    padding: 64,
};

function leafWeight(node: RecursiveSourceNode): number {
    if (!node.children.length) return 1;
    return node.children.reduce((sum, c) => sum + leafWeight(c), 0);
}

function maxDepth(node: RecursiveSourceNode, d = 0): number {
    if (!node.children.length) return d;
    return Math.max(...node.children.map((c) => maxDepth(c, d + 1)));
}

function assignHorizontal(
    node: RecursiveSourceNode,
    depth: number,
    maxD: number,
    yTop: number,
    yBottom: number,
    cfg: Required<HorizontalLayoutOptions>,
    nodes: RadialLayoutNode[],
    edges: RadialLayoutEdge[],
    parent?: RadialLayoutNode,
): void {
    const y = (yTop + yBottom) / 2;
    const x = cfg.padding + (maxD - depth) * cfg.columnStep + cfg.nodeHalfW;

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
    const span = yBottom - yTop;
    let cursor = yTop;
    for (const child of node.children) {
        const h = span * (leafWeight(child) / total);
        assignHorizontal(child, depth + 1, maxD, cursor, cursor + h, cfg, nodes, edges, placed);
        cursor += h;
    }
}

/** Cây ngang IN (trái) → OUT (phải) — cùng format render với radial view */
export function buildHorizontalLayout(
    root: RecursiveSourceNode,
    options?: HorizontalLayoutOptions,
): RadialLayoutResult {
    const cfg = {...DEFAULTS, ...options};
    const maxD = maxDepth(root);
    const totalLeaves = leafWeight(root);
    const estHeight = Math.max(
        totalLeaves * (cfg.nodeHalfH * 2 + cfg.rowGap),
        cfg.nodeHalfH * 2 + cfg.padding * 2,
    );

    const nodes: RadialLayoutNode[] = [];
    const edges: RadialLayoutEdge[] = [];
    assignHorizontal(root, 0, maxD, cfg.padding, estHeight - cfg.padding, cfg, nodes, edges);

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

    return {
        nodes,
        edges,
        width: maxX - minX + cfg.padding * 2,
        height: maxY - minY + cfg.padding * 2,
    };
}

/** Bezier ngang — parent (phải) → child (trái) */
export function edgeHorizontalPath(x1: number, y1: number, x2: number, y2: number): string {
    const mx = (x1 + x2) / 2;
    return `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
}
