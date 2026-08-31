/**
 * CF fleet — hiển thị tiền view (mirror CF-001/002).
 * SoT nội bộ thường tỷ VND hoặc raw đồng/USD; biên view áp thang + FX mock.
 */

export type CfDonViHienThi = 'ty' | 'trieu' | 'nghin' | 'dong';
export type CfDonViTienTe = 'VND' | 'USD';

export const CF_MOCK_VND_PER_USD = 25_000;

export const CF_DON_VI_DIVISOR: Record<CfDonViHienThi, number> = {
    ty: 1_000_000_000,
    trieu: 1_000_000,
    nghin: 1_000,
    dong: 1,
};

export const CF_DON_VI_DECIMALS: Record<CfDonViHienThi, number> = {
    ty: 1,
    trieu: 1,
    nghin: 0,
    dong: 0,
};

export const CF_DON_VI_TIEN_TE_OPTIONS = [
    {value: 'VND', text: 'VND'},
    {value: 'USD', text: 'USD'},
];

export const CF_DON_VI_HIEN_THI_OPTIONS = [
    {value: 'ty', text: 'Tỷ'},
    {value: 'trieu', text: 'Triệu'},
    {value: 'nghin', text: 'Nghìn'},
    {value: 'dong', text: 'Đồng'},
];

/** Làm tròn thương mại VN: nửa (≥0.5) ra xa 0 */
export function cfRoundVnCommercial(n: number, decimals: number): number {
    if (!Number.isFinite(n)) return NaN;
    const f = 10 ** decimals;
    const sign = n < 0 ? -1 : 1;
    return (sign * Math.floor(Math.abs(n) * f + 0.5 + Number.EPSILON)) / f;
}

export function cfMoneyUnitLabel(scale: CfDonViHienThi, currency: CfDonViTienTe): string {
    const usd = currency === 'USD';
    if (scale === 'dong') return usd ? 'USD' : 'Đồng';
    const prefix = scale === 'ty' ? 'Tỷ' : scale === 'trieu' ? 'Triệu' : 'Nghìn';
    return usd ? `${prefix} USD` : `${prefix} đồng`;
}

export function cfMoneyUnitShort(scale: CfDonViHienThi, currency: CfDonViTienTe): string {
    const usd = currency === 'USD';
    if (scale === 'dong') return usd ? 'USD' : 'Đồng';
    const prefix = scale === 'ty' ? 'Tỷ' : scale === 'trieu' ? 'Triệu' : 'Nghìn';
    return usd ? `${prefix} USD` : prefix;
}

/** Tỷ VND → raw (đồng VND hoặc đô) */
export function cfTyVndToRaw(tyVnd: number, currency: CfDonViTienTe, fx = CF_MOCK_VND_PER_USD): number {
    const dongVnd = tyVnd * 1_000_000_000;
    return currency === 'USD' ? dongVnd / fx : dongVnd;
}

/** Raw (đồng hoặc USD) → số hiển thị theo thang */
export function cfToDisplayAmount(raw: number, scale: CfDonViHienThi): number {
    if (!Number.isFinite(raw)) return NaN;
    return cfRoundVnCommercial(raw / CF_DON_VI_DIVISOR[scale], CF_DON_VI_DECIMALS[scale]);
}

export function cfToDisplayFromTy(
    tyVnd: number,
    scale: CfDonViHienThi,
    currency: CfDonViTienTe,
    fx = CF_MOCK_VND_PER_USD,
): number {
    return cfToDisplayAmount(cfTyVndToRaw(tyVnd, currency, fx), scale);
}

/**
 * Chuỗi view: dương plain; âm `(abs)` — không dấu −.
 * `n` đã là số hiển thị (sau scale).
 */
export function cfFormatMoneyView(n: number, decimals: number): string {
    if (!Number.isFinite(n)) return '—';
    const abs = Math.abs(n).toLocaleString('vi-VN', {
        minimumFractionDigits: 0,
        maximumFractionDigits: decimals,
    });
    return n < 0 ? `(${abs})` : abs;
}

/** Đồng/đô đầy đủ (form/detail) — âm `(abs)` */
export function cfFormatDong(raw: number): string {
    if (!Number.isFinite(raw)) return '—';
    const abs = Math.abs(raw).toLocaleString('vi-VN', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    });
    return raw < 0 ? `(${abs})` : abs;
}
