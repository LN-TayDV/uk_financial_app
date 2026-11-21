/**
 * screen-labels — Nhãn hiển thị cho từng màn hình (breadcrumb, tiêu đề).
 *
 * Vì sao cần: route `name` là mã màn hình kỹ thuật (PFL002A, ANL001A…).
 * Dùng mã đó làm nhãn hiển thị làm lộ "code rác" ra UI cho người dùng cuối.
 * Ở đây khai báo nhãn tiếng Việt / tiếng Anh cho từng mã, có parity vi/en.
 *
 * Quy tắc (PROTOTYPE-LAW §3): mọi chuỗi hiển thị phải qua registry i18n;
 * mã màn hình chỉ dùng làm fallback khi chưa khai báo nhãn.
 */

export const SCREEN_LABELS: Record<string, {vi: string; en: string}> = {
    // --- PFL (Portfolio) ---
    PFL001A: {vi: 'Danh sách danh mục', en: 'Portfolio List'},
    PFL002A: {vi: 'Chi tiết danh mục', en: 'Portfolio Detail'},
    PFL002B: {vi: 'Quản lý danh mục', en: 'Portfolio Management'},
    PFL002C: {vi: 'Vị thế đầu tư', en: 'Positions'},
    PFL002D: {vi: 'Giao dịch', en: 'Transactions'},
    PFL002E: {vi: 'Chi tiết vị thế', en: 'Position Detail'},
    PFL002F: {vi: 'Chi tiết giao dịch', en: 'Transaction Detail'},
    PFL003A: {vi: 'So sánh danh mục', en: 'Portfolio Comparison'},
    PFL004A: {vi: 'Phân tích danh mục', en: 'Portfolio Analysis'},

    // --- ANL (Analytics) ---
    ANL001A: {vi: 'Phân tích danh mục', en: 'Portfolio Analytics'},
    ANL002A: {vi: 'Phân tích rủi ro', en: 'Risk Analytics'},
}

/**
 * Trả về nhãn hiển thị của một mã màn hình theo ngôn ngữ hiện tại.
 * Fallback: chính mã màn hình (khi chưa khai báo nhãn) — không để trống.
 */
export function screenLabel(screenId: string, lang: 'vi' | 'en'): string {
    const entry = SCREEN_LABELS[screenId]
    if (!entry) return screenId
    return entry[lang] ?? entry.vi
}
