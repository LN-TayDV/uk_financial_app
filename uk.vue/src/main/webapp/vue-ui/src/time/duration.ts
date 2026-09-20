/** Chuyển đổi giờ/phút (chỉ logic — triển khai tối thiểu tương đương base.web lib/nittsu/time) */

export function minutesToHoursMinutes(totalMinutes: number): { hours: number; minutes: number } {
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return {hours, minutes};
}

export function parseMinutes(value: string | number): number | null {
    if (typeof value === 'number' && !Number.isNaN(value)) return value;
    const n = parseInt(String(value), 10);
    return Number.isNaN(n) ? null : n;
}

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_time_duration = {
    minutesToHoursMinutes,
    parseMinutes,
} as const;
