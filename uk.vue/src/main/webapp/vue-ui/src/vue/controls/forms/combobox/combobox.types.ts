/** Kiá»ƒu dá»¯ liá»‡u NtsComboBox â€” tÃ¡ch khá»i .vue Ä‘á»ƒ test logic thuáº§n */

export type ComboScalar = string | number | boolean | null | undefined;

export type ComboOption = Record<string, ComboScalar>;

export interface ComboColumn {
    prop: string;
    toggle?: string;
    width?: number;
}

export type ComboValue = ComboScalar;
