/**
 * nts-dialog / nts-modal  Ewidth・height めEinline style に変換
 */

export function resolveOverlayBoxStyle(
    width?: number | string,
    height?: number | string,
): Record<string, string> {
    const style: Record<string, string> = {};

    if (width !== undefined && width !== 'auto') {
        style.width = typeof width === 'number' ? `${width}px` : width;
    }

    if (height !== undefined && height !== 'auto') {
        const h = typeof height === 'number' ? `${height}px` : height;
        style.height = h;
        style.maxHeight = h;
    }

    return style;
}
