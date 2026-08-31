/** Kiểu dữ liệu NtsComboBox — tách khỏi .vue để test logic thuần */

export type ComboScalar = string | number | boolean | null | undefined;

export type ComboOption = Record<string, ComboScalar>;

export interface ComboColumn {
    prop: string;
    toggle?: string;
    width?: number;
}

export type ComboValue = ComboScalar;
