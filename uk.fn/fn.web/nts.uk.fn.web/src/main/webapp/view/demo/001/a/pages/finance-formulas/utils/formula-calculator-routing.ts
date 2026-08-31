import type {FormulaCatalogEntry} from '@view/demo/001/a/pages/finance-formulas/data/finance-formula-full-catalog';
import {phaseForFormula} from '@view/demo/001/a/pages/finance-formulas/data/finance-formula-phases';

/** Map formula # →calculator tab (phase or scenario) */
export function calculatorTabForFormula(num: number): string | null {
    const phase = phaseForFormula(num);
    if (phase) return phase.tabId;
    if ([53, 62, 106, 221].includes(num)) return 'quick';
    if (num >= 456 && num <= 490) return 'leverage';
    if (num >= 491 && num <= 495) return 'apv';
    if (num >= 496 && num <= 505) return 'portfolio';
    if (num >= 506 && num <= 510) return 'integrated';
    return null;
}

export function handleFormulaCatalogSelect(
    entry: FormulaCatalogEntry,
    setActiveTab: (tab: string) => void,
    setPhaseFormula?: (num: number) => void,
): void {
    openFormulaByNumber(entry.num, setActiveTab, setPhaseFormula);
}

/** Nhảy từ lộ trình → tab phase/scenario + chọn #N trên máy tính */
export function openFormulaByNumber(
    num: number,
    setActiveTab: (tab: string) => void,
    setPhaseFormula?: (num: number) => void,
): boolean {
    const tab = calculatorTabForFormula(num);
    if (!tab) return false;
    setActiveTab(tab);
    if (tab.startsWith('phase-') && setPhaseFormula) {
        setPhaseFormula(num);
    }
    return true;
}
