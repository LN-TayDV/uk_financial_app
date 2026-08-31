/**
 * Chuẩn hóa nghĩa tiếng Việt — tránh calque vô nghĩa / lẫn EN thuần trong UI.
 * Chạy sau fix-formula-vi-spelling.mjs trong pipeline i18n.
 */
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, '../data');

/** Cặp [cũ, mới] — sắp xếp dài trước ngắn trong file này */
const SEMANTIC_REPLACEMENTS = [
    ['Tổng phần bù rủi ro yếu tốchủ động', 'Tổng phần bù rủi ro các yếu tố chủ động'],
    ['Lợi suất kỳ vọng mô hình N yếu tốtùy chỉnh', 'Lợi suất kỳ vọng mô hình đa yếu tố tùy chỉnh'],
    ['Lợi suất biên hiệu quả tại ρcho trước', 'Lợi suất biên hiệu quả tại hệ số tương quan cho trước'],
    ['Phần bù yếu tốgiá trị(HML)', 'Phần bù yếu tố giá trị (HML)'],
    ['Beta yếu tốđầu tư (CMA)', 'Beta yếu tố đầu tư (CMA)'],
    ['Beta giá trị(HML)', 'Beta yếu tố giá trị (HML)'],

    ['Miền dịch danh mục (Immunization)', 'Miễn nhiễm lãi suất danh mục'],
    [
        'Miền dịch: trọng số = Duration nghĩa vụ / Duration tài sản',
        'Miễn nhiễm: trọng số = Kỳ hạn nghĩa vụ / Kỳ hạn tài sản',
    ],

    ['Biên markup giá chuyển nhượng nội bộ', 'Hệ số cộng thêm định giá chuyển nhượng nội bộ'],
    ['Tỷ lệ markup', 'Tỷ suất cộng thêm (%)'],

    ['Payoff quyền mua (Call)', 'Giá trị thanh toán quyền mua (Call)'],
    ['Payoff quyền bán (Put)', 'Giá trị thanh toán quyền bán (Put)'],
    ['"payoff": "Payoff"', '"payoff": "Giá trị thanh toán"'],

    ['Spread tín dụng hòa vốn (xấp xỉ)', 'Chênh lệch tín dụng hòa vốn (xấp xỉ)'],
    ['Spread tín dụng', 'Chênh lệch lãi suất tín dụng'],
    ['Spread kinh tế (ROIC − WACC)', 'Chênh lệch kinh tế (ROIC − WACC)'],
    ['Spread hiệu dụng', 'Chênh lệch hiệu dụng (effective spread)'],

    ['Lãi/lỗ kịch bản stress', 'Lãi/lỗ theo kịch bản căng thẳng'],
    ['Tổn thất haircut stress thanh khoản', 'Tổn thất cắt giảm giá trị (stress thanh khoản)'],
    ['Haircut bộ sung', 'Mức cắt giảm bổ sung'],
    ['Haircut thanh khoản', 'Mức cắt giảm giá trị thanh khoản'],
    ['VaR proxy rủi ro chuyển đổi', 'VaR ước lượng rủi ro chuyển đổi'],
    ['Proxy xác suất khó khăn từ khả năng trả lãi', 'Ước lượng xác suất khó khăn từ khả năng trả lãi'],
    ['Xác suất vỡ nợ ngụ ý từ spread', 'Xác suất vỡ nợ ngụ ý từ chênh lệch tín dụng'],
    ['(legacy — cơ số tiền mặt)', '(phương pháp cũ — cơ số tiền mặt)'],
    ['cơ số tiền mặt, legacy', 'cơ số tiền mặt, phương pháp cũ'],

    ['Lợi suất roll hàng hóa', 'Lợi suất trượt giá hàng hóa (roll yield)'],
    ['Tỷ số Sharpe annualized từ kỳ', 'Tỷ số Sharpe annual hóa theo kỳ'],
    ['NPV với seed IRR Newton-Raphson', 'NPV với giá trị khởi tạo IRR (Newton-Raphson)'],

    ['Tỷ số Capex trên khấu hao', 'Tỷ số chi tiêu vốn trên khấu hao'],
    ['Tỷ trọng Capex xanh', 'Tỷ trọng chi tiêu vốn xanh'],
    ['Capex xanh', 'Chi tiêu vốn xanh'],
    ['Tổng Capex', 'Tổng chi tiêu vốn'],

    ['Alpha Jensen', 'Hệ số alpha Jensen'],
    ['Beta danh mục', 'Hệ số beta danh mục'],

    ['Danh mục biên hiệu quả tại μ*', 'Danh mục biên hiệu quả tại lợi suất mục tiêu (μ*)'],

    ['MOIC vốn cổ phần LBO', 'Bội số tiền mặt trên vốn LBO (MOIC)'],
    ['Phân bộ tranche first-loss', 'Phân bộ tranche tổn thất đầu tiên'],

    ['PD through-the-cycle', 'Xác suất vỡ nợ trung bình chu kỳ (TTC-PD)'],
];

/** Sửa ngoặc cắt cụt — chỉ khi thiếu `)` trước dấu `"` */
const TRUNCATED_PAREN_FIXES = [
    [/Hệ số tương quan \(ρ(?=")/g, 'Hệ số tương quan (ρ)'],
    [/Độ lệch chuẩn dòng tiền \(σ(?=")/g, 'Độ lệch chuẩn dòng tiền (σ)'],
    [/Độ lệch chuẩn \(σ(?=")/g, 'Độ lệch chuẩn (σ)'],
    [/Biến động \(σ(?=")/g, 'Biến động (σ)'],
];

/** Gom ngoặc thừa do sửa ρ/σ lặp pipeline */
const PAREN_CORRUPTION_REPAIRS = [
    [/\(ρ\)\)+/g, '(ρ)'],
    [/\(σ\)\)+/g, '(σ)'],
];

function applySemantics(content) {
    let out = content;
    let count = 0;

    for (const [re, rep] of PAREN_CORRUPTION_REPAIRS) {
        const next = out.replace(re, rep);
        if (next !== out) {
            count += (out.match(re) ?? []).length;
            out = next;
        }
    }

    for (const [from, to] of SEMANTIC_REPLACEMENTS) {
        if (!out.includes(from)) continue;
        const n = out.split(from).length - 1;
        out = out.split(from).join(to);
        count += n;
    }
    for (const [re, rep] of TRUNCATED_PAREN_FIXES) {
        const next = out.replace(re, rep);
        if (next !== out) {
            count += (out.match(re) ?? []).length;
            out = next;
        }
    }
    return {out, count};
}

for (const file of ['formula-vi-titles.ts', 'formula-param-vi.ts']) {
    const fp = path.join(dataDir, file);
    const before = fs.readFileSync(fp, 'utf8');
    const {out, count} = applySemantics(before);
    if (out !== before) {
        fs.writeFileSync(fp, out, 'utf8');
        console.log(`${file}: ${count} semantic fixes`);
    } else {
        console.log(`${file}: no changes`);
    }
}
