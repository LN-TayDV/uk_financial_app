/**
 * Fit `--uk-app-form-label-width` to the longest `nts-form-label` in a form.
 * Labels stay one line; controls share a common left edge (2-col grid).
 */

export type FitFormLabelColumnOptions = {
    /** Extra px beyond measured text (default 8). */
    paddingPx?: number;
    /** Floor width when form is empty (default 96). */
    minPx?: number;
    /** CSS variable name (default --uk-app-form-label-width). */
    cssVar?: string;
};

const DEFAULT_PAD = 8;
const DEFAULT_MIN = 96;
const DEFAULT_VAR = '--uk-app-form-label-width';

let measureCanvas: HTMLCanvasElement | null = null;

function getMeasureContext(): CanvasRenderingContext2D | null {
    if (typeof document === 'undefined') return null;
    if (!measureCanvas) measureCanvas = document.createElement('canvas');
    return measureCanvas.getContext('2d');
}

function labelNodes(root: HTMLElement): HTMLElement[] {
    return Array.from(
        root.querySelectorAll<HTMLElement>('label.form-label, div.form-label'),
    );
}

function fontFor(el: HTMLElement): string {
    const style = getComputedStyle(el);
    // Canvas font shorthand: style weight size family
    return `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
}

/** Visible label string including required suffix `(Báº¯t buá»™c)`. */
export function formLabelDisplayText(el: HTMLElement): string {
    return (el.textContent ?? '').replace(/\s+/g, ' ').trim();
}

/**
 * Measure max label width (px) inside `root` using canvas + label font.
 * Falls back to scrollWidth if canvas unavailable.
 */
export function measureFormLabelColumnWidth(
    root: HTMLElement,
    options: FitFormLabelColumnOptions = {},
): number {
    const pad = options.paddingPx ?? DEFAULT_PAD;
    const minPx = options.minPx ?? DEFAULT_MIN;
    const labels = labelNodes(root);
    if (labels.length === 0) return minPx;

    const ctx = getMeasureContext();
    let max = 0;

    for (const el of labels) {
        const text = formLabelDisplayText(el);
        if (!text) continue;
        const probe = (el.querySelector('.text') as HTMLElement | null) ?? el;
        let w = 0;
        if (ctx) {
            ctx.font = fontFor(probe);
            w = ctx.measureText(text).width;
        }
        if (!(w > 0)) {
            w = el.scrollWidth || el.getBoundingClientRect().width;
        }
        if (!(w > 0)) {
            // No canvas / layout (e.g. happy-dom): estimate from font-size Ã— length.
            const fs = parseFloat(getComputedStyle(probe).fontSize) || 13;
            w = text.length * fs * 0.62;
        }
        if (w > max) max = w;
    }

    return Math.ceil(Math.max(minPx, max + pad));
}

/** Write measured width onto `root` as CSS custom property. */
export function applyFormLabelColumnWidth(
    root: HTMLElement,
    options: FitFormLabelColumnOptions = {},
): number {
    const cssVar = options.cssVar ?? DEFAULT_VAR;
    const px = measureFormLabelColumnWidth(root, options);
    root.style.setProperty(cssVar, `${px}px`);
    return px;
}
