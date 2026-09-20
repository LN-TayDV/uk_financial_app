/**
 * TÃªn control â€” tÆ°Æ¡ng Ä‘Æ°Æ¡ng nts.uk.resource.getControlName (legacy-util)
 */
function getTextSafe(code: string, params?: string[]): string {
    const getText = (nts.uk.resource as { getText?: (id: string, p?: any[]) => string }).getText;
    if (typeof getText === 'function') {
        return getText(code, params);
    }
    return params?.length ? `${code}(${params.join(', ')})` : code;
}

/** #{NameCode,paramâ€¦} hoáº·c chuá»—i literal */
export function getControlName(name: string): string {
    if (!name) return name;
    const hashIdx = name.indexOf('#');
    if (hashIdx !== 0) return name;
    const names = name.substring(hashIdx + 2, name.length - 1).split(',');
    if (names.length > 1) {
        const params = names.slice(1).map((n) => getTextSafe(n.trim()));
        return getTextSafe(names[0]!.trim(), params);
    }
    return getTextSafe(names[0]!.trim());
}

/** Bá» máº·t global cÃ´ng khai */
export const common_resource_get_control_name = {
    getControlName,
} as const;
