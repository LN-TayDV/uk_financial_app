import type {
    RadialLayoutEdge,
    RadialLayoutResult
} from '@view/demo/001/a/pages/finance-formulas/utils/formula-path-radial-layout';

/** Khoảng cách từ tâm node tới điểm nối cạnh (≈ nodeHalfW) */
export const GRAPH_EDGE_NODE_TRIM = 74;
export const GRAPH_EDGE_ARROW_TRIM = 6;

export type TrimmedSegment = { fx: number; fy: number; tx: number; ty: number };

/** Cắt đoạn nối — luồng từ (xFrom,yFrom) IN → (xTo,yTo) gần OUT */
export function trimFlowSegment(
    xFrom: number,
    yFrom: number,
    xTo: number,
    yTo: number,
    trimFrom = GRAPH_EDGE_NODE_TRIM,
    trimTo = GRAPH_EDGE_NODE_TRIM + GRAPH_EDGE_ARROW_TRIM,
): TrimmedSegment {
    const dx = xTo - xFrom;
    const dy = yTo - yFrom;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len;
    const uy = dy / len;
    return {
        fx: xFrom + ux * trimFrom,
        fy: yFrom + uy * trimFrom,
        tx: xTo - ux * trimTo,
        ty: yTo - uy * trimTo,
    };
}

/** Bezier ngang — mũi tên trái (IN) → phải (OUT) */
export function edgeHorizontalFlowPath(
    parentX: number,
    parentY: number,
    childX: number,
    childY: number,
): string {
    const {fx, fy, tx, ty} = trimFlowSegment(childX, childY, parentX, parentY);
    const mx = (fx + tx) / 2;
    return `M ${fx} ${fy} C ${mx} ${fy}, ${mx} ${ty}, ${tx} ${ty}`;
}

/** Lưu đồ: thoát cạnh phải nguồn → vào cạnh trái đích (trục IN → trục OUT) */
export function edgeFlowchartPath(
    targetX: number,
    targetY: number,
    sourceX: number,
    sourceY: number,
    trimW = GRAPH_EDGE_NODE_TRIM,
): string {
    const sx = sourceX + trimW;
    const sy = sourceY;
    const tx = targetX - trimW - GRAPH_EDGE_ARROW_TRIM;
    const ty = targetY;
    if (Math.abs(sy - ty) < 3) {
        return `M ${sx} ${sy} H ${tx}`;
    }
    const mid = (sx + tx) / 2;
    return `M ${sx} ${sy} H ${mid} V ${ty} H ${tx}`;
}

/** Nối trục OUT bước trước → trục IN bước sau (qua khoảng trống giữa các trục) */
export function edgeFlowchartBridgePath(
    targetX: number,
    targetY: number,
    sourceX: number,
    sourceY: number,
    trimW = GRAPH_EDGE_NODE_TRIM,
): string {
    const sx = sourceX + trimW;
    const sy = sourceY;
    const tx = targetX - trimW - GRAPH_EDGE_ARROW_TRIM;
    const ty = targetY;
    const mid = (sx + tx) / 2;
    return `M ${sx} ${sy} H ${mid} V ${ty} H ${tx}`;
}

/** Bezier cong — radial: vòng ngoài (IN) → hub (OUT) */
export function edgeRadialFlowPath(
    parentX: number,
    parentY: number,
    childX: number,
    childY: number,
): string {
    const {fx, fy, tx, ty} = trimFlowSegment(childX, childY, parentX, parentY);
    const mx = (fx + tx) / 2;
    const my = (fy + ty) / 2;
    const cx = mx + (ty - fy) * 0.12;
    const cy = my - (tx - fx) * 0.12;
    return `M ${fx} ${fy} Q ${cx} ${cy} ${tx} ${ty}`;
}

export function layoutEdgeFlowPath(
    edge: RadialLayoutEdge,
    style: 'horizontal' | 'radial',
    layoutKind?: RadialLayoutResult['layoutKind'],
): string {
    if (style === 'horizontal' && layoutKind === 'pipeline') {
        if (edge.label) {
            return edgeFlowchartBridgePath(edge.x1, edge.y1, edge.x2, edge.y2);
        }
        return edgeFlowchartPath(edge.x1, edge.y1, edge.x2, edge.y2);
    }
    return style === 'horizontal'
        ? edgeHorizontalFlowPath(edge.x1, edge.y1, edge.x2, edge.y2)
        : edgeRadialFlowPath(edge.x1, edge.y1, edge.x2, edge.y2);
}
