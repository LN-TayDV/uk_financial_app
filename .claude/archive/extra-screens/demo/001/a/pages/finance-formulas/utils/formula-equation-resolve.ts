import {parseFormulaDesc} from '@view/demo/001/a/pages/finance-formulas/utils/formula-desc-parser';
import {FORMULA_EQUATION_CANONICAL} from '@view/demo/001/a/pages/finance-formulas/data/formula-equation-canonical';
import {FORMULA_FULL_CATALOG} from '@view/demo/001/a/pages/finance-formulas/data/finance-formula-full-catalog';

/** Gỡ tham chiếu sách / ghi chú khỏi phần hiển thị LaTeX. */
export function sanitizeDisplayEquation(equation: string): string {
    let s = equation.trim();
    s = s.replace(/\s*[-–—]\s*(?:BKM|BMA|RWJ|Hull|Damodaran|CFA|Ross)[\s\S]*$/i, '').trim();
    s = s.replace(/\s*\([^)]*(?:Ch\.\d+|preferred|legacy|simplified|typically|negative|BKM|BMA|RWJ)[^)]*\)\s*\.?\s*$/i, '').trim();
    s = s.replace(/\s*;\s*@deprecated[\s\S]*$/i, '').trim();
    s = s.replace(/\.\s*$/, '').trim();
    return s;
}

/** SSOT equation hiển thị UI / LaTeX — ưu tiên canonical theo #num. */
export function resolveFormulaEquation(num: number, desc: string): string | null {
    const canonical = FORMULA_EQUATION_CANONICAL[num];
    if (canonical) return canonical;

    const parsed = parseFormulaDesc(desc);
    if (parsed.reserved || !parsed.equation) return null;

    const cleaned = sanitizeDisplayEquation(parsed.equation);
    return cleaned || null;
}

/** KaTeX SSOT theo # — dùng mọi nơi hiển thị công thức (list, path, modal). */
export function resolveFormulaEquationByNumber(num: number, fallback?: string | null): string | null {
    const entry = FORMULA_FULL_CATALOG.find((e) => e.num === num);
    if (entry) {
        const resolved = resolveFormulaEquation(num, entry.desc);
        if (resolved) return resolved;
    }
    return FORMULA_EQUATION_CANONICAL[num] ?? fallback ?? null;
}
