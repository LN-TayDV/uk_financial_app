/**
 * Định dạng tiền rút gọn vi-VN (tỷ/triệu/nghìn) — dùng cho KPI/hàng tiêu đề cần đọc nhanh.
 * Khác `formatNumber`: đây LÀM TRÒN theo bậc lớn nhất, không giữ đủ chữ số — không dùng
 * cho ô bảng cần giá trị chính xác (dùng `formatNumber`/`toLocaleString('vi-VN')` cho việc đó).
 */
import {viLocale} from '../locale/vi';

export interface MoneyCompactOption {
    /** Hậu tố đơn vị tiền, mặc định " ₫" (đặt '' nếu không cần) */
    unit?: string;
    /** Số chữ số thập phân sau dấu phẩy ở mỗi bậc, mặc định 1 */
    decimals?: number;
}

const DEFAULT_OPTION: Required<MoneyCompactOption> = {
    unit: ' ₫',
    decimals: 1,
};

function trimTrailingZero(fixed: string, decimalSeparator: string): string {
    if (!fixed.includes(decimalSeparator)) {
        return fixed;
    }
    return fixed.replace(new RegExp(`\\${decimalSeparator}0+$`), '');
}

/**
 * `formatMoneyCompact(1_234_000_000)` → "1,2 tỷ ₫"
 * `formatMoneyCompact(4_500_000)` → "4,5 triệu ₫"
 * `formatMoneyCompact(12_000)` → "12 nghìn ₫"
 * `formatMoneyCompact(999)` → "999 ₫"
 */
export function formatMoneyCompact(value: number, option?: MoneyCompactOption): string {
    if (value === null || value === undefined || Number.isNaN(value)) {
        return '—';
    }
    const opt = {...DEFAULT_OPTION, ...option};
    const decimalSeparator = viLocale.number.decimalSeparator;
    const sign = value < 0 ? '-' : '';
    const abs = Math.abs(value);

    let magnitude = '';
    let unitLabel = '';
    if (abs >= 1e9) {
        magnitude = (abs / 1e9).toFixed(opt.decimals);
        unitLabel = 'tỷ';
    } else if (abs >= 1e6) {
        magnitude = (abs / 1e6).toFixed(opt.decimals);
        unitLabel = 'triệu';
    } else if (abs >= 1e3) {
        magnitude = (abs / 1e3).toFixed(opt.decimals);
        unitLabel = 'nghìn';
    } else {
        return `${sign}${abs}${opt.unit}`;
    }

    const localized = trimTrailingZero(magnitude.replace('.', decimalSeparator), decimalSeparator);
    return `${sign}${localized} ${unitLabel}${opt.unit}`;
}

export const common_format_money_compact = {formatMoneyCompact} as const;
