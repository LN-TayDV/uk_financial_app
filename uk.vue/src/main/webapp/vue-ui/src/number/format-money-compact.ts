/**
 * Äá»‹nh dáº¡ng tiá»n rÃºt gá»n vi-VN (tá»·/triá»‡u/nghÃ¬n) â€” dÃ¹ng cho KPI/hÃ ng tiÃªu Ä‘á» cáº§n Ä‘á»c nhanh.
 * KhÃ¡c `formatNumber`: Ä‘Ã¢y LÃ€M TRÃ’N theo báº­c lá»›n nháº¥t, khÃ´ng giá»¯ Ä‘á»§ chá»¯ sá»‘ â€” khÃ´ng dÃ¹ng
 * cho Ã´ báº£ng cáº§n giÃ¡ trá»‹ chÃ­nh xÃ¡c (dÃ¹ng `formatNumber`/`toLocaleString('vi-VN')` cho viá»‡c Ä‘Ã³).
 */
import {viLocale} from '../locale/vi';

export interface MoneyCompactOption {
    /** Háº­u tá»‘ Ä‘Æ¡n vá»‹ tiá»n, máº·c Ä‘á»‹nh " â‚«" (Ä‘áº·t '' náº¿u khÃ´ng cáº§n) */
    unit?: string;
    /** Sá»‘ chá»¯ sá»‘ tháº­p phÃ¢n sau dáº¥u pháº©y á»Ÿ má»—i báº­c, máº·c Ä‘á»‹nh 1 */
    decimals?: number;
}

const DEFAULT_OPTION: Required<MoneyCompactOption> = {
    unit: ' â‚«',
    decimals: 1,
};

function trimTrailingZero(fixed: string, decimalSeparator: string): string {
    if (!fixed.includes(decimalSeparator)) {
        return fixed;
    }
    return fixed.replace(new RegExp(`\\${decimalSeparator}0+$`), '');
}

/**
 * `formatMoneyCompact(1_234_000_000)` â†’ "1,2 tá»· â‚«"
 * `formatMoneyCompact(4_500_000)` â†’ "4,5 triá»‡u â‚«"
 * `formatMoneyCompact(12_000)` â†’ "12 nghÃ¬n â‚«"
 * `formatMoneyCompact(999)` â†’ "999 â‚«"
 */
export function formatMoneyCompact(value: number, option?: MoneyCompactOption): string {
    if (value === null || value === undefined || Number.isNaN(value)) {
        return 'â€”';
    }
    const opt = {...DEFAULT_OPTION, ...option};
    const decimalSeparator = viLocale.number.decimalSeparator;
    const sign = value < 0 ? '-' : '';
    const abs = Math.abs(value);

    let magnitude = '';
    let unitLabel = '';
    if (abs >= 1e9) {
        magnitude = (abs / 1e9).toFixed(opt.decimals);
        unitLabel = 'tá»·';
    } else if (abs >= 1e6) {
        magnitude = (abs / 1e6).toFixed(opt.decimals);
        unitLabel = 'triá»‡u';
    } else if (abs >= 1e3) {
        magnitude = (abs / 1e3).toFixed(opt.decimals);
        unitLabel = 'nghÃ¬n';
    } else {
        return `${sign}${abs}${opt.unit}`;
    }

    const localized = trimTrailingZero(magnitude.replace('.', decimalSeparator), decimalSeparator);
    return `${sign}${localized} ${unitLabel}${opt.unit}`;
}

export const common_format_money_compact = {formatMoneyCompact} as const;
