/**
 * Override English display title by #num when catalog `desc` title is too terse.
 * UI calculator shows English only — see resolveFormulaEnglishDisplay().
 */
export type FormulaIdentityOverride = {
    /** @deprecated UI no longer shows abbrev chip */
    abbrev?: string | null;
    en?: string;
};

export const FORMULA_IDENTITY_OVERRIDES: Readonly<Partial<Record<number, FormulaIdentityOverride>>> = {
    // G13 — Statistics & regression (#306–320, BKM)
    306: {en: 'Arithmetic mean return'},
    307: {en: 'Geometric mean return'},
    308: {en: 'Harmonic mean'},
    312: {en: 'Chebyshev inequality bound'},
    313: {en: 'Sample variance'},
    314: {en: 'Sample standard deviation'},
    315: {en: 'Standard error of the mean'},
    316: {en: 'OLS regression slope'},
    317: {en: 'OLS intercept'},
    318: {en: 'Coefficient of determination'},
    319: {en: 'Tracking error'},
    320: {en: 'Two-asset portfolio variance'},
};
